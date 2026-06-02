import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserRole } from 'src/common/enums/user-role.enum';
import { VehicleStatus } from 'src/common/enums/vehicle-status.enum';
import { AuthUser } from 'src/common/interfaces/auth-user.interface';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { Vehicle } from '../vehicles/vehicle.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    @InjectRepository(Vehicle)
    private readonly vehiclesRepository: Repository<Vehicle>,
  ) {}

  async getMetrics(authUser: AuthUser) {
    if (authUser.role === UserRole.ADMIN) {
      return this.getAdminMetrics();
    }

    return this.getClientMetrics(authUser.sub);
  }

  private async getAdminMetrics() {
    const onlineThreshold = this.getOnlineThreshold();

    const [
      totalUsers,
      totalVehicles,
      activeVehicles,
      inactiveVehicles,
      onlineVehicles,
      offlineVehicles,
    ] = await Promise.all([
      this.usersRepository.count(),
      this.vehiclesRepository.count(),
      this.vehiclesRepository.count({ where: { status: VehicleStatus.ATIVO } }),
      this.vehiclesRepository.count({ where: { status: VehicleStatus.INATIVO } }),
      this.vehiclesRepository
        .createQueryBuilder('vehicle')
        .where('vehicle.lastLocationAt IS NOT NULL')
        .andWhere('vehicle.lastLocationAt >= :onlineThreshold', { onlineThreshold })
        .getCount(),
      this.vehiclesRepository
        .createQueryBuilder('vehicle')
        .where('vehicle.lastLocationAt IS NULL OR vehicle.lastLocationAt < :onlineThreshold', {
          onlineThreshold,
        })
        .getCount(),
    ]);

    return {
      totalUsers,
      totalVehicles,
      activeVehicles,
      inactiveVehicles,
      onlineVehicles,
      offlineVehicles,
    };
  }

  private async getClientMetrics(userId: number) {
    const onlineThreshold = this.getOnlineThreshold();

    const [myVehicles, activeVehicles, onlineVehicles, offlineVehicles] = await Promise.all([
      this.vehiclesRepository.count({ where: { userId } }),
      this.vehiclesRepository.count({ where: { userId, status: VehicleStatus.ATIVO } }),
      this.vehiclesRepository
        .createQueryBuilder('vehicle')
        .where('vehicle.userId = :userId', { userId })
        .andWhere('vehicle.lastLocationAt IS NOT NULL')
        .andWhere('vehicle.lastLocationAt >= :onlineThreshold', { onlineThreshold })
        .getCount(),
      this.vehiclesRepository
        .createQueryBuilder('vehicle')
        .where('vehicle.userId = :userId', { userId })
        .andWhere('vehicle.lastLocationAt IS NULL OR vehicle.lastLocationAt < :onlineThreshold', {
          onlineThreshold,
        })
        .getCount(),
    ]);

    return {
      myVehicles,
      activeVehicles,
      onlineVehicles,
      offlineVehicles,
    };
  }

  private getOnlineThreshold(): Date {
    const threshold = new Date();
    threshold.setMinutes(threshold.getMinutes() - 5);
    return threshold;
  }
}
