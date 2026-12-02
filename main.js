import * as matrixOperations from "./modules/matrixOperations.js"

const matrixElement = document.getElementsByClassName('matrixElement');

// Getting matrix element's value out of document
function readMatrix(formId) {
  const rows = document.querySelectorAll(`#${formId} .row`);

  return [...rows].map(row =>
    [...row.querySelectorAll(".matrixElement")].map(input => Number(input.value))
  );
}
let matrixA = readMatrix("firstMatrixForm");
let matrixB = readMatrix("secondMatrixForm");

// Handling matrix updates
document.addEventListener("input", (event) => {
  if (!event.target.matches(".matrixElement")) return;

  const form = event.target.closest(".matrixForm");
  if (!form) return;

  if (event.target.value === "") return;

  if (form.id === "firstMatrixForm") {
    matrixA = readMatrix("firstMatrixForm");
  } else if (form.id === "secondMatrixForm") {
    matrixB = readMatrix("secondMatrixForm");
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
}

document.addEventListener("change", (event) => {
  const form = event.target.closest(".matrixForm");
  if (!form) return;
  if (!event.target.closest(".inputContainer")) return;

  generateMatrix(form.id);
});