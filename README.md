# Matrix Calculator

A simple, browser-based matrix calculator. Enter the values of two matrices, pick an operation, and the result appears instantly below. No installation or server required.

## Features

**Input**
- Two editable matrices, **A** and **B**
- Adjustable number of rows and columns for each matrix

**Operations on two matrices**
- Addition: `A + B`
- Subtraction: `A − B`
- Multiplication: `A × B` and `B × A`

**Operations on a single matrix**
- Choose which matrix to use (A or B)
- Transposition
- Determinant
- Inverse
- Multiplication by a scalar: `k · matrix`

**Systems of linear equations**
- Solve `A·x = b` using **Cramer's rule**
- Matrix A holds the coefficients of the unknowns, and vector **b** holds the constant terms
- The system must have the same number of equations as unknowns (A must be square)

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/Kacper478/matrix-calculator.git
   ```
2. Open the project folder:
   ```bash
   cd matrix-calculator
   ```
3. Open `index.html` in your web browser.

## Usage

1. Set the dimensions of Matrix A and Matrix B using the **Rows** and **Columns** fields.
2. Fill in the matrix values.
3. Click an operation button. The result is displayed in the **Result** section.

### Solving a system of equations

1. Enter the coefficients of the system in **Matrix A**.
2. Enter the constant terms in the vector **b**.
3. Click **Solve the system** to get the solution.

**Example:** with the default values, the system is

```
1x + 2y + 3z = 2
4x + 5y + 6z = 1
7x + 8y + 9z = 3
```

The default matrix is singular (its determinant is 0), so Cramer's rule cannot give a unique solution. Change a few values to try a solvable system.

## Notes and Limitations

- **Dimension rules apply.** Addition and subtraction need matrices of the same size. For `A × B`, the number of columns in A must equal the number of rows in B.
- **Determinant and inverse** are only defined for square matrices.
- **The inverse** exists only when the determinant is non-zero.
- **Cramer's rule** requires a square matrix A with a non-zero determinant.

## Contributing

Suggestions and pull requests are welcome. Feel free to open an issue to report a bug or propose a feature.