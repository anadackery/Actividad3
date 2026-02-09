let jugar = true;

while (jugar) {
 
  let numeroComputadora = Math.floor(Math.random() * 9) + 1;

  
  let numeroUsuario = parseInt(prompt("Ingrese un número entre 3 y 6:"));


  while (numeroUsuario < 3 || numeroUsuario > 6) {
    numeroUsuario = parseInt(
      prompt("Número inválido. Ingrese un número entre 3 y 6:")
    );
  }


  let eleccion = prompt(
    "¿Su número es mayor, menor o igual al de la computadora? (mayor/menor/igual)"
  ).toLowerCase();

  while (
  eleccion !== "mayor" &&
  eleccion !== "menor" &&
  eleccion !== "igual"
) {
  eleccion = prompt(
    "Opción inválida. Debe escribir: mayor, menor o igual."
  ).toLowerCase();
}

  
  let resultado = "";
  let acierto = false;

  if (numeroUsuario > numeroComputadora) {
    resultado = "mayor";
    acierto = eleccion === "mayor";
  } else if (numeroUsuario < numeroComputadora) {
    resultado = "menor";
    acierto = eleccion === "menor";
  } else {
    resultado = "igual";
    acierto = eleccion === "igual";
  }


  if (acierto) {
    alert(
      "La computadora eligió " + numeroComputadora +
      ", usted eligió " + numeroUsuario +
      ". Su elección es " + resultado +
      ". ¡Ha adivinado!"
    );
  } else {
    alert(
      "La computadora eligió " + numeroComputadora +
      ", usted eligió " + numeroUsuario +
      ". Su elección es " + resultado +
      ". No ha adivinado."
    );
  }

  let respuesta = prompt("¿Desea jugar otra vez? (SI/NO)").toUpperCase();

  if (respuesta !== "SI") {
    alert("Gracias por jugar.\nNombre: Beatriz Dackery\nCarnet: 26000511");
    jugar = false;
  }
}