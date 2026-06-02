import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRole } from 'src/common/enums/user-role.enum';
import { AuthUser } from 'src/common/interfaces/auth-user.interface';
import { Repository } from 'typeorm';
import { UsersService } from '../users/users.service';
import { CreateVehicleDto } from './dto/create-vehicle.dto';
import { QueryVehiclesDto } from './dto/query-vehicles.dto';
import { UpdateVehicleDto } from './dto/update-vehicle.dto';
import { Vehicle } from './vehicle.entity';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehiclesRepository: Repository<Vehicle>,
    private readonly usersService: UsersService,
  ) {}

  async findAll(authUser: AuthUser, query: QueryVehiclesDto): Promise<Vehicle[]> {
    const qb = this.vehiclesRepository
      .createQueryBuilder('vehicle')
      .leftJoinAndSelect('vehicle.user', 'user');

    if (authUser.role === UserRole.CLIENTE) {
      qb.andWhere('vehicle.userId = :userId', { userId: authUser.sub });
    }

    if (query.plate) {
      qb.andWhere('vehicle.plate LIKE :plate', { plate: `%${query.plate}%` });
    }

    if (query.vehicleType) {
      qb.andWhere('vehicle.vehicleType = :vehicleType', { vehicleType: query.vehicleType });
    }

    if (query.status) {
      qb.andWhere('vehicle.status = :status', { status: query.status });
    }

    if (query.owner) {
      qb.andWhere('user.name LIKE :owner', { owner: `%${query.owner}%` });
    }

    qb.orderBy('vehicle.createdAt', 'DESC');

    return qb.getMany();
  }

  async findById(authUser: AuthUser, id: number): Promise<Vehicle> {
    const vehicle = await this.vehiclesRepository.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!vehicle) {
      throw new NotFoundException('Veículo não encontrado');
    }

    if (authUser.role === UserRole.CLIENTE && vehicle.userId !== authUser.sub) {
      throw new ForbiddenException('Você não tem permissão para acessar este veículo');
    }

    return vehicle;
  }

  async create(dto: CreateVehicleDto): Promise<Vehicle> {
    await this.usersService.findById(dto.userId);
    await this.validateUniqueness(dto.plate, dto.trackerCode);

    const vehicle = this.vehiclesRepository.create({
      ...dto,
      status: dto.status,
    });

    const created = await this.vehiclesRepository.save(vehicle);
    return this.vehiclesRepository.findOneOrFail({ where: { id: created.id }, relations: ['user'] });
  }

  async update(id: number, dto: UpdateVehicleDto): Promise<Vehicle> {
    const currentVehicle = await this.vehiclesRepository.findOne({ where: { id } });

    if (!currentVehicle) {
      throw new NotFoundException('Veículo não encontrado');
    }

    if (dto.userId && dto.userId !== currentVehicle.userId) {
      await this.usersService.findById(dto.userId);
    }

    if (dto.plate && dto.plate !== currentVehicle.plate) {
      const plateExists = await this.vehiclesRepository.findOne({ where: { plate: dto.plate } });
      if (plateExists) {
        throw new BadRequestException('Placa já cadastrada');
      }
    }

    if (dto.trackerCode && dto.trackerCode !== currentVehicle.trackerCode) {
      const trackerExists = await this.vehiclesRepository.findOne({ where: { trackerCode: dto.trackerCode } });
      if (trackerExists) {
        throw new BadRequestException('Código do rastreador já cadastrado');
      }
    }

    await this.vehiclesRepository.update(id, dto);

    return this.vehiclesRepository.findOneOrFail({ where: { id }, relations: ['user'] });
  }

  async remove(id: number): Promise<void> {
    const vehicle = await this.vehiclesRepository.findOne({ where: { id } });
    if (!vehicle) {
      throw new NotFoundException('Veículo não encontrado');
    }

    await this.vehiclesRepository.remove(vehicle);
  }

  async findByTrackerCode(trackerCode: string): Promise<Vehicle | null> {
    return this.vehiclesRepository.findOne({ where: { trackerCode }, relations: ['user'] });
  }

  async save(vehicle: Vehicle): Promise<Vehicle> {
    return this.vehiclesRepository.save(vehicle);
  }

  private async validateUniqueness(plate: string, trackerCode: string): Promise<void> {
    const [plateExists, trackerExists] = await Promise.all([
      this.vehiclesRepository.findOne({ where: { plate } }),
      this.vehiclesRepository.findOne({ where: { trackerCode } }),
    ]);

    if (plateExists) {
      throw new BadRequestException('Placa já cadastrada');
    }

    if (trackerExists) {
      throw new BadRequestException('Código do rastreador já cadastrado');
    }
  }
}
