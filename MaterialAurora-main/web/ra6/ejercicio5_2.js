
setTimeout (() =>{
       let tarjeta = document.getElementById("peliculaDestacada");
    
       tarjeta.querySelector("h3").textContent = "Cosa";
       tarjeta.querySelector(".card__meta").textContent = "Si";
       tarjeta.style.maxWidth="280px"
       
         //crear arrafo
       let parrafo = document.createElement("p");
       parrafo.textContent ="Pelicula guay";

       tarjeta.querySelector(".card__meta").appendChild(parrafo);
     

}, 3000); 

