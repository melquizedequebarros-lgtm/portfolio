(function () {
  "use strict";

  var cfg = window.IDEAVANTE || { paginas: [] };

  // Aceita só links https (evita javascript: e outros esquemas perigosos)
  function linkSeguro(url) {
    if (typeof url !== "string" || url.length > 500) return null;
    try {
      var u = new URL(url);
      return u.protocol === "https:" ? u.href : null;
    } catch (e) {
      return null;
    }
  }

  function emailValido(email) {
    return typeof email === "string" && email.length <= 120 &&
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email);
  }

  // ---------- Cadastro ----------
  var cadastro = linkSeguro(cfg.cadastroUrl);
  var btnCad = document.getElementById("btn-cadastro");
  if (cadastro) {
    btnCad.href = cadastro;
    btnCad.target = "_blank";
  } else {
    btnCad.hidden = true;
    document.getElementById("cadastro-breve").hidden = false;
  }

  // ---------- Contato ----------
  var contato = document.getElementById("email-contato");
  if (emailValido(cfg.emailContato)) {
    contato.href = "mailto:" + cfg.emailContato;
  } else {
    contato.hidden = true;
  }

  // ---------- Revista ----------
  var paginas = Array.isArray(cfg.paginas) ? cfg.paginas.filter(function (p) {
    return p && typeof p.src === "string" && /^pages\/[a-z0-9_-]+\.(webp|jpg|png)$/i.test(p.src);
  }) : [];

  var palco = document.getElementById("revista");
  var contador = document.getElementById("contador");
  var ant = document.getElementById("ant");
  var prox = document.getElementById("prox");

  function criaImg(p, n) {
    var img = document.createElement("img");
    img.src = p.src;
    img.alt = typeof p.alt === "string" ? p.alt : "Página " + n;
    img.width = 840;
    img.height = 1188;
    img.decoding = "async";
    if (n > 3) img.loading = "lazy";
    img.draggable = false;
    return img;
  }

  function modoEstatico() {
    palco.hidden = true;
    ant.hidden = true;
    prox.hidden = true;
    contador.hidden = true;
    document.getElementById("leitor-erro").hidden = false;
    var lista = document.getElementById("estatico");
    lista.hidden = false;
    paginas.forEach(function (p, i) {
      lista.appendChild(criaImg(p, i + 1));
    });
  }

  if (!paginas.length) {
    modoEstatico();
    return;
  }

  paginas.forEach(function (p, i) {
    var pg = document.createElement("div");
    pg.className = "pagina";
    if (i === 0 || i === paginas.length - 1) pg.setAttribute("data-density", "hard");
    pg.appendChild(criaImg(p, i + 1));
    palco.appendChild(pg);
  });

  function rotulo(idx) {
    if (idx === 0) return "Capa";
    return "Página " + (idx + 1) + " de " + paginas.length;
  }

  try {
    if (typeof St === "undefined" || !St.PageFlip) throw new Error("biblioteca ausente");
    var reduzir = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var livro = new St.PageFlip(palco, {
      width: 840,
      height: 1188,
      size: "stretch",
      minWidth: 260,
      maxWidth: 840,
      minHeight: 368,
      maxHeight: 1188,
      showCover: true,
      usePortrait: true,
      mobileScrollSupport: true,
      maxShadowOpacity: 0.35,
      flippingTime: reduzir ? 1 : 700
    });
    livro.loadFromHTML(palco.querySelectorAll(".pagina"));

    var atualiza = function (idx) {
      contador.textContent = rotulo(idx);
      ant.disabled = idx <= 0;
      prox.disabled = idx >= paginas.length - 1;
    };
    atualiza(0);
    livro.on("flip", function (e) { atualiza(e.data); });

    ant.addEventListener("click", function () { livro.flipPrev(); });
    prox.addEventListener("click", function () { livro.flipNext(); });
    document.addEventListener("keydown", function (e) {
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowRight") livro.flipNext();
      if (e.key === "ArrowLeft") livro.flipPrev();
    });
  } catch (err) {
    // Sem mostrar detalhes técnicos ao leitor
    modoEstatico();
  }
})();
