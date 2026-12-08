# Colégio Militar Municipal Tiradentes LII — U.E.F. Alice Mendes

O site usa React e Vite. O código-fonte, as páginas, as migrations do Supabase e a função de gerenciamento de agentes ficam em atualizaçãositecmtlii/.

Publicação no GitHub Pages
==========================

O repositório publica pela branch main na raiz. Para compilar e atualizar os arquivos estáticos publicados, execute no PowerShell:

    npm.cmd --prefix .\atualizaçãositecmtlii run publish:github-pages
    git add -A
    git commit -m "atualiza site"
    git push origin main

A saída compilada é copiada para a raiz do repositório. O domínio personalizado é fornecido pelo arquivo CNAME do site.

Segurança
=========

A chave Supabase sb_publishable é uma chave pública destinada ao navegador. Não coloque service_role, senhas, tokens privados ou arquivos .env no repositório. A autorização deve ser imposta por RLS e Edge Functions no Supabase.
