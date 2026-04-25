const weddingDate = new Date("2026-07-26T18:00:00+05:00").getTime();

const timerParts = {
  days: document.querySelector("#days"),
  hours: document.querySelector("#hours"),
  minutes: document.querySelector("#minutes"),
  seconds: document.querySelector("#seconds"),
};

const pad = (value) => String(value).padStart(2, "0");

function updateCountdown() {
  const distance = weddingDate - Date.now();

  if (distance <= 0) {
    timerParts.days.textContent = "00";
    timerParts.hours.textContent = "00";
    timerParts.minutes.textContent = "00";
    timerParts.seconds.textContent = "00";
    return;
  }

  timerParts.days.textContent = pad(Math.floor(distance / (1000 * 60 * 60 * 24)));
  timerParts.hours.textContent = pad(
    Math.floor((distance / (1000 * 60 * 60)) % 24),
  );
  timerParts.minutes.textContent = pad(Math.floor((distance / (1000 * 60)) % 60));
  timerParts.seconds.textContent = pad(Math.floor((distance / 1000) % 60));
}

updateCountdown();
setInterval(updateCountdown, 1000);

const musicButton = document.querySelector("#musicButton");
const musicButtonText = document.querySelector("#musicButtonText");

musicButtonText.textContent = "Әуен қосылуда";

musicButton.addEventListener("click", () => {
  window.open("https://youtu.be/9mqDghrm5Jk", "_blank", "noopener,noreferrer");
  musicButtonText.textContent = "Әуен ашылды";
});

const defaultWishes = [];

const wishForm = document.querySelector("#wishForm");
const wishList = document.querySelector("#wishList");

function getWishes() {
  const saved = localStorage.getItem("wedding-wishes");
  return saved ? JSON.parse(saved) : defaultWishes;
}

function saveWishes(wishes) {
  localStorage.setItem("wedding-wishes", JSON.stringify(wishes));
}

function renderWishes() {
  wishList.innerHTML = "";
  getWishes().forEach((wish) => {
    const card = document.createElement("article");
    card.className = "wish-card";

    const name = document.createElement("strong");
    name.textContent = wish.name;

    const text = document.createElement("p");
    text.textContent = wish.text;

    card.append(name, text);
    wishList.append(card);
  });
}

wishForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.querySelector("#guestName").value.trim();
  const text = document.querySelector("#guestWish").value.trim();

  if (!name || !text) return;

  const wishes = [{ name, text }, ...getWishes()];
  saveWishes(wishes);
  renderWishes();
  wishForm.reset();
});

renderWishes();
