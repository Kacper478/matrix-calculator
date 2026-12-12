import * as matrixOperations from "./modules/matrixOperations.js"
import { showSystemOfEquations } from "./modules/cramersOperations.js";
import { loadState } from "./modules/storage.js";


const matrixSelection = document.getElementById("matrixSelection");


const resultDiv = document.getElementById("resultDiv");
// Buttons
const additionButton = document.getElementById("additionButton");
const substractionButton = document.getElementById("substractionButton");
const multiplicationButtonAB = document.getElementById("multiplicationButtonAB");
const multiplicationButtonBA = document.getElementById("multiplicationButtonBA");
const transpositionButton = document.getElementById("transpositionButton");
const determinantButton = document.getElementById("determinantButton");
const inverseButton = document.getElementById("inverseButton");
const scalarMultiplicationButton = document.getElementById("scalarMultiplicationButton");

const solveSystemButton = document.getElementById("solveSystemButton");

// Getting matrix element's value out of document
function readMatrix(formId) {
  const rows = document.querySelectorAll(`#${formId} .row`);

  return [...rows].map(row =>
    [...row.querySelectorAll(".matrixElement")].map(input => Number(input.value))
  );
}
loadState();
let matrixA = readMatrix("firstMatrixForm");
let matrixB = readMatrix("secondMatrixForm");
let cramersMatrix = readMatrix("cramersMatrixForm");

// Handling matrix updates
document.addEventListener("input", (event) => {
  if (!event.target.matches(".matrixElement")) return;
  
  const form = event.target.closest(".matrixForm") ? event.target.closest(".matrixForm") : event.target.closest("#cramersMatrixForm");
  if (!form) return;

  if (event.target.value === "") return;

  if (form.id === "firstMatrixForm") {
    matrixA = readMatrix("firstMatrixForm");
  } else if (form.id === "secondMatrixForm") {
    matrixB = readMatrix("secondMatrixForm");
  } else if (form.id === "cramersMatrixForm") {
    cramersMatrix = readMatrix("cramersMatrixForm")
  }
});

// Handling case in which user lefts empty input
document.addEventListener("focusout", (event) => {
  if (!event.target.matches(".matrixElement")) return;
  if (event.target.value !== "") return;

  event.target.value = 0;
  event.target.dispatchEvent(new Event("input", { bubbles: true }));
});

// Function to regenerate matrix when rows or columns number changes
function generateMatrix(formId) {
  const form = document.getElementById(formId);
  
  const [rowInput, columnInput] = form.querySelectorAll(".inputContainer input");
  const matrixHTML = form.querySelector(".matrix");

  const rows = Number(rowInput.value);
  const columns = Number(columnInput.value);

  const oldValues = readMatrix(formId);
  matrixHTML.innerHTML = "";

  for (let i = 0; i < rows; i++) {
    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 0; j < columns; j++) {
      const input = document.createElement("input");

      input.type = "number";
      input.value = oldValues[i]?.[j] ?? 0;
      input.classList.add("matrixElement");

      row.appendChild(input);
    }

    matrixHTML.appendChild(row);
  }

  if (formId === "firstMatrixForm") matrixA = readMatrix(formId);
  else matrixB = readMatrix(formId);

  // Support for Cramer's matrix
  if (formId === "firstMatrixForm") {
    const cramersMatrixHTML = document.querySelector("#cramersMatrixForm .matrix");
  
    const oldCramersMatrix = [...cramersMatrixHTML.querySelectorAll(".matrixElement")]
      .map(input => input.value);

      cramersMatrixHTML.innerHTML = "";

      for (let i = 0; i < rows; i++) {
        const row = document.createElement("div");
        row.classList.add("row");

        const input = document.createElement("input");
        input.type = "number";
        input.value = oldCramersMatrix[i] ?? 0;
        input.classList.add("matrixElement");

        row.appendChild(input);
        cramersMatrixHTML.appendChild(row);
      }
  }
}

// Rendering output on input's click
function renderResultMatrix(matrix, targetId = "resultDiv") {
  const target = document.getElementById(targetId);
  target.innerHTML = "";

  const matrixDiv = document.createElement("div");
  matrixDiv.classList.add("matrix");

  matrix.forEach(rowData => {
    const rowDiv = document.createElement("div");
    rowDiv.className = "row";

    rowData.forEach(value => {
      const input = document.createElement("input");
      input.className = "matrixElement";
      input.type = "number";
      input.value = value;
      input.readOnly = true;
      rowDiv.appendChild(input);
    });

    matrixDiv.appendChild(rowDiv);
  });

  target.appendChild(matrixDiv);
}

