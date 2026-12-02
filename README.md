# Практична робота № 8

**Тема:** Моделювання зв'язків між сутностями та керування міграціями

**Варіант 5:** `MedicineEntity` (Аптека) · `ManufacturerEntity` (Фарм-компанія, 1:M) · `ActiveSubstanceEntity` (Діючі речовини, M:N) · `StorageConditionEntity` (Умови зберігання, 1:1)

## Мета роботи

- Опанувати принципи моделювання реляційних зв'язків між сутностями (One-to-One, One-to-Many / Many-to-One, Many-to-Many) в ORM TypeORM.
- Навчитися налаштовувати каскадні операції збереження та видалення (`cascade`, `onDelete`).
- Опанувати конфігурування TypeORM CLI та DataSource для версіонування схеми бази даних через міграції.
- Навчитися генерувати, застосовувати та відкочувати міграції (`migration:generate`, `migration:run`, `migration:revert`).
- Освоїти побудову комплексних вибірок даних за допомогою QueryBuilder з об'єднанням зв'язаних таблиць.
- Навчитися забезпечувати атомарність операцій збереження взаємопов'язаних сутностей засобами транзакцій (`DataSource.transaction`).

## Опис проєкту

Бекенд-сервіс аптеки на NestJS, розширений відносно практичної роботи № 7. Автоматична синхронізація схеми (`synchronize: true`) вимкнена, структура бази даних версіонується міграціями TypeORM CLI.

Виконано **рівні 1 і 2**.

| Рівень | Що реалізовано |
|---|---|
| 1. Базовий | `data-source.ts`, npm-скрипти міграцій, `synchronize: false`, зв'язок `Manufacturer 1:M Medicine`, міграція `CreateRelations`, отримання ліків із вкладеним виробником через `relations` |
| 2. Середній | Зв'язок `Medicine M:N ActiveSubstance` (`@ManyToMany` + `@JoinTable`, `cascade: true`), міграція `AddActiveSubstances`, відкат міграції, фільтрація через `createQueryBuilder` з `innerJoinAndSelect` |

### Модель даних

```
manufacturers 1 ────< medicines >────< active_substances
                                 (через medicine_active_substances)
```

- `manufacturers` — `id`, `name`
- `medicines` — `id`, `title`, `price`, `dosageMg`, `isPrescriptionRequired`, `expirationDate`, `createdAt`, `updatedAt`, `manufacturer_id` (FK, `ON DELETE CASCADE`)
- `active_substances` — `id`, `name`
- `medicine_active_substances` — `medicine_id`, `active_substance_id` (складений первинний ключ, обидва стовпці є зовнішніми ключами)

### Технології

Node.js 18+, NestJS 11, TypeORM, `@nestjs/typeorm`, `pg`, PostgreSQL 16, Docker Compose.

### Структура

```
src/
├── app.module.ts
├── main.ts
├── database/
│   ├── data-source.ts          # DataSource для TypeORM CLI
│   └── migrations/             # згенеровані міграції
├── manufacturers/entities/manufacturer.entity.ts
├── active-substances/entities/active-substance.entity.ts
└── medicines/
    ├── entities/medicine.entity.ts
    ├── dto/
    ├── medicines.controller.ts
    ├── medicines.service.ts
    └── medicines.module.ts
```

### API

| Метод | Шлях | Опис |
|---|---|---|
| `POST` | `/medicines` | Створити ліки (за потреби з новими діючими речовинами, `cascade`) |
| `GET` | `/medicines` | Усі ліки |
| `GET` | `/medicines?substance=Caffeine` | Ліки за назвою діючої речовини (QueryBuilder, `innerJoinAndSelect`) |
| `GET` | `/medicines/:id` | Ліки за id із вкладеним виробником |
| `PATCH` | `/medicines/:id` | Оновити ліки |
| `DELETE` | `/medicines/:id` | Видалити ліки |

## Інструкція запуску

1. Встановити залежності:

   ```bash
   npm install
   ```

2. Запустити PostgreSQL:

   ```bash
   docker compose up -d
   ```

