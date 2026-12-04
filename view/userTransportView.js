export function pintarTaulaUsuaris(usuaris) {
    const table = document.createElement('table');

    const trHeader = document.createElement('tr');

    const thUsername = document.createElement('th');
    thUsername.textContent = "Nom de usuari"
    trHeader.appendChild(thUsername);

    const thNom = document.createElement('th');
    thNom.textContent = "Nom";
    trHeader.appendChild(thNom);

    const thCognom1 = document.createElement('th');
    thCognom1.textContent = "Cognom 1";
    trHeader.appendChild(thCognom1);

    const thCognom2 = document.createElement('th');
    thCognom2.textContent = "Cognom 2";
    trHeader.appendChild(thCognom2);

    table.appendChild(trHeader);

    for(const usuari of usuaris){
        const tr = document.createElement('tr');

        const thUsername = document.createElement('td');
        thUsername.textContent = usuari.username
        tr.appendChild(thUsername);

        const thNom = document.createElement('td');
        thNom.textContent = usuari.name
        tr.appendChild(thNom);

        const thCognom1 = document.createElement('td');
        thCognom1.textContent = usuari.surname1
        tr.appendChild(thCognom1);

        const thCognom2 = document.createElement('td');
        thCognom2.textContent = usuari.surname2
        tr.appendChild(thCognom2);

        table.appendChild(tr);
    }

    document.querySelector("#app").appendChild(table);
}