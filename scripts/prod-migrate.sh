#!/usr/bin/env bash
set -euo pipefail

# scripts/prod-migrate.sh
# Script seguro para executar migrações em produção (Render etc.).
# - Faz backup opcional com pg_dump (se presente)
# - Executa `npx prisma migrate deploy` e `npx prisma generate`
# - Opcional: reinicia o serviço via API do Render quando as variáveis forem fornecidas

usage() {
  cat <<EOF
Uso:
  DATABASE_URL="postgres://user:pass@host:port/db" \ 
    PG_DUMP=1 \
    RENDER_SERVICE_ID=svc_XXXXX RENDER_API_KEY=key_XXXXX \
    $0

Variáveis de ambiente:
  DATABASE_URL        URL do banco (obrigatório)
  PG_DUMP             se definido (qualquer valor), tenta fazer backup com pg_dump
  BACKUP_PATH         caminho do backup (default: /tmp)
  RENDER_SERVICE_ID   opcional, para reiniciar o serviço pela API do Render
  RENDER_API_KEY      chave de API do Render (quando usar RENDER_SERVICE_ID)
EOF
}

if [ "${1:-}" = "-h" ] || [ "${1:-}" = "--help" ]; then
  usage
  exit 0
fi

if [ -z "${DATABASE_URL:-}" ]; then
  echo "ERRO: DATABASE_URL não definida"
  usage
  exit 2
fi

BACKUP_PATH=${BACKUP_PATH:-/tmp}

echo "[prod-migrate] Iniciando migração em $(date -u +%FT%TZ)"

if [ -n "${PG_DUMP:-}" ] || command -v pg_dump >/dev/null 2>&1; then
  if command -v pg_dump >/dev/null 2>&1; then
    BACKUP_FILE="$BACKUP_PATH/kanban_backup_$(date +%F_%H%M%S).dump"
    echo "[prod-migrate] Executando pg_dump em $BACKUP_FILE"
    # usa PG* variáveis se estiverem definidas, senão extrai de DATABASE_URL
    if command -v pg_dump >/dev/null 2>&1; then
      # tenta usar DATABASE_URL diretamente se pg_dump suporta
      if pg_dump "$DATABASE_URL" -Fc -f "$BACKUP_FILE" 2>/dev/null; then
        echo "[prod-migrate] Backup concluído: $BACKUP_FILE"
      else
        echo "[prod-migrate] pg_dump falhou — verifique credenciais e host"
      fi
    fi
  else
    echo "[prod-migrate] pg_dump não disponível — pulando backup"
  fi
fi

echo "[prod-migrate] Gerando cliente Prisma"
npx prisma generate

echo "[prod-migrate] Aplicando migrações"
# roda a migrate contra DATABASE_URL
DATABASE_URL="$DATABASE_URL" npx prisma migrate deploy

echo "[prod-migrate] Migrações aplicadas com sucesso"

if [ -n "${RENDER_SERVICE_ID:-}" ] && [ -n "${RENDER_API_KEY:-}" ]; then
  echo "[prod-migrate] Solicitando reinício do serviço Render ($RENDER_SERVICE_ID)"
  curl -sS -X POST \
    -H "Authorization: Bearer $RENDER_API_KEY" \
    -H "Content-Type: application/json" \
    "https://api.render.com/v1/services/$RENDER_SERVICE_ID/deploys" \
    -d '{"clearCache":false}' || echo "[prod-migrate] Falha ao chamar API do Render"
  echo "[prod-migrate] Deploy solicitado (check dashboard do Render)"
else
  echo "[prod-migrate] Não foi solicitado reinício automático do serviço (nenhuma variável RENDER_SERVICE_ID/RENDER_API_KEY)"
  echo "[prod-migrate] Após as migrações, disparar um redeploy/restart do serviço no Render"
fi

echo "[prod-migrate] Fim: $(date -u +%FT%TZ)"
