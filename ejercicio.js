var fact;
fact = prompt("Ingrese el número al cual quiere calcular el factorial");

//contador++ significa sumale 1 a la variable
var acumulador = 1;
//for(contador  |   condicion de salida    |  paso )
for(var contador = 1; contador <= fact; contador++){
    acumulador = acumulador * contador;
}

alert ("el resultado del factorial de "+fact+" es "+acumulador)
