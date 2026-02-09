//damos una bienvenida
var estudiante;
estudiante = prompt("Ingrese su nombre");
alert ("Bienvenido "+estudiante);

//vamos a mostrar la lista de cursos disponibles,
//el usuario debería ingresar el numero del curso que le interesa
var curso = 0;
//verificar que el ingreso sea valido

// AND, Y, Conjuncion, &&
// OR, O, Disjuncion, ||
// curso >= 1 || curso <= 2
while(curso != 1 && curso != 2){    
  curso = prompt("¿a cual curso se quiere inscribir? 1. Programacion 2. Matematica");
}
var horarios;

if(curso == 1){
  horarios = "1. lunes 19:00 2. sabado 13:00";
}else{
  horarios = "1. martes 18:00 2. domingo 09:00";
}

var horario_seleccionado;
horario_seleccionado  = prompt("los horarios disponibles son "+horarios);

var carnet 
carnet = prompt ("¿cual es su numero de carnet?");
//aquí se haria la asignacion en la base de datos
alert("Ya fue procesada su asignacion");


