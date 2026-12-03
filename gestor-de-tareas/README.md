# Gestor de tareas en JavaScript

## Descripción

Este proyecto consiste en una aplicación de consola desarrollada en JavaScript que permite administrar tareas de una pequeña empresa. Su propósito es registrar actividades, consultar su información, actualizar sus estados y generar estadísticas sobre las tareas existentes.

La aplicación utiliza funciones, arreglos, objetos y métodos de colección de JavaScript para gestionar la información. Los datos se almacenan en memoria durante la ejecución del programa.

## Objetivo

Desarrollar una aplicación que permita realizar operaciones básicas de gestión de tareas, aplicando los fundamentos de JavaScript y buenas prácticas como la validación de datos, la separación de responsabilidades y la prevención de modificaciones innecesarias en los arreglos originales.

## Tecnologías utilizadas

- JavaScript moderno (ES Modules).
- Node.js 20 o superior.
- Visual Studio Code.

## Estructura del proyecto

```text
gestor-tareas/
│
├── package.json
├── README.md
│
└── src/
    ├── tareas.js
    └── main.js
```

**Descripción de los archivos:**

- `package.json`: contiene la configuración del proyecto y permite utilizar módulos ES.
- `tareas.js`: contiene las funciones encargadas de la lógica y gestión de las tareas.
- `main.js`: ejecuta las funciones y presenta los resultados de las operaciones en consola.
- `README.md`: contiene la documentación del proyecto.

## Funcionalidades

El proyecto implementa las siguientes funcionalidades:

| Código | Funcionalidad | Descripción |
|---|---|---|
| RF-01 | Agregar tarea | Registra una tarea con un ID único y estado inicial pendiente. |
| RF-02 | Listar tareas | Devuelve todas las tareas registradas. |
| RF-03 | Buscar tarea por ID | Busca una tarea mediante su identificador. |
| RF-04 | Actualizar estado | Modifica el estado de una tarea existente. |
| RF-05 | Eliminar tarea | Elimina una tarea según su ID. |
| RF-06 | Filtrar por estado | Obtiene las tareas que coinciden con un estado específico. |
| RF-07 | Obtener resumen | Calcula la cantidad de tareas por cada estado. |
| RF-08 | Consultar pendientes | Comprueba si existe al menos una tarea pendiente. |
| RF-09 | Verificar tareas completadas | Comprueba si todas las tareas están completadas. |
| RF-10 | Ordenar por título | Organiza las tareas alfabéticamente. |
| RF-11 | Obtener títulos | Devuelve un arreglo con los títulos de las tareas. |

## Estructura de una tarea

Cada tarea se representa mediante un objeto con tres propiedades:

```javascript
{
    id: 1,
    titulo: "Estudiar JavaScript",
    estado: "pendiente"
}
```

Los estados permitidos son:

- `pendiente`
- `en_progreso`
- `completada`

Toda tarea nueva se registra inicialmente con el estado `pendiente`.

## Métodos de arreglos utilizados

Para desarrollar las funcionalidades se aplican los siguientes métodos:

| Método | Uso en el proyecto |
|---|---|
| `map()` | Actualizar tareas y obtener sus títulos. |
| `filter()` | Eliminar tareas y filtrar por estado. |
| `find()` | Buscar una tarea por su ID. |
| `reduce()` | Calcular el resumen de tareas. |
| `some()` | Comprobar si existen tareas pendientes. |
| `every()` | Verificar si todas las tareas están completadas. |
| `sort()` | Ordenar las tareas alfabéticamente. |

También se utiliza el operador spread (`...`) para crear copias de arreglos y agregar nuevos elementos sin modificar innecesariamente la colección original.

## Instalación y ejecución

### 1. Requisitos previos

Verificar que Node.js esté instalado:

```bash
node --version
```

Se requiere Node.js 20 o superior.

### 2. Configurar el proyecto

En el archivo `package.json`, incluir la siguiente configuración para habilitar los módulos ES:

```json
{
    "type": "module"
}
```

### 3. Ejecutar la aplicación

Desde la carpeta raíz del proyecto, ejecutar:

```bash
node src/main.js
```

Los resultados de las operaciones se visualizarán en la terminal mediante `console.log()` y `console.table()`.

## Validaciones y escenarios de prueba

El proyecto contempla validaciones para garantizar el correcto funcionamiento de las operaciones:

- No permite registrar tareas con títulos vacíos o compuestos únicamente por espacios.
- No permite actualizar tareas con estados diferentes a los autorizados.
- Genera errores cuando se intenta actualizar una tarea inexistente.
- Devuelve `null` cuando no se encuentra una tarea por su ID.
- Comprueba el comportamiento de las funciones con arreglos vacíos.
- Verifica que las operaciones de modificación y ordenamiento no alteren los arreglos originales.

Se contemplan los 13 escenarios de prueba (CP-01 a CP-13) establecidos en la guía de la actividad evaluable. Sus resultados se comprueban mediante instrucciones condicionales y mensajes en consola.

## Decisiones de diseño

- **Separación de responsabilidades:** las funciones de gestión se encuentran en `tareas.js`, mientras que `main.js` se encarga de ejecutar las operaciones y mostrar sus resultados.
- **Inmutabilidad:** se utilizan métodos que permiten devolver nuevos arreglos sin modificar la colección original.
- **Validación de datos:** se comprueban los títulos y estados antes de realizar las operaciones correspondientes.
- **Identificadores únicos:** los ID se generan tomando como referencia los identificadores existentes.
- **Manejo de errores:** se utiliza `throw new Error()` para informar situaciones no permitidas.

## Alcance y limitaciones

Esta es una aplicación de consola de alcance básico. La información se almacena en memoria mediante un arreglo de objetos, por lo que los datos no se conservan cuando finaliza la ejecución del programa.

No requiere interfaz gráfica, bases de datos ni servicios externos.

---

**Proyecto académico – Módulo II: JavaScript**

Desarrollo práctico de funciones, arreglos, objetos y métodos de colecciones.