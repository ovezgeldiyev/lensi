// menu start
var menu = document.getElementById("menu");
var menuBtn = document.getElementById("menuBtn");
var body = document.body;
menuBtn.onclick = function () {
  menu.classList.toggle("active");
  menuBtn.classList.toggle("active");
  body.classList.toggle("active");
};
window.onclick = function (event) {
  if (event.target == menu) {
    menu.classList.remove("active");
    menuBtn.classList.remove("active");
    body.classList.remove("active");
  }
};
// menu end

// scroll start
let header = document.getElementById("header");
function scrollFunc() {
  if (window.scrollY >= 60) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
}
window.onscroll = function () {
  scrollFunc();
};
// scroll end
// faq start
const tabBtn = document.querySelectorAll(".tabBtn");
const tabEvent = document.querySelectorAll(".tabEvent");
tabBtn.forEach((e) => {
  onTabClick(tabBtn, tabEvent, e);
});
function onTabClick(tabBtns, tabItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (currentBtn.classList.contains("active")) {
      console.log("now active");
      const faq = currentBtn.parentElement.querySelector(".tabEvent");
      if (faq) {
        faq.classList.remove("active");
        currentBtn.classList.remove("active");
      }
    } else if (!currentBtn.classList.contains("active")) {
      tabBtns.forEach(function (item) {
        item.classList.remove("active");
      });

      tabItems.forEach(function (item) {
        item.classList.remove("active");
      });
      currentBtn.classList.add("active");
      currentTab.classList.add("active");
    }
  });
}
// faq end
// modals start
const closeBtns = document.querySelectorAll(".modallClose").forEach((e) => {
  e.addEventListener("click", function (x) {
    console.log(x.target.dataset.modal);
    var ModalId = x.target.dataset.modal;
    document.querySelector("#" + ModalId).classList.remove("active");
  });
});
const modallBtn = document.querySelectorAll(".modallBtn");
const modallItems = document.querySelectorAll(".modall");
modallBtn.forEach((e) => {
  onTabClick2(modallBtn, modallItems, e);
});
function onTabClick2(modallBtns, modallItems, item) {
  item.addEventListener("click", function (e) {
    let currentBtn = item;
    let tabId = currentBtn.getAttribute("data-tab");
    let currentTab = document.querySelector(tabId);
    if (e.srcElement.classList.contains("active")) {
      e.srcElement.classList.remove("active");
    } else if (!currentBtn.classList.contains("active")) {
      modallBtns.forEach(function (item) {
        item.classList.remove("active");
      });
      modallItems.forEach(function (item) {
        item.classList.remove("active");
      });
      //currentBtn.classList.add('active');
      currentTab.classList.add("active");
    }
  });
  window.onclick = function (event) {
    modallItems.forEach((black) => {
      if (black == event.target) {
        black.classList.remove("active");
      }
    });
  };
}
// modals end

var swiper = new Swiper(".reference__inner-slider", {
  slidesPerView: 1,
  effect: "creative",
  mousewheel: true,
  direction: "vertical",
  creativeEffect: {
    prev: {
      translate: [-30, -30, 0],
    },
    next: {
      translate: [35, 35, 0],
    },
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    930: {
      creativeEffect: {
        prev: {
          translate: [-30, -30, 0],
        },
        next: {
          translate: [35, 35, 0],
        },
      },
    },
    1180: {
      creativeEffect: {
        prev: {
          translate: [-40, -40, 0],
        },
        next: {
          translate: [50, 60, 0],
        },
      },
    },
  },
});
var swiper5 = new Swiper(".reference__inner-swiper", {
  slidesPerView: 1.1,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    400: {
      slidesPerView: 1.2,
    },
    650: {
      slidesPerView: 1.6,
    },
  },
});
const swiper3 = new Swiper(".aboutSlider", {
  slidesPerView: 1,
  effect: "fade",

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var swiper4 = new Swiper(".customers__inner-slider", {
  slidesPerView: 1.1,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    400: {
      slidesPerView: 1.2,
    },
    930: {
      slidesPerView: 2,
    },
  },
});

// connected sliders
$(function () {
  $(".mySwiper").slick({
    infinite: false,
    slidesToShow: 4,
    slidesToScroll: 4,
    vertical: true,
    verticalSwiping: false,
    draggable: false,
    focusOnSelect: true,
    arrows: false,
    speed: 500,
    accesibility: false,
    swipe: false,
    touchMove: false,
    asNavFor: ".mySlider",
  });
});

$(function () {
  $(".mySlider").slick({
    dots: false,
    infinite: false,
    centerMode: false,
    arrows: true,
    fade: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    asNavFor: ".mySwiper",
  });
});
$(function () {
  $(".aboutSlider").slick({
    dots: false,
    infinite: false,
    centerMode: false,
    arrows: true,
    fade: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  });
});
