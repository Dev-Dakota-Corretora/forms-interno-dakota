# Formulário Interno de Seguros — Ortovel · Dakota

Site estático (HTML + CSS + JS puro, sem build) com:
- **Preencher**: cola o texto do cliente, extrai automaticamente o que reconhece, completa o resto manualmente e envia.
- **Respostas**: mostra todos os envios em uma tabela, com filtro de busca.

Os dados ficam guardados no **Supabase** (banco de dados gratuito). Cada envio é uma linha nova e independente — várias pessoas podem preencher ao mesmo tempo sem que uma sobrescreva a resposta da outra.

---

## 1. Criar o banco de dados (Supabase) — uma vez só

1. Crie uma conta gratuita em https://supabase.com e crie um novo projeto (escolha uma senha de banco qualquer, anote se quiser).
2. Espere o projeto terminar de provisionar (1-2 minutos).
3. No menu lateral, vá em **SQL Editor** → **New query** e cole o código abaixo → **Run**:

```sql
create table respostas (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  payload jsonb not null
);

alter table respostas enable row level security;

create policy "Permitir insercao anonima"
  on respostas for insert
  to anon
  with check (true);

create policy "Permitir leitura anonima"
  on respostas for select
  to anon
  using (true);
```

Isso cria a tabela `respostas` (cada linha guarda data/hora + um JSON com todas as respostas do formulário) e libera inserção/leitura para a chave pública.

4. Vá em **Settings → API**. Copie:
   - **Project URL**
   - **anon public** key

5. Abra o arquivo `config.js` deste projeto e cole os dois valores:

```js
const SUPABASE_URL = "https://xxxxxxxx.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJI...";
```

### Permissões extras (edição e exclusão na aba Respostas)

A aba **Respostas** permite editar a Observação, escolher a Consultora responsável e excluir uma resposta enviada errada. Para isso funcionar, rode também este SQL (SQL Editor → New query → Run):

```sql
create policy "Permitir atualizacao anonima"
  on respostas for update
  to anon
  using (true)
  with check (true);

create policy "Permitir exclusao anonima"
  on respostas for delete
  to anon
  using (true);
```

> ⚠️ **Importante sobre segurança:** a chave `anon` é pública por natureza (ela já vai junto no código do site, qualquer pessoa que abrir o site técnicamente consegue vê-la no navegador). As políticas acima liberam leitura, escrita, edição e exclusão para qualquer um que tenha o link do site. Para um formulário interno isso normalmente é aceitável, mas **não divulgue o link publicamente** — compartilhe só com quem for preencher. Se quiser reforçar, dá pra adicionar uma senha simples de acesso à página mais adiante.

---

## 2. Testar localmente no VS Code

1. Abra a pasta `formulario-interno-seguros` no VS Code.
2. Instale a extensão **Live Server** (ou qualquer servidor estático — não pode ser só "abrir o arquivo" no navegador, porque `fetch` de arquivos locais sem servidor pode dar erro de CORS).
3. Clique com botão direito em `index.html` → **Open with Live Server**.
4. Teste preencher e enviar, depois clique na aba **Respostas** para confirmar que aparece.

---

## 3. Subir para o GitHub

```bash
cd formulario-interno-seguros
git init
git add .
git commit -m "Formulário interno de seguros"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/formulario-interno-seguros.git
git push -u origin main
```

---

## 4. Publicar na Netlify

1. Acesse https://app.netlify.com → **Add new site → Import an existing project**.
2. Conecte sua conta do GitHub e selecione o repositório.
3. Configurações de build:
   - **Build command**: deixe em branco
   - **Publish directory**: `.` (a raiz do repositório)
4. **Deploy site**.

Pronto — a Netlify te dá uma URL (algo como `seu-site.netlify.app`) que pode ser acessada por quantas pessoas precisar, simultaneamente, sem conflito entre os envios.

---

## Estrutura de arquivos

```
formulario-interno-seguros/
├── index.html      → estrutura da página (abas Preencher / Respostas)
├── style.css       → toda a estilização
├── config.js       → suas chaves do Supabase (edite aqui)
├── script.js       → lógica do formulário, extração de dados e comunicação com o Supabase
└── README.md       → este guia
```

## Editando os campos do formulário

Todos os campos (rótulos, opções dos dropdowns e padrões de extração automática) estão no topo do `script.js`, no array `FIELDS`. Para adicionar/remover/alterar um campo, basta editar essa lista — o resto da página (formulário e tabela de respostas) se ajusta automaticamente.

## Aba Respostas

- **Observação** e **Consultora responsável** são editáveis direto na tabela — edite e clique em **Salvar** na linha.
- **Gerar PDF** monta um PDF com todos os dados daquele cliente e baixa direto no navegador (usa a biblioteca jsPDF, carregada via CDN no `index.html` — exige internet na primeira vez que a página carrega).
- **Excluir** remove a linha do banco permanentemente (pede confirmação antes).
- A lista de consultoras (Francielle, Natalia, Leticia, Ana Beatriz, Heloisa P., Heloisa S.) está na constante `CONSULTORAS` no topo do `script.js`.
