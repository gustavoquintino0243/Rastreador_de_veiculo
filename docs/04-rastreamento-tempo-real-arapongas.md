# Script de Rastreamento em Tempo Real (Arapongas/PR)

Este projeto agora possui um simulador que envia localizacao em tempo real para os **veiculos cadastrados**.

O script:
- busca veiculos ativos no banco (`vehicles.status = 'ATIVO'`) com `tracker_code`;
- gera movimentacao continua em uma rota urbana na regiao de **Arapongas/PR**;
- envia atualizacoes para `POST /tracking/location`;
- dispara os eventos WebSocket para atualizar o mapa em tempo real;
- ao encerrar o script (`Ctrl + C`), envia uma ultima atualizacao com veiculo em estado **offline**.

## Arquivo do simulador

- `backend/scripts/realtime-tracking-simulator.ts`

## Como executar

Com backend ligado, rode em outro terminal:

```bash
./scripts/run-tracking-realtime.sh
```

Ou direto no backend:

```bash
cd backend
npm run tracking:simulate
```

## Variaveis opcionais

Voce pode configurar:

- `TRACKING_API_URL`: URL da API (padrao: `http://localhost:${PORT}`)
- `TRACKING_SIM_INTERVAL_MS`: intervalo entre envios em milissegundos (padrao: `2000`)

Exemplo:

```bash
TRACKING_API_URL=http://localhost:3000 TRACKING_SIM_INTERVAL_MS=2000 ./scripts/run-tracking-realtime.sh
```

## Resultado esperado

- O endpoint `/tracking/location` recebe dados continuamente.
- O mapa em `/map` atualiza os marcadores automaticamente via WebSocket.
- Enquanto o script roda, o veiculo fica online e com deslocamento continuo.
- Ao parar o script, o veiculo passa para offline (ignicao desligada, GPS sem sinal e velocidade 0).
- Sem veiculo selecionado, o centro padrao do mapa fica em **Arapongas/PR**.
