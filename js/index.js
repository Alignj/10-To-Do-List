//selects
let inputValue = document.getElementById("input-item");
let filter = document.getElementById("filter-item");
let addItemBtn = document.getElementById("submit");
let List = document.getElementById("List");
let form = document.getElementById("form");
let Error = document.getElementById("invalid");
let clearBtn = document.getElementById("clear");

filter.addEventListener("input", filterList);
document.addEventListener("DOMContentLoaded", displayItemsFromStorage);
clearBtn.addEventListener("click", clearList);
form.addEventListener("submit", submited);

function displayItemsFromStorage() {
  let itemsFromStorage = getItemsFromStorage();
  itemsFromStorage.forEach((itemText) => {
    createItem(itemText);
    checkUi();
  });
}

function submited(e) {
  e.preventDefault();
  //validate
  if (inputValue.value == "") {
    Error.innerText = "Please Fill The Field";
    return;
  } else {
    Error.innerText = "";
  }

  addToStorage(inputValue.value);
  createItem(inputValue.value);
  inputValue.value = "";
  checkUi();
}

function createItem(itemText) {
  let newItem = document.createElement("li");
  newItem.className = "item";
  List.appendChild(newItem);
  newItem.innerText = itemText;
  //create remove icon
  let removerIcon = document.createElement("div");
  removerIcon.className = "remove-icon";
  removerIcon.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-square-fill" viewBox="0 0 16 16">
  <path d="M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm3.354 4.646L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708"/>
</svg>`;
  newItem.appendChild(removerIcon);
  // remover icon
  removerIcon.addEventListener("click", () => {
    newItem.remove();
    removeItemFromStorage(newItem.firstChild.textContent);

    checkUi();
  });
}

function getItemsFromStorage() {
  let itemFromStorage;
  if (localStorage.getItem("items") === null) {
    itemFromStorage = [];
  } else {
    itemFromStorage = JSON.parse(localStorage.getItem("items"));
  }
  return itemFromStorage;
}

function addToStorage(item) {
  itemFromStorage = getItemsFromStorage();
  itemFromStorage.push(item);
  localStorage.setItem("items", JSON.stringify(itemFromStorage));
}

function checkUi() {
  let items = List.querySelectorAll(".item");
  if (items.length == 0) {
    clearBtn.style.display = "none";
    filter.style.display = "none";
  } else {
    clearBtn.style.display = "block";
    filter.style.display = "block";
  }
}

checkUi();

function filterList(e) {
  let items = document.querySelectorAll(".item");
  let text = e.target.value.toLowerCase();
  items.forEach((item) => {
    if (item.textContent.indexOf(text) == -1) {
      item.style.display = "none";
    } else {
      item.style.display = "block";
    }
  });
}

function clearList() {
  List.innerHTML = "";
  localStorage.removeItem("items");
  checkUi();
}

function removeItemFromStorage(item) {
  let itemsFromStorage = getItemsFromStorage();
  itemsFromStorage = itemsFromStorage.filter((i) => i !== item);
  localStorage.setItem("items", JSON.stringify(itemsFromStorage));
}
