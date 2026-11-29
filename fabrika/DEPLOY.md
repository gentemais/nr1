# Publicar o site da Fabrika na VPS

O site é estático (HTML, CSS, JS e imagens). Não precisa de banco de dados, PHP ou Node.
Este passo a passo considera uma VPS com Ubuntu e Nginx. Troque `IP_DA_VPS` pelo IP real.

## Atalho: script automático

Na VPS, como root, rode `bash instalar.sh` (arquivo `deploy/instalar.sh`). Ele faz os passos 1 a 3.
Depois de apontar o DNS (passo 4), rode `bash instalar.sh https` para o passo 5.

## 1. Preparar a VPS (uma vez só)

```bash
ssh root@IP_DA_VPS
apt update && apt install -y nginx certbot python3-certbot-nginx git
mkdir -p /var/www/fabrika
```

## 2. Enviar os arquivos

Opção A, pelo Git (recomendada, facilita atualizar depois):

```bash
cd /opt
git clone -b claude/awesome-euler-chnuzo https://github.com/gentemais/nr1.git fabrika-repo
rsync -a --delete --exclude 'deploy' --exclude '*.md' /opt/fabrika-repo/fabrika/ /var/www/fabrika/
```

Se o repositório for privado, o `git clone` vai pedir login: use um token do GitHub ou uma chave de deploy.

Opção B, do seu computador (pasta `fabrika` baixada do GitHub):

```bash
rsync -av --delete --exclude 'deploy' --exclude '*.md' fabrika/ root@IP_DA_VPS:/var/www/fabrika/
```

## 3. Configurar o Nginx

```bash
cp /opt/fabrika-repo/fabrika/deploy/nginx-fabrika.conf /etc/nginx/sites-available/fabrika
ln -s /etc/nginx/sites-available/fabrika /etc/nginx/sites-enabled/fabrika
nginx -t && systemctl reload nginx
```

Teste antes de mexer no DNS: abra `http://IP_DA_VPS` no navegador.
Se aparecer a página padrão do Nginx, remova `/etc/nginx/sites-enabled/default` e recarregue.

## 4. Apontar o domínio para a VPS

Hoje o domínio aponta para o Wix. No painel onde o DNS de `fabrikaproducoeseeventos.com.br` é gerenciado
(Registro.br, Wix ou outro):

1. **Antes de tudo, anote os registros MX, TXT (SPF/DKIM) e CNAME de e-mail.** Se o e-mail
   `contato@fabrikaproducoeseeventos.com.br` estiver no mesmo DNS, ele não pode parar.
2. Troque o registro **A** de `@` para `IP_DA_VPS`.
3. Troque `www` para um registro **A** com `IP_DA_VPS` (ou CNAME para `fabrikaproducoeseeventos.com.br`).
4. Apague os registros A/CNAME que apontam para o Wix (só os do site, não os de e-mail).
5. Se o DNS estiver no Wix e você for cancelar o plano, mova antes o DNS para o Registro.br
   e recrie lá todos os registros de e-mail.

A propagação leva de alguns minutos a 24 horas. Para conferir:

```bash
dig +short www.fabrikaproducoeseeventos.com.br
```

## 5. Ativar o HTTPS (cadeado)

Só depois que o domínio já responde com o IP da VPS:

```bash
certbot --nginx -d fabrikaproducoeseeventos.com.br -d www.fabrikaproducoeseeventos.com.br
```

O certbot renova o certificado sozinho.

## 6. Atualizar o site depois

```bash
cd /opt/fabrika-repo && git pull
rsync -a --delete --exclude 'deploy' --exclude '*.md' /opt/fabrika-repo/fabrika/ /var/www/fabrika/
```

## Já preparado no site

- Endereço oficial (`canonical` e `og:url`) apontando para `https://www.fabrikaproducoeseeventos.com.br/`.
- Redirecionamentos no Nginx dos endereços antigos do Wix (`/sobre`, `/cases`, `/produções`, `/contato`)
  para as seções novas, para não perder links e buscas do Google.
