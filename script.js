// Click any loader card to restart its animation.
document.querySelectorAll(".loader-card").forEach(card => {
  card.addEventListener("click", () => {
    const animated = card.querySelector(".preview").firstElementChild;
    animated.style.animation = "none";
    animated.querySelectorAll("*").forEach(el => { el.style.animation = "none"; });
    void animated.offsetWidth;
    animated.style.animation = "";
    animated.querySelectorAll("*").forEach(el => { el.style.animation = ""; });
  });
});
