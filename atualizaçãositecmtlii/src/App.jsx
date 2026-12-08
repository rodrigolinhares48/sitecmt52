import { useEffect } from 'react';
import { SiteHeader } from './SiteHeader.jsx';
import { SiteFooter } from './SiteFooter.jsx';

const quickLinks = [
  { title: 'Horários de aula', icon: 'horarios', text: 'Consulte os quadros semanais', href: '/horarios' },
  { title: 'Calendário letivo', icon: 'calendario', text: 'Datas e organização escolar', href: '/calendario' },
  { title: 'Atividades ofertadas', icon: 'atividades', text: 'Esporte, cultura e aprendizagem', href: '/atividades' },
  { title: 'Processo seletivo 2027', icon: 'inscricao', text: 'Edital, prazos e documentos', href: '/processo-seletivo-2027' },
];

const team = [
  { name: 'Carlos Roberto Spíndola Viana', role: 'Diretor Geral', image: 'carlos-spindola.webp' },
  { name: 'Marcos Vasconcelos', role: 'Gestor Pedagógico Geral', image: 'marcos-vasconcelos.webp' },
  { name: 'Rodrigo Linhares', role: 'Gestor Pedagógico Adjunto', image: 'rodrigo-linhares.webp' },
];


const news = [
  {
    slug: 'aquilombando-bacabal',
    publishedAt: '2026-12-08',
    cover: '/assets/images/noticias/aquilombando-bacabal.webp',
    title: 'Aquilombando Bacabal encerra as atividades do Mês da Consciência Negra no CMT LII',
    category: 'Educação',
    summary: 'A culminância de 28 de novembro reuniu produções escolares e colocou a memória, a cultura afro-brasileira e o combate ao racismo no centro da aprendizagem.'
  },
  {
    slug: 'processo-seletivo-2027',
    publishedAt: '2026-12-08',
    href: '/noticia-processo-seletivo-2027/',
    cover: '/assets/images/banner-processo-seletivo-2027.optimized.webp',
    title: 'Processo Seletivo 2027: CMT LII oferece 96 vagas',
    category: 'Informes',
    summary: 'Inscrições gratuitas até 14 de dezembro, às 23h59. Confira as vagas por ano e as atividades ofertadas pela escola.'
  },
  {
    "slug": "quartadaleitura",
    publishedAt: '2026-08-06',
    "href": "/quartadaleitura/",
    "cover": "/assets/images/quartadaleitura/2.optimized.webp",
    "title": "Projeto Quarta da Leitura",
    "category": "Educação",
    "summary": "A professora Amanda Sousa incentiva o gosto pelos livros e fortalece a confiança dos estudantes do 2º ano."
  },
  {
    "slug": "projeto-junino",
    publishedAt: '2026-06-23',
    "title": "Projeto Junino: Uma Viagem pelo Nordeste 2026",
    "category": "Eventos",
    "summary": "A comunidade escolar celebrou a cultura nordestina com apresentações, exposições e atividades interativas."
  },
  {
    "slug": "metodo-fonico",
    publishedAt: '2026-06-23',
    "title": "Método Fônico fortalece a alfabetização",
    "category": "Educação",
    "summary": "A escola apresentou a abordagem que aproxima letras e sons para desenvolver a leitura e a escrita."
  }
];

// A ordem do cadastro desempata noticias publicadas na mesma data.
const featuredNews = [...news]
  .sort((first, second) => second.publishedAt.localeCompare(first.publishedAt))
  .slice(0, 3);

