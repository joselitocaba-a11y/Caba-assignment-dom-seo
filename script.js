document.getElementById("changeTextBtn").addEventListener("click", function () {
  document.getElementById("myParagraph").textContent = "🏀 I really enjoy playing basketball the most!";
});

document.getElementById("addItemBtn").addEventListener("click", function () {
  const list = document.getElementById("myList");
  const newItem = document.createElement("li");
  newItem.textContent = "🎵 New hobby added!";
  list.appendChild(newItem);
});

document.getElementById("removeItemBtn").addEventListener("click", function () {
  const list = document.getElementById("myList");
  if (list.lastElementChild) {
    list.removeChild(list.lastElementChild);
  }
});