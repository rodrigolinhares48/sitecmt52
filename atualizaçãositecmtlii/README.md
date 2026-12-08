# Site CMT LII — U.E.F. Alice Mendes

Aplicação institucional em React e Vite. As páginas públicas e os recursos ficam em public/; a página inicial é renderizada em React. O painel de notícias usa Supabase Auth, Storage, RLS e Edge Functions.

Desenvolvimento e publicação
============================

Requer Node.js 20.19+ ou 22.12+.

    npm install
    npm run dev
    npm run publish:github-pages

O comando de publicação gera dist/ e copia os arquivos compilados à raiz do repositório pai, publicada pelo GitHub Pages. A pasta dist/ e node_modules/ não devem ser versionadas.

Supabase
========

Veja supabase/README.md para inicializar o projeto postssitelii. A chave publishable no frontend é pública. Chaves privadas devem ficar nos secrets do Supabase.
