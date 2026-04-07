/* Initalisierung*/

function init(){
    const Fire = new Image();
    Fire.src = "Fire.png";
    const Lightning = new Image();
    Lightning.src = "Lightning.png";
}

window.onload = init();

let lastXKod, lastYKod;
let drawing = false;

function bookOpen(){
    const popup = document.getElementById('sp');
    popup.classList.toggle('show');

    const Bg = document.getElementById("overlay");
    Bg.classList.toggle('show');
};


/* Rendering des Canvas on Demand */

function setSpell(spell){

    console.log(spell);
    
    document.getElementById('Circle').src = spell;

    switch (spell){
        case "Fire.png":
            CorrectNodes = ["C1", "C2", "C3"];
            break;
        case "Lightning.png":
            CorrectNodes = ["C1", "C3", "C2"];
            break;
    }

    bookOpen();
}

function reset(){

    console.log("reset");

    const screen = document.getElementById('Spellslot');
    const screentx = screen.getContext('2d');
    screentx.reset();
}

/* Für Mouse Positoning und Drawing Funktion */

let count = 1;
let LastPosX, LastPosY;

function startDrag(button){
    console.log('Drag started');
    const node = document.getElementById(button);
    LastPosX = (node.offsetLeft + 10) / 3;
    LastPosY = (node.offsetTop + 10) / 3;
    countNode(button);
}

function endDrag(){
    console.log('Drag ended');
    count = 1;
    Evaluate();
}

function draw(button, evt){
        
    const node = document.getElementById(button);
    const screen = document.getElementById('Spellslot');
    const screentx = screen.getContext('2d');

    if (count == 1){
        screentx.moveTo(LastPosX, LastPosY);
        count = 0;
    }

    let PosX = node.offsetLeft / 3 + evt.offsetX / 3;
    let PosY = node.offsetTop / 3 + evt.offsetY / 3;

    if (PosX > 0 && PosY > 0){
        screentx.lineTo(PosX, PosY);
        screentx.stroke();
        LastPosX = PosX;
        LastPosY = PosY;
    }
}

/* Game Funktions */

/*Dieses Array nimmt die Knoten auf, die erkannt werden*/
let CompletedNodes = new Array();
/*Dieses Array hat die Musterlösung für die Knoten mit Standart Initialisierung */
let CorrectNodes = ["C1", "C2", "C3"];
/* Die variable bestimmt am ende, ob es valide ist */
let correct = false;
let countCorrect = 0;
let score = 0;

function countNode(Button){
    if(CompletedNodes.at(CompletedNodes.length - 1) != Button){
        CompletedNodes.push(Button);
    }
}

function Evaluate(){
    CompletedNodes.forEach(Check);

    if (correct == true){
        console.log("Winner");
        correct = false;
        CompletedNodes = [];
        countCorrect = 0;
        score += 1000;
        document.getElementById("Money").innerText = score

    } else {
        console.log("Try again");
        CompletedNodes = [];
        countCorrect = 0;
    }
}

function Check(value, index, array){
    if (value == CorrectNodes[index]){
        countCorrect++;
    } 

    if(countCorrect == CorrectNodes.length && CompletedNodes.length == CorrectNodes.length){
        correct = true;
    }
}