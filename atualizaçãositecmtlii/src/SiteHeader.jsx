import { useState } from 'react';

export const siteLinks = [
  { label: 'Início', href: '/', page: 'inicio' },
  { label: 'Histórico', href: '/historico', page: 'institucional-historico' },
  { label: 'Filosofia, missão e valores', href: '/filosofia', page: 'institucional-filosofia' },
  { label: 'Nossa equipe', href: '/equipe', page: 'institucional-equipe' },
  { label: 'Horários de aula', href: '/horarios', page: 'organizacao-horarios' },
  { label: 'Calendário letivo', href: '/calendario', page: 'organizacao-calendario' },
  { label: 'Atividades ofertadas', href: '/atividades', page: 'organizacao-atividades' },
  { label: 'Notícias', href: '/noticias', page: 'noticias' },
  { label: 'Documentos', href: '/documentos', page: 'documentos' },
  { label: 'Processo seletivo 2027', href: '/processo-seletivo-2027', page: 'processo-seletivo' },
  { label: 'Contato', href: '/contato', page: 'contato' },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const activePath = window.location.pathname.replace(/\/$/, '') || '/';

  return <>
    <div className="site-header-shell">
    <div className="topbar">
      <div className="container topbar__inner">
        <div className="topbar__message"><span className="topbar__dot" />Educação, disciplina e futuro em Bacabal–MA</div>
        <div className="topbar__links"><a href="/calendario">Calendário</a><a href="https://idiario.semed.bacabal.ma.gov.br/" target="_blank" rel="noreferrer">Diário Eletrônico</a></div>
      </div>
    </div>
    <header className="site-header">
      <div className="container header__inner">
        <a className="brand" href="/" aria-label="Página inicial do Colégio Militar Tiradentes LII">
          <img className="brand__logo" src="/assets/images/brasao-cmtlii.optimized.webp" alt="Brasão do Colégio Militar Tiradentes LII" />
          <span className="brand__text"><span className="brand__name">Colégio Militar Tiradentes LII</span><span className="brand__unit">UEF Alice Mendes · Bacabal–MA</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="menu-principal" onClick={() => setOpen(!open)}><span /></button>
        <nav className={open ? 'nav is-open' : 'nav'} id="menu-principal" aria-label="Menu principal">
          <ul className="nav__list">{siteLinks.map((item) => <li className="nav__item" key={item.href}>
            <a className={`nav__link${activePath === item.href ? ' is-active' : ''}`} href={item.href} aria-current={activePath === item.href ? 'page' : undefined} onClick={() => setOpen(false)}>{item.label}</a>
          </li>)}</ul>
        </nav>
      </div>
    </header>
    </div>
  </>;
}