function NewsSection() {
  return <section className="section">
    <div className="container">
      <div className="section-heading reveal"><div className="eyebrow">Notícias e ações</div><h2>Acompanhe a vida escolar.</h2></div>
      <div className="news-grid">
        {featuredNews.map(({ slug, title, category, summary, href, cover }) => {
          const articleUrl = href || '/noticia-' + slug + '/';
          return <article className="news-card reveal" key={slug}>
            <a className="news-card__media" href={articleUrl}>
              <img src={cover || '/assets/images/noticias/' + slug + '.webp'} alt={title} loading="lazy" />
              <span className="news-card__meta">{category}</span>
            </a>
            <div className="news-card__body">
              <h3>{title}</h3><p>{summary}</p>
              <a className="news-card__link" href={articleUrl}>Ler notícia</a>
            </div>
          </article>;
        })}
      </div>
      <div className="button-row button-row--center"><a className="btn btn--primary" href="/noticias/">Todas as notícias</a></div>
    </div>
  </section>;
}

function HomePage() {
  return <>
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__content reveal">
          <div className="hero__badge"><span className="hero__badge-mark" />Colégio Militar Municipal · Unidade LII</div>
          <h1>Educação, disciplina e <strong>futuro</strong> para nossos estudantes.</h1>
          <p className="hero__lead">O Colégio Militar Municipal Tiradentes LII — UEF Alice Mendes une ensino de qualidade, responsabilidade, civismo e formação cidadã em Bacabal.</p>
          <div className="button-row"><a className="btn btn--gold" href="/historico">Conheça nossa história </a><a className="btn btn--light" href="/equipe">Conheça a equipe</a></div>
        </div>
        <div className="hero__visual reveal"><div className="hero__crest-shell"><img className="hero__crest" src="/assets/images/brasao-cmtlii.optimized.webp" alt="Brasão do CMT LII" /></div><div className="hero__seal"><strong>LII</strong><span>UEF Alice Mendes · Bacabal–MA</span></div></div>
      </div>
    </section>

    <div className="quick-links"><div className="container quick-links__grid">
      {quickLinks.map((item) => <a className="quick-card reveal" href={item.href} key={item.href}><span className={`quick-card__icon quick-card__icon--${item.icon}`}><img src={`/assets/images/icons/${item.icon}.png`} alt="" aria-hidden="true" /></span><span><strong>{item.title}</strong><span>{item.text}</span></span></a>)}
    </div></div>

    <section className="section section--white"><div className="container intro-grid">
      <div className="intro-visual reveal"><img className="intro-visual__logo" src="/assets/images/pmma-190-anos.png" alt="Polícia Militar do Maranhão — 190 anos" /><div className="intro-visual__tag">Tradição, disciplina e ensino de qualidade</div></div>
      <div className="intro-content reveal"><div className="eyebrow">Nossa instituição</div><h2>Uma escola pública comprometida com a formação integral.</h2><p>Desde fevereiro de 2026, a UEF Alice Mendes passou a adotar o regime militar, integrando sua trajetória educacional à metodologia de gestão cívico-militar.</p><p>A atuação conjunta da Polícia Militar e da Secretaria Municipal de Educação fortalece um ambiente orientado pela disciplina, respeito, compromisso acadêmico e cidadania.</p><div className="button-row"><a className="btn btn--primary" href="/historico">Ler histórico completo </a></div></div>
    </div></section>

    <section className="section"><div className="container">
      <div className="section-heading reveal"><div className="eyebrow">Princípios institucionais</div><h2>Conhecimento e valores caminhando juntos.</h2><p>A proposta pedagógica busca desenvolver estudantes críticos, responsáveis, solidários e preparados para transformar a realidade.</p></div>
      <div className="pillars-grid">
        <article className="pillar-card reveal"><div className="pillar-card__number">01</div><h3>Missão</h3><p>Oferecer educação básica de excelência, fundamentada na cidadania responsável, na disciplina consciente e no rigor acadêmico.</p></article>
        <article className="pillar-card reveal"><div className="pillar-card__number">02</div><h3>Visão</h3><p>Ser referência municipal em aprendizagem, organização escolar e formação cidadã, contribuindo para o desenvolvimento integral dos estudantes.</p></article>
        <article className="pillar-card reveal"><div className="pillar-card__number">03</div><h3>Filosofia</h3><p>Construir um ambiente estimulante e acolhedor, baseado em cooperação, respeito, experiências práticas e responsabilidade coletiva.</p></article>
      </div>
    </div></section>

    <section className="section section--selection-banner" aria-labelledby="titulo-seletivo-home">
      <div className="container">
        <div className="section-heading selection-banner__heading"><div className="eyebrow">Ingresso de novos alunos</div><h2 id="titulo-seletivo-home">Processo Seletivo 2027</h2></div>
        <a className="selection-banner__image-link" href="/processo-seletivo-2027" aria-label="Acessar a página do Processo Seletivo 2027">
          <img src="/assets/images/banner-processo-seletivo-2027.optimized.webp" alt="Processo Seletivo 2027. Confira o edital no site do Colégio Militar Tiradentes LII." loading="lazy" />
        </a>
        <div className="button-row button-row--center selection-banner__action"><a className="btn btn--primary" href="/processo-seletivo-2027">Saiba mais </a></div>
      </div>
    </section>
    <section className="section--dark section--compact"><div className="container values-strip"><div className="values-strip__track"><span className="value-pill">Disciplina</span><span className="value-pill">Respeito</span><span className="value-pill">Cidadania</span><span className="value-pill">Excelência</span><span className="value-pill">Responsabilidade</span><span className="value-pill">Solidariedade</span><span className="value-pill">Patriotismo</span></div></div></section>

    <section className="section section--white"><div className="container">
      <div className="section-heading reveal"><div className="eyebrow">Liderança e gestão</div><h2>Pessoas comprometidas com a formação dos estudantes.</h2><p>Conheça integrantes da equipe responsável pela gestão pedagógica e organização da unidade.</p></div>
      <div className="team-preview">{team.map((person) => <article className="person-card reveal" key={person.image}><div className="person-card__photo"><img src={`/assets/images/equipe/${person.image}`} alt={person.name} /><span className="person-card__rank">Gestão</span></div><div className="person-card__body"><h3>{person.name}</h3><span className="person-card__role">{person.role}</span></div></article>)}</div>
      <div className="button-row button-row--center"><a className="btn btn--ghost" href="/equipe">Ver equipe completa </a></div>
    </div></section>

    <NewsSection />

    <section className="section section--white"><div className="container"><div className="cta-panel reveal"><div><div className="eyebrow">Serviços escolares</div><h2>Informações organizadas para estudantes e famílias.</h2><p>Consulte horários, calendário, atividades e documentos oficiais em uma navegação simples.</p></div><div className="cta-panel__actions"><a className="btn btn--gold" href="/documentos">Acessar documentos</a><a className="btn btn--light" href="/contato">Falar com a escola</a></div></div></div></section>
  </>;
}

