let estadisticas = document.querySelector("#statistics");

//variables que corresponden a los atributos de los brawlers

let nombreBrawler = document.querySelector("#nombreBrawler");

let saludBrawler = document.querySelector("#saludBrawler");
let categoriaBrawler = document.querySelector("#categoriaBrawler");
let velocidadDeMovimiento = document.querySelector("#velocidadDeMovimiento");
let ataque = document.querySelector("#ataqueNombre");
let dano = document.querySelector("#dano");
let alcance = document.querySelector("#alcance");
let velocidadDeRecarga = document.querySelector("#velocidadDeRecarga");
let superAtaque = document.querySelector("#superAtaque");
let alcanceSuper = document.querySelector("#alcanceSuper");



//una variable global
let brawlerSelecto;



fetch("json/brawlers.json")
.then(res => res.json())
.then(brawler => {




brawler.forEach(eleBrawl => {
const option = document.createElement("option");    
    
option.value = eleBrawl.id;
option.textContent = eleBrawl.nombre;

estadisticas.appendChild(option);









});



//aqui pruebo comprobamos si se eligio alguna opcion



estadisticas.addEventListener("change",() =>{



brawlerSelecto = brawler.find(b => b.id == estadisticas.value);


if(estadisticas.value === ""){

nombreBrawler.textContent = "";
saludBrawler.textContent = "";
categoriaBrawler.textContent = ""; 
velocidadDeMovimiento.textContent = ""; 
ataque.textContent = "";
dano.textContent = "";
alcance.textContent = ""; 
velocidadDeRecarga.textContent = "";
superAtaque.textContent = "";
danoSuper.textContent = ""
alcanceSuper.textContent = "";

}else{



nombreBrawler.textContent = `nombre: ${brawlerSelecto.nombre}`;
saludBrawler.textContent = `salud: ${brawlerSelecto.salud}`;
categoriaBrawler.textContent = `categoria: ${brawlerSelecto.categoria}`;
velocidadDeMovimiento.textContent = `Velocidad de movimiento: ${brawlerSelecto.velocidadDeMovimiento}`;
ataque.textContent = `Ataque: ${brawlerSelecto.ataque}`;
dano.textContent = `Daño: ${brawlerSelecto.dano}`;
alcance.textContent = `Alcance: ${brawlerSelecto.alcance}`;
velocidadDeRecarga.textContent = `Velocidad de Recarga: ${brawlerSelecto.velocidadDeRecarga}`;
superAtaque.textContent = `Super Ataque: ${brawlerSelecto.superAtaque}`;
danoSuper.textContent = `Daño de Super: ${brawlerSelecto.danoSuper}`;
alcanceSuper.textContent = `Alcance de Super: ${brawlerSelecto.alcanceSuper}`;

}




});


}).catch(err => console.log("Error al cargar los brawlers" , err));





//apartado para los counters




let coltImg =  document.querySelector("#colt");
let shellyImg = document.querySelector("#shelly");
let spikeImg = document.querySelector("#spike");



//aqui cargamos el json q tiene a los brawlers con su imagen
fetch("json/brawlers-counter.json")
.then(res => res.json())
.then(counter => {




//esto lo que hace es buscar en el json que el del 
// brawler que coincida con lo que se indique en este caso aqui abajo colt
// para luego extraer su nombre(ojo nombre que figuraria si no llegase a cargar la imagen)
// y luego mas adelante asignamos su imagen y nombre al alt que filtramos.   



//aqui filtramos
 const colt = counter.find(c => c.nombre === "Colt");

//Aqui creamos el element img 
const imagenColt = document.createElement("img");




//aqui asignamos la imagen del brawler colt en este caso
imagenColt.src = colt.img;


//aqui asignamos el nobmre al alt (osea lo que apareceria si no cargase la imagen)
imagenColt.alt = colt.nombre;


//aqui cargamos todo lo que filtramos a la variable global que correspende al brawler en cuestion
//osea en este caso colt
coltImg.appendChild(imagenColt);





//aqui es de shelly

const shelly = counter.find(c => c.nombre === "Shelly");



const imagenShelly = document.createElement("img");



imagenShelly.src = shelly.img;

imagenShelly.alt = shelly.nombre;



shellyImg.appendChild(imagenShelly);



//aqui de spike



const spike = counter.find(c => c.nombre === "Spike");



const imagenSpike = document.createElement("img");



imagenSpike.src = spike.img;

imagenSpike.alt = spike.nombre;



spikeImg.appendChild(imagenSpike);












}).catch(err => console.error("Error:", err));










//logica de los botones de los counters




/*aqui es de la primera fila osea colt shelly spike*/


//variables

