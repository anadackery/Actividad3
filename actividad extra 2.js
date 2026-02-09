var year;
year = prompt("¿Qué año quiere evaluar?");
//para 1900
//  1900 % 4? SI, 1900 % 100 SI-> negar, entonces no, 1900 % 400 NO
if(year % 4 == 0 && (year % 100 != 0 || year % 400 == 0)){
  
    alert("es año bisiesto")

}else{
  alert("no es año bisiesto")
}