const userInput = document.getElementById("user-input");
const list = document.getElementById("list");
const submit = document.getElementById("submit");
//
let addItem = () => {
  let InputValue = userInput.value;
  let newItem = document.createElement("div");
  newItem.className = "item";
  newItem.innerHTML = `<p>${InputValue}</p><p class="remove">x</p>`;
  list.appendChild(newItem);
};

submit.addEventListener("click", addItem);
