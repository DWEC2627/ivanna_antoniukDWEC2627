let catalogo = document.getElementById("catalogo");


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
for (let i = 0; i < peliculas.length; i++) {

   
    let articulo = document.createElement("article");

    
    if (peliculas[i].disponible === true) {
        articulo.classList.add("disponible");
    } else {
        articulo.classList.add("agotada");
    }

   
    let imagen = document.createElement("img");
    
    imagen.src = "../../" + peliculas[i].imagen;
    imagen.alt = peliculas[i].titulo;
    articulo.appendChild(imagen);

    
    let titulo = document.createElement("p");
    titulo.textContent = peliculas[i].titulo;
    articulo.appendChild(titulo);

    
    let director = document.createElement("p");
    director.textContent = peliculas[i].director;
    articulo.appendChild(director);

   
    let anio = document.createElement("p");
    anio.textContent = peliculas[i].anio;
    articulo.appendChild(anio);


    let genero = document.createElement("p");
    genero.textContent = peliculas[i].genero;
    articulo.appendChild(genero);

   
    let precio = document.createElement("p");
    precio.textContent = peliculas[i].precio;
    articulo.appendChild(precio);

   
    let valoracion = document.createElement("p");
    valoracion.textContent = peliculas[i].valoracion;
    articulo.appendChild(valoracion);

    
    let estado = document.createElement("p");

    if (peliculas[i].disponible === true) {
        estado.textContent = "Disponible";
    } else {
        estado.textContent = "No disponible";
    }

    
    articulo.appendChild(estado);

   
    catalogo.appendChild(articulo);
}



let primeraTarjeta = catalogo.firstElementChild;


let tituloPrimera = primeraTarjeta.children[1];
console.log(tituloPrimera.textContent);


let parrafoValoracion = primeraTarjeta.lastElementChild.previousElementSibling;
console.log(parrafoValoracion.textContent);


let segundaTarjeta = primeraTarjeta.nextElementSibling;


let contenedorSegunda = segundaTarjeta.parentElement;
console.log(contenedorSegunda);
