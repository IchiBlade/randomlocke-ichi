// ===== UTILIDADES =====
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// ===== PESTAÑAS =====
$$("[data-ir]").forEach((b) => {
  b.onclick = () => {
    $$("[data-ir], section").forEach((e) => e.classList.remove("activo"));
    b.classList.add("activo");
    $("#" + b.dataset.ir).classList.add("activo");
  };
});

// ===== SUB-ÍNDICES DE ENLACES RÁPIDOS (AVENTURA, TORNEO, GUÍA) =====
function construirSubIndices() {
  $$("[data-subindice]").forEach((contenedor) => {
    const seccion = contenedor.closest("section");
    if (!seccion) return;
    const desplegables = [...seccion.querySelectorAll("details")];

    desplegables.forEach((detalle, idx) => {
      const resumen = detalle.querySelector("summary");
      if (!resumen) return;
      if (!detalle.id) detalle.id = `${seccion.id}-item-${idx}`;

      const enlace = document.createElement("a");
      enlace.href = `#${detalle.id}`;
      enlace.textContent = resumen.textContent.trim();
      enlace.addEventListener("click", (e) => {
        e.preventDefault();
        detalle.open = true;
        detalle.scrollIntoView({ behavior: "smooth", block: "start" });
        detalle.classList.add("resaltado");
        setTimeout(() => detalle.classList.remove("resaltado"), 1600);
      });

      contenedor.appendChild(enlace);
    });
  });
}
construirSubIndices();

// ===== DIÁLOGO DEL PROFESOR =====
const frases = $$(".dialogo p");
let n = 0;

function mostrar(paso) {
  n = Math.max(0, Math.min(frases.length - 1, n + paso));
  frases.forEach((p, i) => p.classList.toggle("activo", i === n));
  $("#pagina").textContent = n + 1 + " / " + frases.length;
}

$("#atras").onclick = () => mostrar(-1);
$("#siguiente").onclick = () => mostrar(1);
mostrar(0);

// ===== CARRUSEL: [número, nombre, tipos, habilidad] =====
const RUTA_IMAGENES =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

