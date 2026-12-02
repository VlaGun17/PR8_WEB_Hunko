import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { ActiveSubstanceEntity } from '../../active-substances/entities/active-substance.entity';
import { ManufacturerEntity } from '../../manufacturers/entities/manufacturer.entity';

@Entity('medicines')
export class MedicineEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  title: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'integer' })
  dosageMg: number;

  @Column({ type: 'boolean' })
  isPrescriptionRequired: boolean;

  @Column({ type: 'date' })
  expirationDate: Date;

  @CreateDateColumn({ type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp with time zone' })
  updatedAt: Date;

  @ManyToOne(() => ManufacturerEntity, (manufacturer) => manufacturer.medicines, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'manufacturer_id' })
  manufacturer: ManufacturerEntity;

  @ManyToMany(() => ActiveSubstanceEntity, (substance) => substance.medicines, {
    cascade: true,
  })
  @JoinTable({
    name: 'medicine_active_substances',
    joinColumn: { name: 'medicine_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'active_substance_id', referencedColumnName: 'id' },
  })
  activeSubstances: ActiveSubstanceEntity[];
}
