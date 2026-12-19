//Seleccionamos los elementos del artículo
const migasCategoria = document.querySelector(".migas__categoria");
const categoria = document.querySelector(".articulo__categoria");
const titulo = document.querySelector(".articulo__titulo");
const descripcion = document.querySelector(".articulo__descripcion");
const imagen = document.querySelector(".articulo__imagen");

//Seleccionamos el contenedor del cuerpo del artículo
const contenido = document.querySelector(".articulo__contenido");

//Seleccionamos el contenedor de los artículos relacionados
const relacionados = document.querySelector(".relacionados__tarjetas");

//Obtenemos los parámetros de la URL
const parametros = new URLSearchParams(window.location.search);

//Obtenemos el identificador del artículo
const id = parametros.get("id");

console.log(id);


//Creamos la estructura de cada artículo relacionado
function crearRelacionado(articulo){

    //Creamos el contenedor de la tarjeta
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("relacionados__tarjeta");

    //Creamos la categoría
    const categoria = document.createElement("h3");
    categoria.textContent = articulo.categoria;

    //Creamos el título
    const titulo = document.createElement("h1");
    titulo.textContent = articulo.titulo;

    //Creamos el enlace
    const enlace = document.createElement("a");
    enlace.classList.add("relacionados__leer");
    enlace.href = `articulo.html?id=${articulo._id}`;
    enlace.textContent = "Leer artículo";

    //Añadimos los elementos a la tarjeta
    tarjeta.appendChild(categoria);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(enlace);

    return tarjeta;
}


/*******************Realizamos una petición al servidor para obtener un artículo concreto *******************/
fetch(`https://backend-jarana.vercel.app/articulos/${id}`)
.then(respuesta => respuesta.json())
.then(articulo => {

    //Podemos ver con esto el id del articulo correcspondiente en la base de datos del articulo y sus caracteristicas
    console.log(articulo);

    //Mostramos la información del artículo
    migasCategoria.textContent = articulo.categoria;
    categoria.textContent = `BLOG - ${articulo.categoria.toUpperCase()}`;
    titulo.textContent = articulo.titulo;
    descripcion.textContent = articulo.descripcion;
    imagen.src = articulo.imagenPortada || articulo.imagen;
    imagen.alt = articulo.imagenPortadaAlt || articulo.imagenAlt;

    //Recorremos el contenido del artículo
    articulo.contenido.forEach(bloque => {

        //Creamos el contenedor de cada bloque
        const contenedorBloque = document.createElement("div");
        contenedorBloque.classList.add("articulo__bloque");

        //Creamos el subtítulo
        const subtitulo = document.createElement("h2");
        subtitulo.textContent = bloque.subtitulo;

        //Creamos el párrafo
        const parrafo = document.createElement("p");
        parrafo.textContent = bloque.parrafo;

        //Añadimos el subtítulo y el párrafo al bloque
        contenedorBloque.appendChild(subtitulo);
        contenedorBloque.appendChild(parrafo);

        //Añadimos el bloque al contenido del artículo
        contenido.appendChild(contenedorBloque);

    });

})
.catch(error => {
    console.log("Error al obtener el artículo:", error);
});


/*************** Realizamos una petición para obtener los artículos relacionados **************/
fetch("https://backend-jarana.vercel.app/articulos")
.then(respuesta => respuesta.json())
.then(articulos => {

    //Excluimos el artículo que estamos leyendo
    const otrosArticulos = articulos.filter(articulo => articulo._id !== id);

    //Seleccionamos únicamente dos artículos relacionados
    const articulosRelacionados = otrosArticulos.slice(0, 2);

    console.log(articulosRelacionados);

    //Recorremos los artículos relacionados
    articulosRelacionados.forEach(articulo => {

        //Creamos una tarjeta por cada artículo
        const tarjeta = crearRelacionado(articulo);

        //Añadimos la tarjeta al contenedor
        relacionados.appendChild(tarjeta);

    });

})
.catch(error => {
    console.log("Error al obtener los artículos relacionados:", error);
});