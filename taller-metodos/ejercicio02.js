//Ejercicio 2. Convertir temperaturas
const temperaturas = [0, 15, 25, 30, 40];
function convertirAFahrenheit(temperaturas){
    const fahrenheit = temperaturas.map(temperatura => (temperatura * 9 / 5) + 32);
    return fahrenheit;
}
console.log("Temperaturas en °F");
console.log(convertirAFahrenheit(temperaturas));