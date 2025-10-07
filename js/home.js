window.addEventListener("DOMContentLoaded", () => {
  let isActive = false;
  const falsefiedAccardionPlusBtn = document.querySelector(
    ".falsefied-accardion-plus-btn"
  );

  const accardionPlusMinus = document.querySelector(".falsefied-accardion");
  accardionPlusMinus.addEventListener("click", () => {
    isActive = !isActive;
    if (isActive) {
      falsefiedAccardionPlusBtn.innerHTML = "—";
    } else {
      falsefiedAccardionPlusBtn.innerHTML = "+";
    }
  });

  const accardion = document.querySelectorAll(".falsefied-accardion");
  let k;

  for (k = 0; k < accardion.length; k++) {
    accardion[k].addEventListener("click", function () {
      this.classList.toggle("falsefied-panel-active");
      const panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  }
});
