#!/bin/bash
set -e

PROJECT_DIR="/var/www/site-promp"
LOG_DIR="${PROJECT_DIR}/logs"
LOG_FILE="${LOG_DIR}/blog-cron.log"

mkdir -p "${LOG_DIR}"
exec 9>"${LOG_DIR}/blog-cron.lock"
flock -n 9 || exit 0

echo "==================================================" >> "${LOG_FILE}"
echo "[$(date '+%Y-%m-%d %H:%M:%S')] 🚀 Iniciando execução agendada do Blog Promp..." >> "${LOG_FILE}"

cd "${PROJECT_DIR}"

# Garante PATH com Node.js e npm
export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:$PATH"

# Sincroniza a fila editorial e preserva commits locais ainda não enviados.
if git fetch origin master >> "${LOG_FILE}" 2>&1; then
    git rebase origin/master >> "${LOG_FILE}" 2>&1
else
    echo "GitHub indisponível; usando a fila editorial local." >> "${LOG_FILE}"
fi

# Executa o pipeline diário
if npm run blog >> "${LOG_FILE}" 2>&1; then
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ✅ Pipeline executado com sucesso." >> "${LOG_FILE}"
    
    # Sincroniza imagens estáticas para o diretório de build se existir
    if [ -d "${PROJECT_DIR}/.output/public/images" ]; then
        cp -r "${PROJECT_DIR}/public/images/"* "${PROJECT_DIR}/.output/public/images/" 2>/dev/null || true
    fi
    
    if [ -d "${PROJECT_DIR}/.output/public" ]; then
        cp "${PROJECT_DIR}/public/sitemap.xml" "${PROJECT_DIR}/.output/public/sitemap.xml"
    fi

    # Versiona o artigo, a capa e o sitemap.
    git add content/blog/ public/images/blog/ public/sitemap.xml
    if ! git diff --cached --quiet; then
        git commit -m "chore(blog): auto-publish daily article [$(date '+%Y-%m-%d')] [skip ci]" >> "${LOG_FILE}" 2>&1
    fi
    git push origin master >> "${LOG_FILE}" 2>&1
else
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] ⚠️ Falha durante execução do pipeline de blog." >> "${LOG_FILE}"
    exit 1
fi

echo "[$(date '+%Y-%m-%d %H:%M:%S')] 🏁 Concluído." >> "${LOG_FILE}"
echo "==================================================" >> "${LOG_FILE}"
