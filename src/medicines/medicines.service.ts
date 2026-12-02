import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicineEntity } from './entities/medicine.entity';
import { CreateMedicineDto } from './dto/create-medicine.dto';
import { UpdateMedicineDto } from './dto/update-medicine.dto';

@Injectable()
export class MedicinesService {
  constructor(
    @InjectRepository(MedicineEntity)
    private readonly medicineRepo: Repository<MedicineEntity>,
  ) {}

  async create(dto: CreateMedicineDto): Promise<MedicineEntity> {
    const medicine = this.medicineRepo.create(dto);
    return await this.medicineRepo.save(medicine);
  }

  async findAll(): Promise<MedicineEntity[]> {
    return await this.medicineRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findBySubstance(substance: string): Promise<MedicineEntity[]> {
    return await this.medicineRepo
      .createQueryBuilder('medicine')
      .innerJoinAndSelect('medicine.activeSubstances', 'substance')
      .where('substance.name = :substance', { substance })
      .getMany();
  }

  async findOne(id: string): Promise<MedicineEntity> {
    const medicine = await this.medicineRepo.findOne({
      where: { id },
      relations: { manufacturer: true },
    });
    if (!medicine) {
      throw new NotFoundException(`Сутність з ID ${id} не знайдена`);
    }
    return medicine;
  }

  async update(id: string, dto: UpdateMedicineDto): Promise<MedicineEntity> {
    const medicine = await this.findOne(id);
    Object.assign(medicine, dto);
    return await this.medicineRepo.save(medicine);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.medicineRepo.delete(id);
  }
}
