const manifiesto = document.querySelector(".manifiesto");

const observador = new IntersectionObserver(([entrada]) => {
    
    if (entrada.isIntersecting) {
        manifiesto.classList.add("visible");
    } else {
        manifiesto.classList.remove("visible");
    }

}, { threshold: 0.3 });


observador.observe(manifiesto);