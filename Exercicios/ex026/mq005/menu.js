const btnMenu = document.querySelector("#btnMenu"); //criando variavel btnMenu
const menu = document.querySelector(".menu"); //criando variavel menu

btnMenu.addEventListener("click", () =>{
    const estaAberto = menu.classList.toggle("aberto");
    //adiciona / remove a class "aberto" a cada click
    btnMenu.setAttribute("aria-expanded", estaAberto );
})