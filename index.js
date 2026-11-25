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

let user1 =[] ; 
let user2 =[];

for(let i = 0; i<=9; i++) {
    lista.push(" ");
} 

function logic(event) {
    
    let id = event.target.id;
    
    if (lista[id] == " ") {
        if (szamlalo % 2 == 0){
                event.target.textContent = "X";
                lista[id] = "X";
                user1.push(id);
                
            } 
        else {
                event.target.textContent = "O";
                lista[id] = "O";
                user2.push(id);
            }
    }
    
    ellenorzes();

    
    szamlalo++; 

    
}


function ellenorzes() {
    for (let i = 0; i < nyeresek.length; i++) {
        for (let y = 0; y < user1.length; i++) {
            if (user1[y])
        }
    }
    }
main();

