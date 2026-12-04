function matrixAddition(a, b) {
  if (a.length !== b.length || a.some((row, i) => row.length !== b[i].length)) {
    throw new Error("Matrices must have the same dimensions.");
  }

  const result = a.map((row, i) =>
    row.map((value, j) => value + b[i][j])
  );

  return result;
}

function matrixSubstraction(a, b) {
  if (a.length !== b.length || a.some((row, i) => row.length !== b[i].length)) {
    throw new Error("Matrices must have the same dimensions.");
  }

  const result = a.map((row, i) =>
    row.map((value, j) => value - b[i][j])
  );

  return result;
}

function matricesMultiplication(a, b) {
  const rowsA = a.length;
  const colsA = a[0].length;
  const rowsB = b.length;
  const colsB = b[0].length;

  if (colsA !== rowsB) {
    throw new Error("The number of columns in the first matrix must equal the number of rows in the second.");
  }

  const result = [];
  for (let i = 0; i < rowsA; i++) {
    result[i] = [];
    for (let j = 0; j < colsB; j++) {
      let sum = 0;
      for (let k = 0; k < colsA; k++) {
        sum += a[i][k] * b[k][j];
      }
      result[i][j] = sum;
    }
  }
  return result;
}

function scalarMultiply(matrix, scalar) {
  return matrix.map(row => row.map(value => value * scalar));
}

function transpose(matrix) {
  return matrix.length === 0 ? [] : matrix[0].map((_,col) => matrix.map(row => row[col]))
}

function laplace(m) {
  const n = m.length;
  if (n === 1) return m[0][0];
  if (n === 2) return m[0][0] * m[1][1] - m[0][1] * m[1][0];

  let det = 0;
  for (let j = 0; j < n; j++) {
    const minor = m.slice(1).map(w => w.filter((_, c) => c !== j));
    det += (j % 2 === 0 ? 1 : -1) * m[0][j] * laplace(minor);
  }
  return det;
}

// Returns matrix without row i and column j
function minor(M, i, j) {
  return M
    .filter((_, r) => r !== i)
    .map(row => row.filter((_, c) => c !== j));
}

function findCofactorMatrix(A) {
  const n = A.length;
  if (!A.every(row => row.length === n)) {
    throw new Error("Matrix must be square");
  }
  if (n === 1) return [[1]];

  return A.map((_, i) =>
    A.map((_, j) => ((i + j) % 2 === 0 ? 1 : -1) * laplace(minor(A, i, j)))
  );
}

function matrixInversion(matrix) {
  let det = laplace(matrix);
  if (det == 0) throw new Error("The inverse matrix does not exist");

  let transposedMatrix = transpose(matrix);

  let cofactorMatrix = findCofactorMatrix(transposedMatrix);

  return [det, cofactorMatrix];
}

function multiplyMatrixByScalar(matrix, scalar) {
  return matrix.map(row => row.map(element => element * scalar));
}

export {matrixAddition, matrixSubstraction, matricesMultiplication, scalarMultiply, transpose, laplace, matrixInversion, multiplyMatrixByScalar};