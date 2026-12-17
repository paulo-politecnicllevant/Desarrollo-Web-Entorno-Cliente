import {getDates} from "../assets/js/dates.js";
import {Asteroide} from "../domain/asteroide.js";

export class NasaService {
    constructor() {

    }

    getDates(){
        console.log("Get dates: ", getDates());
        return getDates();
    }

    getAsteroides(date){
        return fetch("https://theteacher.codiblau.com/public/exercicis/nasa?date=" + date)
            .then(r => r.json())
            .then(json => json.map(a => new Asteroide(
                a.asteroid_name,
                a.asteroid_esperillos,
                a.asteroid_diameter_mm, //¿Lo mismo?
                a.asteroid_diameter_mm, //¿Lo mismo?
                null
            )));
    }
}