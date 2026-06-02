# Execucao do Projeto

## Instalar dependencias

```bash
./scripts/install-dependencies.sh
```

## Backend (NestJS)

```bash
./scripts/run-backend-dev.sh
```

Backend roda em: `http://localhost:3000`

## Frontend (React + Vite)

```bash
./scripts/run-frontend-dev.sh
```

Frontend roda em: `http://localhost:5173`

## Envio de localizacao em tempo real

Endpoint:

```http
POST /tracking/location
```

Payload exemplo em: `seeds/tracking-location-sample.json`

Evento WebSocket emitido:

- `vehicle:location:update`

## Simulador de localizacao em tempo real (veiculos cadastrados)

Com o backend rodando, execute em outro terminal:

```bash
./scripts/run-tracking-realtime.sh
```

Documentacao detalhada:

- `docs/04-rastreamento-tempo-real-arapongas.md`

Usuário administrador criado: admin@sistema.com / admin123
Usuário demo criado: cliente@sistema.com / cliente123
Veículo demo: BRA2E19
