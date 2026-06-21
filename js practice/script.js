// DARK LIGHT MODE

const themeBtn = document.getElementById("theme-toggle");

themeBtn.onclick = () => {
  document.body.classList.toggle("light");

  if(document.body.classList.contains("light")){
    themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }else{
    themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
};


// TYPING ANIMATION

const text = [
  "Basic Frontend Developer",
  "SQL Developer",
  "Web Designer"
];

let speed = 100;

const typing = document.querySelector(".typing");

let index = 0;
let charIndex = 0;

function type(){

  if(charIndex < text[index].length){

    typing.textContent += text[index].charAt(charIndex);

    charIndex++;

    setTimeout(type, speed);

  }else{

    setTimeout(erase, 1000);

  }
}

function erase(){

  if(charIndex > 0){

    typing.textContent =
      text[index].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(erase, 50);

  }else{

    index++;

    if(index >= text.length){
      index = 0;
    }

    setTimeout(type, 500);
  }
}

document.addEventListener("DOMContentLoaded", function(){

  if(text.length){
    setTimeout(type, 1000);
  }

});