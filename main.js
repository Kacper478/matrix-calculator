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