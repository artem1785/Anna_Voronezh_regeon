let burger=document.querySelector(".burger");
burger.addEventListener("click",start)
let menu = document.querySelector('nav ul')

function start(){
   burger.classList.toggle("active")
   menu.classList.toggle('show')
}

let header = document.querySelector('header');
let input = document.querySelector('.Theme');
input.addEventListener('click',change_theme);

let condition = false;
function change_theme(){
    if(condition == false){
        header.style.backgroundColor = "rgb(170, 232, 127)";
        condition = true;
    }
    else{
        header.style.backgroundColor = "blue";
        condition = false;
    }
}

