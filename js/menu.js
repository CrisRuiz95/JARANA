const nav = document.querySelector("nav");
const botonAbrir = document.querySelector(".abrir");
const botonCerrar = document.querySelector(".cerrar");

botonAbrir.addEventListener("click", function(){
    nav.classList.toggle("desplegado");
});

botonCerrar.addEventListener("click", function(){
    nav.classList.remove("desplegado");
});

//para cambiar el color de seleccion del menú desplegable dependiendo de la página en la que estemos:
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(function(enlace) {
    enlace.classList.toggle("activo", enlace.href == window.location.href);
});