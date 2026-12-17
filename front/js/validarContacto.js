/* validar nombre*/
const formulario = document.querySelector(".formulario");
const nombre = document.querySelector("#nombre");
const errorNombre = document.querySelector(".errorNombre");

//Escuchamos el evento cuando le damos a registrar el formulario
formulario.addEventListener("submit", e => {
    //detenemos la función por defecto del formulario
    e.preventDefault();

    //Inicialmente consideramos que el formulario es válido
    let valido = true;

    //obtenemos del formulario el contenido de nombre sin espacios
    let valorNombre = nombre.value.trim();

    //Reiniciamos los errores anteriores
    errorNombre.classList.remove("visible");
    nombre.classList.remove("invalido");

    //Ahora si el nombre está vacio....
    if( valorNombre == ""){
        
        //aparecerá el mensaje de error
        errorNombre.textContent = "Debes introducir tu nombre.";
        errorNombre.classList.add("visible");
        nombre.classList.add("invalido");

        //en este caso el formulario mandara una señal de invalido cuando pulsemos el submit
        valido = false;
    }


/* CORREO ELECTRONICO */
const email = document.querySelector("#correo");
const errorEmail = document.querySelector(".errorEmail");

    //Obtenemos el contenido del correo sin espacios
    let valorEmail = email.value.trim();

    //Establecemos el formato que debe tener el correo electrónico
    let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    //Reiniciamos los errores anteriores del correo
    errorEmail.classList.remove("visible");
    email.classList.remove("invalido");

    //Comprobamos si el correo electrónico no cumple el formato
    if(!formatoEmail.test(valorEmail)){

        //Aparecerá el mensaje de error
        errorEmail.textContent = "Debes introducir un correo electrónico válido.";
        errorEmail.classList.add("visible");
        email.classList.add("invalido");

        valido = false;
    }

/* MOTIVO */
const motivo = document.querySelector("#motivo");
const errorMotivo = document.querySelector(".errorMotivo");

    //Obtenemos el valor del desplegable
    let valorMotivo = motivo.value;

    //Reiniciamos los errores anteriores
    errorMotivo.classList.remove("visible");
    motivo.classList.remove("invalido");

    //Comprobamos si no se ha seleccionado ninguna opción
    if(valorMotivo == ""){

    //Aparecerá el mensaje de error
    errorMotivo.textContent = "Debes seleccionar un motivo de contacto.";
    errorMotivo.classList.add("visible");
    motivo.classList.add("invalido");

    valido = false;
    }


/* MENSAJE */

const mensaje = document.querySelector("#mensaje");
const errorMensaje = document.querySelector(".errorMensaje");

    let valorMensaje = mensaje.value.trim();

    errorMensaje.classList.remove("visible");
    mensaje.classList.remove("invalido");


    if(valorMensaje == ""){
        errorMensaje.textContent = "Debes introducir un mensaje.";
        errorMensaje.classList.add("visible");
        mensaje.classList.add("invalido");

        valido = false;
    }

/* PRIVACIDAD*/
const privacidad = document.querySelector("#privacidad");
const errorPrivacidad = document.querySelector(".errorPrivacidad");

    //Obtenemos el estado de la casilla de privacidad
    let valorPrivacidad = privacidad.checked;

    errorPrivacidad.classList.remove("visible");
    privacidad.classList.remove("invalido");


    if(valorPrivacidad == false){
        errorPrivacidad.textContent = "Debes aceptar la política de privacidad.";
        errorPrivacidad.classList.add("visible");
        privacidad.classList.add("invalido");

        valido = false;
    }


    /* VALIDACION COMPLETA DEL FORMULARIO */

    //Comprobamos si todos los campos del formulario son correctos
    if(valido == true){
        alert("El formulario es válido.");
    }
});