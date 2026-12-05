import { readMatrix } from "../main.js";

const STORAGE_KEY = "matrixCalculatorState";
const FORM_IDS = {
  matrixA: "firstMatrixForm",
  matrixB: "secondMatrixForm",
  cramersMatrix: "cramersMatrixForm",
};

function saveState() {
  try {
    const state = {};
    for (const [key, formId] of Object.entries(FORM_IDS)) {
      state[key] = readMatrix(formId);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("Could not save state:", error);
  }
}

// Rebuilds inputs of a form from a 2D array and syncs Rows/Columns fields
function fillMatrix(formId, matrix) {
  const form = document.getElementById(formId);
  const matrixHTML = form.querySelector(".matrix");
  matrixHTML.innerHTML = "";

  matrix.forEach(rowData => {
    const row = document.createElement("div");
    row.classList.add("row");

    rowData.forEach(value => {
      const input = document.createElement("input");
      input.type = "number";
      input.value = value;
      input.classList.add("matrixElement");
      row.appendChild(input);
    });

    matrixHTML.appendChild(row);
  });

  const sizeInputs = form.querySelectorAll(".inputContainer input");
  if (sizeInputs.length === 2) {
    sizeInputs[0].value = matrix.length;
    sizeInputs[1].value = matrix[0].length;
  }
}

// Restores saved matrices into the DOM and starts auto-saving
function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved) {
      for (const [key, formId] of Object.entries(FORM_IDS)) {
        fillMatrix(formId, saved[key]);
      }
    }
  } catch (error) {
    console.warn("Could not load state:", error);
  }

  // setTimeout lets the other listeners (updating matrices / regenerating
  // them on size change) finish first, so we save the final DOM state
  const scheduleSave = () => setTimeout(saveState, 0);
  document.addEventListener("input", scheduleSave);
  document.addEventListener("change", scheduleSave);
}

export { loadState };