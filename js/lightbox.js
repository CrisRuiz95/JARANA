/* constantes principales*/
const platos = document.querySelectorAll(".ver-plato");
const lightbox = document.querySelector(".lightbox");
const cerrar = lightbox.querySelector(".lightbox__cerrar");
/* constantes mas detalladas*/
const imagen = lightbox.querySelector(".lightbox__imagen");
const titulo = lightbox.querySelector(".lightbox__titulo");
const categoria = lightbox.querySelector(".lightbox__categoria");
const descripcion = lightbox.querySelector(".lightbox__descripcion");
const ingredientes = lightbox.querySelector(".lightbox__ingredientes p");
const precio = lightbox.querySelector(".lightbox__precio");


/* esto sirve para añadir a todas las tarjetas a las que incorporemos el lightbox, es decir que recorrerá cada una de ellas con las constantes que hemos detallado*/
platos.forEach(plato => {

    plato.addEventListener("click", e => {
        /* con el fin de que no actue como un enlace predeterminado*/
        e.preventDefault();
        /* el dataset instaura las "instrucciones creadas como "datos" dentro del div de la clase "ver-plato"" */
        imagen.style.backgroundImage = `url("${plato.dataset.imagen}")`;
        titulo.innerText = plato.dataset.titulo;
        /* Esta linea de código es para convertir las comas que hemos puesto en la categoria para que aparezca con un guión en vez de con una coma*/
        categoria.innerText = plato.dataset.categoria.split(",").join(" - ");
        descripcion.innerText = plato.dataset.descripcion;
        ingredientes.innerText = plato.dataset.ingredientes;
        precio.innerText = plato.dataset.precio;

        //Para hacer el lightbox visible con sus propiedades
        lightbox.classList.add("lightbox--visible");
        document.body.classList.add("lightbox-abierto");

    });

});

/* Devuelve el estado original de las tarjetas, para cerrar el lightbox con la X que hemos añadido y al pulsar fuera de él*/
/* creamos esta variable para poder identificar el contenido de la tarjeta a la hora de parar la propagacion de cierre en ese sitio*/
const contenido = lightbox.querySelector(".lightbox__contenido");
/* elimina las propiedades CSS para que vuelva a su estado normal sin el lightbox*/
function cerrarLightbox(){
    lightbox.classList.remove("lightbox--visible");
    document.body.classList.remove("lightbox-abierto");
}
/* seleccionamos el boton cerrar (en este caso su clase) para que la dar al boton se cierre el lightbox*/
cerrar.addEventListener("click", cerrarLightbox);

/* ahorasi queremos cerrar el lightbox pulsando fuera, en el espacio más oscuro evitando que se cierre si clicamos en el contenido */
lightbox.addEventListener("click", cerrarLightbox);
contenido.addEventListener("click", e => {
    e.stopPropagation();
});

/* el e.stopPropagation es un evento que nos permite que cuando cliclemos en el contenido no se cierre por el primer addEventListener de este apartado que tenemos, porque segun el primero es clicando en cualquier lado de la construcción del lightbox*/