"use strict";

/* =========================================================
   CMT LII
   NOTÍCIAS PÚBLICAS
   ========================================================= */


/* ---------------------------------------------------------
   ESCAPE DE TEXTO
   --------------------------------------------------------- */

function escapeHtmlPublic(value = "") {

  const element =
    document.createElement("div");

  element.textContent =
    String(value);

  return element.innerHTML;

}


/* ---------------------------------------------------------
   DATA
   --------------------------------------------------------- */

function formatarDataPublicacao(value) {

  if (!value) {
    return "";
  }

  const data =
    new Date(value);

  return data.toLocaleDateString(
    "pt-BR",
    {
      day: "2-digit",
      month: "long",
      year: "numeric"
    }
  );

}


/* ---------------------------------------------------------
   URL DA NOTÍCIA
   --------------------------------------------------------- */

function getNoticiaUrl(slug) {

  return (
    "/noticia?slug=" +
    encodeURIComponent(slug)
  );

}


/* ---------------------------------------------------------
   BUSCAR NOTÍCIAS PUBLICADAS
   --------------------------------------------------------- */

async function buscarNoticiasPublicadas({
  limite = null,
  destaque = null
} = {}) {

  let query =
    window.supabaseClient
      .from("news")
      .select(`
        id,
        title,
        slug,
        summary,
        category,
        cover_path,
        featured,
        published_at
      `)
      .eq(
        "status",
        "published"
      )
      .is(
        "deleted_at",
        null
      )
      .lte(
        "published_at",
        new Date().toISOString()
      )
      .order(
        "published_at",
        {
          ascending: false
        }
      );


  if (
    destaque !== null
  ) {

    query =
      query.eq(
        "featured",
        destaque
      );

  }


  if (limite) {

    query =
      query.limit(
        limite
      );

  }


  const {
    data,
    error
  } =
    await query;


  if (error) {

    console.error(
      "Erro ao carregar notícias:",
      error
    );

    throw error;

  }


  return (data || []).filter((item) => !/corrida.{0,40}pais|pais.{0,40}corrida/i.test(`${item.slug || ""} ${item.title || ""}`));

}


/* ---------------------------------------------------------
   BUSCAR UMA NOTÍCIA PELO SLUG
   --------------------------------------------------------- */

async function buscarNoticiaPorSlug(
  slug
) {

  const {
    data,
    error
  } =
    await window.supabaseClient
      .from("news")
      .select(`
        id,
        title,
        slug,
        summary,
        content,
        category,
        cover_path,
        featured,
        published_at,
        author_id
      `)
      .eq(
        "slug",
        slug
      )
      .eq(
        "status",
        "published"
      )
      .is(
        "deleted_at",
        null
      )
      .lte(
        "published_at",
        new Date().toISOString()
      )
      .maybeSingle();


  if (error) {

    console.error(
      "Erro ao carregar notícia:",
      error
    );

    throw error;

  }


  if (data && /corrida.{0,40}pais|pais.{0,40}corrida/i.test(`${data.slug || ""} ${data.title || ""}`)) return null;
  return data || null;

}


/* ---------------------------------------------------------
   TRANSFORMAR TEXTO EM PARÁGRAFOS
   --------------------------------------------------------- */

function renderizarTextoSeguro(
  texto = ""
) {

  const blocos =
    String(texto)
      .replace(/\r\n/g, "\n")
      .split(/\n\s*\n/)
      .map(
        bloco =>
          bloco.trim()
      )
      .filter(Boolean);


  return blocos
    .map(
      bloco => {

        const seguro =
          escapeHtmlPublic(
            bloco
          )
          .replace(
            /\n/g,
            "<br>"
          );

        return `<p>${seguro}</p>`;

      }
    )
    .join("");

}
function getCoverUrl(
  coverPath
) {

  if (!coverPath) {
    return "";
  }


  const {
    data
  } =
    window.supabaseClient
      .storage
      .from("news-media")
      .getPublicUrl(
        coverPath
      );


  return data.publicUrl;

}

/* ---------------------------------------------------------
   BUSCAR GALERIA DA NOTÍCIA
   --------------------------------------------------------- */

async function buscarGaleriaNoticia(
  newsId
) {

  if (!newsId) {
    return [];
  }


  const {
    data,
    error
  } =
    await window.supabaseClient
      .from("news_images")
      .select(`
        id,
        news_id,
        storage_path,
        alt_text,
        position
      `)
      .eq(
        "news_id",
        newsId
      )
      .order(
        "position",
        {
          ascending: true
        }
      );


  if (error) {

    console.error(
      "Erro ao carregar galeria:",
      error
    );

    throw error;

  }


  return data || [];

}

/* ---------------------------------------------------------
   EXPORT
   --------------------------------------------------------- */

async function buscarVideosNoticia(newsId) {
  if (!newsId) return [];
  const { data, error } = await window.supabaseClient
    .from("news_videos")
    .select("id, news_id, video_url, caption, position")
    .eq("news_id", newsId)
    .order("position", { ascending: true });
  if (error) {
    console.warn("Não foi possível carregar vídeos da notícia:", error.code || "erro");
    return [];
  }
  return data || [];
}

function validarUrlVideoEmbed(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return "";
    const youtube = url.hostname === "www.youtube-nocookie.com" && /^\/embed\/[A-Za-z0-9_-]{11}$/.test(url.pathname);
    const vimeo = url.hostname === "player.vimeo.com" && /^\/video\/[0-9]{6,15}$/.test(url.pathname);
    return youtube || vimeo ? url.href : "";
  } catch {
    return "";
  }
}
window.CMTNoticias = {

  buscarNoticiasPublicadas,

  buscarNoticiaPorSlug,

  buscarGaleriaNoticia,

  buscarVideosNoticia,

  validarUrlVideoEmbed,

  formatarDataPublicacao,

  getNoticiaUrl,

  getCoverUrl,

  escapeHtml:
    escapeHtmlPublic,

  renderizarTextoSeguro

};
