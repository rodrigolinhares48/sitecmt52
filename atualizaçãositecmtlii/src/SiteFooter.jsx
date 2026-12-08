export function SiteFooter() {
  return <footer className="site-footer site-footer--compact">
    <div className="container footer__bottom-inner">
      <a className="footer__brand" href="/">
        <img src="/assets/images/brasao-cmtlii.optimized.webp" alt="" />
        <span><strong>Colégio Militar Tiradentes LII</strong><small>UEF Alice Mendes · Bacabal–MA</small></span>
      </a>
      <nav className="footer-policy" aria-label="Políticas do site">
        <a href="/privacidade">Privacidade e proteção de dados</a>
        <a href="/seguranca">Segurança</a>
        <a href="/contato">Contato</a>
      </nav>
      <span className="footer-copyright">© {new Date().getFullYear()} CMT LII</span>
    </div>
  </footer>;
}
