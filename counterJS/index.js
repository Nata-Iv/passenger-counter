let countEl = document.getElementById("count-el");
let saveEl = document.getElementById("save-el");
let totalEl = document.getElementById("total-count");

let count = 0;
let totalSum = 0;

function increment() {
  count++;
  countEl.innerText = count;
}

function save() {
  let countStr = count + " - ";
  totalSum += count;
  saveEl.textContent += countStr;
  count = 0;
  countEl.innerText = count;
}

function totalCount() {
  totalEl.innerText = totalSum;
}

function reset() {
  count = 0;
  totalSum = 0;
  saveEl.innerText = "Previous entries: ";
  totalEl.innerText = "";
  countEl.innerText = 0;
}
