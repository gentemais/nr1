# Publicação das páginas do Grupo Gente Mais

Cole este arquivo inteiro no Codex, junto com a pasta descompactada.

## O que tem no pacote
| Pasta | Vai para | Situação hoje |
|---|---|---|
| `eadcorp/` | https://eadcorp.com.br e https://www.eadcorp.com.br | Já existe uma versão no ar. Esta substitui (login em destaque no menu e no topo). |
| `nrcursosonline/` | https://www.nrcursosonline.com.br | Domínio ainda aponta para o site antigo (eadSimples). |
| `educana/` | https://www.educana.com.br | Domínio ainda aponta para o site antigo (eadSimples). |
| `gentemaisdigital/` | https://www.gentemaisdigital.com.br | Domínio ainda aponta para o site antigo (eadSimples). |
| `academiamuitoalemdecinderelas/` | https://www.academiamuitoalemdecinderelas.com | Domínio ainda aponta para o site antigo (eadSimples). |
| `congerhi/` | Página de vendas do CONGERHI Digital (edições gravadas + passaporte 2027) | Endereço a definir com a Tati. Não substitui o site do evento (www.congerhi.com.br). |

Cada pasta é um site estático: um `index.html` e, quando há, a pasta `img/`.
As imagens usam caminho relativo (`img/...`). Nada precisa ser compilado.

## Regras para o Codex
- Antes de qualquer mudança, mostre o que vai fazer e espere o meu ok.
- Faça backup do que for substituir (copie a pasta atual com data no nome).
- Não reinicie serviços sem avisar. Para o nginx, use `nginx -t` antes de `systemctl reload nginx`.
- As academias (`*.eadcorp.com.br`, por exemplo zilor.eadcorp.com.br) NÃO podem ser afetadas:
  cada uma deve continuar abrindo a própria tela de entrada.

## Etapa 1: atualizar a home da EADCorp
1. Conecte na VPS e descubra de onde sai hoje a home de eadcorp.com.br
   (configuração do nginx ou rota da aplicação que serve a página atual).
2. Faça backup da versão atual.
3. Substitua pelo conteúdo da pasta `eadcorp/` (index.html + img/).
4. Confira:
   - https://eadcorp.com.br e https://www.eadcorp.com.br mostram a página nova
     (título: "EADCorp | Universidade corporativa com a sua marca"), com o botão "Entrar" no menu;
   - https://eadcorp.com.br/entrar e https://eadcorp.com.br/privacidade continuam funcionando;
   - https://zilor.eadcorp.com.br, https://santaadelia.eadcorp.com.br e
     https://nrcursosonline.eadcorp.com.br continuam abrindo a tela de cada academia.

## Etapa 2: landing pages das plataformas de cursos (uma de cada vez)
ATENÇÃO: só vire o domínio depois de eu confirmar para onde vão os alunos que ainda
usam o site antigo da eadSimples (login e área do aluno).

Para cada domínio:
1. Crie uma pasta no servidor, por exemplo `/var/www/<dominio>/`, e copie o conteúdo da pasta correspondente.
2. Crie o bloco do nginx para `<dominio>` e `www.<dominio>`, servindo essa pasta (index.html).
3. Me diga qual registro DNS precisa ser alterado (A/CNAME para o IP da VPS) e onde.
   Eu faço a troca no registro do domínio.
4. Depois que o DNS propagar, gere o certificado HTTPS (por exemplo com certbot) e confira a página no ar.
5. Confira no celular que a barra de compra fixa aparece e que os botões abrem.

## Etapa 3: CONGERHI Digital
- A academia do CONGERHI na EADCorp deve ser criada pela Tati no painel da plataforma
  (sugestão de endereço: congerhi.eadcorp.com.br). Logos em `congerhi/img/` (logo.png escuro, logo-branco.png).
- A página `congerhi/` NÃO deve substituir www.congerhi.com.br, que é o site do evento.
  Pergunte à Tati o endereço (por exemplo digital.congerhi.com.br) antes de publicar.
- Os links "Área do aluno" apontam para https://congerhi.eadcorp.com.br/entrar; confirme que esse endereço existe.

## Antes de patrocinar (anúncios)
- Pixel: cada `index.html` tem o comentário `<!-- PIXEL: cole aqui ... -->` no `<head>`.
  Cole ali o código do Meta Pixel e do Google Ads/Analytics.
  Se fizer isso, a política de privacidade precisa ser atualizada (hoje diz que não há cookies de terceiros).
- Botões de compra: hoje abrem o WhatsApp com o nome do curso. Quando os cursos estiverem
  publicados na EADCorp, troque pelo link de cada produto:
  - `nrcursosonline/index.html`: no script do final, preencha `LINKS["Tipo|NR|Nome"] = "url"`
    (exemplo: `LINKS["Formação|35|Trabalho em Altura"] = "https://..."`).
  - Demais páginas: no script do final, em `OFFERS`, acrescente `"link": "url"` em cada curso.

## Pendências que dependem da Tati
- Preços das ofertas do IMAC (a página mostra "Consulte o valor").
- Diferença de preço do mesmo curso de NR entre NR Cursos Online, Educana e Gente Mais Digital.
- Conferir dois valores copiados do site antigo: NR 10 Formação a R$ 151,22 (Educana) e
  Gestão Tática de Equipes a R$ 1.025,61 (Gente Mais Digital).
