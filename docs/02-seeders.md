# Seeders

## Admin obrigatorio

Usuario admin criado/atualizado por seed:

- Email: `admin@sistema.com`
- Senha: `admin123`
- Role: `ADMIN`

Comando:

```bash
cd backend
npm run seed:admin
```

## Seed demo (cliente + veiculo)

- Cliente: `cliente@sistema.com`
- Senha: `cliente123`
- Veiculo: `BRA2E19`
- Tracker: `IMEI-DEMO-0001`

Comando:

```bash
cd backend
npm run seed:demo
```

## Rodar todos os seeds

```bash
./scripts/run-seeds.sh
```

## Seed SQL adicional de posicao

Arquivo: `seeds/001_seed_initial_tracking.sql`

```bash
mysql -u root -proot vehicle_tracking < seeds/001_seed_initial_tracking.sql
```
