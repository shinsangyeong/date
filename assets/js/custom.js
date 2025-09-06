
ScrollTrigger.matchMedia({
    "(min-width: 1400px)": function() {
      $('[data-scroll="section"]').each(function() {
        startVal = $(this).data('start');
        endVal = $(this).data('end');
  
        ScrollTrigger.create({
          trigger: $(this), 
          start: startVal,
          end: endVal,
          toggleClass: "show"
        });
      });
    }
  });
