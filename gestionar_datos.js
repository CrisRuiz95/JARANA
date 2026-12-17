//proporciona el driver de mongodb para conectarnos con el servidor de la BD; El objectId es para conseguir el id del articulo
import { MongoClient , ObjectId } from "mongodb";
import dotenv from "dotenv";

//Cargamos las variables de entorno:
dotenv.config();

//Creamos el cliente de MongoDB para comunicarnos con mongoDB
const cliente = new MongoClient(process.env.MONGO_URI);

//Establecemos la conexión con MongoDB
export function conectar(){
    return cliente.connect();
}

//Obtenemos todos los artículos de la base de datos
export function obtenerArticulos(){
    //seleccionamos la base de datos
    return cliente.db("jarana")
    //selecciona los articulos
    .collection("articulos")
    //busca todos los ducmentos creados dentro de los articulos
    .find()
    //Lo convierte la informacion del JSON de los documentos en un ARRAY para mostrar mas correctamente los datos
    .toArray();
}

//Obtenemos un artículo de la base de datos mediante su identificador
export function obtenerArticulo(id){
    return cliente.db("jarana")
    .collection("articulos")
    //Busca un unico documento por su id que cumpla esa clausula
    .findOne({_id: new ObjectId(id)});
}