const POKEMON = {
  Legendario: [
    [144, "Articuno", "Hielo/Volador", "Presión"],
    [145, "Zapdos", "Eléctrico/Volador", "Presión"],
    [146, "Moltres", "Fuego/Volador", "Presión"],
    [150, "Mewtwo", "Psíquico", "Presión"],
    [243, "Raikou", "Eléctrico", "Presión"],
    [244, "Entei", "Fuego", "Presión"],
    [245, "Suicune", "Agua", "Presión"],
    [249, "Lugia", "Psíquico/Volador", "Presión"],
    [250, "Ho-Oh", "Fuego/Volador", "Presión"],
    [377, "Regirock", "Roca", "Cuerpo Puro"],
    [378, "Regice", "Hielo", "Cuerpo Puro"],
    [379, "Registeel", "Acero", "Cuerpo Puro"],
    [380, "Latias", "Dragón/Psíquico", "Levitación"],
    [381, "Latios", "Dragón/Psíquico", "Levitación"],
    [382, "Kyogre", "Agua", "Llovizna"],
    [383, "Groudon", "Tierra", "Sequía"],
    [384, "Rayquaza", "Dragón/Volador", "Bucle Aire"],
    [480, "Uxie", "Psíquico", "Levitación"],
    [481, "Mesprit", "Psíquico", "Levitación"],
    [482, "Azelf", "Psíquico", "Levitación"],
    [483, "Dialga", "Acero/Dragón", "Presión"],
    [484, "Palkia", "Agua/Dragón", "Presión"],
    [485, "Heatran", "Fuego/Acero", "Absorbe Fuego"],
    [486, "Regigigas", "Normal", "Inicio Lento"],
    [487, "Giratina", "Fantasma/Dragón", "Presión"],
    [488, "Cresselia", "Psíquico", "Levitación"],
    [638, "Cobalion", "Acero/Lucha", "Justiciero"],
    [639, "Terrakion", "Roca/Lucha", "Justiciero"],
    [640, "Virizion", "Planta/Lucha", "Justiciero"],
    [641, "Tornadus", "Volador", "Bromista"],
    [642, "Thundurus", "Eléctrico/Volador", "Bromista"],
    [643, "Reshiram", "Dragón/Fuego", "Turbollama"],
    [644, "Zekrom", "Dragón/Eléctrico", "Terravoltaje"],
    [645, "Landorus", "Tierra/Volador", "Poder Arena"],
    [646, "Kyurem", "Dragón/Hielo", "Presión"],
    [716, "Xerneas", "Hada", "Aura Feérica"],
    [717, "Yveltal", "Siniestro/Volador", "Aura Oscura"],
    [718, "Zygarde", "Dragón/Tierra", "Rompeaura"],
    [772, "Código Cero", "Normal", "Armadura Batalla"],
    [773, "Silvally", "Normal", "Sistema Alfa"],
    [785, "Tapu Koko", "Eléctrico/Hada", "Electrogénesis"],
    [786, "Tapu Lele", "Psíquico/Hada", "Psicogénesis"],
    [787, "Tapu Bulu", "Planta/Hada", "Herbogénesis"],
    [788, "Tapu Fini", "Agua/Hada", "Nebulogénesis"],
    [789, "Cosmog", "Psíquico", "Ignorante"],
    [790, "Cosmoem", "Psíquico", "Robustez"],
    [791, "Solgaleo", "Psíquico/Acero", "Guardia Metálica"],
    [792, "Lunala", "Psíquico/Fantasma", "Guardia Espectro"],
    [800, "Necrozma", "Psíquico", "Armadura Prisma"],
    [888, "Zacian", "Hada", "Espada Indómita"],
    [889, "Zamazenta", "Lucha", "Escudo Recio"],
    [890, "Eternatus", "Veneno/Dragón", "Presión"],
    [891, "Kubfu", "Lucha", "Fuerza Mental"],
    [892, "Urshifu", "Lucha/Siniestro", "Puño Invisible"],
    [894, "Regieleki", "Eléctrico", "Transistor"],
    [895, "Regidrago", "Dragón", "Mandíbula Dragón"],
    [898, "Calyrex", "Psíquico/Planta", "Nerviosismo"],
    [896, "Glastrier", "Hielo", "Relincho Blanco"],
    [897, "Spectrier", "Fantasma", "Relincho Negro"],
    [905, "Enamorus", "Hada/Volador", "Gran Encanto"],
    [1001, "Wo-Chien", "Siniestro/Planta", "Tablilla Debacle"],
    [1002, "Chien-Pao", "Siniestro/Hielo", "Espada Debacle"],
    [1003, "Ting-Lu", "Siniestro/Tierra", "Caldero Debacle"],
    [1004, "Chi-Yu", "Siniestro/Fuego", "Abalorio Debacle"],
    [1007, "Koraidon", "Lucha/Dragón", "Latido Oricalco"],
    [1008, "Miraidon", "Eléctrico/Dragón", "Motor Hadrónico"],
    [1014, "Okidogi", "Veneno/Lucha", "Cadena Tóxica"],
    [1015, "Munkidori", "Veneno/Psíquico", "Cadena Tóxica"],
    [1016, "Fezandipiti", "Veneno/Hada", "Cadena Tóxica"],
    [1017, "Ogerpon", "Planta", "Competitivo"],
    [1024, "Terapagos", "Normal", "Teracambio"],
  ],
  Singular: [
    [151, "Mew", "Psíquico", "Sincronía"],
    [251, "Celebi", "Psíquico/Planta", "Cura Natural"],
    [385, "Jirachi", "Acero/Psíquico", "Dicha"],
    [386, "Deoxys", "Psíquico", "Presión"],
    [489, "Phione", "Agua", "Hidratación"],
    [490, "Manaphy", "Agua", "Hidratación"],
    [491, "Darkrai", "Siniestro", "Mal Sueño"],
    [492, "Shaymin", "Planta", "Cura Natural"],
    [493, "Arceus", "Normal", "Multitipo"],
    [494, "Victini", "Psíquico/Fuego", "Tinovictoria"],
    [647, "Keldeo", "Agua/Lucha", "Justiciero"],
    [648, "Meloetta", "Normal/Psíquico", "Dicha"],
    [649, "Genesect", "Bicho/Acero", "Descarga"],
    [719, "Diancie", "Roca/Hada", "Cuerpo Puro"],
    [720, "Hoopa", "Psíquico/Fantasma", "Prestidigitador"],
    [721, "Volcanion", "Fuego/Agua", "Absorbe Agua"],
    [801, "Magearna", "Acero/Hada", "Coránima"],
    [802, "Marshadow", "Lucha/Fantasma", "Experto"],
    [807, "Zeraora", "Eléctrico", "Absorbe Electricidad"],
    [808, "Meltan", "Acero", "Imán"],
    [809, "Melmetal", "Acero", "Puño Férreo"],
    [893, "Zarude", "Siniestro/Planta", "Defensa Hoja"],
    [1025, "Pecharunt", "Veneno/Fantasma", "Títere Tóxico"],
  ],
  Pseudolegendario: [
    [149, "Dragonite", "Dragón/Volador", "Fuerza Mental"],
    [248, "Tyranitar", "Roca/Siniestro", "Chorro Arena"],
    [373, "Salamence", "Dragón/Volador", "Intimidación"],
    [376, "Metagross", "Acero/Psíquico", "Cuerpo Puro"],
    [445, "Garchomp", "Dragón/Tierra", "Velo Arena"],
    [635, "Hydreigon", "Siniestro/Dragón", "Levitación"],
    [706, "Goodra", "Dragón", "Herbívoro / Hidratación"],
    [784, "Kommo-o", "Dragón/Lucha", "Antibalas / Insonorizar"],
    [887, "Dragapult", "Dragón/Fantasma", "Cuerpo Puro / Allanamiento"],
    [998, "Baxcalibur", "Dragón/Hielo", "Termoconversión"],
  ],
};

