const caixa = document.querySelector("#caixa-magica");

let tamanho = 300;

document.addEventListener("keydown", function(event){

    caixa.style.backgroundColor = "white";

    caixa.innerText = event.key;

    if(event.key === "r" || event.key === "R"){
        caixa.style.backgroundColor = "red";
    }

    if(event.key === "b" || event.key === "B"){
        caixa.style.backgroundColor = "blue";
    }

    if(event.key === "g" || event.key === "G"){
        caixa.style.backgroundColor = "green";
    }

    if(event.key === "Enter"){

        tamanho += 50;

        caixa.style.width = tamanho + "px";
        caixa.style.height = tamanho + "px";
    }

    if(event.key === "Shift"){

        tamanho -= 50;

        if(tamanho < 100){
            tamanho = 100;
        }

        caixa.style.width = tamanho + "px";
        caixa.style.height = tamanho + "px";
    }

    if(event.key === "Backspace"){
        caixa.innerText = "";
    }

});