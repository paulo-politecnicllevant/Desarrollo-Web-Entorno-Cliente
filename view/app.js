import {getUsers} from "../service/userTransportService.js";
import {pintarTaulaUsuaris} from "./userTransportView.js";

const usuaris = getUsers()
    .then(usuaris=>{
        console.log("Usuaris app", usuaris)
        pintarTaulaUsuaris(usuaris);
})