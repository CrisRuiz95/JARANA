import express from "express"; 
//para establecer la conexión con mongoDB desde lo que hemos contruido en gestionar_datos  (conectarla)
import { obtenerArticulos, obtenerArticulo } from "./gestionar_datos.js";
//añadidmos la funcion de obtenerarticulos para que lo enlace con la info de gestionar datos
import cors from "cors";

//Creamos el servidor 
const servidor = express(); 

//hacer peticiones desde cualquier dominio
servidor.use(cors());

//Obtenemos el puerto de las variables de entorno
const puerto = Number(process.env.PORT);
//enlazamos el servidor con los archillos del frontend con el fin de mostrarlos en pantalla al entrar por el servidor
servidor.use(express.static("./front"));

//Creamos la ruta para obtener todos los artículos del blog
servidor.get("/articulos", (peticion, respuesta) => {
    obtenerArticulos()
    .then(articulos => {
        //Es una respuesta JSON porque si recordamos en nuestra base de datos pusimos los articulos en formato JSON
        respuesta.json(articulos);
    })
    .catch(error => {
        console.log(error);
        respuesta.status(500).json({error: "Error al obtener los artículos"});
    });
});

//Creamos la ruta para obtener un artículo mediante su identificador
servidor.get("/articulos/:id", (peticion, respuesta) => {

    const id = peticion.params.id;

    //Comprobamos que el identificador tiene un formato válido (chatgpt)
    if(!/^[a-fA-F0-9]{24}$/.test(id)){
        return respuesta.status(400).json({error: "Identificador no válido"});
    }

    obtenerArticulo(id)
    .then(articulo => {

        //Comprobamos si existe el artículo
        if(!articulo){
            return respuesta.status(404).json({error: "Artículo no encontrado"});
        }
        respuesta.json(articulo);
    })
    .catch(error => {
        console.log(error);
        respuesta.status(500).json({error: "Error al obtener el artículo"});
    });
});
/*Sustituimos esta linea de código por la de acontinuación
servidor.listen(4000, () => {
    console.log("aqui está el servidor de express");
})
    */
//Conectamos con MongoDB antes de arrancar el servidor

/* cambios para el vercel
conectar()
.then(() => {
    console.log("Conexión correcta");
    //Obtenemos los artículos de MongoDB
    return obtenerArticulos();
})
.then(articulos => {
    console.log(articulos);

    //Arrancamos el servidor
    servidor.listen(puerto, () => {
        console.log("Servidor funcionando");
    });
})
.catch(error => {
    console.log("Error al conectar o consultar MongoDB:", error);
});
*/
//Arrancamos el servidor
servidor.listen(puerto, () => {
    console.log("Servidor funcionando");
});

//Exportamos el servidor para Vercel
export default servidor;