const schedule = [
  ['03/12/2026', 'Publicação do edital'],
  ['04 a 14/12/2026', 'Inscrições online no portal da SEMED · de 08h a 23h59'],
  ['04 a 14/12/2026', 'Entrega das declarações de bolsista e Bombeiros Mirins/PROERD, quando aplicável'],
  ['19/12/2026', 'Divulgação do resultado preliminar'],
  ['21 e 22/12/2026', 'Interposição de recursos · de 08h a 23h59'],
  ['30/12/2026', 'Resultado final e lista de classificados'],
  ['18 a 22/01/2027', 'Período de adaptação'],
  ['26 a 30/01/2027', 'Matrícula dos aprovados e classificados'],
];

function ProcessPage() {
  return <>
    <section className="page-hero"><div className="container page-hero__inner"><nav className="breadcrumb" aria-label="Trilha de navegação"><a href="/">Início</a><span>›</span><span>Processo seletivo 2027</span></nav><div className="eyebrow">Ingresso no Ensino Fundamental</div><h1>Processo seletivo 2027</h1><p>Informações oficiais para ingresso no Colégio Militar Municipal Tiradentes LII — UEF Alice Mendes.</p></div></section>
    <section className="section section--white"><div className="container process-intro">
      <article className="process-callout"><span className="eyebrow">Edital nº 19/2026 — SEMED</span><h2>Inscrição gratuita pelo portal oficial</h2><p>O edital prevê seleção por análise documental e classificação. As inscrições são feitas pela conta do responsável legal no portal da Secretaria Municipal de Educação.</p><div className="button-row"><a className="btn btn--primary" href="https://semed.bacabal.ma.gov.br/editais/processo-seletivo-2027-colegios-militares" target="_blank" rel="noreferrer">Acessar inscrição e página oficial </a><a className="btn btn--ghost" href="/assets/documentos/edital-n-19-2026-semed-colegios-militares-2027.pdf" target="_blank" rel="noreferrer">Abrir edital em PDF</a></div></article>
      <aside className="sidebar-card"><h3>Unidade CMT LII — UEF Alice Mendes</h3><p>Rua São José, s/n, Bairro São Lucas, Bacabal–MA, CEP 65700-000.</p><p><strong>Etapa:</strong> análise documental e classificação.</p><p><strong>Taxa:</strong> não há cobrança de inscrição (item 6.1).</p></aside>
    </div></section>
    <section className="section"><div className="container"><div className="section-heading"><div className="eyebrow">Anexo I do edital</div><h2>Cronograma</h2><p>Acompanhe os prazos no portal oficial da SEMED. Os horários seguem o horário oficial de Brasília.</p></div>
      <ol className="process-timeline">{schedule.map(([date, event]) => <li key={`${date}-${event}`}><time>{date}</time><span>{event}</span></li>)}</ol>
    </div></section>
    <section className="section section--white"><div className="container process-docs"><div className="section-heading"><div className="eyebrow">Prepare a documentação</div><h2>Quais documentos observar</h2><p>A documentação varia conforme as informações e critérios declarados. Confira os anexos do edital antes de enviar.</p></div>
      <div className="process-doc-grid">
        <article className="document-card"><div><h3>Inscrição e classificação</h3><p>Preencha os dados do candidato e do responsável legal. Para os critérios de desempate, o edital prevê comprovantes de endereço, benefício social/NIS ativo, escolaridade em rede pública, bolsa em escola privada e participação no Bombeiros Mirins ou PROERD, conforme a situação do candidato.</p></div></article>
        <article className="document-card"><div><h3>PcD e atendimento especial</h3><p>Consulte os Anexos IV e V. A comprovação de PcD requer laudo ou relatório conforme o edital; atendimento especial pode exigir documentação específica e o formulário correspondente.</p></div></article>
        <article className="document-card"><div><h3>Matrícula dos classificados</h3><p>O Anexo VII lista fotos 3×4, certidão de nascimento ou documento de guarda/tutela quando aplicável, identificação e CPF do candidato e responsável, comprovante de residência, documentos escolares e outros comprovantes quando exigidos.</p></div></article>
      </div>
      <div className="button-row"><a className="btn btn--primary" href="/assets/documentos/edital-n-19-2026-semed-colegios-militares-2027.pdf" target="_blank" rel="noreferrer">Consultar edital completo </a><a className="btn btn--ghost" href="https://semed.bacabal.ma.gov.br/editais/processo-seletivo-2027-colegios-militares" target="_blank" rel="noreferrer">Ver atualizações no portal SEMED</a></div>
      <p className="process-note">O edital abrange duas unidades militares de Bacabal. Esta página destaca os dados do CMT LII — UEF Alice Mendes. Em caso de divergência, prevalece o edital e os comunicados oficiais da SEMED.</p>
    </div></section>
  </>;
}

