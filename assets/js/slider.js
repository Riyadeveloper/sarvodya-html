$(document).ready(function () {
  // Initialize Slick Slider
  $(".slider-nav").slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false, // Disable default arrows
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    speed: 500,
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });

  // Custom arrow functionality
  $(".alumni-prev-btn").click(function () {
    $(".slider-nav").slick("slickPrev");
  });

  $(".alumni-next-btn").click(function () {
    $(".slider-nav").slick("slickNext");
  });
});
