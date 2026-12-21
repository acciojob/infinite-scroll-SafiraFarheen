//your code here!
//your code here!
const list = document.getElementById("infi-list");
let count = list.children.length;

function addItems(num) {
  for (let i = 0; i < num; i++) {
    count++;
    const li = document.createElement("li");
    li.textContent = `Item ${count}`;
    list.appendChild(li);
  }
}

list.addEventListener("scroll", () => {
  if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
    addItems(2);
  }
});

