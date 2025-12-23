const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const themeBtn = document.getElementById("themeBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const detailBtns = document.querySelectorAll(".details-btn");

/* Sidebar toggle */
menuBtn.addEventListener("click", () => {
  sidebar.classList.toggle("show");
});

/* Modal */
detailBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.classList.add("show");
  });
});

closeModal.addEventListener("click", () => {
  modal.classList.remove("show");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("show");
  }
});

/* Theme toggle */
let dark = true;

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  dark = !dark;
  themeBtn.textContent = dark ? "🌙" : "☀️";
});
