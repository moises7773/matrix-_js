const assert = require("assert");

const {
    esMatriz,
    hasSameRowLength,
    isNumericMatrix,
    isValidMatrix,
    getMatrixSize,
    isSquareMatrix,
    canMultiplyMatrices,
    isSupportedForDeterminant,
    transposeMatrix,
    multiplyMatrices,
    determinant2x2,
    determinant3x3,
    determinant,
    cofactorMatrix,
    hasInverse,
    inverseMatrix
} = require("../src/matriz");

function assertMatrixAlmostEqual(actual, expected){
    const epsilon = 1e-10;

    assert.strictEqual(actual.length, expected.length);

    for(let i = 0 ; i < expected.length ; i++){
        assert.strictEqual(actual[i].length, expected[i].length);

        for(let j = 0 ; j < expected[i].length ; j++){
            assert.ok(
                Math.abs(actual[i][j] - expected[i][j]) < epsilon,
                `Esperado ${expected[i][j]} pero se obtuvo ${actual[i][j]} en [${i}][${j}]`
            );
        }
    }
}

const matriz2x2 = [
    [1, 2],
    [3, 4]
];

const matriz3x3 = [
    [1, 2, 3],
    [0, 1, 4],
    [5, 6, 0]
];

assert.strictEqual(esMatriz(matriz2x2), true);
assert.strictEqual(esMatriz([1, 2, 3]), false);

assert.strictEqual(hasSameRowLength(matriz2x2), true);
assert.strictEqual(hasSameRowLength([[1, 2], [3, 4, 5]]), false);

assert.strictEqual(isNumericMatrix(matriz2x2), true);
assert.strictEqual(isNumericMatrix([[1, 2], [3, "4"]]), false);

assert.strictEqual(isValidMatrix(matriz2x2), true);
assert.deepStrictEqual(getMatrixSize([[1, 2, 3], [4, 5, 6]]), {
    rows: 2,
    columns: 3
});

assert.strictEqual(isSquareMatrix(matriz2x2), true);
assert.strictEqual(isSquareMatrix([[1, 2, 3], [4, 5, 6]]), false);

assert.strictEqual(
    canMultiplyMatrices(
        [[1, 2, 3], [4, 5, 6]],
        [[7, 8], [9, 10], [11, 12]]
    ),
    true
);

assert.strictEqual(isSupportedForDeterminant(matriz2x2), true);
assert.strictEqual(isSupportedForDeterminant(matriz3x3), true);

assert.deepStrictEqual(transposeMatrix([[1, 2, 3], [4, 5, 6]]), [
    [1, 4],
    [2, 5],
    [3, 6]
]);

assert.deepStrictEqual(
    multiplyMatrices(
        [[1, 2, 3], [4, 5, 6]],
        [[7, 8], [9, 10], [11, 12]]
    ),
    [
        [58, 64],
        [139, 154]
    ]
);

assert.strictEqual(determinant2x2(matriz2x2), -2);
assert.strictEqual(determinant3x3(matriz3x3), 1);
assert.strictEqual(determinant(matriz2x2), -2);
assert.strictEqual(determinant(matriz3x3), 1);

assert.deepStrictEqual(cofactorMatrix(matriz2x2), [
    [4, -3],
    [-2, 1]
]);

assert.deepStrictEqual(cofactorMatrix(matriz3x3), [
    [-24, 20, -5],
    [18, -15, 4],
    [5, -4, 1]
]);

assert.strictEqual(hasInverse(matriz2x2), true);
assert.strictEqual(hasInverse([[1, 2], [2, 4]]), false);

assertMatrixAlmostEqual(inverseMatrix(matriz2x2), [
    [-2, 1],
    [1.5, -0.5]
]);

assertMatrixAlmostEqual(inverseMatrix(matriz3x3), [
    [-24, 18, 5],
    [20, -15, -4],
    [-5, 4, 1]
]);

console.log("Todos los testeos pasaron correctamente.");
