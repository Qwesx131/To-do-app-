// Kør når siden loader
window.onload = function () {
  let savedList = JSON.parse(localStorage.getItem("shoppingList")) || [];
  savedList.forEach(item => addItemToDOM(item));
};

// Tilføj ny vare
function addItem() {
  let input = document.getElementById("itemInput");
  let item = input.value.trim();
  if (item === "") return;

  addItemToDOM(item);

  // Gem i localStorage
  let shoppingList = JSON.parse(localStorage.getItem("shoppingList")) || [];
  shoppingList.push(item);
  localStorage.setItem("shoppingList", JSON.stringify(shoppingList));

  input.value = "";
}

// Tilføj vare til DOM
function addItemToDOM(item) {
  let ul = document.getElementById("list");
  let li = document.createElement("li");
  li.textContent = item;

  // Fjern-knap
  let removeBtn = document.createElement("button");
  removeBtn.textContent = "❌";
  removeBtn.style.marginLeft = "10px";
  removeBtn.style.background = "red"
  removeBtn.style.borderRadius = "4px"
  removeBtn.style.marginLeft = "20vw"
  removeBtn.onclick = function () {
    li.remove();
    removeFromStorage(item);
  };

  li.appendChild(removeBtn);
  ul.appendChild(li);
}

// Fjern vare fra localStorage
function removeFromStorage(item) {
  let shoppingList = JSON.parse(localStorage.getItem("shoppingList")) || [];
  shoppingList = shoppingList.filter(i => i !== item);
  localStorage.setItem("shoppingList", JSON.stringify(shoppingList));
}

// EventListeners til knapper
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addBtn").addEventListener("click", addItem);
 
});
