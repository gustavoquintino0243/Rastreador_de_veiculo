import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from 'src/modules/users/user.entity';
import { Vehicle } from 'src/modules/vehicles/vehicle.entity';
import { VehicleLocation } from 'src/modules/tracking/vehicle-location.entity';
import { RefreshToken } from 'src/modules/auth/refresh-token.entity';

export const getMysqlConfig = (configService: ConfigService): TypeOrmModuleOptions => ({
  type: 'mysql',
  host: configService.get<string>('DATABASE_HOST', 'localhost'),
  port: Number(configService.get<string>('DATABASE_PORT', '3306')),
  username: configService.get<string>('DATABASE_USER', 'root'),
  password: configService.get<string>('DATABASE_PASSWORD', 'root'),
  database: configService.get<string>('DATABASE_NAME', 'vehicle_tracking'),
  entities: [User, Vehicle, VehicleLocation, RefreshToken],
  synchronize: false,
  logging: false,
});
