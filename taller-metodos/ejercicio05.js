//Ejercicio 5. Buscar un aprendiz por documento
const aprendices = [
{ documento: 101, nombre: "Carlos", programa: "ADSO" },
{ documento: 102, nombre: "María", programa: "Redes" },
{ documento: 103, nombre: "Andrés", programa: "ADSO" },
{ documento: 104, nombre: "Laura", programa: "Multimedia" }
];
function buscarAprendiz(aprendices, documento){
    const aprendizEncontrado = aprendices.find(aprendiz => aprendiz.documento === documento);

    if (aprendizEncontrado !== undefined) {
        return aprendizEncontrado;
    } else {
        return "Aprendiz no encontrado";
    }
}
console.log(buscarAprendiz(aprendices, 103));
console.log(buscarAprendiz(aprendices, 999));