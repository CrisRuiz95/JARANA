/* AQUI PONDREMOS LA PAGINACION */ 
const tarjetas = document.querySelectorAll(".contenido__tarjetas__contorno");
const botonesPagina = document.querySelectorAll(".paginacion__numero");
const sinResultados = document.querySelector(".sin-resultados");
/* tenemos que definir el numero de  tarjetas por pagina que va a ver o a ocupar */
//Para buscar posteriormente dentro de las "tarjetas" su numero determinado por el array
let tarjetasFiltradas = [...tarjetas];


const tarjetasPorPagina = 9;
let paginaActual = 1;

function mostrarPagina(pagina){

    /* Primero tenemos que saber el indice de la primera tarjeta que debemos mostrar en las paginas correspondientes*/
    // Se resta uno a la página porque la tarjeta da el valor de 1 a la hora de contar en el indice, pero JS tiene que contar desde 0, y multiplicamos por el numero de tarjetas que tiene que haber para pasar a la siguiente página (lo del inicio lo busqué en su dia en otro proyecto donde tenía más de 3 páginas porque no sabía porque no me estaba funcionando hasta que me lo explicó la IA y ahora lo hemos aplicado)
    let inicio = (pagina - 1) * tarjetasPorPagina;
    //el fin lo necesitamos para saber hasta que punto debemos parar a la hora de pasar a la siguiente página
    let fin = inicio + tarjetasPorPagina;

    // Ocultamos todas las tarjetas originales reiniciando su visibilidad
    tarjetas.forEach(tarjeta => {
        tarjeta.classList.add("oculto");
    });

    //Hemos cambiado las "tarjetas" por algo mas especifico: "tarjetasFiltradas" que evaluan el array de las tarejtas
    tarjetasFiltradas.forEach((tarjeta, i) => {
    //hacemos un bucle forEach, y asociamos la tarjeta para poder aplicar la accion y el indice a su respectivo inicio o fin para saber las condiciones que debe seguir el bucle, es decir las tarjetas dentro de la paginación.
        if(i >= inicio && i < fin){
            tarjeta.classList.remove("oculto");
        //}else{
          //  tarjeta.classList.add("oculto");
        }
    });

    // Calculamos el número de páginas que necesitamos
    let totalPaginas = Math.ceil(tarjetasFiltradas.length / tarjetasPorPagina);
    //Mostramos la imagen de que no hay resultados cuando no haya platos que coincidan con los filtros:
    sinResultados.classList.toggle("oculto", tarjetasFiltradas.length > 0);
    //Lo añadimos aqui porque a partir de aqui es cuando empiezan a operar los filtros de forma activa

    // Actualizamos la visibiliddad y el estado de los botones
    botonesPagina.forEach((boton, i) => {

        boton.classList.toggle("oculto", i >= totalPaginas);

        boton.classList.toggle("activo", i + 1 === pagina);

    });

}

// Eventos de los botones de paginación
// Aqui lo que vamos a hacer es hacer el boton funcional la de la paginación:
//recorremos todos los botones  uw tenemos y señalamos donde nos encontramos (en que página) a través del contador o indice
botonesPagina.forEach((boton, i) => {

    //llamamos al boton cuando hagamos click
    boton.addEventListener("click", () => {

        //aqui sumamos a la posicion actual una posicion para pasar de página
        paginaActual = i + 1;
        mostrarPagina(paginaActual);

        //volvemos a hacer un bucle para que revise todos los botones y elimine la clase activo del que este añádido
        /*
        botonesPagina.forEach(boton => {
            boton.classList.remove("activo");
        });
        */
        //y añadimos la clase activo a la página que hemos seleccionado
        //boton.classList.add("activo");

    });

});

// Mostramos la primera página
//llamamos a la función que hemos creado
mostrarPagina(paginaActual);


/******************* AQUI PONDREMOS LOS FILTROS *****************************************/
/* const tarjetas (arriba)*/
const buscador = document.querySelector(".buscador input");
const filtroCocina = document.querySelector(".filtro-cocinas");
const filtroCategoria = document.querySelector(".filtro-categorias");
const botonesCategoria = document.querySelectorAll(".btn-categoria");


