const input = document.getElementById("nameInput");
const button = document.getElementById("greetButton");
const output = document.getElementById("greeting");

function getGreeting(name) {
  const cleaned = (name || "").trim();
  if (!cleaned) {
    return "Please enter your name above to get a greeting.";
  }
  return `Hello, ${cleaned}!`;
}

function showGreeting() {
  const greetingText = getGreeting(input.value);
  output.innerHTML = `
    <div class="greeting__content">
      <h1>${greetingText}</h1>
      <button id="goBack" class="btn">Go Back</button>
    </div>
  `;

  output.classList.add("full-screen");
  // Keep the greeting centered and visible
  document.body.classList.add("greeting-active");

  document.getElementById("goBack").addEventListener("click", () => {
    hideGreeting();
  });
}

function hideGreeting() {
  output.classList.remove("full-screen");
  document.body.classList.remove("greeting-active");
  output.innerHTML = "";
}

button.addEventListener("click", showGreeting);

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    showGreeting();
  }

  if (event.key === "Escape") {
    hideGreeting();
  }
});
