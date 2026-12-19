//Seleccionamos los elementos del artículo destacado
const imagenDestacada = document.querySelector(".celebraciones-imagen img");
const categoriaDestacada = document.querySelector(".celebraciones-texto h2");
const tituloDestacado = document.querySelector(".celebraciones-texto h1");
const descripcionDestacada = document.querySelector(".celebraciones-texto p");
const enlaceDestacado = document.querySelector(".btn-celebracion a");

//Seleccionamos el contenedor de los artículos secundarios
const contenedorTarjetas = document.querySelector(".contenido__tarjetas");

//Creamos la estructura de cada tarjeta del blog
function crearTarjeta(articulo){

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("contenido__tarjetas__contorno");

    //Creamos la imagen
    const imagen = document.createElement("div");
    imagen.classList.add("contenido-imagen");
    imagen.style.backgroundImage = `url("${articulo.imagen}")`;

    //Creamos la categoría
    const caracteristicas = document.createElement("div");
    caracteristicas.classList.add("contenido-caracteristicas");

    const categoria = document.createElement("h3");
    categoria.textContent = articulo.categoria.toUpperCase();

    caracteristicas.appendChild(categoria);

    //Creamos el título
    const nombre = document.createElement("div");
    nombre.classList.add("contenido-nombre");

    const titulo = document.createElement("h1");
    titulo.textContent = articulo.titulo;

    nombre.appendChild(titulo);

    //Creamos la descripción
    const descripcion = document.createElement("div");
    descripcion.classList.add("contenido-descripcion");

    const parrafo = document.createElement("p");
    parrafo.textContent = articulo.descripcion;

    descripcion.appendChild(parrafo);

    //Creamos el botón para leer el artículo
    const boton = document.createElement("div");
    boton.classList.add("btn-leer");

    const enlace = document.createElement("a");
    enlace.href = `articulo.html?id=${articulo._id}`;
    enlace.textContent = "Seguir leyendo ";

    const flecha = document.createElement("img");
    flecha.src = "img/flecha_derecha_larga.svg";
    flecha.alt = "";

    enlace.appendChild(flecha);
    boton.appendChild(enlace);

    //Añadimos todos los elementos a la tarjeta
    tarjeta.appendChild(imagen);
    tarjeta.appendChild(caracteristicas);
    tarjeta.appendChild(nombre);
    tarjeta.appendChild(descripcion);
    tarjeta.appendChild(boton);

    return tarjeta;
}


/************** Realizamos una petición al servidor para obtener los artículos del blog ***************/
fetch("https://backend-jarana.vercel.app/articulos")
.then(respuesta => respuesta.json())
.then(articulos => {

    console.log(articulos);

    //Seleccionamos el artículo destacado
    const destacado = articulos.find(articulo => articulo.destacado === true);

    //Seleccionamos los artículos secundarios
    const secundarios = articulos.filter(articulo => articulo.destacado === false);

    console.log(destacado);
    console.log(secundarios);

    //Mostramos la información del artículo destacado
    imagenDestacada.src = destacado.imagen;
    imagenDestacada.alt = destacado.imagenAlt;
    categoriaDestacada.textContent = destacado.categoria;
    tituloDestacado.textContent = destacado.titulo;
    descripcionDestacada.textContent = destacado.descripcion;

    //Enlazamos el artículo destacado con su identificador de MongoDB
    enlaceDestacado.href = `articulo.html?id=${destacado._id}`;

    //Recorremos los artículos secundarios
    secundarios.forEach(articulo => {

        //Creamos una tarjeta por cada artículo
        const tarjeta = crearTarjeta(articulo);

        //Añadimos la tarjeta al contenedor
        contenedorTarjetas.appendChild(tarjeta);

    });

})
.catch(error => {
    console.log("Error al obtener los artículos:", error);
});