function PolicyPage({ security = false }) {
  return <>
    <section className="page-hero"><div className="container page-hero__inner"><nav className="breadcrumb" aria-label="Trilha de navegação"><a href="/">Início</a><span>›</span><span>{security ? 'Segurança' : 'Privacidade e proteção de dados'}</span></nav><div className="eyebrow">Transparência e cuidado</div><h1>{security ? 'Segurança' : 'Privacidade e proteção de dados'}</h1><p>Informações sobre o uso responsável dos serviços e a proteção de quem acessa o site do CMT LII.</p></div></section>
    <section className="section section--white"><div className="container prose policy-content">
      {security ? <><h2>Proteção dos acessos</h2><p>Use os canais oficiais e mantenha em sigilo senhas e códigos de autenticação. Não compartilhe documentos pessoais em páginas ou links que não pertençam aos canais oficiais da escola ou da SEMED.</p><p>As áreas administrativas e de gestão são restritas a pessoas autorizadas. Ao identificar uma mensagem suspeita ou dificuldade de acesso, procure a escola pela página de <a href="/contato">contato</a>.</p><h2>Dados e documentos</h2><p>O edital do Processo Seletivo 2027 determina acesso restrito aos dados sensíveis e documentos comprobatórios, limitados aos agentes autorizados que precisam analisá-los. Os resultados públicos devem conter somente as informações necessárias à transparência do certame.</p><p>As regras específicas do processo estão nos itens 1.10 e 1.11 do <a href="/assets/documentos/edital-n-19-2026-semed-colegios-militares-2027.pdf" target="_blank" rel="noreferrer">Edital nº 19/2026 — SEMED</a>.</p></> : <><h2>Uso de informações</h2><p>As informações enviadas por formulários e serviços do site devem ser usadas para responder ao contato ou executar o serviço solicitado. O site institucional não deve solicitar dados além dos necessários para cada finalidade.</p><p>No Processo Seletivo 2027, a SEMED informa no edital que os dados pessoais são tratados para executar o processo: inscrição, análise documental, seleção, divulgação dos resultados, recursos e matrícula. A coleta deve se limitar ao necessário; dados sensíveis e laudos têm acesso restrito aos agentes autorizados.</p><h2>Seus cuidados</h2><p>Confira o endereço da página antes de informar dados, não compartilhe senhas ou códigos de acesso e use somente os links publicados nos canais oficiais. Para dúvidas, acesse <a href="/contato">Contato</a>.</p><p>Consulte os itens 1.10 e 1.11 do <a href="/assets/documentos/edital-n-19-2026-semed-colegios-militares-2027.pdf" target="_blank" rel="noreferrer">Edital nº 19/2026 — SEMED</a> para as regras aplicáveis ao processo seletivo.</p></>}
    </div></section>
  </>;
}

export default function App() {
  const path = decodeURIComponent(window.location.pathname).replace(/\/$/, '') || '/';
  const isProcess = path === '/processo-seletivo-2027';
  const isPrivacy = path === '/privacidade';
  const isSecurity = path === '/seguranca';
  const title = isProcess ? 'Processo seletivo 2027' : isPrivacy ? 'Privacidade e proteção de dados' : isSecurity ? 'Segurança' : 'Início';
  useEffect(() => { document.title = `${title} | Colégio Militar Tiradentes LII`; }, [title]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('has-reveal');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
      return () => root.classList.remove('has-reveal');
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    const observePending = (scope = document) => {
      if (scope.matches?.('.reveal:not(.is-visible)')) observer.observe(scope);
      scope.querySelectorAll?.('.reveal:not(.is-visible)').forEach((element) => observer.observe(element));
    };
    observePending();
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.ELEMENT_NODE) observePending(node);
      }));
    });
    mutations.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      root.classList.remove('has-reveal');
    };
  }, []);
  return <>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <SiteHeader />
    <main id="conteudo">{isProcess ? <ProcessPage /> : isPrivacy || isSecurity ? <PolicyPage security={isSecurity} /> : <HomePage />}</main>
    <SiteFooter />
  </>;
}
