import {Aeroport} from "../model/aeroport.js";

export function cerca(aeroports, cerca){
    return aeroports.filter(aeroport=>
        aeroport.nom.toLowerCase().includes(cerca.toLowerCase()) ||
        aeroport.codi.toLowerCase().includes(cerca.toLowerCase()))
}

export async function loadAirports(){
    const resultatFetch = await fetch("https://theteacher.codiblau.com/public/exercicis/airports");
    const resultat = await resultatFetch.json();
    console.log(resultat);
    //.then().then() = await...await...

    return resultat.map(a => new Aeroport(a.code, a.name, a.lat, a.lon, a.city));

}