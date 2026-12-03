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

export {matrixAddition, matrixSubstraction, matricesMultiplication, scalarMultiply, transpose};