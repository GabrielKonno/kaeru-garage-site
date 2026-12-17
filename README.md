# Site Kaeru Garage — pacote para hospedar na Vercel

Site estático em um único `index.html` (artes e vídeos embutidos).

## Subir direto, sem GitHub
1. Na Vercel: **Add New → Project** não serve para arrastar pasta; use a CLI ou o deploy manual:
   - CLI: `npm i -g vercel`, depois dentro desta pasta: `vercel --prod`
   - Ou crie um repositório no GitHub com esta pasta e importe na Vercel (recomendado: cada alteração nova sobe sozinha).
2. Framework preset: **Other**. Sem build command, sem output directory (raiz).
3. Domínio: em **Settings → Domains**, adicionar `kaerugarage.com.br` e seguir os registros DNS que a Vercel mostrar no Registro.br.

## Cache dos assets — REGRA OBRIGATÓRIA

O `vercel.json` serve tudo em `/assets/*` com
`Cache-Control: public, max-age=31536000, immutable`. Ou seja: **depois de
publicado, o conteúdo de uma URL de asset NUNCA muda para quem já visitou o
site** — o navegador guarda a primeira versão por 1 ano e nem pergunta ao
servidor se há algo novo.

**Ao alterar qualquer arquivo de `assets/`, RENOMEIE o arquivo** (ex.:
`camadas.css` → `camadas-v2.css`, depois `-v3`, `-v4`…) e atualize as
referências nas páginas. Nunca publique conteúdo novo sob uma URL que já
foi publicada. Foi assim que, em 17/12/2026, quatro correções do componente
de camadas não chegavam ao iPhone do dono: o aparelho servia a primeira
versão cacheada de `camadas.css`/`camadas.js`. Arquivos renomeados nessa
correção: `camadas-v2.css`, `camadas-v2.js`, `servicos-v2.css`.

## Leads
O formulário “Próximos passos” já monta a mensagem e abre no WhatsApp da Kaeru.
Para também receber por e-mail/planilha, ligar um serviço de formulário
(Web3Forms/Formspree) ou Supabase depois — sem mudar o visual.

## Observação
Este pacote é a versão atual do site. O mapa com terreno 3D igual ao da
prévia do Claude (MapLibre + relevo) entra numa segunda etapa, trocando o
mapa atual pelo código da prévia já hospedado.
