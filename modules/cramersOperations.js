import { readMatrix } from "../main.js";
import { laplace } from "./matrixOperations.js";

// Changing index to lower
function toSubscript(index) {
  const subscripts = "₀₁₂₃₄₅₆₇₈₉";
  return String(index).split("").map(d => subscripts[d]).join("");
}

// Build equation
function formatTerm(coefficient, index, isFirst) {
  const sub = toSubscript(index);

  const abs = Math.abs(coefficient);
  const sign = coefficient < 0 ? "-" : "+";
  const number = abs === 1 ? "" : abs; // 1x₁ is just x₁

  // pierwszy składnik: znak tylko dla ujemnych, bez spacji
  if (isFirst) return `${coefficient < 0 ? "-" : ""}${number}x${sub}`;
  return ` ${sign} ${number}x${sub}`;
}

function showCramersSolution(A, b) {
  const resultDiv = document.getElementById("resultDiv");
  const n = A.length;

  const detA = laplace(A);
  if (detA === 0) {
    resultDiv.insertAdjacentHTML("beforeend",
      `<p class="mt-3 text-red-600 font-bold">det[A] = 0, so Cramer's rule can't be used (no unique solution).</p>`);
    return;
  }

  const solutions = [];
  for (let i = 0; i < n; i++) {
    // Copy of A with column i replaced by b
    const Ai = A.map((row, r) => row.map((value, c) => (c === i ? b[r][0] : value)));
    const detI = laplace(Ai);
    solutions.push({ index: i + 1, detI, x: Number((detI / detA).toFixed(6)) });
  }

  resultDiv.insertAdjacentHTML("beforeend", `
    <div class="mt-4 flex flex-col gap-1">
      <p class="text-gray-500">det[A] = ${detA}</p>
      ${solutions.map(({ index, detI, x }) =>
        `<p class="text-xl"><span class="font-bold">x${toSubscript(index)}</span> = det[X${toSubscript(index)}] / det[A] = ${detI} / ${detA} = <span class="font-bold">${x}</span></p>`
      ).join("")}
    </div>`);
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

  showCramersSolution(A, b);
}

export {showSystemOfEquations};