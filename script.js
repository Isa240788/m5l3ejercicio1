'use strict';

// Sección 1: Repetir palabra

// Referencias al DOM
const inputPalabra = document.getElementById("palabra");
const inputNumero = document.getElementById("numeroRepeticiones");
const btnRepetir = document.getElementById("btnRepetir");
const resultadoRepetir = document.getElementById("resultadoRepetir");

btnRepetir.addEventListener("click", () => {
  const palabra = inputPalabra.value.trim();
  const repeticiones = Number(inputNumero.value);

  // Validar palabra vacía
  if (palabra === "") {
    resultado.textContent = "⚠️ Ingresa una palabra";
    return;
  }

  // Validar que NO tenga números
  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(palabra)) {
    resultadoRepetir.textContent = "⚠️ Ingresa solo letras";
    return;
  }

  // Validar número
  if (isNaN(repeticiones) || repeticiones <= 0) {
    resultadoRepetir.textContent = "⚠️ Ingresa un número válido";
    return;
  }

  // Limpiar resultado
  resultadoRepetir.innerHTML = "";

  // Repetir palabra
  resultadoRepetir.textContent = (palabra + " ").repeat(repeticiones);
});

// Sección 2: Elegir color de resaltar 

const inputColor = document.getElementById("color");
const btnResaltar = document.getElementById("btnResaltar");
const resultadoColor = document.getElementById("resultadoColor");

btnResaltar.addEventListener("click", () => {
  const color = inputColor.value;

  if (!color) {
    resultadoColor.textContent = "⚠️ Selecciona un color válido";
    return;
  }

  // Limpiar resultado
  resultadoColor.innerHTML = "";

  // Crear el texto SOLO cuando se presiona aplicar
  const p = document.createElement("p");
  p.textContent =
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.";

  p.style.backgroundColor = color;
  p.style.padding = "10px";
  p.style.borderRadius = "6px";
  p.style.color = "#fff";

  resultadoColor.appendChild(p);
});


// Sección 3: Operaciones básicas con dos números

// Referencias al DOM
const inputNum1 = document.getElementById("num1");
const inputNum2 = document.getElementById("num2");
const btnCalcular = document.getElementById("btnCalcular");
const resultadoCalcular = document.getElementById("resultadoCalcular");

// Evento click
btnCalcular.addEventListener("click", () => {
  const num1 = Number(inputNum1.value);
  const num2 = Number(inputNum2.value);

  if (isNaN(num1) || isNaN(num2)) {
    resultadoCalcular.textContent = "⚠️ Ingresa dos números válidos";
    return;
  }

  resultadoCalcular.innerHTML = "";

  const ul = document.createElement("ul");

  const resultados = [
    `➕ Suma: ${num1 + num2}`,
    `➖ Resta: ${num1 - num2}`,
    `✖️ Multiplicación: ${num1 * num2}`,
    `➗ División: ${num2 !== 0 ? num1 / num2 : "No se puede dividir por 0"}`
  ];

  resultados.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    ul.appendChild(li);
  });

  resultadoCalcular.appendChild(ul);
});

// Sección 4: Palabra Invertida

const palabraInvertida = document.getElementById("palabraInvertida");
const btnInvertir = document.getElementById("btnInvertir");
const resultadoInvertir = document.getElementById("resultadoInvertir");

btnInvertir.addEventListener("click", () => {
  const palabra = palabraInvertida.value.trim();

  if (palabra === "") {
    resultadoInvertir.textContent = "⚠️ Ingresa una palabra";
    return;
  }

  if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(palabra)) {
    resultadoInvertir.textContent = "⚠️ Ingresa solo letras";
    return;
  }

  const palabraInvertidaFinal = palabra.split("").reverse().join("");

  resultadoInvertir.innerHTML = "";
  const p = document.createElement("p");
  p.textContent = palabraInvertidaFinal;
  resultadoInvertir.appendChild(p);
});
