// ---------- UTILIDADES ----------
function escapeHtml(texto) {
  const d = document.createElement("div");
  d.textContent = texto ?? "";
  return d.innerHTML;
}

// ---------- NAV MÓVIL ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("abierto"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("abierto")));

// ---------- BOTONES DE DRIVE ----------
document.querySelectorAll("[data-drive]").forEach(btn => {
  btn.href = CONFIG.drive[btn.dataset.drive];
  btn.target = "_blank";
  btn.rel = "noopener";
});

// ---------- PLAYLISTS ----------
const contenedorPlaylists = document.getElementById("playlists");
CONFIG.playlists.forEach(pl => {
  const div = document.createElement("div");
  div.className = `playlist pl-${pl.id}`;
  div.innerHTML = `
    <h3>${escapeHtml(pl.titulo)}</h3>
    <p>${escapeHtml(pl.descripcion)}</p>
    ${pl.link
      ? `<a class="btn btn-primary" href="${escapeHtml(pl.link)}" target="_blank" rel="noopener">ESCUCHAR</a>`
      : `<span class="btn btn-secundario deshabilitado">Próximamente</span>`}`;
  contenedorPlaylists.appendChild(div);
});

// ---------- CARTA (ventana que se puede cerrar) ----------
const cartaModal = document.getElementById("cartaModal");
document.getElementById("cartaFirma").textContent = CONFIG.carta.firma;
document.getElementById("cartaContenido").innerHTML = CONFIG.carta.texto
  .split(/\n\s*\n/)
  .map(p => `<p>${escapeHtml(p.trim())}</p>`)
  .join("");

function abrirCarta() {
  cartaModal.hidden = false;
  document.body.style.overflow = "hidden";
}
function cerrarCarta() {
  cartaModal.hidden = true;
  document.body.style.overflow = "";
}
document.getElementById("abrirCarta").addEventListener("click", abrirCarta);
document.getElementById("cerrarCarta").addEventListener("click", cerrarCarta);
cartaModal.addEventListener("click", e => { if (e.target === cartaModal) cerrarCarta(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") cerrarCarta(); });

// ---------- MÁQUINA: FORMULARIO ----------
const LLAVE_PARTICIPO = "kefen-majane-2027-participo";
const form = document.getElementById("formRecuerdo");
const formMsg = document.getElementById("formMsg");
const btnEnviar = document.getElementById("btnEnviar");
const btnMaquina = document.getElementById("btnMaquina");
const maquinaMsg = document.getElementById("maquinaMsg");

function maquinaDisponible() {
  return CONFIG.maquina.abiertaParaTodos || localStorage.getItem(LLAVE_PARTICIPO) === "1";
}

function actualizarBotonMaquina() {
  if (maquinaDisponible()) {
    btnMaquina.disabled = false;
    maquinaMsg.textContent = "";
  } else {
    btnMaquina.disabled = true;
    maquinaMsg.textContent = "Mandá tu momento favorito para abrir la máquina.";
  }
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const datos = new FormData(form);
  btnEnviar.disabled = true;
  formMsg.textContent = "Guardando...";

  try {
    await guardarRecuerdo({
      nombre: datos.get("nombre").trim(),
      favorito: datos.get("favorito").trim()
    });
    localStorage.setItem(LLAVE_PARTICIPO, "1");
    form.reset();
    formMsg.textContent = "¡Listo! Tu momento ya está en la máquina.";
    actualizarBotonMaquina();
  } catch (err) {
    console.error(err);
    formMsg.textContent = "No se pudo guardar. Revisá la conexión y probá de nuevo.";
  } finally {
    btnEnviar.disabled = false;
  }
});

// ---------- MÁQUINA: POST-ITS ----------
const COLORES = ["pi-celeste", "pi-verde", "pi-celeste-claro", "pi-verde-claro"];

async function abrirMaquina() {
  btnMaquina.disabled = true;
  maquinaMsg.textContent = "Cargando recuerdos...";
  const tablero = document.getElementById("tablero");

  try {
    const recuerdos = await listarRecuerdos();
    tablero.innerHTML = recuerdos.length
      ? recuerdos.map((r, i) => {
          const rot = ((i * 37) % 9) - 4; // rotación fija por post-it, entre -4° y 4°
          return `
            <article class="postit ${COLORES[i % COLORES.length]}" style="transform: rotate(${rot}deg)">
              <p class="postit-texto">${escapeHtml(r.favorito)}</p>
              <p class="postit-nombre">— ${escapeHtml(r.nombre)}</p>
            </article>`;
        }).join("")
      : `<p class="galeria-vacia">Todavía no hay momentos guardados.</p>`;

    tablero.hidden = false;
    maquinaMsg.textContent = "";
    tablero.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (err) {
    console.error(err);
    maquinaMsg.textContent = "No se pudo abrir la máquina. Probá de nuevo.";
  } finally {
    btnMaquina.disabled = false;
  }
}

btnMaquina.addEventListener("click", abrirMaquina);
actualizarBotonMaquina();
