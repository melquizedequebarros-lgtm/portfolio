/* Estante Melqui: fonte única dos livros e ebooks, usada pela página de livros e pela vitrine do portfólio.
   Para incluir um livro novo, acrescente um objeto em BOOKS. line: negocios | fe | poesia. page: endereço da página própria do livro, se houver */
(function(){
const WA="5581995454948";
const LINES={
  negocios:{name:"Negócios e IA",bg:"#2020CC",ink:"#FFFFFF",mod:"#7A7AFF",mod2:"#FFFFFF"},
  fe:{name:"Fé e estudos bíblicos",bg:"#FFA832",ink:"#1E1E1C",mod:"#1E1E1C",mod2:"#FFFFFF"},
  poesia:{name:"Poesia",bg:"#1E1E1C",ink:"#F5F5F7",mod:"#878787",mod2:"#FFA832"}
};
const BOOKS=[
 {id:"compreendida",line:"negocios",kind:"Ebook",title:"Compreendida, escolhida, lembrada",sub:"O valor do branding e do design",
  desc:"Por que investir em marca e design faz uma empresa ser entendida, preferida e lembrada. Escrito para donos de empresa e gestores que decidem esse investimento.",
  meta:"Edições Executiva e Completa",badge:"Executiva gratuita",free:true},
 {id:"preparados",line:"negocios",kind:"Ebook",title:"Preparados para a IA",sub:"Capacitação em IA para profissionais e empresas",
  desc:"Ter acesso à IA não é o mesmo que saber usar. O ebook mostra por que capacitar pessoas é o que faz a IA dar resultado dentro das empresas.",
  meta:"Edições Essencial e Completa"},
 {id:"ia360",line:"negocios",kind:"Ebook",title:"IA Profissional 360°",sub:"IA aplicada a várias profissões",
  desc:"Como profissionais de diferentes áreas podem usar a IA no trabalho, com casos reais. A nova edição aprofunda todos os capítulos.",
  meta:"Edição ampliada",badge:"Nova edição em produção",soon:true},
 {id:"marca",line:"negocios",kind:"Ebook",title:"Marca não se terceiriza",sub:"Branding na era da IA",
  desc:"Como manter a identidade da marca quando boa parte da produção passa a ser feita com IA. Para equipes de marketing, criativos e gestores.",
  meta:"Edição Essencial · 10 capítulos",badge:"Em produção",soon:true},
 {id:"90dias",line:"negocios",kind:"Ebook",title:"Os Primeiros 90 Dias no Marketing",sub:"Assumir, organizar a casa e provar resultado",
  desc:"Um guia para quem assume a gestão de um departamento de marketing, dividido em três fases: chegar, organizar e provar resultado.",
  meta:"Edição Essencial · 3 fases",badge:"Em produção",soon:true},
 {id:"alem",line:"negocios",kind:"Livro",title:"Além do Prompt",sub:"O manual do AI Engineer para profissionais criativos e de negócio",
  desc:"Manual de estudo e consulta para ir além dos prompts e construir soluções com IA, com código real explicado linha a linha.",
  meta:"12 módulos",badge:"Em produção",soon:true},
 {id:"origem",line:"fe",kind:"Livro",title:"O Design Começou em Deus",sub:"Deus como o primeiro Designer",
  desc:"Uma leitura do design a partir da criação, com princípios, ferramentas e casos reais para quem trabalha criando.",
  meta:"Livro + Workbook ORIGEM",badge:"Lançamento em janeiro de 2027",soon:true,page:"livros/o-design-comecou-em-deus/"},
 {id:"fe-vencer",line:"fe",kind:"Livro",title:"Fé para Vencer",sub:"Declarações de fé",
  desc:"Declarações de fé para os dias que pedem confiança, cura, paz e provisão.",meta:"Livro"},
 {id:"alinhar",line:"fe",kind:"Livro",title:"A.L.I.N.H.A.R",sub:"A disciplina da linguagem cristã",
  desc:"O método para falar e declarar a Palavra no dia a dia e viver a fé como estilo de vida. É a base da mentoria ALINHAR, individual ou em grupo.",
  meta:"Impresso e digital · 14 × 21 cm"},
 {id:"excelente",line:"fe",kind:"Devocional",title:"Espírito Excelente",sub:"21 dias sobre trabalho, liderança e fé",
  desc:"Um devocional para líderes e gestores sobre vocação, trabalho e excelência à luz da Bíblia.",meta:"21 dias",badge:"Gratuito",free:true},
 {id:"bussola",line:"fe",kind:"Devocional",title:"Bússola",sub:"Um devocional para cada dia do ano",
  desc:"Uma palavra, um versículo, uma frase, um conselho e uma oração por dia, para parar de 5 a 10 minutos e entregar o dia a Deus. No formato do celular, para ler e compartilhar.",
  meta:"365 dias · 12 temas · mês a mês no Instagram"},
 {id:"sabedoria",line:"fe",kind:"Devocional",title:"A Arte da Sabedoria",sub:"Provérbios em 31 dias",
  desc:"Um capítulo de Provérbios por dia, com reflexões para o crescimento pessoal, espiritual e profissional.",meta:"31 dias"},
 {id:"1pct",line:"fe",kind:"Ebook",title:"1% ao dia",sub:"Os frutos do Espírito em 100 dias",
  desc:"Crescer um pouco a cada dia: dez dias de prática para cada fruto do Espírito, com exercícios, personagens bíblicos e versículos.",meta:"100 dias"},
 {id:"apocalipse",line:"fe",kind:"Estudo",title:"Os 7 do Apocalipse",sub:"Um estudo dos setes do Apocalipse",
  desc:"Os setes do livro de Apocalipse organizados em blocos de estudo, a partir de um infográfico.",meta:"Edições Essencial e Completa"},
 {id:"50mand",line:"fe",kind:"Apostila",title:"Os 50 mandamentos de Jesus",sub:"Caderno de estudo e prática",
  desc:"Os mandamentos de Jesus reunidos num caderno para estudar, refletir e colocar em prática.",meta:"Caderno de estudo"},
 {id:"vire",line:"fe",kind:"Livro",title:"Vire a chave",sub:"Gestão da vida com base bíblica",
  desc:"Tempo, ideias, demandas, pessoas, emoções e finanças geridos segundo o propósito de Deus, com frameworks, exercícios e personagens bíblicos.",
  meta:"3 partes",badge:"Em produção",soon:true},
 {id:"poesias",line:"poesia",kind:"Livro",title:"Poesias",sub:"Primeira obra",
  desc:"O primeiro livro de poesias de Melquizedeque Barros.",meta:"Poesia",badge:"Em revisão editorial",soon:true},
 {id:"fogo",line:"poesia",kind:"Livro",title:"Geração do Fogo",sub:"Versos",
  desc:"Um livro de versos que também dá origem a frases e conteúdos publicados nas redes.",meta:"Versos"}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function hash(s){let h=7;for(const ch of s)h=(h*31+ch.charCodeAt(0))>>>0;return h}
/* capa tipográfica: blocos modulares da marca, sem diagonais */
function cover(b,small){
  const L=LINES[b.line],h=hash(b.id);let mods="";
  for(let i=0;i<6;i++){const on=(h>>i)&1,hi=i===(h%6);mods+=`<i style="background:${hi?L.mod2:(on?L.mod:"transparent")};${on||hi?"":"outline:1px solid "+L.mod+";outline-offset:-1px;opacity:.5"}"></i>`}
  return `<div class="bk-cover${small?" sm":""}" style="--bk-bg:${L.bg};--bk-ink:${L.ink}" aria-hidden="true">
    <span class="bk-kind">${esc(b.kind)}</span><span class="bk-mods">${mods}</span>
    <span class="bk-t">${esc(b.title)}</span><span class="bk-sub">${esc(b.sub)}</span>
    <span class="bk-a">Melquizedeque Barros</span></div>`;
}
function wa(b){
  const msg=b.soon?`Olá, Melqui! Quero ser avisado do lançamento de "${b.title}".`:(b.free?`Olá, Melqui! Quero receber o ${b.kind.toLowerCase()} "${b.title}".`:`Olá, Melqui! Tenho interesse em "${b.title}".`);
  return `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
}
function cta(b){return b.soon?"Avise-me no lançamento":(b.free?"Quero receber":"Tenho interesse")}
const css=`.bk-cover{position:relative;aspect-ratio:2/3;width:100%;background:var(--bk-bg);color:var(--bk-ink);padding:9% 9% 8%;display:grid;grid-template-rows:auto auto 1fr auto auto;gap:6%;
  font-family:"Archivo",system-ui,sans-serif;overflow:hidden;border-radius:2px 4px 4px 2px;box-shadow:0 1px 0 rgba(0,0,0,.08),0 18px 30px -18px rgba(10,10,40,.55)}
.bk-cover::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6%;background:linear-gradient(90deg,rgba(0,0,0,.22),rgba(0,0,0,0))}
.bk-kind{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:max(9px,.62em);letter-spacing:.14em;text-transform:uppercase;opacity:.8}
.bk-mods{display:grid;grid-template-columns:repeat(6,1fr);gap:4%;width:62%}
.bk-mods i{display:block;aspect-ratio:1}
.bk-t{align-self:end;font-weight:600;font-size:1.32em;line-height:1.02;letter-spacing:-.03em;text-wrap:balance;overflow-wrap:break-word;hyphens:auto}
.bk-sub{font-size:.68em;line-height:1.3;opacity:.82}
.bk-a{font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:max(8px,.52em);letter-spacing:.1em;text-transform:uppercase;opacity:.7;padding-top:4%;border-top:1px solid currentColor;overflow-wrap:anywhere}
.bk-cover.sm .bk-sub{display:none}
.bk-cover.sm .bk-t{font-size:1.02em}`;
try{const st=document.createElement("style");st.id="bk-css";st.textContent=css;document.head.appendChild(st)}catch(e){}
window.MELQUI_BOOKS={BOOKS,LINES,cover,wa,cta,esc};
})();
