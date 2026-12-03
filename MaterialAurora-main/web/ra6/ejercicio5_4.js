 let catalogo =document.getElementById("catalogo")

// Array de 10 películas
let peliculas = [
    {
        titulo: "Interstellar",
        director: "Christopher Nolan",
        anio: 2014,
        genero: "Ciencia ficción",
        precio: 3.99,
        valoracion: 4.8,
        disponible: true
    },
    {
        titulo: "Parasite",
        director: "Bong Joon-ho",
        anio: 2019,
        genero: "Drama",
        precio: 4.99,
        valoracion: 4.9,
        disponible: true
    },
    {
        titulo: "The Grand Budapest Hotel",
        director: "Wes Anderson",
        anio: 2014,
        genero: "Comedia",
        precio: 2.99,
        valoracion: 4.5,
        disponible: false
    },
    {
        titulo: "Whiplash",
        director: "Damien Chazelle",
        anio: 2014,
        genero: "Drama",
        precio: 3.99,
        valoracion: 4.8,
        disponible: true
    },
    {
        titulo: "Arrival",
        director: "Denis Villeneuve",
        anio: 2016,
        genero: "Ciencia ficción",
        precio: 3.99,
        valoracion: 4.7,
        disponible: false
    },
    {
        titulo: "Titanic",
        director: "James Cameron",
        anio: 1997,
        genero: "Romance",
        precio: 2.99,
        valoracion: 4.5,
        disponible: true
    },
    {
        titulo: "Inception",
        director: "Christopher Nolan",
        anio: 2010,
        genero: "Ciencia ficción",
        precio: 4.99,
        valoracion: 4.9,
        disponible: true
    },
    {
        titulo: "Avatar",
        director: "James Cameron",
        anio: 2009,
        genero: "Fantasía",
        precio: 3.99,
        valoracion: 4.6,
        disponible: false
    },
    {
        titulo: "Joker",
        director: "Todd Phillips",
        anio: 2019,
        genero: "Drama",
        precio: 4.99,
        valoracion: 4.7,
        disponible: true
    },
    {
        titulo: "Gladiator",
        director: "Ridley Scott",
        anio: 2000,
        genero: "Acción",
        precio: 2.99,
        valoracion: 4.8,
        disponible: true
    }
];


for(let i=0; i<peliculas.length;i++){
    let articulo = document.createElement("article");
    let titulo = document.createElement("p");
       titulo.textContent =peliculas[i].titulo
       articulo.appendChild(titulo);

        let director = document.createElement("p");
       director.textContent =peliculas[i].director
       articulo.appendChild(director);

        let anio = document.createElement("p");
       anio.textContent =peliculas[i].anio
       articulo.appendChild(anio);

        let genero = document.createElement("p");
       genero.textContent =peliculas[i].genero
       articulo.appendChild(genero);

        let precio = document.createElement("p");
       precio.textContent =peliculas[i].precio
       articulo.appendChild(precio);

        let valoracion = document.createElement("p");
       valoracion.textContent =peliculas[i].valoracion
       articulo.appendChild(valoracion);

        let estado = document.createElement("p");
       if(peliculas[i].disponible===true){
        estado.textContent="Disponible"
       }else{
         estado.textContent="No disponible"
       }
       articulo.appendChild(estado);
       
       catalogo.appendChild(articulo);
}
