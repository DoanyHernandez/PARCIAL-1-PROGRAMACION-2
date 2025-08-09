let notas = [];
let nota;

do {
  nota = prompt("Ingrese una nota (0 para terminar):");
  nota = Number(nota);
  if (nota > 0) {
    notas.push(nota);
  }
} while (nota !== 0);

let suma = 0;
for (let i = 0; i < notas.length; i++) {
  suma += notas[i];
}
let promedio = notas.length > 0 ? suma / notas.length : 0;

let mayor7 = 0;
let entre4y7 = 0;
let menor4 = 0;

for (let i = 0; i < notas.length; i++) {
  if (notas[i] > 7) mayor7++;
  else if (notas[i] >= 4 && notas[i] < 7) entre4y7++;
  else if (notas[i] < 4) menor4++;
}

let mensajePromedio = "";
if (promedio > 7 && promedio <= 10) {
  mensajePromedio = "PROMOCIONADO";
} else if (promedio >= 4 && promedio <= 7) {
  mensajePromedio = "REGULAR";
} else if (promedio > 0 && promedio < 4) {
  mensajePromedio = "REPROBADO";
} else {
  mensajePromedio = "ERROR EN PROMEDIO";
}

document.getElementById("resultado").innerHTML =
  `<p>Promedio: ${promedio.toFixed(2)}</p>
   <p>${mensajePromedio}</p>
   <p>Notas mayores a 7: ${mayor7}</p>
   <p>Notas entre 4 y 7: ${entre4y7}</p>
   <p>Notas menores a 4: ${menor4}</p>`;