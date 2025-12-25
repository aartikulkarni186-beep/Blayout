//alert("hello js");
$('.carousel').carousel({
  interval: 2000,
  pause: false,
  wrap: true
})

$('.owl-carousel').owlCarousel({
    loop:true,
    margin:10,
    nav:true,
	dots:false,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:3
        },
        1000:{
            items:5
        },
    },
	navText('<i class="fas fa-arrow-left"></i>','<i class="fas fa-arrow-right"></i>')
})