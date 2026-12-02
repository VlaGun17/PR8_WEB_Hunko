"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MedicineEntity = void 0;
const typeorm_1 = require("typeorm");
const active_substance_entity_1 = require("../../active-substances/entities/active-substance.entity");
const manufacturer_entity_1 = require("../../manufacturers/entities/manufacturer.entity");
let MedicineEntity = class MedicineEntity {
    id;
    title;
    price;
    dosageMg;
    isPrescriptionRequired;
    expirationDate;
    createdAt;
    updatedAt;
    manufacturer;
    activeSubstances;
};
exports.MedicineEntity = MedicineEntity;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], MedicineEntity.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 150 }),
    __metadata("design:type", String)
], MedicineEntity.prototype, "title", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", Number)
], MedicineEntity.prototype, "price", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'integer' }),
    __metadata("design:type", Number)
], MedicineEntity.prototype, "dosageMg", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'boolean' }),
    __metadata("design:type", Boolean)
], MedicineEntity.prototype, "isPrescriptionRequired", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'date' }),
    __metadata("design:type", Date)
], MedicineEntity.prototype, "expirationDate", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamp with time zone' }),
    __metadata("design:type", Date)
], MedicineEntity.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamp with time zone' }),
    __metadata("design:type", Date)
], MedicineEntity.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => manufacturer_entity_1.ManufacturerEntity, (manufacturer) => manufacturer.medicines, {
        onDelete: 'CASCADE',
    }),
    (0, typeorm_1.JoinColumn)({ name: 'manufacturer_id' }),
    __metadata("design:type", manufacturer_entity_1.ManufacturerEntity)
], MedicineEntity.prototype, "manufacturer", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => active_substance_entity_1.ActiveSubstanceEntity, (substance) => substance.medicines, {
        cascade: true,
    }),
    (0, typeorm_1.JoinTable)({
        name: 'medicine_active_substances',
        joinColumn: { name: 'medicine_id', referencedColumnName: 'id' },
        inverseJoinColumn: { name: 'active_substance_id', referencedColumnName: 'id' },
    }),
    __metadata("design:type", Array)
], MedicineEntity.prototype, "activeSubstances", void 0);
exports.MedicineEntity = MedicineEntity = __decorate([
    (0, typeorm_1.Entity)('medicines')
], MedicineEntity);