const COLORES = {
  Normal: "#9099a1",
  Lucha: "#ce406a",
  Volador: "#8fa8dd",
  Veneno: "#ab6ac8",
  Tierra: "#d97746",
  Roca: "#c7b78b",
  Bicho: "#90c12c",
  Fantasma: "#5269ac",
  Acero: "#5a8ea1",
  Fuego: "#ff9c54",
  Agua: "#4d90d5",
  Planta: "#63bb5b",
  Eléctrico: "#d9b100",
  Psíquico: "#f97176",
  Hielo: "#5fbdb0",
  Dragón: "#0a6dc4",
  Siniestro: "#5a5366",
  Hada: "#ec8fe6",
};

const TITULOS = {
  Legendario: "Legendarios",
  Singular: "Singulares",
  Pseudolegendario: "Pseudolegendarios",
};

for (const [cat, lista] of Object.entries(POKEMON)) {
  $("#carruseles").insertAdjacentHTML(
    "beforeend",
    `<h3>${TITULOS[cat]} (${lista.length})</h3><div class="carrusel">` +
      lista
        .map(
          ([num, nombre, tipos, hab]) =>
            `<div class="ficha"><div class="foto"><img src="${RUTA_IMAGENES}${num}.png" alt="${nombre}" loading="lazy" onerror="if(!this.dataset.l){this.dataset.l=1;this.src='img/pokemon/${num}.png'}else{this.replaceWith('#${num}')}"></div><div class="datos"><b>${nombre}</b><br>Tipo: ${tipos
              .split("/")
              .map((t) => `<span class="tipo" style="background:${COLORES[t]}">${t}</span>`)
              .join("")}<br>Habilidad: ${hab}</div></div>`,
        )
        .join("") +
      "</div>",
  );
}

// Buscador de Pokémon especiales
const limpiar = (t) => t.trim().toLowerCase();
$("#buscar").oninput = (e) => {
  const q = limpiar(e.target.value);
  const hallados = [];
  if (q.length > 1) {
    for (const [cat, lista] of Object.entries(POKEMON)) {
      lista.forEach((p) => {
        if (limpiar(p[1]).includes(q)) hallados.push(p[1] + ": " + cat);
      });
    }
  }
  $("#resultado").textContent = q.length > 1 ? hallados.join(" | ") || "No está en las listas." : "";
};

