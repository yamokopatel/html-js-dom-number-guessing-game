const inNumber = document.getElementById("inNumber");
const inButton = document.getElementById("inButton");
const outAnswer = document.getElementById("outAnswer");
const generate = document.getElementById("generate");

let correctNumber;
let numberActive = false;
let attempts;

inButton.addEventListener('click',handleGuessClick);
generate.addEventListener('click',handleGenerateClick);

function handleGenerateClick(){
    attempts = 0;
    numberActive = true;
    correctNumber = parseInt(Math.random * 100);
}