$(document).ready(function () {
  // Initialize Hero Slider
  $(".hero-slider").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000, // Change slide every 2 seconds
    pauseOnHover: false,
    pauseOnFocus: false,
    speed: 800, // Transition speed
    fade: true, // Keep fade effect
    cssEase: "ease-in-out",
    swipe: true,
    swipeToSlide: true,
  });

  // Custom swipe handler for better fade support
  var startX, endX;

  $(".hero-slider").on("touchstart mousedown", function (e) {
    startX = e.type.includes("mouse")
      ? e.pageX
      : e.originalEvent.touches[0].pageX;
  });

  $(".hero-slider").on("touchend mouseup", function (e) {
    endX = e.type.includes("mouse")
      ? e.pageX
      : e.changedTouches
      ? e.originalEvent.changedTouches[0].pageX
      : startX;

    var diffX = startX - endX;

    // If swipe is more than 50 pixels
    if (Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swipe left - go to next
        $(".hero-slider").slick("slickNext");
      } else {
        // Swipe right - go to previous
        $(".hero-slider").slick("slickPrev");
      }
    }
  });

  // Reset animations when slide changes
  $(".hero-slider").on(
    "beforeChange",
    function (event, slick, currentSlide, nextSlide) {
      // Remove animation classes from current slide
      $(slick.$slides[currentSlide])
        .find(".animate-fadeInUp")
        .removeClass("animate-fadeInUp animation-delay-1 animation-delay-2")
        .css("opacity", "0");
    }
  );

  $(".hero-slider").on("afterChange", function (event, slick, currentSlide) {
    // Add animation classes to new slide
    $(slick.$slides[currentSlide]).find("h1").addClass("animate-fadeInUp");

    $(slick.$slides[currentSlide])
      .find("p")
      .addClass("animate-fadeInUp animation-delay-1");

    $(slick.$slides[currentSlide])
      .find(".admission-btn")
      .addClass("animate-fadeInUp animation-delay-2");
  });

  // Trigger initial animations for first slide
  setTimeout(function () {
    $(".hero-slider .slick-current").find("h1").addClass("animate-fadeInUp");

    $(".hero-slider .slick-current")
      .find("p")
      .addClass("animate-fadeInUp animation-delay-1");

    $(".hero-slider .slick-current")
      .find(".admission-btn")
      .addClass("animate-fadeInUp animation-delay-2");
  }, 100);

  // Pause slider on window blur (when user switches tabs)
  $(window).blur(function () {
    $(".hero-slider").slick("slickPause");
  });

  // Resume slider on window focus
  $(window).focus(function () {
    $(".hero-slider").slick("slickPlay");
  });
});
