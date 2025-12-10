const audio = new Audio("page9.mp3");
audio.loop = true;
let isPlaying = false;

const toggleBtn = document.getElementById("musicToggle");

toggleBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audio.play();
    isPlaying = true;
  } else {
    audio.pause();
    isPlaying = false;
  }
});

function createSnowflake() {
  const flake = document.createElement("img");
  flake.src = "snowflake.png";
  flake.className = "snowflake";

  const size = Math.random() * 25 + 10;
  flake.style.width = size + "px";

  flake.style.left = Math.random() * window.innerWidth + "px";

  const duration = Math.random() * 3 + 3;
  flake.style.animationDuration = duration + "s";

  const delay = Math.random() * 2;
  flake.style.animationDelay = delay + "s";

  document.body.appendChild(flake);

  setTimeout(() => flake.remove(), (duration + delay) * 1000);
}

setInterval(createSnowflake, 120);
