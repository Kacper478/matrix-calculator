import { readMatrix } from "../main.js";

// Build equation
function formatTerm(coefficient, index, isFirst) {
  const subscripts = "₀₁₂₃₄₅₆₇₈₉";
  // Changing index to lower
  const sub = String(index).split("").map(d => subscripts[d]).join("");

  const abs = Math.abs(coefficient);
  const sign = coefficient < 0 ? "-" : "+";
  const number = abs === 1 ? "" : abs; // 1x₁ is just x₁

  // pierwszy składnik: znak tylko dla ujemnych, bez spacji
  if (isFirst) return `${coefficient < 0 ? "-" : ""}${number}x${sub}`;
  return ` ${sign} ${number}x${sub}`;
}

// Displays the system of equations in resultDiv
function showSystemOfEquations() {
  const A = readMatrix("firstMatrixForm");       // Coefficients
  const b = readMatrix("cramersMatrixForm");     // Constant terms (1 column)
  const resultDiv = document.getElementById("resultDiv");

  const lines = A.map((row, i) => {
    let equation = "";
    let isFirst = true;

    row.forEach((value, j) => {
      if (value === 0) return;               // Omiting zero coefficients
      equation += formatTerm(value, j + 1, isFirst);
      isFirst = false;
    });

    if (isFirst) equation = "0";             // The entire row is zero
    return `${equation} = ${b[i][0]}`;
  });

  // Each equation on a seperate line
  resultDiv.innerHTML = `
    <div class="flex items-center gap-2">
      <div class="flex flex-col gap-1 p-2.5 bg-blue-300 border-x-8 border-blue-600 rounded-2xl equationsList">
        ${lines.map(line => `<div>${line}</div>`).join("")}
      </div>
    </div>`;
}

export {showSystemOfEquations};