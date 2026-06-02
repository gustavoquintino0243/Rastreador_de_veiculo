import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';
import { VehicleStatus } from 'src/common/enums/vehicle-status.enum';
import { VehicleType } from 'src/common/enums/vehicle-type.enum';

const toTrimmed = (value: unknown): unknown => {
  if (typeof value !== 'string') {
    return value;
  }
  return value.trim();
};

const toOptionalTrimmed = (value: unknown): unknown => {
  if (typeof value !== 'string') {
    return value;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
};

export class CreateVehicleDto {
  @Type(() => Number)
  @IsInt()
  userId: number;

  @Transform(({ value }) => toTrimmed(value))
  @IsString()
  @IsNotEmpty()
  @Length(3, 180)
  description: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @IsString()
  @IsNotEmpty()
  @Length(7, 10)
  plate: string;

  @IsEnum(VehicleType)
  vehicleType: VehicleType;

  @Transform(({ value }) => toOptionalTrimmed(value))
  @IsOptional()
  @IsString()
  @Length(2, 80)
  brand?: string;

  @Transform(({ value }) => toOptionalTrimmed(value))
  @IsOptional()
  @IsString()
  @Length(1, 80)
  model?: string;

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1900)
  @Max(2100)
  year?: number;

  @Transform(({ value }) => toOptionalTrimmed(value))
  @IsOptional()
  @IsString()
  @Length(1, 40)
  color?: string;

  @Transform(({ value }) => toOptionalTrimmed(value))
  @IsOptional()
  @IsString()
  @Length(3, 80)
  documentNumber?: string;

  @Transform(({ value }) => toTrimmed(value))
  @IsString()
  @IsNotEmpty()
  @Length(5, 80)
  trackerCode: string;

  @IsOptional()
  @IsEnum(VehicleStatus)
  status?: VehicleStatus;
}
