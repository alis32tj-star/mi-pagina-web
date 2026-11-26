// ==========================
// PRODUCTOS
// ==========================

const productos = [

{
id:1,
categoria:"escolar",
nombre:"Lápiz HB",
precio:3,
stock:100,
marca:"Faber Castell",
tamano:"HB",
color:"Negro",
descripcion:"Lápiz de grafito para escritura.",
disponibilidad:"Disponible",
imagen:"Lapizhb.jpg"
},

{
id:2,
categoria:"escolar",
nombre:"Lápiz Bicolor",
precio:4,
stock:80,
marca:"Faber Castell",
tamano:"HB",
color:"Rojo y Azul",
descripcion:"Lápiz doble color.",
disponibilidad:"Disponible",
imagen:"lapizbicolor.jpg"
},

{
id:3,
categoria:"escolar",
nombre:"Portaminas",
precio:8,
stock:40,
marca:"PILOT",
tamano:"0.5 mm",
color:"Negro",
descripcion:"Portaminas escolar.",
disponibilidad:"Disponible",
imagen:"portamina.jpg"
},

{
id:4,
categoria:"escolar",
nombre:"Goma de Borrar",
precio:2.50,
stock:90,
marca:"ARTESCO",
tamano:"Pequeña",
color:"Blanco",
descripcion:"Goma suave para borrar.",
disponibilidad:"Disponible",
imagen:"gomaa.jpg"
},

{
id:5,
categoria:"escolar",
nombre:"Sacapuntas",
precio:3,
stock:60,
marca:"Maped",
tamano:"Estándar",
color:"Variado",
descripcion:"Sacapuntas metálico.",
disponibilidad:"Disponible",
imagen:"tajadorr.jpg"
},

{
id:6,
categoria:"escolar",
nombre:"Regla 30 cm",
precio:5,
stock:70,
marca:"Artesco",
tamano:"30 cm",
color:"Transparente",
descripcion:"Regla graduada.",
disponibilidad:"Disponible",
imagen:"reglaartesco.jpg"
},

{
id:7,
categoria:"escolar",
nombre:"Compás",
precio:15,
stock:25,
marca:"Maped",
tamano:"Mediano",
color:"Azul",
descripcion:"Compás escolar.",
disponibilidad:"Disponible",
imagen:"compas.jpg"
},

{
id:8,
categoria:"escolar",
nombre:"Cuaderno Universitario",
precio:20,
stock:45,
marca:"Top",
tamano:"100 hojas",
color:"Variado",
descripcion:"Cuaderno anillado.",
disponibilidad:"Disponible",
imagen:"Cuaderno.jpg"
},

{
id:9,
categoria:"escolar",
nombre:"Pegamento UHU",
precio:8,
stock:15,
marca:"UHU",
tamano:"40 gramos",
color:"Amarillo",
descripcion:"Pegamento escolar.",
disponibilidad:"Disponible",
imagen:"uhu.jpg"
},

{
id:10,
categoria:"escolar",
nombre:"Tijera Escolar",
precio:12,
stock:0,
marca:"Maped",
tamano:"Pequeña",
color:"Azul",
descripcion:"Tijera de punta redonda.",
disponibilidad:"No disponible",
imagen:"Tijera.jpg"
},

{
id:11,
categoria:"oficina",
nombre:"Bolígrafo Azul",
precio:5,
stock:120,
marca:"BIC",
tamano:"0.7 mm",
color:"Azul",
descripcion:"Bolígrafo tinta azul.",
disponibilidad:"Disponible",
imagen:"boligrafoazul.jpg"
},

{
id:12,
categoria:"oficina",
nombre:"Bolígrafo Negro",
precio:5,
stock:100,
marca:"BIC",
tamano:"0.7 mm",
color:"Negro",
descripcion:"Bolígrafo tinta negra.",
disponibilidad:"Disponible",
imagen:"boligrafonegro.jpg"
},

{
id:13,
categoria:"oficina",
nombre:"Marcador Permanente",
precio:12,
stock:30,
marca:"Monami",
tamano:"Mediano",
color:"Negro",
descripcion:"Marcador permanente.",
disponibilidad:"Disponible",
imagen:"marcadorpizarra.jpg"
},

{
id:14,
categoria:"oficina",
nombre:"Marcador Pizarra",
precio:10,
stock:40,
marca:"Monami",
tamano:"Mediano",
color:"Azul",
descripcion:"Marcador para pizarra.",
disponibilidad:"Disponible",
imagen:"pizarra.jpg"
},

{
id:15,
categoria:"oficina",
nombre:"Resma Carta",
precio:45,
stock:20,
marca:"Chamex",
tamano:"500 hojas",
color:"Blanco",
descripcion:"Resma papel bond.",
disponibilidad:"Disponible",
imagen:"resma.jpg"
},

{
id:16,
categoria:"oficina",
nombre:"Archivador Palanca",
precio:25,
stock:0,
marca:"TOP",
tamano:"Carta",
color:"Azul",
descripcion:"Archivador resistente.",
disponibilidad:"No disponible",
imagen:"archivador.jpg"
},

{
id:17,
categoria:"oficina",
nombre:"Grapadora",
precio:35,
stock:12,
marca:"Artesco",
tamano:"Grande",
color:"Negro",
descripcion:"Grapadora metálica.",
disponibilidad:"Disponible",
imagen:"grapadora.jpg"
},

{
id:18,
categoria:"oficina",
nombre:"Clips",
precio:8,
stock:200,
marca:"Dingli",
tamano:"Pequeño",
color:"Plata",
descripcion:"Caja de clips.",
disponibilidad:"Disponible",
imagen:"clips.jpg"
},

{
id:19,
categoria:"oficina",
nombre:"Calculadora",
precio:85,
stock:0,
marca:"Casio",
tamano:"Normal",
color:"Negro",
descripcion:"Calculadora de escritorio.",
disponibilidad:"No disponible",
imagen:"calculadora.jpg"
},

{
id:20,
categoria:"oficina",
nombre:"Corrector",
precio:10,
stock:50,
marca:"Pelikan",
tamano:"8 ml",
color:"Blanco",
descripcion:"Corrector líquido.",
disponibilidad:"Disponible",
imagen:"corrector.jpg"
}

];

