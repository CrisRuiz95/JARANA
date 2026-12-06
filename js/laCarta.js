/* AQUI PONDREMOS LA PAGINACION */ 
const tarjetas = document.querySelectorAll(".contenido__tarjetas__contorno");
const botonesPagina = document.querySelectorAll(".paginacion__numero");
/* tenemos que definir el numero de  tarjetas por pagina que va a ver o a ocupar */
const tarjetasPorPagina = 9;
let paginaActual = 1;

function mostrarPagina(pagina){

    /* Primero tenemos que saber el indice de la primera tarjeta que debemos mostrar en las paginas correspondientes*/
    // Se resta uno a la página porque la tarjeta da el valor de 1 a la hora de contar en el indice, pero JS tiene que contar desde 0, y multiplicamos por el numero de tarjetas que tiene que haber para pasar a la siguiente página (lo del inicio lo busqué en su dia en otro proyecto donde tenía más de 3 páginas porque no sabía porque no me estaba funcionando hasta que me lo explicó la IA y ahora lo hemos aplicado)
    let inicio = (pagina - 1) * tarjetasPorPagina;
    //el fin lo necesitamos para saber hasta que punto debemos parar a la hora de pasar a la siguiente página
    let fin = inicio + tarjetasPorPagina;

    //hacemos un bucle forEach, y asociamos la tarjeta para poder aplicar la accion y el indice a su respectivo inicio o fin para saber las condiciones que debe seguir el bucle, es decir las tarjetas dentro de la paginación.
    tarjetas.forEach((tarjeta, i) => {

        if(i >= inicio && i < fin){
            tarjeta.classList.remove("oculto");
        }else{
            tarjeta.classList.add("oculto");
        }

    });

}
// Aqui lo que vamos a hacer es hacer el boton funcional la de la paginación:
//recorremos todos los botones  uw tenemos y señalamos donde nos encontramos (en que página) a través del contador o indice
botonesPagina.forEach((boton, i) => {

    //llamamos al boton cuando hagamos click
    boton.addEventListener("click", () => {

        //aqui sumamos a la posicion actual una posicion para pasar de página
        paginaActual = i + 1;
        mostrarPagina(paginaActual);

        //volvemos a hacer un bucle para que revise todos los botones y elimine la clase activo del que este añádido
        botonesPagina.forEach(boton => {
            boton.classList.remove("activo");
        });
        //y añadimos la clase activo a la página que hemos seleccionado
        boton.classList.add("activo");

    });

});

//llamamos a la función que hemos creado
mostrarPagina(paginaActual);


/* AQUI PONDREMOS LOS FILTROS*/