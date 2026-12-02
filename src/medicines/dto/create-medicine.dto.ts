export class CreateMedicineDto {
  title: string;
  price: number;
  dosageMg: number;
  isPrescriptionRequired: boolean;
  expirationDate: Date;
  activeSubstances?: { name: string }[];
}
