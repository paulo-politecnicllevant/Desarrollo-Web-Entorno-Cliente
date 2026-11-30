function getUsers(){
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
            .map(u=>clientToDomain(u))
            .filter(function(usuari){
                return usuari.surname1.toLowerCase().includes('h') ||
                    usuari.surname2.toLowerCase().includes('h');
            });

        for (const uf of usuarisFiltrats){
            fetch("https://theteacher.codiblau.com/public/exercicis/other/usuaris/transport", {
                method: 'post',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: `idtransport=${uf.transport}`
            })
                .then(r=>r.json())
                .then(transport=>{
                    console.log(transport);
                })
            }
        }); // <-- ERROR DE MAPEIG!! MAI S'HA DE RETORNAR EL QUE ES RETORNA DEL SERVIDOR


    function getTransportById(id){
        //Return new Transport
    }

    function clientToDomain(u){
        return new User(u.username, u.nom, u.cognom1, u.cognom2, u.transport_idtransport)
    }

}


