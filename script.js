var swiper = new Swiper(".luxury-slider", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    loop: true,

    slidesPerView: 3,
    spaceBetween: 0,

    autoplay: {
        delay: 2600,
        disableOnInteraction: false,
    },

    speed: 900,

    coverflowEffect: {
        rotate: 18,
        stretch: -60,
        depth: 180,
        modifier: 1,
        slideShadows: false,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
});
