# matrix-js

Proyecto de algebra lineal en JavaScript para practicar operaciones con matrices.

## Alcance

El proyecto trabaja con matrices numericas y soporta:

- Validacion de matrices
- Tamano de matrices
- Verificacion de matrices cuadradas
- Verificacion para multiplicacion
- Transpuesta
- Multiplicacion de matrices
- Determinantes 2x2 y 3x3
- Cofactores 2x2 y 3x3
- Verificacion de inversa
- Inversa 2x2 y 3x3

## Estructura

```txt
matrix-js/
  src/
    matriz.js
  tests/
    matrix.testeo.js
  README.md
```

## Uso

```js
const {
    determinant,
    inverseMatrix,
    multiplyMatrices,
    transposeMatrix
} = require("./src/matriz");

const A = [
    [1, 2],
    [3, 4]
];

console.log(determinant(A));
console.log(inverseMatrix(A));
```

## Ejecutar pruebas

Desde la carpeta del proyecto:

```bash
node tests/matrix.testeo.js
```

Si todo esta correcto, veras:

```txt
Todos los testeos pasaron correctamente.
```

## Nota

Por ahora los determinantes, cofactores e inversas estan limitados a matrices 2x2 y 3x3.
