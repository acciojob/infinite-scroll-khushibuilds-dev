//your code here!

const list = document.getElementById("infi-list");
let itemCount = 1;

// Function to add a specific number of items to the list
function addItems(count) {
  for (let i = 0; i < count; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${itemCount}`;
    list.appendChild(li);
    itemCount++;
  }
}

// Add 10 list items by default
addItems(10);

// Listen for scroll events on the list container
list.addEventListener("scroll", () => {
  // Check if the user has reached the bottom of the scrollable container
  if (list.scrollTop + list.clientHeight >= list.scrollHeight - 1) {
    addItems(2);
  }
});
