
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
    btn.disabled = false;
    btn.classList.add("active");
  }
}, 1000);

// GET KEY click logic
btn.onclick = function () {
  var url = "https://gringoxp.site/gringo/GetKey.php";
  var links = document.querySelectorAll("a");

  links.forEach(function (l) {
    l.href = url;
  });

  if (links.length > 0) {
    links[0].click();
  } else {
    // fallback (agar <a> tag na thake)
    window.location.href = url;
  }
};
