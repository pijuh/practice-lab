const input = document.querySelector("#new-todo");
const addBtn = document.querySelector("#add");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const clearBtn = document.querySelector("#clear-done");

let remaining = 0;

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = text;
  li.appendChild(label);

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.addEventListener("click", () => {
    li.classList.toggle("done");
    remaining += li.classList.contains("done") ? -1 : 1;
    count.textContent = remaining + " left";
  });
  li.appendChild(doneBtn);

  const delBtn = document.createElement("button");
  delBtn.textContent = "Delete";
  delBtn.addEventListener("click", () => {
    if (!li.classList.contains("done")) remaining -= 1;
    li.remove();
    count.textContent = remaining + " left";
  });
  li.appendChild(delBtn);

  list.appendChild(li);
  remaining += 1;
  count.textContent = remaining + " left";
  input.value = "";
});

// NEW: find the finished items in the page and remove each one.
clearBtn.addEventListener("click", () => {
  for (const li of list.querySelectorAll("li.done")) {
    li.remove();
  }
  // remaining only counts unfinished items, so it is still correct.
  count.textContent = remaining + " left";
});
