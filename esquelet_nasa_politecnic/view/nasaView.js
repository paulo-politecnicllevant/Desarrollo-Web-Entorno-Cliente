import {NasaService} from '../service/nasaService.js';

export class NasaView {
    #nasaService

    constructor() {
        this.#nasaService = new NasaService();
    }

    pintarDates() {
        const dates = this.#nasaService.getDates();
        //TODO: pintar fechas
    }
}