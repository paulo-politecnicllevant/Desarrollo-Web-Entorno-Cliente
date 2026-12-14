import {NasaService} from '../service/nasaService.js';

export class NasaView {
    #nasaService

    constructor() {
        this.#nasaService = new NasaService();
    }

    pintarDates() {
        const dates = this.#nasaService.getDates();

        for(const date of dates){
            const option = document.createElement("option");
            option.innerText = date.label
            document.querySelector("#dates").appendChild(option);
        }
    }
}