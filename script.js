// ========== STAR BACKGROUND ==========
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.2,
    speed: Math.random() * 0.3 + 0.1,
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, 2 * Math.PI);
    ctx.fill();
    star.y += star.speed;
    if (star.y > canvas.height) star.y = 0;
  });
  requestAnimationFrame(drawStars);
}
drawStars();

// ========== PASSWORD PROTECTION ==========
const PASSWORD = "starlight"; // Change this to your password
const enterBtn = document.getElementById("enter-btn");
const input = document.getElementById("password-input");
const error = document.getElementById("error-message");

enterBtn.addEventListener("click", checkPassword);
input.addEventListener("keypress", e => {
  if (e.key === "Enter") checkPassword();
});

function checkPassword() {
  if (input.value === PASSWORD) {
    document.getElementById("password-screen").classList.add("hidden");
    document.getElementById("main-content").classList.remove("hidden");
  } else {
    error.textContent = "Incorrect password. Try again.";
  }
}

// ========== CARD NAVIGATION ==========
function openCard(section) {
  alert('You clicked on ${section}! You can link this to a new page or modal.');
}