// ===== FORMATO DE TORNEO =====
function formato() {
  const j = Number($("#jugadores").value);
  let t = "Este reglamento contempla de 3 a 16 jugadores.";
  if (j >= 3 && j <= 6) {
    t = "Liguilla: " + (j * (j - 1)) / 2 + " enfrentamientos por minitorneo, " + (j - 1) + " por jugador.";
  } else if (j >= 7 && j <= 16) {
    t =
      "Sistema suizo a " +
      (j <= 8 ? 3 : 4) +
      " rondas." +
      (j % 2 ? " Al ser impares, alguien descansa en cada ronda." : "");
  }
  $("#formato").textContent = t;
}
$("#jugadores").oninput = formato;
formato();

// Al guardar como PDF, abre todos los desplegables
window.addEventListener("beforeprint", () => $$("details").forEach((d) => (d.open = true)));

// ===== CALCULADORA DE TIPOS: [nombre, color, x2 contra, x0,5 contra, x0 contra] =====
const TIPOS = [
  ["Normal", "#9fa19f", "", "Roca Acero", "Fantasma"],
  ["Lucha", "#ff8000", "Normal Roca Acero Hielo Siniestro", "Volador Veneno Bicho Psíquico Hada", "Fantasma"],
  ["Volador", "#81b9ef", "Lucha Bicho Planta", "Roca Acero Eléctrico", ""],
  ["Veneno", "#9141cb", "Planta Hada", "Veneno Tierra Roca Fantasma", "Acero"],
  ["Tierra", "#915121", "Veneno Roca Acero Fuego Eléctrico", "Bicho Planta", "Volador"],
  ["Roca", "#afa981", "Volador Bicho Fuego Hielo", "Lucha Tierra Acero", ""],
  ["Bicho", "#91a119", "Planta Psíquico Siniestro", "Lucha Volador Veneno Fantasma Acero Fuego Hada", ""],
  ["Fantasma", "#704170", "Fantasma Psíquico", "Siniestro", "Normal"],
  ["Acero", "#60a1b8", "Roca Hielo Hada", "Acero Fuego Agua Eléctrico", ""],
  ["Fuego", "#e62829", "Bicho Acero Planta Hielo", "Roca Fuego Agua Dragón", ""],
  ["Agua", "#2980ef", "Tierra Roca Fuego", "Agua Planta Dragón", ""],
  ["Planta", "#3fa129", "Tierra Roca Agua", "Volador Veneno Bicho Acero Fuego Planta Dragón", ""],
  ["Eléctrico", "#fac000", "Volador Agua", "Planta Eléctrico Dragón", "Tierra"],
  ["Psíquico", "#ef4179", "Lucha Veneno", "Acero Psíquico", "Siniestro"],
  ["Hielo", "#3dcef3", "Volador Tierra Planta Dragón", "Acero Fuego Agua Hielo", ""],
  ["Dragón", "#5060e1", "Dragón", "Acero", "Hada"],
  ["Siniestro", "#50413f", "Fantasma Psíquico", "Lucha Siniestro Hada", ""],
  ["Hada", "#ef70ef", "Lucha Dragón Siniestro", "Veneno Acero Fuego", ""],
];

let elegidos = [];
const CLAVES =
  "normal fighting flying poison ground rock bug ghost steel fire water grass electric psychic ice dragon dark fairy".split(
    " ",
  );

const icono = (n) => {
  const i = TIPOS.findIndex((t) => t[0] === n);
  const dato = (typeof ICONOS !== "undefined" && ICONOS[CLAVES[i]]) || {};
  return `<span class="icono" style="background:${dato.color || TIPOS[i][1]}">${dato.svg || ""}</span>`;
};

const multiplicador = (atacantes, defensor) =>
  atacantes.length
    ? Math.max(
        ...atacantes.map((a) => {
          const [, , doble, medio, nada] = TIPOS.find((t) => t[0] === a);
          const en = (lista) => lista.split(" ").includes(defensor);
          return en(doble) ? 2 : en(medio) ? 0.5 : en(nada) ? 0 : 1;
        }),
      )
    : 1;

