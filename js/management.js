window.addEventListener("DOMContentLoaded", () => {
  const biography = document.querySelector(".management-bio-wrapper button");
  const panel = document.querySelector(".biography-wrapper");

  biography.addEventListener("click", function () {
    if (panel.style.maxHeight) {
      panel.style.maxHeight = null;
      biography.classList.add("biography-btn-active");
    } else {
      panel.style.maxHeight = panel.scrollHeight + "px";
      biography.classList.remove("biography-btn-active");
    }
  });
});
