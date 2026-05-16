let paginas = [];
let paginaActual = 0;

const btnSiguiente = document.getElementById("siguiente");
const btnAnterior = document.getElementById("anterior");
const btnOrdenar = document.getElementById("ordenar");
const btnMezclar = document.getElementById("mezclar");

async function obtenerCartas() {
  const res = await fetch(
    "https://deckofcardsapi.com/api/deck/new/draw/?count=52",
  );

  const data = await res.json();

  return data.cards;
}

function paginar(cartas, cantPorPag) {
  const paginas = [];

  for (let i = 0; i < cartas.length; i += cantPorPag) {
    paginas.push(cartas.slice(i, i + cantPorPag));
  }
  return paginas;
}

function paginaSiguiente() {
  if (paginaActual < paginas.length - 1) {
    paginaActual++;
    renderizarCartas(paginas[paginaActual]);
  } else {
    alert("No quedan cartas en el mazo :(");
  }
}

function paginaAnterior() {
  if (paginaActual > 0) {
    paginaActual--;
    renderizarCartas(paginas[paginaActual]);
  } else {
    alert("Estas en la primer pagina");
  }
}

async function iniciar() {
  const cartas = await obtenerCartas();
  paginas = paginar(cartas, 6);
  await renderizarCartas(paginas[paginaActual]);
  console.log(cartas);
}

async function renderizarCartas(cartas) {
  const contenedor = document.getElementById("cartas");
  contenedor.innerHTML = "";

  cartas.forEach((carta) => {
    const nuevaCarta = Carta.createFromJsonString(JSON.stringify(carta));
    const elementoHtml = nuevaCarta.createHtmlElement();
    contenedor.appendChild(elementoHtml);
  });
}

function obtenerCartasGuardadas() {
  const cartas = [];

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const json = localStorage.getItem(key);
    const carta = Carta.createFromJsonString(json);
    cartas.push(carta);
  }

  return cartas;
}

function renderizarCartasGuardadas(cartas) {
  const contenedor = document.getElementById("cartasGuardadas");

  contenedor.innerHTML = "";

  cartas.forEach((carta) => {
    const elemento = carta.createHtmlElement();
    contenedor.appendChild(elemento);
  });
}

function ordenarCartasPorValor(cartas) {
  const orden = {
    ACE: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    10: 10,
    JACK: 11,
    QUEEN: 12,
    KING: 13,
  };

  return cartas.sort((a, b) => {
    return orden[a.value] - orden[b.value];
  });
}

function mezclarCartas(cartas) {
  const cartasMezcladas = [...cartas];

  for (let i = cartasMezcladas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cartasMezcladas[i], cartasMezcladas[j]] = [
      cartasMezcladas[j],
      cartasMezcladas[i],
    ];
  }

  return cartasMezcladas;
}

function ordenar() {
  btnOrdenar.addEventListener("click", () => {
    const cartas = obtenerCartasGuardadas();
    const cartasOrdenadas = ordenarCartasPorValor(cartas);
    renderizarCartasGuardadas(cartasOrdenadas);
  });
}

function mezclar() {
  btnMezclar.addEventListener("click", () => {
    const cartas = obtenerCartasGuardadas();
    const cartasMezcladas = mezclarCartas(cartas);
    renderizarCartasGuardadas(cartasMezcladas);
  });
}

document.addEventListener("DOMContentLoaded", iniciar);
document.addEventListener("DOMContentLoaded", () => {renderizarCartasGuardadas(obtenerCartasGuardadas());});
document.addEventListener("DOMContentLoaded", ordenar);
document.addEventListener("DOMContentLoaded", mezclar);
btnSiguiente.addEventListener("click", paginaSiguiente);
btnAnterior.addEventListener("click", paginaAnterior);
