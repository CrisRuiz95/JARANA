const pestanaFaq = document.querySelectorAll(".faq__item");
const preguntasFaq = document.querySelectorAll(".faq__pregunta");


//Hacemos un bucle con el contenido de las preguntas para captar todas las pregutnas del acordeon y le añadimos un indice para saber cual de todas esas preguntas hemos seleccionado para desplegarlo.
preguntasFaq.forEach((pregunta, i) => {
    pregunta.addEventListener("click", () => {
        //cuando hacemos click asociamos la pregunta con el indice para saber que ese es el que hacer un toggle es decir abrirlo y cerarrlo añadiendo o quitando la clase activo del item en general.
        pestanaFaq[i].classList.toggle("faq__item--activo");
    });
});
