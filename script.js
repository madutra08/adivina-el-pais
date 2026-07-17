const lugares = [
{
imagen:"imagenes/eiffel.jpg",
respuesta:"Francia",
opciones:["Francia","Argentina","Italia","Brasil"],
dato:"La Torre Eiffel fue construida en 1889."
},
{
imagen:"imagenes/obelisco.jpg",
respuesta:"Argentina",
opciones:["Chile","Argentina","Uruguay","México"],
dato:"El Obelisco está en Buenos Aires."
},
{
imagen:"imagenes/bigben.jpg",
respuesta:"Reino Unido",
opciones:["Alemania","Reino Unido","España","Canadá"],
dato:"El Big Ben está en Londres."
},
{
imagen:"imagenes/coliseo.jpg",
respuesta:"Italia",
opciones:["Grecia","Italia","Francia","Egipto"],
dato:"El Coliseo tiene casi 2000 años."
},
{
imagen:"imagenes/machupicchu.jpg",
respuesta:"Perú",
opciones:["Bolivia","Perú","Chile","Ecuador"],
dato:"Machu Picchu fue una ciudad inca."
},
{
imagen:"imagenes/tajmahal.jpg",
respuesta:"India",
opciones:["China","India","Japón","Pakistán"],
dato:"El Taj Mahal es una de las 7 maravillas."
},
{
imagen:"imagenes/libertad.jpg",
respuesta:"Estados Unidos",
opciones:["Canadá","Estados Unidos","Australia","Francia"],
dato:"La Estatua de la Libertad fue un regalo de Francia."
},
{
imagen:"imagenes/piramides.jpg",
respuesta:"Egipto",
opciones:["Egipto","Marruecos","Turquía","Irak"],
dato:"Las pirámides tienen más de 4500 años."
},
{
imagen:"imagenes/pisa.jpg",
respuesta:"Italia",
opciones:["Italia","Francia","Portugal","España"],
dato:"La Torre de Pisa está inclinada desde su construcción."
},
{
imagen:"imagenes/cristo.jpg",
respuesta:"Brasil",
opciones:["Brasil","Argentina","México","Colombia"],
dato:"El Cristo Redentor está en Río de Janeiro."
}
];

let indice = 0;
let puntos = 0;

const imagen = document.getElementById("imagenLugar");
const botones = document.querySelectorAll(".opcion");
const mensaje = document.getElementById("mensaje");
const dato = document.getElementById("datoCurioso");
const puntaje = document.getElementById("puntaje");
const siguiente = document.getElementById("siguiente");

function cargarPregunta(){

imagen.src = lugares[indice].imagen;

for(let i=0;i<4;i++){
botones[i].innerText = lugares[indice].opciones[i];
botones[i].disabled = false;
}

mensaje.innerText="";
dato.innerText="";
siguiente.style.display="none";

}

function responder(numero){

let correcta = lugares[indice].respuesta;

if(botones[numero].innerText===correcta){

mensaje.innerText="✅ ¡Correcto!";
mensaje.style.color="green";
puntos++;

}else{

mensaje.innerText="❌ Incorrecto. Era " + correcta;
mensaje.style.color="red";

}

dato.innerText=lugares[indice].dato;

puntaje.innerText="Puntaje: "+puntos;

botones.forEach(b=>b.disabled=true);

siguiente.style.display="inline-block";

}

function siguientePregunta(){

indice++;

if(indice<lugares.length){

cargarPregunta();

}else{

document.querySelector(".contenedor").innerHTML=`
<h1>🎉 Juego terminado</h1>
<h2>Obtuviste ${puntos} de ${lugares.length} puntos.</h2>
<br>
<button onclick="location.reload()">Volver a jugar</button>
`;

}

}

cargarPregunta();