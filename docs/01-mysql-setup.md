# MySQL Setup

## 1) Criar banco

```sql
CREATE DATABASE vehicle_tracking CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 2) Configurar backend/.env

Use os valores:

```env
PORT=3000
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=root
DATABASE_NAME=vehicle_tracking
RACKING_API_URL=http://localhost:3000
TRACKING_SIM_INTERVAL_MS=2000
JWT_SECRET=super_secret_key
JWT_EXPIRES_IN=1d
REFRESH_TOKEN_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

## 3) Rodar migrations

Opcao A (script):

```bash
./scripts/run-migrations.sh
```

Opcao B (manual):

```bash
mysql -u root -proot vehicle_tracking < backend/migrations/001_create_users_table.sql
mysql -u root -proot vehicle_tracking < backend/migrations/002_create_vehicles_table.sql
mysql -u root -proot vehicle_tracking < backend/migrations/003_create_vehicle_locations_table.sql
mysql -u root -proot vehicle_tracking < backend/migrations/004_create_refresh_tokens_table.sql
```
