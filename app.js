const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".event-card");

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;

    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const shouldShow = selected === "all" || card.dataset.type === selected;
      card.classList.toggle("hidden", !shouldShow);
    });
  });
});

const hero = document.querySelector(".hero");

for (let index = 0; index < 28; index += 1) {
  const confetti = document.createElement("span");
  confetti.className = "confetti";
  confetti.style.left = `${Math.random() * 100}%`;
  confetti.style.animationDelay = `${Math.random() * 2.8}s`;
  confetti.style.background = ["#ff5a99", "#ffd34e", "#5bd6b2", "#62c8ff", "#8d72ff"][index % 5];
  hero.append(confetti);
}
