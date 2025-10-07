window.addEventListener("DOMContentLoaded", () => {
  // ACCARDION
  const accardion_table = document.querySelector(".accordion_btn");
  const accordion_panel = document.querySelector(".accordion_panel");
  const plusOrMinus = document.querySelector(".home-tab-three-accardion-span");
  const accardionBtn = document.querySelector(".home-tab-three-accardion-name");
  let isActiveIcon = false;
  console.log("isActiveIcon", isActiveIcon);
  accardionBtn.addEventListener("click", () => {
    isActiveIcon = !isActiveIcon;
    if (isActiveIcon) plusOrMinus.innerHTML = "—";
    else plusOrMinus.innerHTML = "+";
  });

  accardion_table.addEventListener("click", function () {
    if (accordion_panel.style.maxHeight) {
      accordion_panel.style.maxHeight = null;
    } else {
      accordion_panel.style.maxHeight = accordion_panel.scrollHeight + "px";
    }
  });
});
