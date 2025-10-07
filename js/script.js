window.addEventListener("DOMContentLoaded", () => {
  const bodyElement = document.querySelector("body");
  const header = document.getElementById("language-active-wrapper");
  const btns = header.getElementsByClassName("language-link");
  const addBurgerBtn = document.querySelector(
    ".resposnive-burger-wrapper-button"
  );
  const responsive_menu = document.querySelector(
    ".responsive-menu-content-wrapper"
  );
  const closeBurger = document.querySelector(
    ".responsive-menu-content-closed button"
  );

  addBurgerBtn.addEventListener("click", () => {
    responsive_menu.classList.add("responsive-menu-content-wrapper-active");
    bodyElement.style.overflow = "hidden";
  });
  closeBurger.addEventListener("click", () => {
    responsive_menu.classList.remove("responsive-menu-content-wrapper-active");
    bodyElement.style.overflow = "initial";
  });
  // navbar-language-active-link logic
  for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      const current = document.getElementsByClassName("language-link-active");
      current[0].className = current[0].className.replace(
        " language-link-active",
        ""
      );
      this.className += " language-link-active";
    });
  }
  const acc = document.querySelectorAll(".accordion");
  let i;
  for (i = 0; i < acc.length; i++) {
    acc[i].addEventListener("click", function () {
      this.classList.toggle("active");
      const panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  }
  var newsAccordionBtn = document.querySelectorAll(".news-accordion-btn");
  var l;
  for (l = 0; l < newsAccordionBtn.length; l++) {
    newsAccordionBtn[l].addEventListener("click", function () {
      this.classList.toggle("active-style");
      var panel = this.nextElementSibling;
      if (panel.style.maxHeight) {
        panel.style.maxHeight = null;
      } else {
        panel.style.maxHeight = panel.scrollHeight + "px";
      }
    });
  }
  // filter_grayscale
  const glass_btn = document.querySelectorAll(".web-interface-glass-btn");
  const allImage = document.querySelectorAll("img");
  const phone_btn = document.querySelector(".phone-browser-window");
  let isFiltered = false;
  const tooltiptext = document.querySelectorAll(".tooltiptext");

  if (localStorage.getItem("filters") === "grayscale(100%)") {
    isFiltered = true;
  } else if (localStorage.getItem("filters") === "grayscale(0)") {
    isFiltered = false;
  }

  if (isFiltered) {
    allImage.forEach((items) => {
      items.classList.toggle("filter_grayscale");
    });
    tooltiptext.forEach((items) => {
      items.classList.toggle("tooltiptext-active");
    });
    // tooltiptext.classList.toggle("tooltiptext-active");
  }

  glass_btn.forEach((glass_btns) => {
    glass_btns.addEventListener("click", () => {
      allImage.forEach((items) => {
        items.classList.toggle("filter_grayscale");
      });
      // tooltiptext.classList.toggle("tooltiptext-active");
      tooltiptext.forEach((items) => {
        items.classList.toggle("tooltiptext-active");
      });
      localStorage.setItem(
        "filters",
        allImage[0].classList.contains("filter_grayscale")
          ? "grayscale(100%)"
          : "grayscale(0)"
      );
    });
  });

  const large_screen_burger = document.querySelector(".large-screen-burger");
  const footer_links = document.querySelector(".footer-links");
  const footer_res_closed = document.querySelector(".footer-res-closed");

  large_screen_burger.addEventListener("click", () => {
    footer_links.classList.add("footer-links-active");
    document.querySelector("body").style.overflow = "hidden";
  });

  footer_res_closed.addEventListener("click", () => {
    footer_links.classList.remove("footer-links-active");
    document.querySelector("body").style.overflow = "initial";
  });
  // window.open btn
  phone_btn.addEventListener("click", () => {
    var left = (screen.width - 400) / 2;
    var top = (screen.height - 700) / 4;
    let width = "350px";
    let height = "500px";
    window.open(
      "https://qalampir.uz/",
      "news",
      "resizable=yes, width=" +
        width +
        ", height=" +
        height +
        ", top=" +
        top +
        ", left=" +
        left
    );
  });
  // footer
  const footer_year = document.querySelector(".footer-bottom-wrapper span");
  const year = new Date().getFullYear();
  footer_year.innerHTML = year;
});
