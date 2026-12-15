/* Manual Randomlocke · lógica de la página

   Índice
   1. Utilidades
   2. Pestañas
   3. Diálogo del profesor
   4. Pokémon especiales (datos, carruseles y buscador)
   5. Formato según el número de jugadores
   6. Guardar como PDF
   7. Tabla de tipos (iconos, datos y calculadora)
   8. Zonas de la guía (datos)
   9. Buscador global de la cabecera
   10. Enlaces internos bajo el título (Aventura, Torneo y Guía)
   11. Botón «volver arriba»
   12. Barra de pestañas en móvil (menú desplegable)
*/

// ======================================================================
// 1. UTILIDADES
// ======================================================================

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// ======================================================================
// 2. PESTAÑAS
// ======================================================================

$$("[data-ir]").forEach(
  (b) =>
    (b.onclick = () => {
      $$("[data-ir], section").forEach((e) => e.classList.remove("activo"));
      b.classList.add("activo");
      $("#" + b.dataset.ir).classList.add("activo");
    }),
);

// Enlaces del texto que llevan a otra pestaña: <a href="#id" data-pestana="pestaña">
$$("[data-pestana]").forEach((a) => {
  a.onclick = (e) => {
    e.preventDefault();
    $(`[data-ir="${a.dataset.pestana}"]`).click();
    const destino = $(a.getAttribute("href"));
    if (destino) {
      destino.open = true;
      destino.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
});

// ======================================================================
// 3. DIÁLOGO DEL PROFESOR
// ======================================================================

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

// ======================================================================
// 4. POKÉMON ESPECIALES: [número, nombre, tipos, habilidad]
// ======================================================================

// Las imágenes se cargan de PokeAPI. Si una falla, prueba img/pokemon/NÚMERO.png y después muestra el número.
const RUTA_IMAGENES =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/";

// --- Datos ---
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

// --- Carruseles ---
const TITULOS = { Legendario: "Legendarios", Singular: "Singulares", Pseudolegendario: "Pseudolegendarios" };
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

// --- Buscador de la pestaña ---
const limpiar = (t) => t.trim().toLowerCase();
$("#buscar").oninput = (e) => {
  const q = limpiar(e.target.value),
    hallados = [];
  if (q.length > 1)
    for (const [cat, lista] of Object.entries(POKEMON))
      lista.forEach((p) => {
        if (limpiar(p[1]).includes(q)) hallados.push(p[1] + ": " + cat);
      });
  $("#resultado").textContent = q.length > 1 ? hallados.join(" | ") || "No está en las listas." : "";
};

// ======================================================================
// 5. FORMATO SEGÚN EL NÚMERO DE JUGADORES
// ======================================================================

function formato() {
  const j = Number($("#jugadores").value);
  let t = "Este reglamento contempla de 3 a 16 jugadores.";
  if (j >= 3 && j <= 6)
    t = "Liguilla: " + (j * (j - 1)) / 2 + " enfrentamientos por minitorneo, " + (j - 1) + " por jugador.";
  else if (j >= 7 && j <= 16)
    t =
      "Sistema suizo a " +
      (j <= 8 ? 3 : 4) +
      " rondas." +
      (j % 2 ? " Al ser impares, alguien descansa en cada ronda." : "");
  $("#formato").textContent = t;
}
$("#jugadores").oninput = formato;
formato();

// ======================================================================
// 6. GUARDAR COMO PDF (abre todos los desplegables)
// ======================================================================

window.addEventListener("beforeprint", () => $$("details").forEach((d) => (d.open = true)));

// ======================================================================
// 7. TABLA DE TIPOS (calculadora): [nombre, color, x2 contra, x0,5 contra, x0 contra]
// ======================================================================

// --- Iconos de los tipos (color y dibujo SVG de cada uno) ---
const ICONOS = {
  "normal": {
    "color": "#9fa19f",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M60.46 21.867c3.12-4.29 2.43-10.33-1.69-13.79-4-3.36-9.82-3.11-13.54.39A28.7 28.7 0 0 0 35 6.587c-3.6 0-7.05.67-10.23 1.88-3.71-3.5-9.53-3.74-13.54-.39-4.13 3.46-4.81 9.49-1.69 13.79-2.17 4.05-3.4 8.67-3.4 13.58 0 15.91 12.95 28.86 28.86 28.86s28.86-12.95 28.86-28.86c0-4.91-1.23-9.53-3.4-13.58M35 56.307c-11.5 0-20.86-9.36-20.86-20.86S23.5 14.587 35 14.587s20.86 9.36 20.86 20.86S46.5 56.307 35 56.307\"></path></svg>"
  },
  "fighting": {
    "color": "#ff8000",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M37.365 30.09h21.8v9.88h-21.8zm13.33-22v17.66h8.47V8.09zm-4.86 0h-8.47v17.66h8.47zm-13.2 0h-8.47v23.22h8.47zm-13.33 0h-8.47v23.22h8.47zm14.03 31.43h-22.5v12.97l14.41 9.42 33.92-10.46v-7.38h-25.83v-4.55\"></path></svg>"
  },
  "flying": {
    "color": "#81b9ef",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M17.149 24.35c-1.94 4.43-7.5 23.12-8.81 33.15-.67 5.09-1.31 6.86 0 7.25 1.66.5 8.65-10.31 11.14-14.47 0 0 15.92 2.39 24.09-7.79.19-.24-.02-.59-.32-.53-3.22.55-14.81 2.34-19.94.35 0 0 20.89.81 30.38-14.67.13-.2-.08-.46-.3-.38-3.29 1.19-17.5 5.86-26.01 3.66 0 0 13.83-.81 24.28-10.31s11.31-14.3 10.56-15.05c-1.42-1.42-8.65 2.16-14.47 3.99s-13.14 3.99-17.96 4.99-8.81 1.08-12.64 9.81\"></path></svg>"
  },
  "poison": {
    "color": "#9141cb",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M64.15 57.2c0 3.46-13.05 6.26-29.15 6.26S5.85 60.66 5.85 57.2c0-2.75 8.29-5.09 19.8-5.93.55-4.68 4.52-8.31 9.35-8.31s8.8 3.63 9.35 8.31c11.51.84 19.8 3.17 19.8 5.93M13.76 17.74c0 6.186 5.014 11.2 11.2 11.2s11.2-5.014 11.2-11.2-5.014-11.2-11.2-11.2-11.2 5.014-11.2 11.2m27.53 14.35a6.64 6.64 0 1 0 13.28 0 6.64 6.64 0 0 0-13.28 0\"></path></svg>"
  },
  "ground": {
    "color": "#915121",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M48.935 11.84h8.31v8.31h-8.31zm-24.44 6.49h6.48v6.48h-6.48zm-14.3-13.64h10.81V15.5h-10.81zm53.89 39.29v-2.11l-29.09-11.61-29.09 11.61v2.11l29.09 11.6zm.08 5.31-29.17 11.78-29.16-11.78-1.47 3.64 30.63 12.38 30.64-12.38z\"></path></svg>"
  },
  "rock": {
    "color": "#afa981",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"m55.355 14.645 2.67 11.72-14.39-14.39zl-8.43-8.43h-23.85l-16.86 16.86v23.85l8.23 8.23-4.49-19.72 24.21 24.21-19.72-4.49 8.63 8.63h23.85l8.43-8.43-19.72 4.49 24.21-24.21-4.49 19.72 8.43-8.43v-23.85z\"></path></svg>"
  },
  "bug": {
    "color": "#91a119",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M34.995 24.88c8.1 0 15.19-3.44 19.07-8.57-3.88-6.28-10.97-10.49-19.07-10.49s-15.19 4.21-19.07 10.49c3.88 5.13 10.97 8.57 19.07 8.57m22.84-4.26c-4.56 5.02-11.7 8.47-19.88 9.14l10.93 34.42c8.67-5.52 14.42-15.13 14.42-26.08 0-6.49-2.02-12.5-5.47-17.48m-45.67 0c4.56 5.02 11.7 8.47 19.88 9.14l-10.93 34.42c-8.67-5.52-14.42-15.13-14.42-26.08 0-6.49 2.02-12.5 5.47-17.48m22.83 30.75c1.66 0 3.31-.37 4.83-1.09l-1.3-4.74a6.55 6.55 0 0 1-7.07 0l-1.3 4.74c1.53.72 3.18 1.09 4.83 1.09zm0 9.14c2.53 0 4.98-.48 7.27-1.36l-1.33-4.85a15.1 15.1 0 0 1-5.94 1.21c-2.08 0-4.08-.42-5.94-1.21l-1.33 4.85c2.29.88 4.74 1.36 7.27 1.36\"></path></svg>"
  },
  "ghost": {
    "color": "#704170",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M61.39 34.165c-2.45-.58-4.47.48-5.75 1.48.49-2.06.77-4.09.77-6.02 0-11.82-9.58-21.4-21.4-21.4s-21.4 9.58-21.4 21.4c0 1.93.28 3.96.77 6.02-1.28-.99-3.31-2.06-5.75-1.48-3.51.83-6.4 5.88-6.57 10.24-.03.9 1.07 1.36 1.67.69.97-1.09 2.24-2.21 3.12-1.84 2.88 1.22 3.1 6.32 5.87 6.32 2.43 0 4.52-2.43 5.54-3.86 4.66 8.79 11.84 16.06 16.74 16.06s12.07-7.26 16.74-16.06c1.02 1.43 3.11 3.86 5.54 3.86 2.77 0 2.99-5.1 5.87-6.32.88-.37 2.15.74 3.12 1.84.6.67 1.71.21 1.67-.69-.17-4.36-3.06-9.41-6.57-10.24zm-31.59-2.74c-1.78.83-4.48-1.18-6.03-4.5s-1.35-6.68.43-7.51 4.48 1.18 6.03 4.5 1.36 6.68-.43 7.51m16.45-4.5c-1.55 3.32-4.25 5.33-6.03 4.5s-1.98-4.2-.43-7.51c1.55-3.32 4.25-5.33 6.03-4.5s1.98 4.2.43 7.51\"></path></svg>"
  },
  "steel": {
    "color": "#60a1b8",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"m37.65 22.145 9.18 32.02 17.37-12.62-8.03-24.71zm11.3 10.25c-2.52 0-4.56-2.04-4.56-4.56s2.04-4.56 4.56-4.56 4.56 2.04 4.56 4.56-2.04 4.56-4.56 4.56m-14.4.61-4.29-14.95 24.07-6.9-1.28-3.93h-36.1L5.8 41.545zm-11.87-22.98c1.87 0 3.38 1.51 3.38 3.38s-1.51 3.38-3.38 3.38-3.38-1.51-3.38-3.38 1.51-3.38 3.38-3.38m13.01 26.95L10 44.605l25 18.17 6.69-4.87z\"></path></svg>"
  },
  "fire": {
    "color": "#e62829",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M50.89 34.818c-5.32-5.15-3.66-9.14-1.21-11.26 0 0-6.53-.79-8.85 4.53-2.33 5.32 2.16 8.06 2.16 8.06s-6.48-2.58-4.66-8.9c1.61-5.56 4.57-8.48 3.24-14.38-1.5-6.67-10.97-9.49-15.55-7.74 3.2 1.08 5.51 4.09 5.51 7.66 0 4.16-3.29 6.92-7.71 11.39-5.11 5.15-10.32 10.97-10.32 20.31 0 10.78 6.65 17.45 14.62 19.87-4.04-1.93-12.45-7.99-11.4-19.65 1.1-12.3 12.89-20.7 12.89-20.7s-2.54 4.26-1.43 11.16c.62 3.88 3.4 8.65 6.05 10.72 3.72 2.91 8.64 5.93 7.93 11.45-.67 5.18-7.55 7.5-11.02 7.71 1.58.26 3.19.37 4.78.32 11.81 0 20.58-8.78 20.58-18.12 0-7.39-3.54-10.43-5.62-12.43z\"></path></svg>"
  },
  "water": {
    "color": "#2980ef",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M50.65 38.215s-3.96-6.86-5.85-9.78c-1.97-3.07-3.82-6.73-5.26-12.61-1.44-5.87-2.22-11.53-4.54-11.53s-3.1 5.65-4.54 11.53c-1.44 5.87-3.29 9.53-5.26 12.61-1.88 2.93-5.85 9.78-5.85 9.78a18 18 0 0 0-2.58 9.32c0 10.03 8.2 18.17 18.23 18.17s18.23-8.13 18.23-18.17c0-3.41-.95-6.59-2.58-9.32M35 61.605c-8.18 0-14.61-6.1-14.61-10.5 0-2.91 6.43 2.52 14.61 2.52s14.61-5.43 14.61-2.52c0 4.41-6.43 10.5-14.61 10.5\"></path></svg>"
  },
  "grass": {
    "color": "#3fa129",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M8.247 62.85h17.63s4.82-44.39 2.33-44.39-19.96 44.39-19.96 44.39m29.6 0h17.62s8.31-44.39 5.82-44.39-23.44 44.39-23.44 44.39m-5.99 0 12.8-25.44s4.66-30.26 2.49-30.26-13.14 26.94-13.14 26.94l-2.16 28.76z\"></path></svg>"
  },
  "electric": {
    "color": "#fac000",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M34.623 3.568c2.5 1.14 12.84 6.04 19.84 12.22.31.27.34.75.07 1.06-1.55 1.8-6.66 7.75-12.82 14.99-.27.32-.24.8.07 1.08 1.8 1.59 7.48 6.69 10.91 10.43.28.3.26.77-.04 1.06-2.98 2.87-17.73 17.06-23.45 21.97-.3.26-.76-.02-.67-.41.74-3.02 2.8-11.05 4.99-16.89.12-.31.02-.66-.25-.86-2.15-1.64-11.56-8.86-17.74-14.4a.746.746 0 0 1-.16-.91c1.36-2.62 7.8-14.72 18.32-29.07.21-.29.6-.4.92-.25z\"></path></svg>"
  },
  "psychic": {
    "color": "#ef4179",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M35 12.935c.29 0 .59.16.72.48 2.62 6.29 8.79 10.32 15.47 10.32.71 0 1.43-.05 2.15-.14h.11c.63 0 1.01.73.61 1.26-4.58 5.98-4.58 14.34-.02 20.33.4.52.01 1.25-.61 1.25h-.11c-.72-.09-1.43-.14-2.14-.14-6.68 0-12.85 4.02-15.47 10.32-.13.32-.43.48-.72.48s-.59-.16-.72-.48c-2.62-6.29-8.79-10.32-15.47-10.32-.71 0-1.43.05-2.15.14h-.11c-.63 0-1.01-.73-.61-1.26 4.58-5.98 4.58-14.34.02-20.33-.4-.52-.01-1.25.61-1.25h.11c.72.09 1.43.14 2.14.14 6.68 0 12.85-4.02 15.47-10.32.13-.32.43-.48.72-.48m0-8.7c-3.84 0-7.28 2.29-8.75 5.84-1.23 2.96-4.22 4.96-7.44 4.96-.34 0-.68-.02-1.02-.07-.4-.05-.81-.08-1.22-.08-3.62 0-6.88 2.02-8.49 5.27a9.43 9.43 0 0 0 .95 9.95c2.19 2.88 2.19 6.9 0 9.77a9.43 9.43 0 0 0-.97 9.96 9.42 9.42 0 0 0 8.49 5.28c.41 0 .82-.03 1.23-.08.34-.04.69-.07 1.03-.07 3.22 0 6.21 1.99 7.44 4.96a9.45 9.45 0 0 0 8.75 5.84c3.84 0 7.28-2.29 8.75-5.84 1.23-2.96 4.22-4.96 7.44-4.96.34 0 .68.02 1.02.07.4.05.81.08 1.22.08 3.62 0 6.88-2.02 8.49-5.27a9.43 9.43 0 0 0-.95-9.95c-2.19-2.88-2.19-6.9 0-9.77 2.21-2.89 2.58-6.7.97-9.96a9.42 9.42 0 0 0-8.49-5.28c-.41 0-.82.03-1.23.08-.34.04-.69.07-1.03.07-3.22 0-6.21-1.99-7.44-4.96A9.46 9.46 0 0 0 35 4.235\"></path></svg>"
  },
  "ice": {
    "color": "#3fd8ff",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M28.048 8.385 35 1.435l6.95 6.95L35 15.336zM8.14 54.72h9.83v-9.83H8.14zm26.858 13.847 6.95-6.951-6.95-6.951-6.95 6.95zM61.86 15.399v9.83h-9.83v19.6L35 54.659l-17.03-9.83v-19.6H8.14v-9.83h9.83v9.77L35 15.339l17.03 9.83v-9.77zm-34.08 15.57 8.36-4.83-2.55-4.42-10.86 6.27h-.05v12.6h5.11v-9.62zm24.25 23.75h9.83v-9.83h-9.83z\"></path></svg>"
  },
  "dragon": {
    "color": "#5060e1",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M9.04 20.631c-8.41 11.05-7.23 26.81 3.02 36.47 1.09-3.6 3.14-6.95 6.1-9.6a20.9 20.9 0 0 1-4.04-10.48c-5.13-3.92-7-10.56-5.08-16.4zm51.92 0c1.92 5.84.05 12.48-5.08 16.4-.38 3.88-1.82 7.47-4.04 10.48 2.96 2.65 5.01 5.99 6.1 9.6 10.25-9.65 11.43-25.42 3.02-36.47zm-12.95 1.33c-1.12-7.41-3.63-15.73-4.89-19.64-.22-.68-1.26-.66-1.44.03-1.17 4.28-2.6 11.09-3.24 14.2-1.07-.2-2.29-.32-3.42-.32s-2.35.11-3.42.32c-.64-3.11-2.07-9.91-3.24-14.2-.19-.69-1.22-.72-1.44-.03-1.26 3.91-3.78 12.22-4.89 19.64-2.67 2.99-4.3 6.93-4.3 11.33 0 6.35 3.37 13.85 8.39 18.21l1.38 12.27c0 1.8 3.37 4.41 7.53 4.41s7.53-2.62 7.53-4.41l1.38-12.27c5.02-4.36 8.39-11.86 8.39-18.21 0-4.4-1.63-8.34-4.3-11.33zm-21.55 23.51c-2.98-.92-5.06-3.61-5.15-6.73-.12-3.67.07-7.59.07-7.59l9.2 15.41c-1.61-.37-2.97-.74-4.12-1.09m17.1 0c-1.14.35-2.51.73-4.12 1.09l9.2-15.41s.19 3.92.07 7.59a7.285 7.285 0 0 1-5.15 6.73\"></path></svg>"
  },
  "dark": {
    "color": "#50413f",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M63.57 31.575c-.42 5.34-3.3 11.6-10.35 17.38 0 0-7.54 6.66-18.22 6.66s-18.22-6.66-18.22-6.66c-7.05-5.78-9.93-12.05-10.35-17.38-.71-9.15 6.83-17.19 6.83-17.19s3.31 4.48 10.98 6.8c-.94 2.26-1.52 4.89-1.52 7.84 0 11.12 5.5 18.39 12.28 18.39s12.28-8.24 12.28-18.39c0-2.97-.48-5.62-1.32-7.9 7.53-2.33 10.78-6.74 10.78-6.74s7.55 8.04 6.83 17.19m-31.39-9.07c-.96 2-1.58 4.89-1.58 7.72 0 5.08 1.97 9.19 4.39 9.19s4.39-4.12 4.39-9.19c0-2.84-.61-5.73-1.58-7.72-.9.04-1.84.05-2.81.02-.97.03-1.91.02-2.81-.02\"></path></svg>"
  },
  "fairy": {
    "color": "#ef70ef",
    "svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 70 70\" width=\"24\" height=\"24\" fill=\"currentColor\" class=\"MultiTypeSelector-module__type--4BwDc\"><path d=\"M62.91 6.911c-2.18-2.18-15.61-3.16-24.65 5.88-1.55 1.55-2.63 3.4-3.25 5.35-.62-1.96-1.7-3.8-3.25-5.35-9.04-9.04-22.47-8.06-24.65-5.88s-3.16 15.61 5.88 24.65c1.91 1.91 4.26 3.11 6.73 3.61-5 4.33-5.57 11.18-4.61 12.52 1.02 1.42 8.4 3.21 14.31-.94-.27.79-.53 1.6-.79 2.44-2.47 8.08-3.39 14.96-2.07 15.36 1.33.41 4.41-5.81 6.88-13.89.62-2.03 1.15-3.99 1.56-5.79.41 1.8.94 3.76 1.56 5.79 2.47 8.08 5.55 14.3 6.88 13.89s.4-7.29-2.07-15.36c-.26-.84-.52-1.65-.79-2.44 5.91 4.15 13.3 2.36 14.31.94.96-1.34.39-8.18-4.61-12.52 2.47-.5 4.82-1.7 6.73-3.61 9.04-9.04 8.06-22.47 5.88-24.65zm-27.9 28.05c-4.31 0-8.04-2.45-9.9-6.03 5.01-.02 9.15-3.74 9.81-8.57.02-.12.17-.12.18 0 .66 4.83 4.8 8.56 9.81 8.57-1.86 3.58-5.59 6.03-9.9 6.03\"></path></svg>"
  }
};

// --- Datos de los tipos ---
// Iconos opcionales: img/tipos/NOMBRE.png (en minúsculas y sin tildes)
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
// Con 2 tipos se toma el mejor multiplicador de los dos ataques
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

// ======================================================================
// 8. ZONAS DE LA GUÍA
// ======================================================================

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

// ======================================================================
// 9. BUSCADOR GLOBAL: primero los títulos, después cualquier texto del manual
// ======================================================================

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

// ======================================================================
// 10. ENLACES INTERNOS: un enlace por cada desplegable de la página
// ======================================================================

["aventura", "torneo", "guia"].forEach((id) => {
  const sec = $("#" + id);
  const lista = [...sec.children].filter((e) => e.tagName === "DETAILS");
  const barra = document.createElement("nav");
  barra.className = "subnav no-pdf";
  lista.forEach((d, i) => {
    d.id = d.id || `${id}-${i + 1}`;
    const a = document.createElement("a");
    a.href = "#" + d.id;
    a.textContent = d.querySelector("summary").textContent.trim().replace(/^\d+\.\s*/, ""); // sin el «7.» del título
    a.onclick = (e) => {
      e.preventDefault();
      d.open = true;
      d.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    barra.append(a);
  });
  sec.querySelector("h2").after(barra);
});

// ======================================================================
// 11. BOTÓN «VOLVER ARRIBA» (en todas las pestañas menos Presentación y Tabla de tipos)
// ======================================================================

const FLECHA =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"></path><path d="M5 12l7-7 7 7"></path></svg>';

["descarga", "aventura", "torneo", "ajustes", "guia"].forEach((id) => {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "subir no-pdf";
  boton.title = "Volver arriba";
  boton.setAttribute("aria-label", "Volver arriba");
  boton.innerHTML = FLECHA;
  boton.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  $("#" + id).append(boton);
});

// ======================================================================
// 12. BARRA DE PESTAÑAS EN MÓVIL: menú desplegable «☰»
// ======================================================================

const barraPestanas = $("body > nav");

// Agrupa los botones en una lista y añade el botón del menú (solo se ve en móvil)
const listaPestanas = document.createElement("div");
listaPestanas.className = "lista-pestanas";
listaPestanas.append(...$$("nav [data-ir]"));

const botonMenu = document.createElement("button");
botonMenu.type = "button";
botonMenu.className = "menu-movil";
botonMenu.setAttribute("aria-label", "Abrir menú de pestañas");
barraPestanas.append(botonMenu, listaPestanas);

// El botón muestra la pestaña actual
const etiquetaMenu = () => {
  botonMenu.textContent = "☰  " + $("nav [data-ir].activo").textContent.trim();
};
etiquetaMenu();

const cerrarMenu = () => barraPestanas.classList.remove("abierto");
botonMenu.onclick = () => barraPestanas.classList.toggle("abierto");

// Al elegir una pestaña, el menú se cierra y se actualiza la etiqueta
$$("nav [data-ir]").forEach((b) =>
  b.addEventListener("click", () => {
    etiquetaMenu();
    cerrarMenu();
  }),
);

// También se cierra al pulsar fuera o con Escape
document.addEventListener("click", (e) => {
  if (!barraPestanas.contains(e.target)) cerrarMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cerrarMenu();
});
