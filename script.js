const input = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const removeBtn = document.getElementById("removeBtn");
const clearBtn = document.getElementById("clearBtn");
const darkBtn = document.getElementById("darkBtn");
const display = document.getElementById("displayName");

// Load saved name on page load
window.addEventListener("DOMContentLoaded", () => {
  const savedName = localStorage.getItem("name");
  if (savedName) {
    display.textContent = "Saved Name: " + savedName;
  }

  const darkMode = localStorage.getItem("darkMode");
  if (darkMode === "enabled") {
    document.body.classList.add("dark-mode");
  }
});

// Save / Update Name
saveBtn.addEventListener("click", () => {
  const name = input.value.trim();
  if (name === "") {
    alert("Please enter a name");
    return;
  }

  localStorage.setItem("name", name);
  display.textContent = "Saved Name: " + name;
  input.value = "";
});

// Remove Name
removeBtn.addEventListener("click", () => {
  localStorage.removeItem("name");
  display.textContent = "";
});

// Toggle Dark Mode
darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
});

// Clear All Storage
clearBtn.addEventListener("click", () => {
  localStorage.clear();
  display.textContent = "";
  document.body.classList.remove("dark-mode");
});
