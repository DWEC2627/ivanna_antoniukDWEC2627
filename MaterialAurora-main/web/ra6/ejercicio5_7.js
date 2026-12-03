

let peliculas = [
  {
    titulo: "Interstellar",
    director: "Christopher Nolan",
    anio: 2014,
    genero: "Ciencia ficción",
    precio: 3.99,
    valoracion: 4.8,
    disponible: true,
    imagen: "img/interstellar.jpg",
  },
  {
    titulo: "Arrival",
    director: "Denis Villeneuve",
    anio: 2016,
    genero: "Ciencia ficción / Drama",
    precio: 4.99,
    valoracion: 7.9,
    disponible: true,
    imagen: "img/arrival.jpg"
  },
  {
    titulo: "Get Out",
  director: "Jordan Peele",
  anio: 2017,
  genero: "Terror / Suspenso",
  precio: 2.99,
  valoracion: 7.8,
  disponible: false,
  imagen: "img/get-out.jpg"
  },
  {
     titulo: "Her",
    director: "Spike Jonze",
    anio: 2013,
    genero: "Ciencia ficción / Romance",
    precio: 3.99,
    valoracion: 8.0,
    disponible: true,
    imagen: "img/her.jpg"
  },
  {
     titulo: "Mad Max: Fury Road",
    director: "George Miller",
    anio: 2015,
    genero: "Acción / Ciencia ficción",
    precio: 3.99,
    valoracion: 8.1,
    disponible: false,
    imagen:"img/mad-max-fury-road.jpg"
  },
  {
     titulo: "Parasite",
    director: "Bong Joon-ho",
    anio: 2019,
    genero: "Suspenso / Drama",
    precio: 2.99,
    valoracion: 8.5,
    disponible: true,
    imagen: "img/parasite.jpg"
  },
  {
   titulo: "Spirited Away",
    director: "Hayao Miyazaki",
    anio: 2001,
    genero: "Animación / Fantasía",
    precio: 4.99,
    valoracion: 8.6,
    disponible: true,
    imagen: "img/spirited-away.jpg"
  },
  {
   titulo: "The Grand Budapest Hotel",
    director: "Wes Anderson",
    anio: 2014,
    genero: "Comedia / Drama",
    precio: 3.99,
    valoracion: 8.1,
    disponible: false,
    imagen: "img/the-grand-budapest-hotel.jpg"
  },
  {
    titulo: "The Matrix",
    director: "Lana Wachowski, Lilly Wachowski",
    anio: 1999,
    genero: "Acción / Ciencia ficción",
    precio: 4.99,
    valoracion: 8.7,
    disponible: true,
    imagen: "img/the-matrix.jpg"
  },
  {
     titulo: "Whiplash",
    director: "Damien Chazelle",
    anio: 2014,
    genero: "Drama / Música",
    precio: 2.99,
    valoracion: 8.5,
    disponible: true,
    imagen: "img/whiplash.jpg"
  },
];



//seleccionar catalogo
let catalogo =document.getElementById("catalogo");

//funcion para mostrar pelicula

function mostrarPeliculas(lista){

    //limpiar el catalogo anterior
    catalogo.innerHTML="";

    for(let i=0;i<lista.length;i++){
        //crear tarjeta
        let articulo = document.createElement("article");
        articulo.classList.add("tarjeta");

        //comprobar disponibilidad

        if (lista[i].disponible === true) {
        articulo.classList.add("disponible");
    } else {
        articulo.classList.add("agotada");
    }
    // Añadimos la informacion de la pelicula
        articulo.innerHTML = `
            <img src="${lista[i].imagen}" alt="${lista[i].titulo}">
            <h3>${lista[i].titulo}</h3>
            <p>Director: ${lista[i].director}</p>
            <p>Año: ${lista[i].anio}</p>
            <p>Género: ${lista[i].genero}</p>
            <p>Precio: ${lista[i].precio} €</p>
            <p>Valoración: ${lista[i].valoracion}</p>
            <p>${lista[i].disponible ? "Disponible" : "No disponible"}</p>
        `;

        catalogo.appendChild(articulo);
    }

    // Actualizar el numero de peliculas
    document.getElementById("estado").textContent =
        "Películas encontradas: " + lista.length;
}

