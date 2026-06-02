import { IsEnum, IsOptional, IsString } from 'class-validator';
import { VehicleStatus } from 'src/common/enums/vehicle-status.enum';
import { VehicleType } from 'src/common/enums/vehicle-type.enum';

export class QueryVehiclesDto {
  @IsOptional()
  @IsString()
  plate?: string;

  @IsOptional()
  @IsEnum(VehicleType)
  vehicleType?: VehicleType;

  @IsOptional()
  @IsEnum(VehicleStatus)
  status?: VehicleStatus;

  @IsOptional()
  @IsString()
  owner?: string;
}
