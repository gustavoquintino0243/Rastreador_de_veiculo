#!/usr/bin/env bash
set -euo pipefail

cd backend
npm install

cd ../frontend
npm install

echo "Dependencias instaladas com sucesso em backend e frontend."
