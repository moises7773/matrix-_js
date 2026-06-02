/*
1. isMatrix
2. hasSameRowLength
3. isNumericMatrix
4. isValidMatrix
5. getMatrixSize
6. isSquareMatrix
7. canMultiplyMatrices
8. isSupportedForDeterminant
9. transposeMatrix
10. multiplyMatrices
11. determinant2x2
12. determinant3x3
13. determinant
14. cofactorMatrix
15. adjugateMatrix
16. hasInverse
17. inverseMatrix
*/
function esMatriz (matriz){ 
    if (!Array.isArray(matriz) ){
        return false 
    }
    for(let i = 0 ; i < matriz.length ; i++){
        if(!Array.isArray(matriz[i])){
           return false
        }
    }
    return true
}
function hasSameRowLength(matriz){
    if (!esMatriz(matriz)){
        return false
    }
    else {
        for(let i = 0 ; i < matriz.length ; i++){
        for ( let j = i + 1 ; j < matriz.length ; j++){
            if (matriz[i].length !== matriz[j].length){
                return false
            }
        }
    }
    return true
    }

}
function isNumericMatrix (matriz){
    if (hasSameRowLength(matriz)){
        for (let i = 0 ; i < matriz.length ; i++){
            for(let j = 0 ; j< matriz[i].length ; j++){
                if (!Number.isFinite(matriz[i][j])){
                    return false 
                }
            }
        }
        return true
    } else{
        return false
    }
    
}
function isValidMatrix (matriz){
    if (esMatriz(matriz) && hasSameRowLength(matriz) && isNumericMatrix(matriz)){
        return true
    }
    else {
        return false
    }
}
function getMatrixSize (matriz){
    if (isValidMatrix(matriz)){
        let sizeOfmatrix = {};
        sizeOfmatrix.rows = matriz.length;
        sizeOfmatrix.columns = matriz[0].length;
        return sizeOfmatrix;
    } else {
        throw new Error("Por favor ingrese una matriz valida");
    }
}
function isSquareMatrix (matriz){
    if(isValidMatrix(matriz)){
        let size = getMatrixSize(matriz)
        return size.columns === size.rows
    }
        return false
}
function canMultiplyMatrices (AMatriz , Bmatriz ){
    if (isValidMatrix(AMatriz) && isValidMatrix(Bmatriz)){
        return AMatriz[0].length === Bmatriz.length
    }
    return false 
}
function isSupportedForDeterminant (matriz){
    let size = getMatrixSize(matriz)
    if (isSquareMatrix(matriz) && (size.columns === 2 || size.columns === 3)){
        return true
    }
    return false
}
function transposeMatrix(matriz){
    if (isValidMatrix(matriz)){
        let matrizTranspuesta = []
        for (let i = 0 ; i < matriz[0].length ; i++){
            let change = []
            for(let j = 0 ; j < matriz.length ; j++){
                change.push(matriz[j][i])
            }
            matrizTranspuesta.push(change)
        }
        return matrizTranspuesta
    }
    throw new Error("transposeMatrix: la matriz ingresada no es valida")
}
function multiplyMatrices (AMatriz , Bmatriz){
    if(canMultiplyMatrices(AMatriz , Bmatriz)){
        let productoMatrices = [];
        for (let i = 0 ; i < AMatriz.length ; i++){
            let filaNueva = [];
            for(let j = 0 ; j < Bmatriz[0].length ; j++){
                let suma = 0;
                for(let m = 0 ; m < Bmatriz.length ; m++){
                    suma = suma + AMatriz[i][m] * Bmatriz[m][j];
                }
                filaNueva.push(suma);
            }
            productoMatrices.push(filaNueva);
        }
        return productoMatrices;
    }
    throw new Error("multiplyMatrices: las matrices ingresadas no se pueden multiplicar");
}
function determinant2x2(matriz){
    if (isSquareMatrix(matriz) && getMatrixSize(matriz).columns === 2){
        return matriz[0][0] * matriz[1][1] - matriz[0][1] * matriz[1][0]
    }
    throw new Error("determinant2x2: la matriz ingresada debe ser valida y de tamano 2x2")
}
function determinant3x3 (matriz){
    if(isSquareMatrix(matriz) && getMatrixSize(matriz).columns === 3){
        let sarrus = [];
        for (let i = 0 ; i < matriz.length ; i++){
            let fila = [];
            for(let j = 0 ; j < matriz.length ; j++){
                fila.push(matriz[i][j])
            }
            sarrus.push(fila)
        }
        for (let i = 0 ; i < matriz.length ; i++){
            for (let j = 0 ; j < 2 ; j++){
                sarrus[i].push(sarrus[i][j])
            }
        }
        let sumDerecha = 0
        for (let i = 0 ; i < matriz.length ; i++){
            let productoDiagonal = 1
            for (let j = 0 ; j < matriz.length ; j++){
                productoDiagonal = productoDiagonal * sarrus[j][i + j]
            }
            sumDerecha = sumDerecha + productoDiagonal      
        }
         let sumIzquierda = 0
        for (let i = 0 ; i < matriz.length ; i++){
            let productoDiagonal = 1
            for (let j = 0 ; j < matriz.length ; j++){
                productoDiagonal = productoDiagonal * sarrus[j][4 - i - j]
            }
            sumIzquierda = sumIzquierda + productoDiagonal
        }
        return sumDerecha - sumIzquierda
    }
    throw new Error("determinant3x3: la matriz ingresada debe ser valida y de tamano 3x3")
}
function determinant(matriz){
    if(getMatrixSize(matriz).rows === 3){
        return determinant3x3(matriz)
    } else if (getMatrixSize(matriz).rows === 2){
        return determinant2x2(matriz)
    }
    throw new Error ("determinant: por ahora solo se soportan matrices 2x2 y 3x3")
}
function cofactorMatrix(matriz){
    if(isSquareMatrix(matriz) && (getMatrixSize(matriz).columns === 2 || getMatrixSize(matriz).columns === 3)){
        let matrizCofactores = [];
        for(let i = 0 ; i < matriz.length ; i++){
            let filaCofactores = [];
            for(let j = 0 ; j < matriz[i].length ; j++){
                let matrizMenor = [];
                for(let fila = 0 ; fila < matriz.length ; fila++){
                    if(fila !== i){
                        let filaMenor = [];
                        for(let columna = 0 ; columna < matriz[fila].length ; columna++){
                            if(columna !== j){
                                filaMenor.push(matriz[fila][columna]);
                            }
                        }
                        matrizMenor.push(filaMenor);
                    }
                }
                let signo = 1;
                if((i + j) % 2 !== 0){
                    signo = -1;
                }
                if(matrizMenor.length === 1){
                    filaCofactores.push(signo * matrizMenor[0][0]);
                } else {
                    filaCofactores.push(signo * determinant(matrizMenor));
                }
            }
            matrizCofactores.push(filaCofactores);
        }
        return matrizCofactores;
    }
    throw new Error("cofactorMatrix: la matriz ingresada debe ser valida y de tamano 2x2 o 3x3");
}
function hasInverse (matriz){
    if (isSupportedForDeterminant(matriz) && determinant(matriz) !== 0){
        return true
    }
    return false
}
function inverseMatrix(matriz){
    if (hasInverse(matriz)){
        let adjunta = transposeMatrix(cofactorMatrix(matriz));
        let determinante = determinant(matriz)
        for (let i = 0 ; i < adjunta.length ; i++){
            for(let j = 0 ; j < adjunta.length ; j++){
                adjunta[i][j] = adjunta[i][j] / determinante
            }
        }
        return adjunta
    }
    throw new Error("inverseMatrix: la matriz ingresada debe ser valida y de tamano 2x2 o 3x3")
}

module.exports = {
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
}