//Seleccionamos el input del buscador para cuando hagamos la busqueda opere (de manera que segun vayamos escribiendo palabra por palabra se va ejecutando el código)
//buscador.addEventListener("input", () => {

    //Creaos una función para  reutilizar el código en todos los filtros
    function aplicarFiltros(){
    //La busqueda se hace independientemente de las letras en mayuscula y los espacios
    let busqueda = buscador.value.toLowerCase().trim();

    // Recogemos el valor de la cocina seleccionada
    let cocina = filtroCocina.value;

    // Recogemos el valor de los filtros de categoria
    let categoria = filtroCategoria.value;

    //Recorremos todas las tarjetas y en cada tarjeta se recoge en variables el nombre, la descripción y los ingredientes
    //modificamo: tarjetas.forEach(tarjeta => { POR:

    //sustituimos el bucle por filter para almacenar las tarjetas y su posterior uso
     tarjetasFiltradas = [...tarjetas].filter(tarjeta => {

        let nombre = tarjeta.querySelector(".contenido-nombre h1").textContent.toLowerCase();

        let descripcion = tarjeta.querySelector(".contenido-descripcion p").textContent.toLowerCase();

        let ingredientes = (tarjeta.querySelector(".ver-plato").dataset.ingredientes || "").toLowerCase();

        //Creamos una variable para agrupar los paramaetros que hemos declarado anteriormente independientemente de cual sea
        let coincide = nombre.includes(busqueda) || descripcion.includes(busqueda) || ingredientes.includes(busqueda);

        //como tenemos las clases creadas de ocuilto en el CSS hemos puuesto ese parámetro ( si en la tarjeta no coincide ninguno de los anteriores condiciones se oculta, si coincide se elimina la clase "oculto" y se queda visible la tarjeta)
        //tarjeta.classList.toggle("oculto", !coincide);

        // Comprobamos si la cocina seleccionada coincide con la cocina de la tarjeta
        let coincideCocina = cocina === "todos" || tarjeta.dataset.cocina === cocina;

        // Comprobamos si la categoria seleccionada coincide con la categoria de la tarjeta
        let coincideCategoria = categoria === "todos" || tarjeta.dataset.categoria.split(",").includes(categoria);

        //Para poder mostrar la tarjeta del array en la pantalla tiene que cumplirse las 3 categoriaas, sino esa tarjeta no se mostrará
        return coincide && coincideCocina && coincideCategoria;
    });
    paginaActual = 1;
    mostrarPagina(paginaActual);
}

/* EVENTO DEL BUSCADOR */
//Seleccionamos el input del buscador para cuando hagamos la busqueda opere (de manera que segun vayamos escribiendo palabra por palabra se va ejecutando el código)
buscador.addEventListener("input", aplicarFiltros);


/* FILTRO POR COCINAS */
filtroCocina.addEventListener("change", aplicarFiltros);

/* FILTRO POR CATEGORIAS */
/* lo sustituimos el primer codigo por el segundo para que se active tanto en boton como pro filtro*/
//filtroCategoria.addEventListener("change", aplicarFiltros);
filtroCategoria.addEventListener("change", () => {

    aplicarFiltros();

    actualizarBotonesCategoria();

});



//Recorremos todos los botones de categoria con el bucle y dependiendo del click al boton obtenemos el valor del boton categoria y lo asemejamos o extraemos igualandolo el filtro de categoria correspondiente. Finalmente ejecutamos la funcion
botonesCategoria.forEach(boton => {

    boton.addEventListener("click", () => {

        filtroCategoria.value = boton.value;
        //Por ejemplo si clicamos en el boton de vegano es igual que añadir en el filtro del html el value de vegano.
        aplicarFiltros();
        //añadimos la funcion elaborada a continuacion para actualizar tambiern los botones y no solo los filtros
        actualizarBotonesCategoria()
    });
});

//Ahora necesitamos clicar el boton y que cambie de color tanto cuando seleccionamos el boton como cuando seleccionamos el desplegable:
function actualizarBotonesCategoria(){

    botonesCategoria.forEach(boton => {

        boton.classList.toggle("activo", boton.value === filtroCategoria.value);
    });
}

