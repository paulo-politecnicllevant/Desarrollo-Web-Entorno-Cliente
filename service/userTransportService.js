import {User} from "../domain/user.js";
import {Transport} from "../domain/transport.js";

export function getUsers(){
    /*
    const usuaris = [
        new User('jgalmes', 'Joan', 'Galmés', 'Riera', null),
        new User('pprohens', 'Pere', 'Prohens', 'Riera', null),
        new User('anicolau', 'Antoni', 'Herrer', 'Riera', null)
    ]

    const usuarisH = usuaris.filter(function(usuari){
        return usuari.surname1.toLowerCase().includes('h') ||
               usuari.surname2.toLowerCase().includes('h');
    })

    return usuarisH;
     */

    return fetch("https://theteacher.codiblau.com/public/exercicis/other/usuaris/list")
        .then(r => r.json())
        .then((usuaris)=>{
            const usuarisFiltrats = usuaris
            .map(u=>clientToDomain(u. getTransportById(xxxxx)))
            .filter(function(usuari){
                return usuari.surname1.toLowerCase().includes('h') ||
                    usuari.surname2.toLowerCase().includes('h');
            });

        /*for (const uf of usuarisFiltrats){
            getTransportById(1)
        }*/

        return usuarisFiltrats
        });

    function getTransportById(id){
        fetch("https://theteacher.codiblau.com/public/exercicis/other/usuaris/transport", {
            method: 'post',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: `idtransport=`+id
        })
            .then(r=>r.json())
            .then(transport=>{
                console.log(transport);
                return clientToTransportDomain(transport);
            })
    }

    function clientToDomain(u){
        return new User(u.username, u.nom, u.cognom1, u.cognom2, 1)
    }

    function clientToTransportDomain(t){
        return new Transport(t.id, t.nom, t.url)
    }
}