function pintar() {
  $("#elegir").innerHTML = TIPOS.map(([n, c]) => {
    const on = elegidos.includes(n);
    return `<button class="chip" style="--c:${c}" data-tipo="${n}" aria-pressed="${on}" ${!on && elegidos.length === 2 ? "disabled" : ""}>${on ? "✓" : icono(n)}${n}</button>`;
  }).join("");

  $("#dano").innerHTML = [2, 1, 0.5, 0]
    .map((x) => {
      const lista = TIPOS.filter((t) => multiplicador(elegidos, t[0]) === x);
      return lista.length
        ? `<h4>Inflige ${String(x).replace(".", ",")}× a</h4><div class="rejilla">${lista.map(([n, c]) => `<div class="chip" style="--c:${c};background:${c}">${icono(n)}${n}</div>`).join("")}</div>`
        : "";
    })
    .join("");
}

$("#elegir").onclick = (e) => {
  const b = e.target.closest("[data-tipo]");
  if (!b) return;
  const n = b.dataset.tipo;
  elegidos = elegidos.includes(n) ? elegidos.filter((t) => t !== n) : [...elegidos, n].slice(0, 2);
  pintar();
};

$("#limpiar").onclick = () => {
  elegidos = [];
  pintar();
};
pintar();

// ===== ZONAS DE LA GUÍA =====
const ZONAS = {
  "Historia de Teselia": `
Ciudad Engobe|Aspertia City|salvajes, 1 entrenador
Ruta 19|Route 19|salvajes
Arboleda Promesa|Pledge Grove|salvajes
Ruta 20|Route 20|salvajes, 13 entrenadores
Rancho Ocre|Floccesy Ranch|salvajes, 4 entrenadores
Pueblo Ocre|Floccesy Town|3 entrenadores
Escuela de Entrenadores|Trainers' School|3 entrenadores
Gimnasio de Ciudad Engobe|Aspertia Gym|3 entrenadores
Polígono Hormigón|Virbank Complex|salvajes, 6 entrenadores
Ciudad Hormigón|Virbank City|salvajes, 1 entrenador
Gimnasio de Ciudad Hormigón|Virbank Gym|4 entrenadores
Pokéwood|Pokéstar Studios|1 entrenador
Ciudad Porcelana|Castelia City|12 entrenadores
Cloacas Porcelana|Castelia Sewers|salvajes, 9 entrenadores
Castelia Park||salvajes
Pasadizo Ancestral|Relic Passage|salvajes, 10 entrenadores
Gimnasio de Ciudad Porcelana|Castelia Gym|5 entrenadores
Ruta 4|Route 4|salvajes, 12 entrenadores
Zona Desierto|Desert Resort|salvajes, 9 entrenadores
Castillo Ancestral|Relic Castle|salvajes, 3 entrenadores
Ciudad Mayólica|Nimbasa City|9 entrenadores
Ruta 5|Route 5|salvajes, 8 entrenadores
Ruta 16|Route 16|salvajes, 6 entrenadores
Bosque Perdidos|Lostlorn Forest|salvajes, 4 entrenadores
Puente de Fayenza|Driftveil Drawbridge|salvajes
Gimnasio de Ciudad Mayólica|Nimbasa Gym|6 entrenadores
Ciudad Fayenza|Driftveil City|3 entrenadores
Ruta 6|Route 6|salvajes, 9 entrenadores
Gimnasio de Ciudad Fayenza|Driftveil Gym|8 entrenadores
Fragata Plasma (Ciudad Fayenza)|Plasma Frigate (Driftveil)|5 entrenadores
Cueva Electrorroca|Chargestone Cave|salvajes, 13 entrenadores
Cueva Loza|Mistralton Cave|salvajes, 4 entrenadores
Estancia Orientación|Guidance Chamber|salvajes
Ruta 7|Route 7|salvajes, 9 entrenadores
Torre de los Cielos|Celestial Tower|salvajes, 14 entrenadores
Gimnasio de Ciudad Loza|Mistralton Gym|7 entrenadores
Montaña Reversia|Reversal Mountain|salvajes, 15 entrenadores
Villa Horroris|Strange House|salvajes, 2 entrenadores
Pueblo Arenisca|Undella Town|salvajes, 3 entrenadores
Bahía Arenisca|Undella Bay|salvajes, 6 entrenadores
Ruta 14|Route 14|salvajes, 8 entrenadores
Gruta Marina|Seaside Cave|salvajes, 9 entrenadores
Ruta 13|Route 13|salvajes, 11 entrenadores
Pueblo Ladrillo|Lacunosa Town|3 entrenadores
Ruta 12|Route 12|salvajes, 3 entrenadores
Puente Villa|Village Bridge|salvajes, 9 entrenadores
Ruta 11|Route 11|salvajes, 3 entrenadores
Ruta 9|Route 9|salvajes, 5 entrenadores
Centro Comercial|Shopping Mall|3 entrenadores
Ruta 10|Route 10|salvajes, 7 entrenadores
Ciudad Marga|Humilau City|salvajes
Gimnasio de Ciudad Caolín|Opelucid Gym|6 entrenadores
Ciudad Caolín|Opelucid City|5 entrenadores
Ruta 21|Route 21|salvajes, 7 entrenadores
Ruta 22|Route 22|salvajes, 6 entrenadores
Gimnasio de Ciudad Marga|Humilau Gym|8 entrenadores
Fragata Plasma (Ruta 21)|Plasma Frigate (Route 21)|7 entrenadores
Fragata Plasma (Boquete Gigante)|Plasma Frigate (Giant Chasm)|8 entrenadores
Boquete Gigante|Giant Chasm|salvajes, 2 entrenadores
Ruta 23|Route 23|salvajes, 12 entrenadores
Santuario Abundancia|Abundant Shrine|salvajes, 4 entrenadores
Calle Victoria|Victory Road|salvajes, 26 entrenadores
Liga Pokémon|Pokémon League|5 entrenadores
`,
  "Post-game de Teselia": `
Liga Pokémon (revancha)|Pokémon League rematch|5 entrenadores
Palacio de N|N's Castle|1 entrenador
Ruta 15|Route 15|salvajes, 5 entrenadores
Puente Progreso|Marvelous Bridge|salvajes
Bosque Azulejo|Pinwheel Forest|salvajes, 24 entrenadores
Ruta 3|Route 3|salvajes, 10 entrenadores
Cueva Manantial|Wellspring Cave|salvajes, 8 entrenadores
Ciudad Gres|Striaton City|salvajes, 5 entrenadores
Solar de los Sueños|Dreamyard|salvajes, 11 entrenadores
Ruta 2|Route 2|salvajes, 6 entrenadores
Ruta 1|Route 1|salvajes, 7 entrenadores
Ruta 17|Route 17|salvajes, 6 entrenadores
Ruta 18|Route 18|salvajes, 8 entrenadores
Laboratorio Doble P|P2 Laboratory|salvajes, 3 entrenadores
Pueblo Arcilla|Nuvema Town|2 entrenadores
Monte Tuerca|Twist Mountain|salvajes, 13 entrenadores
Sala Iceberg|Iceberg Chamber|salvajes
Túnel Yakón|Clay Tunnel|salvajes, 9 entrenadores
Ruinas Subterráneas|Underground Ruins|salvajes
Sala Pico Roca|Rock Peak Chamber|salvajes
Sala Hierro|Iron Chamber|salvajes
Ciudad Teja|Icirrus City|salvajes, 5 entrenadores
Ruta 8|Route 8|salvajes, 4 entrenadores
Pantano Teja|Moor of Icirrus|salvajes, 4 entrenadores
Torre Duodraco|Dragonspiral Tower|salvajes
Reserva Natural|Nature Preserve|salvajes
Isla Suprema|Faraway Island|salvajes
Paraíso Floral|Flower Paradise|salvajes
Mundo Distorsión|Distortion World|1 entrenador
Otros lugares|Elsewhere|27 entrenadores
Ultrafondo|Ultra Deep Sea|1 entrenador
`,
  Johto: `
Ciudad Olivo|Olivine City|salvajes, 2 entrenadores
Ruta 39|Route 39|salvajes, 4 entrenadores
Faro Olivo|Olivine Lighthouse|9 entrenadores
Ruta 40|Route 40|salvajes, 4 entrenadores
Ruta 41|Route 41|salvajes, 10 entrenadores
Ciudad Orquídea|Cianwood City|salvajes, 6 entrenadores
Ruta 47|Route 47|salvajes, 4 entrenadores
Cueva Acantilado|Cliff Cave|salvajes
Ruta 48|Route 48|salvajes
Ruta 38|Route 38|salvajes, 6 entrenadores
Ciudad Iris|Ecruteak City|salvajes, 16 entrenadores
Torre Quemada|Burned Tower|salvajes, 2 entrenadores
Torre Campana|Bell Tower|salvajes, 3 entrenadores
Ruta 37|Route 37|salvajes, 4 entrenadores
Ruta 36|Route 36|salvajes, 2 entrenadores
Ciudad Malva|Violet City|salvajes, 3 entrenadores
Torre Bellsprout|Sprout Tower|salvajes, 8 entrenadores
Ruta 31|Route 31|salvajes, 1 entrenador
Cueva Oscura|Dark Cave|salvajes
Ruta 30|Route 30|salvajes, 3 entrenadores
Ruta 29|Route 29|salvajes, 2 entrenadores
Ruta 32|Route 32|salvajes, 8 entrenadores
Ruinas Alfa|Ruins of Alph|salvajes, 1 entrenador
Cueva Unión|Union Cave|salvajes, 12 entrenadores
Ruta 33|Route 33|salvajes, 1 entrenador
Pueblo Azalea|Azalea Town|5 entrenadores
Pozo Slowpoke|Slowpoke Well|salvajes, 3 entrenadores
Encinar|Ilex Forest|salvajes, 2 entrenadores
Ruta 34|Route 34|salvajes, 9 entrenadores
Ruta 35|Route 35|salvajes, 9 entrenadores
Parque Nacional|National Park|salvajes, 4 entrenadores
Ciudad Trigal|Goldenrod City|17 entrenadores
Ruta 42|Route 42|salvajes, 3 entrenadores
Monte Mortero|Mt. Mortar|salvajes, 4 entrenadores
Ruta 43|Route 43|salvajes, 6 entrenadores
Lago de la Furia|Lake of Rage|salvajes, 3 entrenadores
Pueblo Caoba|Mahogany Town|12 entrenadores
Ruta 44|Route 44|salvajes, 7 entrenadores
Ciudad Endrino|Blackthorn City|salvajes, 7 entrenadores
Guarida Dragón|Dragon's Den|salvajes, 5 entrenadores
Ruta 45|Route 45|salvajes, 7 entrenadores
Ruta 46|Route 46|salvajes, 3 entrenadores
Ruta 27|Route 27|salvajes, 6 entrenadores
Cataratas Tohjo|Tohjo Falls|salvajes
Ruta 26|Route 26|salvajes, 6 entrenadores
Calle Victoria (Johto)|Victory Road (Johto)|salvajes, 1 entrenador
Ruta 28|Route 28|salvajes
Monte Plateado|Mt. Silver|salvajes
Monte Plateado P1|Mt. Silver 1F|salvajes
Falda Monte Plateado|Mt. Silver Foothills|salvajes
Monte Plateado Sala A|Mt. Silver Chamber A|salvajes
Monte Plateado Sala B|Mt. Silver Chamber B|salvajes
Monte Plateado P3|Mt. Silver 3F|salvajes
Ladera Monte Plateado|Mt. Silver Slopes|salvajes
Cueva Monte Plateado|Mt. Silver Cave|salvajes
Garita del Acantilado|Cliff Edge Gate|salvajes
Ruta Helada|Ice Path|salvajes
Islas Remolino|Whirl Islands|salvajes
Meseta Añil|Indigo Plateau|5 entrenadores
Cima Monte Plateado|Mt. Silver Summit|1 entrenador
Ruinas Sinjoh|Sinjoh Ruins|1 entrenador
`,
};

