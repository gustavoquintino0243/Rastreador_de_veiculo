import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Vehicle } from '../vehicles/vehicle.entity';

@Entity('vehicle_locations')
export class VehicleLocation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'vehicle_id', type: 'int' })
  vehicleId: number;

  @Column({ type: 'decimal', precision: 10, scale: 7 })
  latitude: number;

  @Column({ type: 'decimal', precision: 10, scale: 7 })
  longitude: number;

  @Column({ type: 'decimal', precision: 7, scale: 2, nullable: true })
  speed: number | null;

  @Column({ type: 'int', nullable: true })
  direction: number | null;

  @Column({ type: 'boolean' })
  ignition: boolean;

  @Column({ type: 'int', nullable: true })
  battery: number | null;

  @Column({ name: 'gps_signal', type: 'boolean' })
  gpsSignal: boolean;

  @Column({ name: 'located_at', type: 'datetime' })
  locatedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @ManyToOne(() => Vehicle, (vehicle) => vehicle.locations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vehicle_id' })
  vehicle: Vehicle;
}
