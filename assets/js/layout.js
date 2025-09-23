
// var lastScrollTop = 0;

// $(window).scroll(function () {
//   var currScroll = $(this).scrollTop();

//   if (currScroll > lastScrollTop) {
//     $('.header-inner').addClass('hide');
  
//   } else {
//     $('.header-inner').removeClass('hide');
//   }
//   lastScrollTop = currScroll;
// });


// $('.btn-menu').click(function () {
//     $('body').toggleClass('hidden')
//     $('.side-rolling').toggleClass('active');
//     $('.side-bg').toggleClass('active');
//     $('.all-menu').toggleClass('active');
//     $('.header-inner .logo a').toggleClass('active');
//     $('.header-inner .btn-menu div').toggleClass('active');

// })


// let mm = gsap.matchMedia();

// mm.add("(min-width: 813px)", () => {
//     $('.menu-item > a').off('click');
//     $('.menu-list .sub').css('display','flex')
// });
// mm.add("(max-width: 812px)", () => {
//     $('.menu-item > a').off('click');
//     $('.menu-list .sub').css('display','none')
//     $('.menu-item > a').click(function(e){
//         e.preventDefault();
//         var $this = $(this);
//         $this.toggleClass('on').parent().siblings().find('> a').removeClass('on');
//         $this.next('.sub').slideToggle();
//         $('.menu-item > a').not($this).next('.sub').slideUp();
//     });

// });