for (const [titulo, texto] of Object.entries(ZONAS)) {
  const filas = texto
    .trim()
    .split("\n")
    .map((l) => l.split("|"));

  $("#zonas").insertAdjacentHTML(
    "beforeend",
    `<h4>${titulo}</h4><ol class="zonas">` +
      filas
        .map(
          ([es, en, info]) =>
            `<li><span class="zn">${es}</span>${en ? `<span class="ze">${en}</span>` : ""}<span class="zi">${info}</span></li>`,
        )
        .join("") +
      "</ol>",
  );
}

// ===== BUSCADOR GLOBAL =====
const normalizar = (t) =>
  t
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

let indice = null;

function construirIndice() {
  const etiquetas = {};
  $$("nav [data-ir]").forEach((b) => (etiquetas[b.dataset.ir] = b.textContent.trim()));
  indice = [];

  $$("main section").forEach((sec) => {
    sec.querySelectorAll("summary, h2, h3, h4, .ficha, #zonas li, tbody tr, .fila-h, p, li").forEach((el) => {
      if (el.matches("li") && !el.closest("#zonas") && el.querySelector("li")) return;
      const copia = el.cloneNode(true);
      copia.querySelectorAll("*").forEach((x) => x.append(" "));
      const texto = copia.textContent.replace(/\s+/g, " ").trim();
      if (!texto) return;

      const prioridad = el.matches("summary, h2, h3, h4")
        ? 0
        : el.matches(".ficha, #zonas li, tr, .fila-h")
          ? 1
          : 2;

      indice.push({
        el,
        sec: sec.id,
        etiqueta: etiquetas[sec.id] || "",
        texto,
        norm: normalizar(texto),
        prioridad,
      });
    });
  });
}

