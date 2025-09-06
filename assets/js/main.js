visualSlide = new Swiper('.sc-visual .swiper', {
  loop: true,

  autoplay: {
    delay: 4000,
    disableOnInteraction: false,

  },
  pagination: {
    el: ".pagination"
  },

});

// sc-text
motion1 = gsap.timeline({
  scrollTrigger: {
      trigger: ".sc-text",
      start: "top top",
      end: "+=3000",
      scrub: 0.5, 
      pin: ".sc-text", 
      // markers: true, 
  }
});

motion1.from('.sc-text .title-box .text1', {
  autoAlpha: 0,
  scale: 60, 

});

motion1.from('.sc-text .title-box .text2', {
  autoAlpha: 0,
  scale: 60,
});

motion1.from('.sc-text .title-box .text3', {
  autoAlpha: 0,
  scale: 60,
});

motion1.from('.sc-text .title-box h3.text4', { 
  y: 50,
  opacity: 0
});



// 메인 탭 메뉴 Swiper
var menuSwiper = new Swiper(".tab-menu", {
  slidesPerView: "auto",
  freeMode: true,
  mousewheel: true,
});

// 메인 탭 클릭 이벤트
$(".tab-menu a").on("click", function(e){
  e.preventDefault();
  var idx = $(this).data("idx");

  $(".tab-menu a").removeClass("active");
  $(this).addClass("active");

  $(".wrap-tab .tab").removeClass("on");
  $("#tab" + (idx+1)).addClass("on");
});



// 서브 탭 메뉴 Swiper
var subMenuSwiper = new Swiper(".sub-tab-menu", {
  slidesPerView: "auto",
  freeMode: true,
  mousewheel: true,
});

// 서브 탭 클릭 + 상품 Swiper 업데이트
$(".sub-tab-menu a").on("click", function(e){
  e.preventDefault();
  var subIdx = $(this).data("subidx");

  $(".sub-tab-menu a").removeClass("active");
  $(this).addClass("active");

  $(".wrap-sub-tab .sub-tab").removeClass("on");
  var activeTab = $("#subtab" + (subIdx+1)).addClass("on");

  // 해당 탭 안의 Swiper만 업데이트
  activeTab.find(".swiper")[0].swiper?.update();
});


// main sec01
moveSlide = new Swiper('.move .swiper', {
  spaceBetween: 10,
  initialSlide: 1,
  centeredSlides: true,
  freeMode: true,
  breakpoints: {
    0: {        
      slidesPerView: 'auto', 
      spaceBetween: 10,
    },
    768: {
      slidesPerView: 'auto', 
    }
  }
});

window.addEventListener('load', () => {
  document.querySelector('.swiper-wrapper').classList.add('active');
});


// 하단 네비게이션
$(".bottom-nav li a").on("click", function(e){
  e.preventDefault();
  $(".bottom-nav li").removeClass("active");
  $(this).parent().addClass("active");
});