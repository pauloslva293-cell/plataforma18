console.log("Site carregado");

document.querySelectorAll("form").forEach(form => {

form.addEventListener("submit", function(e){

e.preventDefault()

alert("Função de login/cadastro será conectada ao backend")

})

})