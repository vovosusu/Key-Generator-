let time = 120;

const timerEl = document.getElementById("timer");
const btn = document.getElementById("actionBtn");

const countdown = setInterval(() => {
  let min = Math.floor(time / 60);
  let sec = time % 60;

  timerEl.textContent =
    `${min}:${sec.toString().padStart(2, "0")}`;

  time--;

  if (time < 0) {
    clearInterval(countdown);
    timerEl.textContent = "Ready";
    btn.textContent = "Continue";
    btn.classList.add("active");
    btn.disabled = false;

    btn.onclick = () => {
      alert("Next step connected successfully!");
      // এখানে চাইলে redirect দিতে পারো
      // window.location.href = "nextpage.html";
    };
  }
}, 1000);