3. За потреби створити файл `.env` (інакше використовуються значення за замовчуванням):

   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USER=nest_user
   DB_PASSWORD=nest_password
   DB_NAME=store_db
   ```

4. Зібрати проєкт. Це обов'язково перед роботою з міграціями, бо `data-source.ts` читає сутності та міграції з `dist/`:

   ```bash
   npm run build
   ```

5. Згенерувати міграції та зібрати проєкт повторно:

   ```bash
   npm run migration:generate -- src/database/migrations/CreateRelations
   npm run build
   ```

   Після додавання `ActiveSubstanceEntity` аналогічно:

   ```bash
   npm run migration:generate -- src/database/migrations/AddActiveSubstances
   npm run build
   ```

6. Застосувати міграції:

   ```bash
   npm run migration:run
   ```

7. Відкотити останню міграцію та накатати знову:

   ```bash
   npm run migration:revert
   npm run migration:run
   ```

8. Запустити сервер (порт `3001`):

   ```bash
   npm run start
   ```

### Тестові дані та перевірка

Підключитися до БД в інтерактивному режимі (у PowerShell так уникаємо проблем з екрануванням лапок):

```bash
docker exec -it nest_store_db psql -U nest_user -d store_db
```

```sql
INSERT INTO manufacturers (id, name)
VALUES ('11a4d8c2-3b10-4e2a-89a1-55c82910fa21', 'Farmak');

INSERT INTO medicines (id, title, price, "dosageMg", "isPrescriptionRequired", "expirationDate", manufacturer_id)
VALUES ('e4b1a37c-501b-4f4d-a2f2-c9a174092b61', 'Парацетамол', 45.50, 500, false, '2027-12-31', '11a4d8c2-3b10-4e2a-89a1-55c82910fa21');
```

Запит ліків із вкладеним виробником:

```bash
curl http://localhost:3001/medicines/e4b1a37c-501b-4f4d-a2f2-c9a174092b61
```

Створення ліків із діючими речовинами (`cascade`) та фільтрація через QueryBuilder:

```http
POST http://localhost:3001/medicines
Content-Type: application/json

{
  "title": "Аспірин",
  "price": 60,
  "dosageMg": 500,
  "isPrescriptionRequired": false,
  "expirationDate": "2027-12-31",
  "activeSubstances": [{ "name": "Acetylsalicylic acid" }, { "name": "Caffeine" }]
}

GET http://localhost:3001/medicines?substance=Caffeine
```

Перевірка стану БД:

```bash
docker exec -it nest_store_db psql -U nest_user -d store_db -c "\dt"
```

## Скриншоти роботи програми

### Рівень 1

**Відповідь API з вкладеним об'єктом `manufacturer`** (`GET /medicines/:id`):

![GET /medicines/:id з вкладеним виробником](docs/screenshots/01-get-medicine-nested.png)

**Сутність `ManufacturerEntity`** (`@OneToMany`):

![ManufacturerEntity](docs/screenshots/05-manufacturer-entity.png)

**Зв'язки в `MedicineEntity`** (`@ManyToOne` з `onDelete: 'CASCADE'` та `@ManyToMany` з `cascade: true`):

![Зв'язки в MedicineEntity](docs/screenshots/06-medicine-entity-relations.png)

**Метод сервісу `findOne` із завантаженням зв'язку через `relations`:**

![findOne з relations](docs/screenshots/08-service-find-one.png)

**Застосування міграції `CreateRelations`** (створення таблиць `medicines`, `manufacturers` та зовнішнього ключа з `ON DELETE CASCADE`):

![migration:run CreateRelations](docs/screenshots/02-migration-run-create-relations.png)

### Рівень 2

**Сутність `ActiveSubstanceEntity`** (`@ManyToMany`):

![ActiveSubstanceEntity](docs/screenshots/07-active-substance-entity.png)

**Метод `findBySubstance` через `createQueryBuilder`** (`innerJoinAndSelect` та параметризований `where`):

![findBySubstance через QueryBuilder](docs/screenshots/09-service-query-builder.png)

**Застосування міграції `AddActiveSubstances`** (таблиці `active_substances`, `medicine_active_substances`, індекси та зовнішні ключі):

![migration:run AddActiveSubstances](docs/screenshots/03-migration-run-add-active-substances.png)

**Відкат міграції** (`migration:revert`). У `\dt` до відкату 5 таблиць, після відкату — 3 (зникли `active_substances` та `medicine_active_substances`):

![migration:revert та стан БД](docs/screenshots/04-migration-revert.png)

## Висновок

У роботі налаштовано версіонування схеми бази даних через міграції TypeORM CLI замість `synchronize: true`, реалізовано зв'язки One-to-Many / Many-to-One та Many-to-Many з каскадними операціями, виконано генерацію, застосування та відкат міграцій, а також побудовано вибірку з фільтрацією за зв'язаною сутністю через QueryBuilder.
