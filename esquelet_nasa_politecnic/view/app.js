import {NasaView} from './nasaView.js';
//IIFE
(()=>{
    //const nasaService = new NasaService();
    const nasaView = new NasaView();
    nasaView.pintarDates()
    nasaView.iniciarBotons()
})()