document.addEventListener("change", (event) => {
  const form = event.target.closest(".matrixForm");
  if (!form) return;
  if (!event.target.closest(".inputContainer")) return;

  generateMatrix(form.id);
});

additionButton.addEventListener("click", (event) => {
  try {
    renderResultMatrix(matrixOperations.matrixAddition(matrixA, matrixB));
  } catch (error) {
    resultDiv.innerHTML = `<p class="mt-3 text-red-600 font-bold">${error.message}</p>`;
    return;
  }
})
substractionButton.addEventListener("click", (event) => {
  try {
    renderResultMatrix(matrixOperations.matrixSubstraction(matrixA, matrixB));
  } catch (error) {
    resultDiv.innerHTML = `<p class="mt-3 text-red-600 font-bold">${error.message}</p>`;
  }
})
multiplicationButtonAB.addEventListener("click", (event) => {
  try {
    renderResultMatrix(matrixOperations.matricesMultiplication(matrixA, matrixB));
  } catch (error) {
    resultDiv.innerHTML = `<p class="mt-3 text-red-600 font-bold">${error.message}</p>`;
  }
})
multiplicationButtonBA.addEventListener("click", (event) => {
  try {
    renderResultMatrix(matrixOperations.matricesMultiplication(matrixB, matrixA));
  } catch (error) {
    resultDiv.innerHTML = `<p class="mt-3 text-red-600 font-bold">${error.message}</p>`;
  }
})
transpositionButton.addEventListener("click", (event) => {
  if (matrixSelection.value == "A") {
    renderResultMatrix(matrixOperations.transpose(matrixA));
  } else if (matrixSelection.value == "B") {
    renderResultMatrix(matrixOperations.transpose(matrixB));
  }
})
determinantButton.addEventListener("click", (event) => {
  let outputParagraph = document.createElement("p");
  outputParagraph.classList.add("text-lg");

  let matrixSelectionValue = matrixSelection.value;
  let det = matrixOperations.laplace(
    matrixSelectionValue == "A" ? matrixA : matrixB
  );

  outputParagraph.textContent = `det[${matrixSelectionValue}] = ${det}`;
  resultDiv.innerHTML = "";
  resultDiv.appendChild(outputParagraph);
})
inverseButton.addEventListener("click", (event) => {
  try { 
    let matrixSelectionValue = matrixSelection.value;
    let currentMatrix = (matrixSelectionValue == "A") ? matrixA : matrixB;
    const [det, cofactorMatrix] = matrixOperations.matrixInversion(currentMatrix);

    resultDiv.innerHTML = "";

    // Hint
    let hintParagraph = document.createElement("p");
    hintParagraph.classList.add("text-xl", "text-gray-500");
    hintParagraph.textContent = `${matrixSelectionValue}⁻¹ = 1/det[${matrixSelectionValue}] · (${matrixSelectionValue}ᵗ)ᶜ`;
    resultDiv.appendChild(hintParagraph);


    // Output
    let outputDiv = document.createElement("div");
    outputDiv.classList.add("flex", "items-center", "gap-2", "mt-3.5");

    let outputParagraph = document.createElement("p");
    outputParagraph.classList.add("text-2xl");
    outputParagraph.textContent = `${matrixSelectionValue}⁻¹ = 1/${det} · `;
    outputDiv.appendChild(outputParagraph);

    let matrixContainer = document.createElement("div");
    matrixContainer.id = "matrixContainer";
    outputDiv.appendChild(matrixContainer);

    resultDiv.appendChild(outputDiv);
    renderResultMatrix(cofactorMatrix, "matrixContainer");
  } catch (error) {
    resultDiv.innerHTML = `<p class="mt-3 text-red-600 font-bold">${error.message}</p>`;
  }
})
scalarMultiplicationButton.addEventListener("click", (event) => {
  let scalarInput = document.getElementById("scalarInput");
  let scalarValue = Number(scalarInput.value);
  let matrixSelectionValue = matrixSelection.value;
  let currentMatrix = (matrixSelectionValue == "A") ? matrixA : matrixB;
  renderResultMatrix(matrixOperations.multiplyMatrixByScalar(currentMatrix, scalarValue));
})

solveSystemButton.addEventListener("click", showSystemOfEquations);

// cramersOperations.js uses readMatrix function
export { readMatrix }