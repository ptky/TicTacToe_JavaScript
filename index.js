let szamlalo = 0;
  let lista = [

        ];
let szelesseg = document.getElementById("szelesseg");
let kimenet_szelesseg = document.getElementById("szelesseg_out");
let szelesseg_ertek = Number(szelesseg.value);



kimenet_szelesseg.innerText = szelesseg.value;
szelesseg.oninput = function() {
    szelesseg_ertek = Number(szelesseg.value);
    kimenet_szelesseg.innerText = szelesseg_ertek;
    reset();
}



function nyeresekLista(szelesseg) {
    szelesseg = parseInt(szelesseg,10);
    let nyeresek = [

    ];
    
    for (let i = 1; i < szelesseg+1; i++)
    {
        let oszlop = [];
        let sor = [];

        for(let y = 0; y < szelesseg; y++) {
           oszlop.push(y*szelesseg+i);
           sor.push(((i-1) * szelesseg + y)+1);

    }  
    nyeresek.push(oszlop);
    nyeresek.push(sor);
    } 
    let atlo1 = [];
    let atlo2 = [];

    for (let y = 0; y<szelesseg; y++) {

        atlo1.push(szelesseg*y + y+1);
        atlo2.push(szelesseg * y +  (szelesseg-y));
    }

    
    nyeresek.push(atlo1);
    nyeresek.push(atlo2);
    
   console.log(nyeresek)
   return nyeresek;
}


function init() {
    
    let jatekter = document.getElementsByClassName("jatekter");
    let osszesen = szelesseg_ertek*szelesseg_ertek;

    for(let i = 0; i<=(osszesen); i++) {
            lista.push(" ");
        } 
    
    let htmlKod = ``;

    for(let i = 0; i < osszesen; i++) {
        htmlKod += `<div class="doboz" id="${i+1}"></div>`

    }

    jatekter[0].style.setProperty("--tabla-meret",szelesseg_ertek)
    jatekter[0].insertAdjacentHTML("beforeend", htmlKod);
    
    let szelesseg = document.getElementById("szelesseg_out").innerText;
        

        
}

init();


function main() {

    let elemek = document.getElementsByClassName("doboz");
    console.log(elemek.length)

    for(let i = 0; i < elemek.length; i++) {
        elemek[i].addEventListener("click",logic)
        
    }
}



function logic(event) {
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
    let nyeresek = nyeresekLista(szelesseg_ertek);
    ellenorzes(nyeresek);

    

    
}


function ellenorzes(nyeresek) {
    for (let i = 0; i < nyeresek.length; i++) {
        let x = 0;
        let z = 0;
        
        for (let y = 0; y < szelesseg_ertek; y++) {
            if (lista[nyeresek[i][y]] == "X") {
                x++;
            }
            else if(lista[nyeresek[i][y]] == "O") {
                z++
            }
        }
        if (x == szelesseg_ertek) {
            console.log("X wins");
            eredmeny("X nyert.");
            return;
        } 
        else if(z == szelesseg_ertek) {
            console.log("O wins")
            eredmeny("O nyert.");
            return;
        }
    }
    let valos_hossz = 0;
    szelesseg_ertek = Number(szelesseg.value);
    for(let b = 0; b<lista.length; b++) {
            if(lista[b] != " ") {
                valos_hossz++;
            }
        }
        console.log(valos_hossz)

        if(valos_hossz == (szelesseg_ertek*szelesseg_ertek)) {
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
    console.log(lista.length)
    let jatekter = document.getElementsByClassName("jatekter");
    nyeresekLista(szelesseg.value);
    jatekter[0].innerHTML = '';
    szamlalo = 0;

    for(let i=0; i<lista.length; i++) {
        lista[i] = " ";
    }
    document.getElementById("eredmeny")?.remove();
    lista.length = 0;
    document.getElementById("uj")?.remove();
    document.getElementById("kep")?.remove();
    let kovetkezo = document.querySelector("#kovetkezo");
    kovetkezo.textContent = "X";
    kovetkezo.classList.replace("o","x");
    init();
    main();

}