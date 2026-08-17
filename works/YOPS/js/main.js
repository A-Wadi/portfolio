document.addEventListener("DOMContentLoaded", () => {

  let loader = document.querySelector(".loader");
  setTimeout(() => {
    loader.classList.add("d-none");
  }, 500);

  const links = document.querySelector("header .links");
  // Open Menu Mobile ...
  const btnOpen = document.querySelector(".open_menu_mobile");
  if (btnOpen && links) {
    btnOpen.addEventListener("click", () => {
      links.classList.add("show");
    });
  }

  // Close Menu Mobile ...
  const btnClose = document.querySelector("header .links+.bg_mobile");
  if (btnClose && links) {
    btnClose.addEventListener("click", () => {
      links.classList.remove("show");
    });
  }

  // Scroll Down ...
  const header = document.querySelector("header");
  const scrollOffset = 20;

  window.addEventListener("scroll", () => {
    if (window.scrollY > scrollOffset) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // Swiper How Works ...
  const swiper = new Swiper('.how_works .swiper', {
    direction: 'vertical',
    loop: true,
    autoplay: {
      delay: 5000,
    },
    speed: 2000,
    slidesPerView: 4,
    breakpoints: {
      1: {
        slidesPerView: 3,
      },
      992: {
        slidesPerView: 4,
      }
    }
  });

  // Swiper Testmonial ...

  let swiperPersons;

  function initSwiperPersons() {
    if (swiperPersons) swiperPersons.destroy(true, true);
    swiperPersons = new Swiper(".swiper-persons", {
      slidesPerView: 'auto',
      spaceBetween: 12,
      watchSlidesProgress: true,
      centeredSlides: true,
      loop: true
    });
  }
  initSwiperPersons();

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initSwiperPersons();
    }, 150);
  });

  const swiperTestimonial = new Swiper(".testimonial-main", {
    slidesPerView: 1,
    centeredSlides: true,
    loop: true,
    speed: 600,
    effect: "creative",
    creativeEffect: {
      limitProgress: 2,
      prev: {
        translate: [0, 100, 0],
        scale: 0,
        opacity: 0,
      },
      next: {
        translate: [0, -50, -120],
        scale: 0.94,
        opacity: 1,
      },
    },
    on: {
      slideChange(swiper) {
        swiperPersons.slideToLoop(swiper.realIndex);
      },
    },
  });

  // Swiper How It Works ...
  new Swiper(".swiper_how_works", {
    effect: "creative",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 2,
    loop: true,
    creativeEffect: {
      limitProgress: 1,
      prev: {
        translate: ["-60%", 60, -200]
      },
      next: {
        translate: ["60%", 60, -200]
      }
    },
    breakpoints: {
      1: {
        slidesPerView: 1.5
      },
      499: {
        slidesPerView: 2
      }
    }

  });


});
