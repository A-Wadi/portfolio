// Scroll Down ..
let header = document.querySelector("header");

$(document).on("mouseout", "body", function (evt) {
  if (evt.toElement == null && evt.relatedTarget == null) {
    $("header").removeClass("active");
    $(".menu").removeClass("show");
  }
});


function scrollFunction() {

}
scrollFunction();

// Just Animation For Title Video ..
var windowWidth = window.innerWidth;
document.querySelector('.sec-videos').onmousemove = function (e) {
  var moveX = ((window.innerWidth / 2) - e.pageX) * 0.05;
  var moveY = ((window.innerHeight / 2) - e.pageY) * 0.05;
  if (document.querySelector(".swiper-slide-active h2")) {
    document.querySelector(".swiper-slide-active h2").style.marginLeft = moveX + 'px';
    document.querySelector(".swiper-slide-active h2").style.marginTop = moveY + 'px';
  }
};

$(document).ready(() => {

  const swiper2 = new Swiper('.swiper-insights', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,
    pagination: {
      el: '.insights-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    }
  });

  window.mobileCheck = function () {
    let check = false;
    (function (a) {
      if (/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(a) || /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(a.substr(0, 4))) check = true;
    })(navigator.userAgent || navigator.vendor || window.opera);
    return check;
  };

  if (mobileCheck()) {
    $('.wow').addClass('wow-removed').removeClass('wow');
  } else {
    $('.wow-removed').addClass('wow').removeClass('wow-removed');
  }

  $(function () {
    new WOW({
      mobile: false
    }).init();
  });

  var ww = $(window).width();
  $(window).resize(function () {
    ww = $(window).width();
  });

  $(document).on("mouseenter", "header", function () {
    if (ww >= 992) {
      $("header").addClass("active");
    }
  });

  $(document).on("mouseleave", "header", function () {
    if (ww >= 992) {
      $("header").removeClass("active");
    }
  });

  $(document).on("mouseenter", "header .links a[data-link]", function () {
    if (ww >= 992) {
      $("header").addClass("active");
      let menu = $(`.menu[data-menu='${this.getAttribute('data-link')}']`);
      $(".menu").removeClass("show");
      menu.addClass("show");
      $($(".menu.show").find("[go-details]")).removeClass("active");
      $($($(".menu.show").find("[go-details]"))[0]).addClass("active");
      openDetails();

      menu[0].querySelector(`.sec1`) ? new SimpleBar(menu[0].querySelector(`.sec1`)) : null;
      menu[0].querySelector(`.sec2`) ? new SimpleBar(menu[0].querySelector(`.sec2`)) : null;
      menu[0].querySelector(`.sec3`) ? new SimpleBar(menu[0].querySelector(`.sec3`)) : null;
    }
  });

  $(document).on("mouseleave", "header .links a[data-link]", function () {
    if (ww >= 992) {
      $(".menu").removeClass("show");
    }
  });

  $(document).on("mouseenter", ".menu .lists", function () {
    if (ww >= 992) {
      $($(this).parents(".menu")).addClass("show");
      $("header").addClass("active");
    }
  });

  $(document).on("mouseleave", ".menu .lists", function () {
    if (ww >= 992) {
      $($(this).parents(".menu")).removeClass("show");
      $("header").removeClass("active");
    }
  });

  function openDetails() {
    $(`[data-details]`).removeClass("active");
    $(`[data-details='${$(".menu.show [go-details].active").attr("go-details")}']`).addClass("active");
  };
  openDetails();

  $(document).on("mouseenter", '.menu.show [go-details]', function () {
    if (ww >= 992) {
      $("[go-details]").removeClass("active");
      $(this).addClass("active");
      openDetails();
    }
  });

  $(document).on("click", "header .icon-bar", function () {
    if (ww < 992) {
      if (!$("header").hasClass("active")) {
        setTimeout(() => {
          $("header").addClass("active");
          $(".links").removeClass("d-none");
        }, 10);
      } else {
        $("header").removeClass("active");
        $(".links").addClass("d-none");
        $('.menu').removeClass('show');
      }
    }
  });

  $(document).on("click", ".links a[data-link]", function () {
    if (ww < 992) {
      $("header").addClass("active");
      $(`.menu[data-menu='${this.getAttribute('data-link')}']`).addClass("show");
      $("header .open-menu").css("display", "none");
      $("header .back").css("display", "inline-flex");
    }
  });

  $(document).on("click", "header .back", function () {
    $(this).css("display", "none");
    $("header .open-menu").css("display", "inline-flex");
    $(".menu.show").removeClass("show");
  });

  WOW.prototype.addBox = function (element) {
    this.boxes.push(element);
  };

  // WOW ...

  var wow = new WOW();
  wow.init();

  $('.wow').on('scrollSpy:exit', function () {
    $(this).css({
      'visibility': 'hidden',
      'animation-name': 'none'
    }).removeClass('animated');
    wow.addBox(this);
  }).scrollSpy();

  document.querySelectorAll('.swiper-slide h2 b').forEach((e) => {
    var textWrapper = e;
    textWrapper.innerHTML = textWrapper.textContent.replace(/\S/g, "<span class='letter'>$&</span>");
  });

  setTimeout(() => {
    anime.timeline()
      .add({
        targets: '.swiper-slide-active h2 b span',
        translateY: ["1.1em", 0],
        translateZ: 0,
        opacity: [0, 1],
        duration: 750,
        delay: (el, i) => 50 * i
      });
  }, 2000);

});

