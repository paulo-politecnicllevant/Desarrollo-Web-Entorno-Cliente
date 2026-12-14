import {loadAirports, cerca} from "../service/aeroportService.js";

(async () => {
    console.log("IIFE")
    /*loadAirports().then((r)=>{
        console.log(r)
    })*/
    const aeroports = await loadAirports()
    console.log(aeroports)
    pintarInput(aeroports)
    pintarTaula(aeroports)
})()

function pintarInput(aeroports) {
    const input = document.createElement("input");
    input.addEventListener('input', ()=> {
        console.log("Dins input", input.value)
        const aeroportsFiltrats = cerca(aeroports, input.value)
        console.log("Aeroports filtrats", aeroportsFiltrats)
        pintarTaula(aeroportsFiltrats)
    })

    const label = document.createElement("label");
    label.innerText = "Cercador d'aeroports"

    document.body.querySelector("#app").appendChild(label);
    document.body.querySelector("#app").appendChild(input);
}

export function pintarTaula(aeroports){
    const isTaulaCreada = document.querySelector('#taula-airport')
    if(isTaulaCreada){
        document.querySelector('#taula-airport').remove()
    }

    const table = document.createElement('table');
    table.id = 'taula-airport'

    const trHeader = document.createElement('tr');

    const thCodi = document.createElement('th');
    thCodi.innerText = 'Codi';
    trHeader.appendChild(thCodi);

    const thNom = document.createElement('th');
    thNom.innerText = 'Nom';
    trHeader.appendChild(thNom);

    const thLatitud = document.createElement('th');
    thLatitud.innerText = 'Latitud';
    trHeader.appendChild(thLatitud);

    const thLongitud = document.createElement('th');
    thLongitud.innerText = 'Longitud';
    trHeader.appendChild(thLongitud);

    const thCiutat = document.createElement('th');
    thCiutat.innerText = 'Ciutat';
    trHeader.appendChild(thCiutat);

    table.appendChild(trHeader);

    for(const aeroport of aeroports){
        const tr = document.createElement('tr');

        const tdCodi = document.createElement('td');
        tdCodi.innerText = aeroport.codi
        tr.appendChild(tdCodi);

        const tdNom = document.createElement('td');
        tdNom.innerText = aeroport.nom;
        tr.appendChild(tdNom);

        const tdLatitud = document.createElement('td');
        tdLatitud.innerText = aeroport.latitud;
        tr.appendChild(tdLatitud);

        const tdLongitud = document.createElement('td');
        tdLongitud.innerText = aeroport.longitud
        tr.appendChild(tdLongitud);

        const tdCiutat = document.createElement('td');
        tdCiutat.innerText = aeroport.ciutat;
        tr.appendChild(tdCiutat);

        table.appendChild(tr);
    }

    document.body.querySelector("#app").appendChild(table);
}