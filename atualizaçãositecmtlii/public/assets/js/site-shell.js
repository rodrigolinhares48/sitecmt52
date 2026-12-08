(() => {
  const navItems = [
    ['Início', '/', 'inicio'],
    ['Histórico', '/historico', 'institucional'],
    ['Filosofia, missão e valores', '/filosofia', 'institucional'],
    ['Nossa equipe', '/equipe', 'institucional'],
    ['Horários de aula', '/horarios', 'organizacao'],
    ['Calendário letivo', '/calendario', 'organizacao'],
    ['Atividades ofertadas', '/atividades', 'organizacao'],
    ['Notícias', '/noticias', 'noticias'],
    ['Documentos', '/documentos', 'documentos'],
    ['Processo seletivo 2027', '/processo-seletivo-2027', 'processo-seletivo'],
    ['Contato', '/contato', 'contato'],
  ];
  const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  const body = document.body;
  const page = body?.dataset.page || '';
  const activeGroup = page.startsWith('institucional-') ? 'institucional' : page.startsWith('organizacao-') ? 'organizacao' : page;
  const header = document.createElement('div');
  header.className = 'site-header-shell';
  header.innerHTML = `
    <div class="topbar"><div class="container topbar__inner">
      <div class="topbar__message"><span class="topbar__dot"></span>Educação, disciplina e futuro em Bacabal–MA</div>
      <div class="topbar__links"><a href="/calendario">Calendário</a><a href="https://idiario.semed.bacabal.ma.gov.br/" target="_blank" rel="noopener noreferrer">Diário Eletrônico</a></div>
    </div></div>
    <header class="site-header"><div class="container header__inner">
      <a class="brand" href="/" aria-label="Página inicial do Colégio Militar Tiradentes LII">
        <img class="brand__logo" src="/assets/images/brasao-cmtlii.optimized.webp" alt="Brasão do Colégio Militar Tiradentes LII">
        <span class="brand__text"><span class="brand__name">Colégio Militar Tiradentes LII</span><span class="brand__unit">UEF Alice Mendes · Bacabal–MA</span></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-principal" data-menu-toggle><span></span></button>
      <nav class="nav" id="menu-principal" aria-label="Menu principal" data-nav><ul class="nav__list">
        ${navItems.map(([label, href, group]) => `<li class="nav__item"><a class="nav__link" href="${esc(href)}" data-nav-page="${esc(group)}">${esc(label)}</a></li>`).join('')}
      </ul></nav>
    </div></header>`;
  const footer = document.createElement('footer');
  footer.className = 'site-footer site-footer--compact';
  footer.innerHTML = `<div class="container footer__bottom-inner">
    <a class="footer__brand" href="/"><img src="/assets/images/brasao-cmtlii.optimized.webp" alt=""><span><strong>Colégio Militar Tiradentes LII</strong><small>UEF Alice Mendes · Bacabal–MA</small></span></a>
    <nav class="footer-policy" aria-label="Políticas do site"><a href="/privacidade">Privacidade e proteção de dados</a><a href="/seguranca">Segurança</a><a href="/contato">Contato</a></nav>
    <span class="footer-copyright">© ${new Date().getFullYear()} CMT LII</span>
  </div>`;

  const skipLink = body.querySelector('.skip-link');
  if (skipLink) skipLink.after(header);
  else body.prepend(header);
  const oldFooter = body.querySelector('.site-footer');
  if (oldFooter) oldFooter.replaceWith(footer);
  else body.append(footer);

  document.querySelectorAll('[data-nav-page]').forEach((link) => {
    if (link.dataset.navPage === activeGroup) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();
