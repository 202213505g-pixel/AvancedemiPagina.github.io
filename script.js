console.log("Cusco Travel listo");

document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => card.style.transform = "translateY(-8px) scale(1.02)");
  card.addEventListener("mouseleave", () => card.style.transform = "translateY(0) scale(1)");
});