function cerrarResultados() {
  $("#resultados").hidden = true;
}

function irAlResultado(r) {
  const boton = document.querySelector(`nav [data-ir="${r.sec}"]`);
  if (boton) boton.click();
  const frase = r.el.closest(".dialogo p");
  if (frase) mostrar([...frases].indexOf(frase) - n);
  for (let d = r.el.closest("details"); d; d = d.parentElement.closest("details")) d.open = true;
  r.el.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
  r.el.classList.add("resaltado");
  setTimeout(() => r.el.classList.remove("resaltado"), 2500);
  cerrarResultados();
}

function buscar() {
  const caja = $("#resultados");
  const consulta = normalizar($("#busqueda").value).trim();
  caja.textContent = "";
  if (consulta.length < 2) return cerrarResultados();
  if (!indice) construirIndice();

  const palabras = consulta.split(" ");
  const encontrados = indice
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => palabras.every((w) => r.norm.includes(w)))
    .sort((a, b) => a.r.prioridad - b.r.prioridad || a.i - b.i)
    .slice(0, 25)
    .map(({ r }) => r);

  if (!encontrados.length) {
    const vacio = document.createElement("div");
    vacio.className = "sin-res";
    vacio.textContent = "No hay resultados.";
    caja.append(vacio);
  }

  encontrados.forEach((r) => {
    const b = document.createElement("button");
    b.className = "res";

    const sec = document.createElement("span");
    sec.className = "res-sec";
    sec.textContent = r.etiqueta;

    const txt = document.createElement("span");
    const pos = Math.max(0, r.norm.indexOf(palabras[0]));
    const ini = Math.max(0, pos - 30);
    const frag = r.texto.slice(ini, ini + 110);
    const rel = pos - ini;

    txt.append((ini > 0 ? "…" : "") + frag.slice(0, rel));
    const marca = document.createElement("mark");
    marca.textContent = frag.slice(rel, rel + palabras[0].length);
    txt.append(marca, frag.slice(rel + palabras[0].length) + (ini + 110 < r.texto.length ? "…" : ""));

    b.append(sec, txt);
    b.onclick = () => irAlResultado(r);
    caja.append(b);
  });

  caja.hidden = false;
}

$("#busqueda").addEventListener("input", buscar);
$("#busqueda").addEventListener("focus", buscar);
$("#busqueda").addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarResultados();
  if (e.key === "Enter") {
    const primero = $("#resultados .res");
    if (primero) primero.click();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".buscador")) cerrarResultados();
});