// Custom Cursor ...

var cursor = document.querySelector('.cursor');
var cursorinner = document.querySelector('.cursor2');
var a = document.querySelectorAll('a');

document.addEventListener('mousemove', function (e) {
  var x = e.clientX;
  var y = e.clientY;
  cursor.style.transform = `translate3d(calc(${e.clientX}px - 50%), calc(${e.clientY}px - 50%), 0)`
});

document.addEventListener('mousemove', function (e) {
  var x = e.clientX;
  var y = e.clientY;
  cursorinner.style.left = x + 'px';
  cursorinner.style.top = y + 'px';
});

document.addEventListener('mousedown', function () {
  cursor.classList.add('click');
  cursorinner.classList.add('cursorinnerhover')
});

document.addEventListener('mouseup', function () {
  cursor.classList.remove('click')
  cursorinner.classList.remove('cursorinnerhover')
});

a.forEach(item => {
  item.addEventListener('mouseover', () => {
    cursor.classList.add('hover');
  });
  item.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
  });
})

if (document.querySelector(".swiper-button-next")) {
  document.querySelectorAll(".swiper-button-next").forEach((e) => {
    e.addEventListener('mouseover', () => {
      cursor.style.display = "none";
      cursorinner.style.display = "none";
    });
  })
  document.querySelectorAll(".swiper-button-next").forEach((e) => {
    e.addEventListener('mouseleave', () => {
      cursor.style.display = "inline-block";
      cursorinner.style.display = "inline-block";
    });
  })
}

if (document.querySelector(".swiper-button-prev")) {
  document.querySelectorAll(".swiper-button-prev").forEach((e) => {
    e.addEventListener('mouseover', () => {
      cursor.style.display = "none";
      cursorinner.style.display = "none";
    });
  })
  document.querySelectorAll(".swiper-button-prev").forEach((e) => {
    e.addEventListener('mouseleave', () => {
      cursor.style.display = "inline-block";
      cursorinner.style.display = "inline-block";
    });
  })
}

if (document.querySelector(".go-work")) {
  document.querySelector(".go-work").addEventListener('mouseover', () => {
    cursor.classList.add("white");
    cursorinner.classList.add("white");
  });

  document.querySelector(".go-work").addEventListener('mouseleave', () => {
    cursor.classList.remove("white");
    cursorinner.classList.remove("white");
  });
}

// Indusrty **********************

var lastScrollTop = 0;
window.onscroll = function () {

  // Toggle Class Down For Main Header ...
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    $("header").addClass("down");
  } else {
    $("header").removeClass("down");
  }

  // Animation Go Work ...

  function animeGoWork() {
    anime({
      targets: '.go-work .circle1',
      width: '55%',
      opacity: 1,
      duration: 2000
    });

    anime({
      targets: '.go-work .circle2',
      width: '70%',
      delay: 100,
      opacity: 1,
      duration: 2000
    });

    anime({
      targets: '.go-work .circle3',
      width: '85%',
      delay: 200,
      opacity: 1,
      duration: 2000
    });
  }

  window.addEventListener('scroll', function () {
    var eleGoWork = document.querySelector('.go-work');
    if (eleGoWork) {
      var positionGoWork = eleGoWork.getBoundingClientRect();

      if (positionGoWork.top >= 0 && positionGoWork.bottom <= window.innerHeight) {
        animeGoWork();
      }
    }
  });
}