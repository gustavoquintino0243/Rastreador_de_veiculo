import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Vehicle } from '../vehicles/vehicle.entity';
import { TrackingController } from './tracking.controller';
import { TrackingGateway } from './tracking.gateway';
import { TrackingService } from './tracking.service';
import { VehicleLocation } from './vehicle-location.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Vehicle, VehicleLocation]), AuthModule],
  controllers: [TrackingController],
  providers: [TrackingService, TrackingGateway],
  exports: [TrackingGateway, TrackingService],
})
export class TrackingModule {}