// Mostramos inicialmente todas las peliculas
mostrarPeliculas(peliculas);



//CREAR LOS CONTROLES INTERACTIVOS 
let busqueda = document.getElementById("busqueda");
let orden = document.getElementById("orden");
let genero = document.getElementById("genero");
let soloDisponibles = document.getElementById("soloDisponibles");

//modificar  las opciones de ordenammiento

orden.innerHTML=`
<option value ="">Orden por defecto</option>
<option value ="titulo">Titulo A-Z</option>
<option value ="anio">Año</option>
<option value ="valoracion">Calificacion</option>

`;


//contenedor de generos
let contenedorGeneros = document.createElement("div");
//obtener los generros sin repetir
let generos =[... new Set(peliculas.map(p=> p.genero))];

//crear un checkbox para cada genero
for(let i=0;i<generos.length;i++){
    let etiqueta = document.createElement("label");
    let checkbox = document.createElement("input");

    checkbox.type ="checkbox";
    checkbox.value=generos[i];
    checkbox.classList.add("filtroGenero");

    etiqueta.appendChild(checkbox);
    etiqueta.appendChild(document.createTextNode(generos[i]));

    contenedorGeneros.appendChild(etiqueta);
}

//sustituir el select por los checkboxes 
genero.replaceWith(contenedorGeneros);

//crear el boton buscar
let botonBuscar = document.createElement("button");
botonBuscar.textContent="Buscar";
botonBuscar.type="button";
botonBuscar.classList.add("btn");

//boton limpiar
let botonLimpiar = document.createElement("button");
botonLimpiar.textContent ="Limpiar";
botonLimpiar.type="button";
botonLimpiar.classList.add("btn", "btn--secondary");

//añadir los botones al contenedor de filtros
let filtros =document.querySelector(".filters");
filtros.appendChild(botonBuscar);
filtros.appendChild(botonLimpiar);



//Implementar la busqueta
 

//funcion para aplicar los filtros
function aplicarFiltros(){

    //copiar el array original
    let resultado =[...peliculas];

    //filtrar por titulo
    let texto = busqueda.value.toLowerCase().trim();
    resultado = resultado.filter(peliculas=>
        peliculas.titulo.toLowerCase.includes(texto)
    );
    
//obtener los generos seleccionados
let seleccionados= document.querySelectorAll(
    ".filtroGenero:checked"
);

let generoElegidos=[];

for(leti=0;i<seleccionados.length;i++){
    generoElegidos.push(seleccionados[i].value);
}

//filtrar por genero seleccionado
if(generoElegidos.length>0){
    resultado=resultado.filter(pelicula=>
        generoElegidos.includes(pelicula.genero)
    );

}

//ordenar por titulo
if(orden.value==="titulo"){
    resultado.sort((a,b)=>
    a.titulo.localeCompare(b.titulo));
}//ordena por año
else if(orden.value==="anio"){
resultado.sort((a,b)=>
a.anio - b.anio);
}//por valoracion
else if(orden.value==="valoracion"){
    resultado.sort((a,b) => b.valoracion-a.valoracion);
}
mostrarPeliculas(resultado);
}



//Programar eventos 

//evento del boton buscar
botonBuscar.onclick = function (){
    aplicarFiltros();
}

//evento boton limpiar 
botonLimpiar.onclick=function(){
    //limpiamos busqueda
    busqueda.value="";
    //restaurar el krden por defecto
    orden.value="";
    //desmarcar el filtro disponible
    soloDisponibles.checked=false;

    //desmarcar los generos
    let checkboxes = document.querySelectorAll(".filtroGenero");
    for(let i=0;i<checkboxes.length;i++){
        checkboxes[i].checked = false;
    }
    //catalogo entero
    mostrarPeliculas(peliculas);
};

//actualizar al escribir el buscador 
busqueda.oninput=aplicarFiltros;

//actuaizar cambiar orden
orden.onchange=aplicarFiltros;

//actualizar al cambiar la disponibilidad
soloDisponibles.onchange=aplicarFiltros;

//actual al seleccionar genero

contenedorGeneros.onchange=aplicarFiltros;

