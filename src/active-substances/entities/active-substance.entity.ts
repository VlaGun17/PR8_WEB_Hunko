import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from 'typeorm';
import { MedicineEntity } from '../../medicines/entities/medicine.entity';

@Entity('active_substances')
export class ActiveSubstanceEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @ManyToMany(() => MedicineEntity, (medicine) => medicine.activeSubstances)
  medicines: MedicineEntity[];
}
