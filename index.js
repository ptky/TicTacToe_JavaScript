let szamlalo = 0;

let nyeresek = [[1,2,3],[4,5,6],[7,8,9],[1,4,7],[2,5,8],[3,6,9],[1,5,9],[3,5,7]]


function init() {
    let jatekter = document.getElementsByClassName("jatekter");
    
    let htmlKod = `
            <div class="doboz" id="1"></div>
            <div class="doboz" id="2"></div>
            <div class="doboz" id="3"></div>
            <div class="doboz" id="4"></div>
            <div class="doboz" id="5"></div>
            <div class="doboz" id="6"></div>
            <div class="doboz" id="7"></div>
            <div class="doboz" id="8"></div>
            <div class="doboz" id="9"></div>
        </div>
            `;
    jatekter[0].insertAdjacentHTML("beforeend", htmlKod);
    
}

init();


function main() {

    let elemek = document.getElementsByClassName("doboz");


    for(let i = 0; i < elemek.length; i++) {
        elemek[i].addEventListener("click",logic)
        
    }
}

let lista = [

];


for(let i = 0; i<=9; i++) {
    lista.push(" ");
} 

function logic(event) {
    let elemek = document.getElementsByClassName("doboz");
    let id = event.target.id;
    
    if (lista[id] == " ") {
        if (szamlalo % 2 == 0){
                event.target.textContent = "X";
                lista[id] = "X";
                event.target.classList.add("x");
                let kovetkezo = document.querySelector("#kovetkezo");
                kovetkezo.textContent = "O";
                kovetkezo.classList.replace("x","o");
                
                
            } 
        else {
                event.target.textContent = "O";
                lista[id] = "O";
                event.target.classList.add("o");
                let kovetkezo = document.querySelector("#kovetkezo");
                kovetkezo.textContent = "X";
                kovetkezo.classList.replace("o","x");

            }
    szamlalo++; 
    }
    
    ellenorzes();

    

    
}


function ellenorzes() {
    for (let i = 0; i < nyeresek.length; i++) {
        let x = 0;
        let z = 0;
        

        for (let y = 0; y < 3; y++) {
            if (lista[nyeresek[i][y]] == "X") {
                x++;
            }
            else if(lista[nyeresek[i][y]] == "O") {
                z++
            }
        }
        if (x == 3) {
            console.log("X wins");
            eredmeny("X nyert.");
            return;
        } 
        else if(z == 3) {
            console.log("O wins")
            eredmeny("O nyert.");
            return;
        }
    }
    let valos_hossz = 0;
    for(let b = 0; b<lista.length; b++) {
            if(lista[b] != " ") {
                valos_hossz++;
            }
        }
        console.log(valos_hossz)

        if(valos_hossz == 9) {
            console.log("Draw")
            eredmeny("Döntetlen.")
        }
    }
main();

function eredmeny(winner) {
    let elemek = document.getElementsByClassName("doboz");
    for(let i = 0; i < elemek.length; i++) {
        elemek[i].removeEventListener("click",logic)
        
    }

    let article = document.getElementById("artc");
    article.insertAdjacentHTML("beforeend", `<img id="kep" src="crown.png" alt="korona"> <p id="eredmeny">${winner}</p>`)
    article.insertAdjacentHTML("beforeend", `<button id="uj">Új játék </button>`)

    let ujjatek = document.getElementById("uj");
    ujjatek.addEventListener("click", reset)


}

function reset() {
    let jatekter = document.getElementsByClassName("jatekter");
    jatekter[0].innerHTML = '';
    szamlalo = 0;

    for(let i=0; i<lista.length; i++) {
        lista[i] = " ";
    }
    document.getElementById("eredmeny").remove();
    document.getElementById("uj").remove();
    document.getElementById("kep").remove();
    let kovetkezo = document.querySelector("#kovetkezo");
    kovetkezo.textContent = "X";
    kovetkezo.classList.replace("o","x");
    init();
    main();

}