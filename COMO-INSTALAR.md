# Bússola: como colocar no ar e instalar

São 3 etapas e leva uns 20 minutos, uma vez só. Tudo é gratuito.

---

## Etapa 1: Supabase (o "cofre" que sincroniza celular e notebook)

1. Acesse **supabase.com** → **Start your project** → entre com sua conta do GitHub ou com e-mail.
2. **New project**:
   - Name: `bussola`
   - Database password: crie uma senha forte e guarde (quase nunca vai precisar dela)
   - Region: **South America (São Paulo)**
   - Clique em **Create new project** e espere uns 2 minutos.
3. No menu da esquerda, abra **SQL Editor** → **New query**. Cole todo o conteúdo do arquivo `supabase.sql` e clique em **Run**. Deve aparecer "Success".
4. Abra **Authentication** → **Sign In / Providers** → **Email** e desligue **Confirm email**. Assim você não precisa confirmar pelo e-mail. É opcional, mas facilita.
5. Abra **Project Settings** → **API** (ou **Data API** / **API Keys**) e copie:
   - **Project URL** (algo como `https://abcd1234.supabase.co`)
   - **anon public key** (um texto longo que começa com `eyJ...`)

   Esses dois valores podem ser compartilhados: a proteção dos dados vem das regras do banco, que só deixam **você** ver os seus dados. Coloque-os no arquivo `config.js` ou mande para o Claude fazer isso.

## Etapa 2: GitHub Pages (o endereço do app)

1. Crie uma conta em **github.com**, se ainda não tiver.
2. Clique em **+** → **New repository**:
   - Repository name: `bussola`
   - Marque **Public** (o código fica público, mas seus dados não, porque eles ficam no Supabase)
   - **Create repository**
3. Na página do repositório: **Add file** → **Upload files**. Arraste **todos os arquivos e pastas** desta pasta (index.html, app.js, styles.css, tarot.js, config.js, sw.js, manifest.webmanifest e as pastas icons e vendor) e clique em **Commit changes**.
4. Abra **Settings** → **Pages** → em *Branch*, escolha **main** e **/ (root)** → **Save**.
5. Depois de 1 ou 2 minutos, o app estará em: `https://SEU-USUARIO.github.io/bussola/`

> Atalho: se preferir, diga ao Claude o nome do seu usuário e repositório. Com a permissão do GitHub conectada, ele mesmo envia os arquivos.

## Etapa 3: instalar nos aparelhos

**No celular Android (Chrome):**
1. Abra o endereço `https://SEU-USUARIO.github.io/bussola/`.
2. Toque no menu **⋮** → **Instalar app** (ou **Adicionar à tela inicial**).
3. O ícone da bússola aparece junto dos outros apps.

**No notebook Windows (Chrome ou Edge):**
1. Abra o mesmo endereço.
2. Clique no ícone de instalar na barra de endereço (um monitor com uma seta) ou vá em **⋮** → **Instalar Bússola**.
3. Ele abre em janela própria e aparece no menu Iniciar.

**Nos dois aparelhos:** abra **Mais → Ajustes → Sincronização**. No primeiro, toque em **Criar conta**; no outro, use **Entrar** com o mesmo e-mail e senha.

---

## Como usar no dia a dia (10 minutos)

- **De manhã (1 min):** abra o app em **Hoje**, veja a carta do dia e a prioridade.
- **Ao longo do dia (segundos):** toque em +1 copo, +1 refeição, +páginas, "Treinei hoje", +30min de estudo.
- **À noite (2 min):** abra **Amanhã**, confira os compromissos e escreva a única coisa que precisa acontecer.
- **Domingo (5 min):** faça a **Revisão** e coloque na agenda o que vem pela frente.

**Lembretes:** em qualquer compromisso, toque no ícone de calendário. O Google Agenda abre com o título, o horário e o checklist "O que fazer" já na descrição. É só salvar lá, e os alertas do Google cuidam do resto.

## Para atualizar o app no futuro

Quando o Claude fizer mudanças, substitua os arquivos no GitHub (Upload files de novo). O app se atualiza sozinho na próxima vez que você abrir com internet. Às vezes é preciso fechar e abrir duas vezes.