// ==========================
// CARGAR PRODUCTOS
// ==========================

const catalogo =
document.getElementById("catalogo");

function cargarProductos(lista){

catalogo.innerHTML="";

lista.forEach(p=>{

catalogo.innerHTML += `

<div class="producto">

<img src="${p.imagen}"
onclick="verProducto(${p.id})">

<div class="producto-info">

<h3>${p.nombre}</h3>

<p class="precio">
Bs. ${p.precio}
</p>

<p class="stock">
Stock: ${p.stock}
</p>

<p class="${p.stock > 0 ? 'disponible' : 'agotado'}">

${p.stock > 0
? '✅ Disponible'
: '❌ No disponible'}

</p>

<button class="vistaRapida"
onclick="verProducto(${p.id})">

👁 Vista Rápida

</button>

<button
class="agregar"

${p.stock <= 0 ? "disabled" : ""}

onclick="agregarCarrito(${p.id})">

${p.stock <= 0
? "Sin Stock"
: "🛒 Agregar"}

</button>

</div>

</div>

`;

});

}

cargarProductos(productos);

// ==========================
// CARRITO
// ==========================

let carrito = [];
let total = 0;

function agregarCarrito(id){

let producto =
productos.find(p=>p.id===id);

if(producto.stock<=0){

alert("Producto agotado");

return;

}

carrito.push(producto);

producto.stock--;

if(producto.stock===0){

producto.disponibilidad =
"No disponible";

}

mostrarCarrito();

cargarProductos(productos);

}

function mostrarCarrito(){

const lista =
document.getElementById("lista-carrito");

lista.innerHTML="";

total = 0;

carrito.forEach(item=>{

const li =
document.createElement("li");

li.textContent =
`${item.nombre} - Bs. ${item.precio}`;

lista.appendChild(li);

total += item.precio;

});

document.getElementById("contador")
.textContent =
carrito.length;

document.getElementById("total")
.textContent =
`Total: Bs. ${total}`;

}

document.getElementById("vaciarCarrito")
.addEventListener("click",()=>{

carrito=[];

mostrarCarrito();

});

// ==========================
// VISTA RÁPIDA
// ==========================

function verProducto(id){

let producto =
productos.find(p=>p.id===id);

document.getElementById("modal")
.style.display="block";

document.getElementById("modal-img")
.src=producto.imagen;

document.getElementById("modal-nombre")
.textContent=producto.nombre;

document.getElementById("modal-precio")
.innerHTML=`<strong>Precio:</strong> Bs. ${producto.precio}`;

document.getElementById("modal-marca")
.innerHTML=`<strong>Marca:</strong> ${producto.marca}`;

document.getElementById("modal-tamano")
.innerHTML=`<strong>Tamaño:</strong> ${producto.tamano}`;

document.getElementById("modal-color")
.innerHTML=`<strong>Color:</strong> ${producto.color}`;

document.getElementById("modal-stock")
.innerHTML=`<strong>Stock:</strong> ${producto.stock}`;

document.getElementById("modal-disponibilidad")
.innerHTML=producto.stock > 0
? "✅ Disponible"
: "❌ No disponible";

document.getElementById("modal-descripcion")
.innerHTML=`<strong>Descripción:</strong> ${producto.descripcion}`;

}

document.querySelector(".cerrar")
.addEventListener("click",()=>{

document.getElementById("modal")
.style.display="none";

});

// ==========================
// BUSCADOR
// ==========================

document.getElementById("buscador")
.addEventListener("keyup",function(){

let texto =
this.value.toLowerCase();

let resultado =
productos.filter(p=>
p.nombre.toLowerCase()
.includes(texto)
);

cargarProductos(resultado);

});

// ==========================
// FILTRO
// ==========================

document.getElementById("filtroCategoria")
.addEventListener("change",function(){

let categoria =
this.value;

if(categoria==="todos"){

cargarProductos(productos);

}else{

let filtrados =

productos.filter(
p=>p.categoria===categoria
);

cargarProductos(filtrados);

}

});

// ==========================
// MODO OSCURO
// ==========================

document.getElementById("modoOscuro")
.addEventListener("click",()=>{

document.body.classList.toggle("oscuro");

});

// ==========================
// ESTRELLAS
// ==========================

const estrellas =
document.querySelectorAll(".estrella");

const inputCalificacion =
document.getElementById("calificacion");

estrellas.forEach(estrella=>{

estrella.addEventListener("click",()=>{

let valor =
estrella.dataset.value;

inputCalificacion.value =
valor;

estrellas.forEach(e=>{

e.classList.remove("activa");

if(e.dataset.value <= valor){

e.classList.add("activa");

}

});

});

});

estrellas.forEach(e=>
e.classList.add("activa")
);