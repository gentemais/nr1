#!/usr/bin/env bash
# Instala o site da Fabrika numa VPS Ubuntu/Debian com Nginx.
# Uso (na VPS, como root):  bash instalar.sh
# Para ativar o HTTPS depois que o DNS apontar para a VPS:  bash instalar.sh https
set -euo pipefail

REPO="https://github.com/gentemais/nr1.git"
BRANCH="claude/awesome-euler-chnuzo"
SRC="/opt/fabrika-repo"
WEB="/var/www/fabrika"
DOM="fabrikaproducoeseeventos.com.br"

if [ "${1:-}" = "https" ]; then
  certbot --nginx -d "$DOM" -d "www.$DOM"
  echo "HTTPS ativo: https://www.$DOM"
  exit 0
fi

echo "1/4 Instalando Nginx, Certbot, Git e Rsync..."
apt-get update -y
apt-get install -y nginx certbot python3-certbot-nginx git rsync

echo "2/4 Baixando o site..."
if [ -d "$SRC/.git" ]; then
  git -C "$SRC" fetch origin "$BRANCH" && git -C "$SRC" checkout -q "$BRANCH" && git -C "$SRC" pull -q origin "$BRANCH"
else
  git clone -b "$BRANCH" "$REPO" "$SRC"
fi

echo "3/4 Publicando em $WEB..."
mkdir -p "$WEB"
rsync -a --delete --exclude 'deploy' --exclude '*.md' "$SRC/fabrika/" "$WEB/"
chown -R www-data:www-data "$WEB"

echo "4/4 Configurando o Nginx..."
cp "$SRC/fabrika/deploy/nginx-fabrika.conf" /etc/nginx/sites-available/fabrika
ln -sf /etc/nginx/sites-available/fabrika /etc/nginx/sites-enabled/fabrika
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

IP=$(curl -s -4 ifconfig.me || hostname -I | awk '{print $1}')
echo
echo "Pronto. Teste no navegador: http://$IP"
echo "Depois aponte o DNS (registros A de @ e www) para $IP e rode:  bash instalar.sh https"
