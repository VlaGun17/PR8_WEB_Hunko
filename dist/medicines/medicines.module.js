"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MedicinesModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const medicine_entity_1 = require("./entities/medicine.entity");
const manufacturer_entity_1 = require("../manufacturers/entities/manufacturer.entity");
const active_substance_entity_1 = require("../active-substances/entities/active-substance.entity");
const medicines_service_1 = require("./medicines.service");
const medicines_controller_1 = require("./medicines.controller");
let MedicinesModule = class MedicinesModule {
};
exports.MedicinesModule = MedicinesModule;
exports.MedicinesModule = MedicinesModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([medicine_entity_1.MedicineEntity, manufacturer_entity_1.ManufacturerEntity, active_substance_entity_1.ActiveSubstanceEntity])],
        providers: [medicines_service_1.MedicinesService],
        controllers: [medicines_controller_1.MedicinesController],
    })
], MedicinesModule);
