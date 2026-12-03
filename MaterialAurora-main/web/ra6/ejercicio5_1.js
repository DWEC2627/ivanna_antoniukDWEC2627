document.addEventListener("DOMContentLoaded", () =>{
   let estado = document.getElementById("estado");
estado.textContent="10 películas disponibles"
setTimeout (() =>{
    estado.textContent ="Catálogo actualizado";

}, 3000); 
});
