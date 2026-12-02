import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { MedicineEntity } from '../../medicines/entities/medicine.entity';

@Entity('manufacturers')
export class ManufacturerEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @OneToMany(() => MedicineEntity, (medicine) => medicine.manufacturer)
  medicines: MedicineEntity[];
}
