import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRole } from 'src/common/enums/user-role.enum';
import { AuthUser } from 'src/common/interfaces/auth-user.interface';
import { Repository } from 'typeorm';
import { Vehicle } from '../vehicles/vehicle.entity';
import { HistoryQueryDto } from './dto/history-query.dto';
import { ReceiveLocationDto } from './dto/receive-location.dto';
import { TrackingGateway } from './tracking.gateway';
import { VehicleLocation } from './vehicle-location.entity';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehiclesRepository: Repository<Vehicle>,
    @InjectRepository(VehicleLocation)
    private readonly locationsRepository: Repository<VehicleLocation>,
    private readonly trackingGateway: TrackingGateway,
  ) {}

  async receiveLocation(dto: ReceiveLocationDto) {
    const vehicle = await this.vehiclesRepository.findOne({
      where: { trackerCode: dto.trackerCode },
      relations: ['user'],
    });

    if (!vehicle) {
      throw new NotFoundException('Veículo não encontrado para este rastreador');
    }

    const locatedAt = new Date();

    const location = this.locationsRepository.create({
      vehicleId: vehicle.id,
      latitude: dto.latitude,
      longitude: dto.longitude,
      speed: dto.speed ?? 0,
      direction: dto.direction ?? null,
      ignition: dto.ignition,
      battery: dto.battery ?? null,
      gpsSignal: dto.gpsSignal,
      locatedAt,
    });

    await this.locationsRepository.save(location);

    vehicle.lastLatitude = dto.latitude;
    vehicle.lastLongitude = dto.longitude;
    vehicle.lastSpeed = dto.speed ?? 0;
    vehicle.lastIgnition = dto.ignition;
    vehicle.lastBattery = dto.battery ?? null;
    vehicle.lastGpsSignal = dto.gpsSignal;
    vehicle.lastLocationAt = locatedAt;

    await this.vehiclesRepository.save(vehicle);

    const payload = {
      vehicleId: vehicle.id,
      plate: vehicle.plate,
      description: vehicle.description,
      vehicleType: vehicle.vehicleType,
      latitude: dto.latitude,
      longitude: dto.longitude,
      speed: dto.speed ?? 0,
      ignition: dto.ignition,
      battery: dto.battery ?? null,
      gpsSignal: dto.gpsSignal,
      locatedAt: locatedAt.toISOString(),
    };

    this.trackingGateway.broadcastVehicleLocation(vehicle.userId, payload);

    return payload;
  }

  async getVehicles(authUser: AuthUser) {
    const qb = this.vehiclesRepository
      .createQueryBuilder('vehicle')
      .leftJoinAndSelect('vehicle.user', 'user');

    if (authUser.role === UserRole.CLIENTE) {
      qb.andWhere('vehicle.userId = :userId', { userId: authUser.sub });
    }

    qb.orderBy('vehicle.updatedAt', 'DESC');

    return qb.getMany();
  }

  async getVehicleHistory(
    authUser: AuthUser,
    vehicleId: number,
    query: HistoryQueryDto,
  ): Promise<VehicleLocation[]> {
    await this.getAuthorizedVehicle(authUser, vehicleId);

    const qb = this.locationsRepository
      .createQueryBuilder('location')
      .where('location.vehicleId = :vehicleId', { vehicleId })
      .orderBy('location.locatedAt', 'DESC')
      .limit(query.limit ?? 100);

    if (query.start) {
      qb.andWhere('location.locatedAt >= :start', { start: query.start });
    }

    if (query.end) {
      qb.andWhere('location.locatedAt <= :end', { end: query.end });
    }

    return qb.getMany();
  }

  async getVehicleLastLocation(authUser: AuthUser, vehicleId: number): Promise<VehicleLocation | null> {
    await this.getAuthorizedVehicle(authUser, vehicleId);

    return this.locationsRepository.findOne({
      where: { vehicleId },
      order: { locatedAt: 'DESC' },
    });
  }

  private async getAuthorizedVehicle(authUser: AuthUser, vehicleId: number): Promise<Vehicle> {
    const vehicle = await this.vehiclesRepository.findOne({ where: { id: vehicleId } });

    if (!vehicle) {
      throw new NotFoundException('Veículo não encontrado');
    }

    if (authUser.role === UserRole.CLIENTE && vehicle.userId !== authUser.sub) {
      throw new ForbiddenException('Você não pode acessar este veículo');
    }

    return vehicle;
  }
}
