window.addEventListener("DOMContentLoaded", () => {
  // variables
  const faq_accordion_btn = document.querySelectorAll(
    ".faq-accordion-btn-wrapper"
  );
  const faq_accordion_toggle_btn =
    document.querySelectorAll(".faq-accordion-btn");
  const faq_accordion_panel = document.querySelectorAll(".faq-accardion-panel");
  const faq_plus_or_minus_btn = document.querySelectorAll(
    ".faq-accordion-btn img"
  );
  const accordion_plus_or_minus_icon = document.querySelectorAll(
    ".accordion-plus-or-minus-icon"
  );
  // logics
  console.log("faq_accordion_btn", faq_accordion_btn);
  for (let i = 0; i < faq_accordion_btn.length; i++) {
    faq_accordion_btn[i].addEventListener("click", function () {
      if (faq_accordion_panel[i].style.maxHeight) {
        faq_accordion_panel[i].style.maxHeight = null;
        faq_accordion_toggle_btn[i].classList.remove(
          "faq-accordion-btn-active"
        );
        accordion_plus_or_minus_icon[i].src = "./images/plus.png";
        accordion_plus_or_minus_icon[i].style.height = "20px";
        accordion_plus_or_minus_icon[i].style.width = "20px";
      } else {
        faq_accordion_panel[i].style.maxHeight =
          faq_accordion_panel[i].scrollHeight + "px";
        faq_accordion_toggle_btn[i].classList.add("faq-accordion-btn-active");
        accordion_plus_or_minus_icon[i].src = "./images/plus-minus.png";
        accordion_plus_or_minus_icon[i].style.height = "initial";
        accordion_plus_or_minus_icon[i].style.width = "initial";
      }
    });
  }

  faq_plus_or_minus_btn.style.color = "blue";
});
