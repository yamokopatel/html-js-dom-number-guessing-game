const inNumber = document.getElementById("inNum");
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
    tip("black", "Please enter a valid number between 1 and 100");
}
function handleGuessClick(){
    if(numberActive){
        attempts++;
        let guess = parseInt(inNumber.value);
        if(guess >= 1 && guess <= 100){
            if(guess == correctNumber){
                numberActive = false;
                tip("green", "Congretulations! You guessed the number in " + attempts + "attempts!");
            }else{
                if(guess > correctNumber){
                    tip("red", "Too high! Try again.");
                }else if(guess < correctNumber){
                    tip("red", "Too low! Try again.");
                }
            }
        }
    }
}

function tip(color, text){
    outAnswer.style.color = color;
    outAnswer.innerText = text;
}