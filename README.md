# Sistema de Rastreamento de Veiculos em Tempo Real

Projeto fullstack completo com NestJS + TypeScript + MySQL (sem Prisma) no backend e React + Vite + Tailwind + Leaflet no frontend.

## Estrutura

- `backend/`: API NestJS com JWT, CRUD, dashboard, tracking e WebSocket.
- `backend/migrations/`: migrations SQL manuais.
- `frontend/`: app React com login, dashboard, usuarios, veiculos e mapa em tempo real.
- `seeds/`: arquivos de seed auxiliares.
- `docs/`: documentacao de banco, seeds e execucao.
- `scripts/`: scripts shell para instalar, subir e preparar ambiente.

## Backend - funcionalidades

- Autenticacao JWT com refresh token:
  - `POST /auth/login`
  - `POST /auth/refresh`
  - `POST /auth/logout`
- CRUD de usuarios (ADMIN):
  - `GET /users`
  - `GET /users/:id`
  - `POST /users`
  - `PUT /users/:id`
  - `DELETE /users/:id`
- CRUD de veiculos:
  - `ADMIN`: CRUD completo
  - `CLIENTE`: leitura apenas dos proprios veiculos
- Tracking:
  - `POST /tracking/location`
  - `GET /tracking/vehicles`
  - `GET /tracking/vehicles/:id/history`
  - `GET /tracking/vehicles/:id/last-location`
- Dashboard por perfil:
  - `GET /dashboard`
- WebSocket (namespace `/tracking`) com evento:
  - `vehicle:location:update`

## Frontend - funcionalidades

- Login com JWT.
- Layout profissional responsivo com Sidebar + Header.
- Dashboard com cards por perfil.
- Tela de usuarios com filtros + CRUD (ADMIN).
- Tela de veiculos com filtros + CRUD (ADMIN) e leitura para CLIENTE.
- Mapa em tempo real com Leaflet/OpenStreetMap, busca por placa, lista lateral e popup de dados do veiculo.
- Atualizacao em tempo real via WebSocket.

## Variaveis de ambiente

### Backend (`backend/.env`)

```env
PORT=3000
DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_USER=root
DATABASE_PASSWORD=root
DATABASE_NAME=vehicle_tracking
JWT_SECRET=super_secret_key
JWT_EXPIRES_IN=1d
REFRESH_TOKEN_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

## Setup rapido

1. Instale dependencias:

```bash
./scripts/install-dependencies.sh
```

2. Execute migrations:

```bash
./scripts/run-migrations.sh
```

3. Execute seeds:

```bash
./scripts/run-seeds.sh
```

4. Inicie backend e frontend em terminais separados:

```bash
./scripts/run-backend-dev.sh
./scripts/run-frontend-dev.sh
```

## Credenciais admin

- Email: `admin@sistema.com`
- Senha: `admin123`

## Documentacao complementar

- `docs/01-mysql-setup.md`
- `docs/02-seeders.md`
- `docs/03-execucao-projeto.md`
- `docs/04-rastreamento-tempo-real-arapongas.md`
