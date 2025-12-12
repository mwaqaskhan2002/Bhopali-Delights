document.addEventListener('DOMContentLoaded', function () {
    var splide = new Splide(".splide", {
      type: "loop",
      perPage: 2,
      focus: "start",
      gap: "3rem",
      arrows: false, 
      pagination: true,

      breakpoints: {
        1200: { gap: "2rem" },
        992: { perPage: 1, gap: "2rem" },
      },
    });
    splide.mount();
});


const swiper = new Swiper(".carousel", {
  // Optional parameters
  direction: "horizontal",
  loop: true,

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-next",
    prevEl: ".swiper-prev",
  },
  breakpoints: {
    0: { slidesPerView: 1, spaceBetween: 10 }, // Mobile
    500: { slidesPerView: 2, spaceBetween: 15 }, // Small tablets
    700: { slidesPerView: 3, spaceBetween: 20 }, // Tablets
    950: { slidesPerView: 4, spaceBetween: 20 }, // Laptops
    1200: { slidesPerView: 6, spaceBetween: 25 }, // Desktops
  },
});