let btnColt = document.querySelector("#btnConsultColt");
let btnShelly = document.querySelector("#btnConsultShelly");
let btnSpike = document.querySelector("#btnConsultSpike")

//resultados de cada uno de los botones
let counterResultadoColt = document.querySelector("#counterResultadoColt");
let counterResultadoShelly = document.querySelector("#counterResultadoShelly");
let counterResultadoSpike = document.querySelector("#counterResultadoSpike");

/*aqui es de la segunda fila osea*/


















//Aqui importamos el json que contiene los counters

fetch("json/brawlers-counter.json").then(res => res.json())
.then(btnConsut => {

/*

aqui importamos a todos los brawlers que vayamos a nesesitar 
sin tenque andar importando un nuevo fetch

*/


/*aqui es el apartado de las variables de los h3 y img de colt*/

//draco
const dracoColt = btnConsut.find(c => c.nombre === "Draco");

const dracoColtCounter = document.createElement("h3");
const dracoColtCounterImg = document.createElement("img");

//vince

const vinceColt = btnConsut.find(c => c.nombre === "Vince");


const vinceColtCounter = document.createElement("h3");
const vinceColtCounterImg = document.createElement("img");










/*aqui es el apartado de las variables de los h3 y img de shelly*/

//thunder frogs

const thunderFrogsShelly = btnConsut.find(c => c.nombre === "Thunder Frogs")

const thunderFrogsShellyCounter = document.createElement("h3");
const thunderFrogsShellyCounterImg = document.createElement("img");

//vince

const vinceShelly = btnConsut.find(c => c.nombre === "Vince")

const vinceShellyCounter = document.createElement("h3");
const vinceShellyCounterImg = document.createElement("img");






/*aqui es el apartado de las variables de los h3 y img de spike*/

//piper
const piperSpike = btnConsut.find(c => c.nombre === "Piper")
const piperSpikeCounter = document.createElement("h3");
const piperSpikeCounterImg = document.createElement("img");

//thunder frogs

const thunderFrogsSpike = btnConsut.find(c => c.nombre === "Thunder Frogs")
const thunderFrogsSpikeCounter = document.createElement("h3");
const thunderFrogsSpikeCounterImg = document.createElement("img");


//counters de colt

btnColt.addEventListener("click",() =>{


//draco cargado
dracoColtCounter.textContent = dracoColt.nombre;
dracoColtCounterImg.src = dracoColt.img;
dracoColtCounterImg.alt = dracoColt.nombre;

counterResultadoColt.appendChild(dracoColtCounter);
counterResultadoColt.appendChild(dracoColtCounterImg);

//vince cargado

vinceColtCounter.textContent = vinceColt.nombre;
vinceColtCounterImg.src = vinceColt.img;
vinceColtCounterImg.alt = vinceColt.nombre;

counterResultadoColt.appendChild(vinceColtCounter);
counterResultadoColt.appendChild(vinceColtCounterImg);


counterResultadoColt.classList.toggle("oculto");



});










//counters de shelly

btnShelly.addEventListener("click",() => {
 
    
//thunder frogs cargado


thunderFrogsShellyCounter.textContent = thunderFrogsShelly.nombre;
thunderFrogsShellyCounterImg.src = thunderFrogsShelly.img;
thunderFrogsShellyCounterImg.alt = thunderFrogsShelly.nombre;

counterResultadoShelly.appendChild(thunderFrogsShellyCounter);
counterResultadoShelly.appendChild(thunderFrogsShellyCounterImg);


//vince cargado



vinceShellyCounter.textContent = vinceShelly.nombre;
vinceShellyCounterImg.src = vinceShelly.img;
vinceShellyCounterImg.alt = vinceShelly.nombre;

counterResultadoShelly.appendChild(vinceShellyCounter);
counterResultadoShelly.appendChild(vinceShellyCounterImg);

counterResultadoShelly.classList.toggle("oculto");

});





//counters de spike

btnSpike.addEventListener("click", () =>{

//piper cargada
piperSpikeCounter.textContent = piperSpike.nombre;
piperSpikeCounterImg.src = piperSpike.img;
piperSpikeCounterImg.alt = piperSpike.nombre;


counterResultadoSpike.appendChild(piperSpikeCounter);
counterResultadoSpike.appendChild(piperSpikeCounterImg);


//thunder frogs cargada

thunderFrogsSpikeCounter.textContent = thunderFrogsSpike.nombre;
thunderFrogsSpikeCounterImg.src = thunderFrogsSpike.img;
thunderFrogsSpikeCounterImg.alt = thunderFrogsSpike.nombre;

counterResultadoSpike.appendChild(thunderFrogsSpikeCounter);
counterResultadoSpike.appendChild(thunderFrogsSpikeCounterImg);

counterResultadoSpike.classList.toggle("oculto");


});







});