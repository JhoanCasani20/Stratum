const observados = document.querySelectorAll('.observado');

  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach(entrada => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add('visible');
      } else {
        entrada.target.classList.remove('visible');
      }
    });
  }, {
    threshold: 0.3 // se activa cuando el 30% del elemento está visible
  });

  observados.forEach(el => observer.observe(el));