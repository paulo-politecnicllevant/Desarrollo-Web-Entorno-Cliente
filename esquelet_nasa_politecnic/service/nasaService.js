import {getDates} from "../assets/js/dates.js";

export class NasaService {
    constructor() {

    }

    getDates(){
        console.log("Get dates: ", getDates());
        return getDates();
    }
}