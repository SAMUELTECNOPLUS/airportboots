<script>
  const myCarousel = document.querySelector('#carouselExampleCaptions');
  const carousel = new bootstrap.Carousel(myCarousel, {
    interval: 3000, // cambia cada 3 segundos
    ride: 'carousel', // inicia automáticamente
    pause: 'hover', // se pausa al pasar el mouse
    wrap: true // vuelve al inicio cuando termina
  });
</script>
