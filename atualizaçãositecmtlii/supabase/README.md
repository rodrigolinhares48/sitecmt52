# Supabase do CMS de notícias — CMT LII

Projeto: `postssitelii`
Project ref: `xeiqqgvrwzsktuqpbzhc`

## Inicialização

1. No Supabase Auth, crie a conta individual da pessoa administradora usando o e-mail institucional da escola. Ative MFA para essa conta e copie o UUID dela na página Authentication → Users.
2. No SQL Editor, execute `migrations/202612080001_news_media_and_roles.sql`.
3. Execute o trecho abaixo, substituindo UUID e nome pelo usuário administrador criado no passo 1. O UUID é um identificador público do Auth; não use senha ou chave secreta nesta query.

```sql
insert into public.profiles (id, full_name, role, active)
values ('UUID-DO-USUARIO-AQUI', 'NOME DA PESSOA ADMINISTRADORA', 'admin', true)
on conflict (id) do update
set full_name = excluded.full_name, role = 'admin', active = true;
```

## Primeiro acesso de agentes

- Configure Authentication → URL Configuration com o domínio público do site e inclua `/admin/primeiro-acesso` como redirect URL.
- Configure a lista de origens permitidas da Edge Function como segredo `ALLOWED_ORIGINS`, com a origem exata do site e, se necessário, a origem de desenvolvimento local.
- Implante `functions/admin-news-agents/index.ts` como `admin-news-agents`. O runtime da Edge Function deve fornecer `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY`; a chave de serviço deve ficar somente nos secrets do Supabase.
- Redatores podem criar e editar apenas os próprios rascunhos. Editores podem editar e publicar. Apenas `admin` pode convidar agentes. Todos precisam configurar MFA.

Exemplo de lista de origens (substitua pelo domínio final da Hostinger): `https://DOMINIO-DO-SITE,https://www.DOMINIO-DO-SITE`

## Mídia

O bucket `news-media` é público para servir capas e fotos das publicações, aceita JPG/PNG/WebP até 8 MiB. A galeria de fotos existente vira o carrossel. Vídeos são links incorporados do YouTube/Vimeo, sem upload de arquivos grandes.

A migration e a Edge Function são arquivos locais; ainda não foram executadas nem implantadas. Esta inicialização cria um banco vazio para novas publicações e não importa dados do projeto Supabase anterior.
