#!/bin/sh
set -e

echo "Aguardando o banco de dados..."
python - <<'PY'
import os
import time

import psycopg2

url = os.environ.get("DATABASE_URL", "")
for attempt in range(1, 31):
    try:
        psycopg2.connect(url).close()
        print("Banco disponível.")
        break
    except Exception as exc:
        print(f"  tentativa {attempt}/30: {exc}")
        time.sleep(2)
else:
    raise SystemExit("Banco de dados indisponível após várias tentativas.")
PY

if [ -d "migrations" ]; then
    echo "Aplicando migrations..."
    flask db upgrade
else
    echo "Sem migrations — criando tabelas via create_all()..."
    python - <<'PY'
from app import create_app
from app.extensions import db

app = create_app()
with app.app_context():
    db.create_all()
PY
fi

echo "Executando seed (idempotente)..."
python - <<'PY'
from app import create_app
from app.seed import run_seed

run_seed(create_app())
PY

exec "$@"
