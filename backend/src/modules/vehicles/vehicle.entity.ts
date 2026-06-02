import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { VehicleStatus } from 'src/common/enums/vehicle-status.enum';
import { VehicleType } from 'src/common/enums/vehicle-type.enum';
import { User } from '../users/user.entity';
import { VehicleLocation } from '../tracking/vehicle-location.entity';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id', type: 'int' })
  userId: number;

  @Column({ type: 'varchar', length: 180 })
  description: string;

  @Column({ type: 'varchar', length: 10, unique: true })
  plate: string;

  @Column({ name: 'vehicle_type', type: 'enum', enum: VehicleType })
  vehicleType: VehicleType;

  @Column({ type: 'varchar', length: 80, nullable: true })
  brand: string | null;

  @Column({ type: 'varchar', length: 80, nullable: true })
  model: string | null;

  @Column({ type: 'int', nullable: true })
  year: number | null;

  @Column({ type: 'varchar', length: 40, nullable: true })
  color: string | null;

  @Column({ name: 'document_number', type: 'varchar', length: 80, nullable: true })
  documentNumber: string | null;

  @Column({ name: 'tracker_code', type: 'varchar', length: 80, unique: true })
  trackerCode: string;

  @Column({ type: 'enum', enum: VehicleStatus, default: VehicleStatus.ATIVO })
  status: VehicleStatus;

  @Column({ name: 'last_latitude', type: 'decimal', precision: 10, scale: 7, nullable: true })
  lastLatitude: number | null;

  @Column({ name: 'last_longitude', type: 'decimal', precision: 10, scale: 7, nullable: true })
  lastLongitude: number | null;

  @Column({ name: 'last_speed', type: 'decimal', precision: 7, scale: 2, nullable: true })
  lastSpeed: number | null;

  @Column({ name: 'last_ignition', type: 'boolean', nullable: true })
  lastIgnition: boolean | null;

  @Column({ name: 'last_battery', type: 'int', nullable: true })
  lastBattery: number | null;

  @Column({ name: 'last_gps_signal', type: 'boolean', nullable: true })
  lastGpsSignal: boolean | null;

  @Column({ name: 'last_location_at', type: 'datetime', nullable: true })
  lastLocationAt: Date | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.vehicles, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => VehicleLocation, (location) => location.vehicle)
  locations: VehicleLocation[];
}
