Oi, Bruno! Tudo bem?

Preciso da sua ajuda para publicar o novo site da Fabrika na nossa VPS e trocar o domínio fabrikaproducoeseeventos.com.br (hoje no Wix) para ele.

O site é estático (HTML, CSS, JS e imagens), sem banco de dados, PHP ou Node. Está no GitHub:
- Repositório: https://github.com/gentemais/nr1
- Branch: claude/awesome-euler-chnuzo
- Pasta do site: fabrika/
- Guia completo: fabrika/DEPLOY.md
- Script de instalação: fabrika/deploy/instalar.sh (Ubuntu/Debian + Nginx)
- Configuração do Nginx: fabrika/deploy/nginx-fabrika.conf

PASSO 1 · Instalar na VPS (como root)

git clone -b claude/awesome-euler-chnuzo https://github.com/gentemais/nr1.git /opt/fabrika-repo
bash /opt/fabrika-repo/fabrika/deploy/instalar.sh

O script instala Nginx, Certbot, Git e Rsync, copia o site para /var/www/fabrika, ativa o server block do domínio (remove o default do Nginx) e mostra o IP para teste.
Se o repositório for privado, use um token do GitHub no clone ou me peça acesso.
Se a VPS já tiver outros sites no Nginx, revise o script antes: ele apaga /etc/nginx/sites-enabled/default.

PASSO 2 · Testar
Abrir http://IP_DA_VPS no navegador e conferir o site.

PASSO 3 · DNS (no painel onde o domínio está: Wix ou Registro.br)
1. Antes de mudar, anotar/manter os registros de e-mail (MX, TXT de SPF/DKIM e CNAMEs de e-mail). O e-mail contato@fabrikaproducoeseeventos.com.br não pode parar.
2. Registro A de @ para o IP da VPS.
3. Registro A de www para o IP da VPS (ou CNAME para o domínio raiz).
4. Remover apenas os registros que apontam o site para o Wix.
5. Se o DNS estiver no Wix e o plano for cancelado, migrar antes o DNS para o Registro.br com todos os registros de e-mail.

Conferir a propagação:
dig +short www.fabrikaproducoeseeventos.com.br

PASSO 4 · HTTPS (depois que o domínio já responder pela VPS)

bash /opt/fabrika-repo/fabrika/deploy/instalar.sh https

PARA ATUALIZAR O SITE DEPOIS

cd /opt/fabrika-repo && git pull && rsync -a --delete --exclude 'deploy' --exclude '*.md' fabrika/ /var/www/fabrika/

Observações
- O endereço oficial do site é https://www.fabrikaproducoeseeventos.com.br (o Nginx redireciona o domínio sem www para o com www).
- Os endereços antigos do Wix (/sobre, /cases, /produções, /contato) já redirecionam para as seções novas.
- O formulário de contato não usa servidor: ele abre o WhatsApp da Fabrika com a mensagem pronta.

Qualquer dúvida, me chama. Obrigada!
