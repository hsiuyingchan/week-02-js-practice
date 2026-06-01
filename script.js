// --- Counter ---
let count = 0;
const display = document.getElementById("count-display");

// Wire up the three buttons:
// Increment: add 1 to count and update display
// Decrement: subtract 1 and update display
// Reset: set count to 0 and update display

// Increment button
document.getElementById("increment-btn").addEventListener("click", () => {
  count += 1;
  display.textContent = count;
});

// Decrement button
document.getElementById("decrement-btn").addEventListener("click", () => {
  count -= 1;
  display.textContent = count;
});

// Reset button
document.getElementById("reset-btn").addEventListener("click", () => {
  count = 0;
  display.textContent = count;
});

// --- To-Do List ---
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

addBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (text === "") return;           // don't add empty items

  // 1. Create a new <li> element
  const newItem = document.createElement("li");

  // 2. Set its textContent to the input value
  newItem.textContent = text;

  // 3. Append it to the list
  list.appendChild(newItem);

  // 4. Clear the input field
  input.value = "";

  // 5. Focus the input (put the cursor back)
  input.focus();
});
