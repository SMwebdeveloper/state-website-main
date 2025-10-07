var swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    310: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    1250: {
      slidesPerView: 4,
      spaceBetween: 30,
    },
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
});

// sliders home page
const swiperText1 = new Swiper(".mySwiperIntro", {
  navigation: {
    nextEl: ".swiper-button-prev1",
    prevEl: ".swiper-button-next1",
  },
});
const swiperText = new Swiper(".Text", {
  navigation: {
    nextEl: ".swiper-button-prev-btn",
    prevEl: ".swiper-button-prev-btn",
  },
});
