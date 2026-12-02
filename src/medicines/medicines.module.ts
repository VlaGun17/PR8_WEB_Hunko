import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MedicineEntity } from './entities/medicine.entity';
import { ManufacturerEntity } from '../manufacturers/entities/manufacturer.entity';
import { ActiveSubstanceEntity } from '../active-substances/entities/active-substance.entity';
import { MedicinesService } from './medicines.service';
import { MedicinesController } from './medicines.controller';

@Module({
  imports: [TypeOrmModule.forFeature([MedicineEntity, ManufacturerEntity, ActiveSubstanceEntity])],
  providers: [MedicinesService],
  controllers: [MedicinesController],
})
export class MedicinesModule {}
