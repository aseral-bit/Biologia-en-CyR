let especies = [];
let especieActual = null;
let seleccion = null;

fetch("especies.json")
  .then(res => res.json())
  .then(data => {
    especies = data;
    nuevaPregunta();
  });

function nuevaPregunta() {
  document.getElementById("resultado").innerText = "";
  document.getElementById("siguiente").style.display = "none";

  especieActual = especies[Math.floor(Math.random() * especies.length)];

  const img = especieActual.imagenes[
    Math.floor(Math.random() * especieActual.imagenes.length)
  ];

  document.getElementById("imagenPlanta").src = img;

  generarOpciones();
}

function generarOpciones() {
  const opciones = [especieActual.nombre];

  while (opciones.length < 4) {
    const aleatoria = especies[Math.floor(Math.random() * especies.length)].nombre;
    if (!opciones.includes(aleatoria)) {
      opciones.push(aleatoria);
    }
  }

  opciones.sort(() => Math.random() - 0.5);

  const cont = document.getElementById("opciones");
  cont.innerHTML = "";

  opciones.forEach(op => {
    const btn = document.createElement("button");
    btn.innerText = op;

    btn.onclick = () => {
      seleccion = op;
    };

    cont.appendChild(btn);
  });
}

document.getElementById("comprobar").onclick = () => {
  if (!seleccion) return;

  const resultado = document.getElementById("resultado");

  if (seleccion === especieActual.nombre) {
    resultado.innerText = "✅ Correcto";
  } else {
    resultado.innerText = "❌ Incorrecto. Era: " + especieActual.nombre;
  }

  document.getElementById("siguiente").style.display = "block";
};

document.getElementById("siguiente").onclick = () => {
  seleccion = null;
  nuevaPregunta();
};