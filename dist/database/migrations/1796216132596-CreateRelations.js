"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateRelations1796216132596 = void 0;
class CreateRelations1796216132596 {
    name = 'CreateRelations1796216132596';
    async up(queryRunner) {
        await queryRunner.query(`CREATE TABLE "medicines" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "title" character varying(150) NOT NULL, "price" numeric(10,2) NOT NULL, "dosageMg" integer NOT NULL, "isPrescriptionRequired" boolean NOT NULL, "expirationDate" date NOT NULL, "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "manufacturer_id" uuid, CONSTRAINT "PK_77b93851766f7ab93f71f44b18b" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "manufacturers" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying(150) NOT NULL, CONSTRAINT "PK_138520de32c379a48e703441975" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "medicines" ADD CONSTRAINT "FK_00e4d4f4e66cf8b6ac6ada8dec6" FOREIGN KEY ("manufacturer_id") REFERENCES "manufacturers"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }
    async down(queryRunner) {
        await queryRunner.query(`ALTER TABLE "medicines" DROP CONSTRAINT "FK_00e4d4f4e66cf8b6ac6ada8dec6"`);
        await queryRunner.query(`DROP TABLE "manufacturers"`);
        await queryRunner.query(`DROP TABLE "medicines"`);
    }
}
exports.CreateRelations1796216132596 = CreateRelations1796216132596;
