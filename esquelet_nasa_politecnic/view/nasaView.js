import {NasaService} from '../service/nasaService.js';
import {getSelectValues} from '../assets/js/dates.js';

export class NasaView {
    #nasaService
    #asteroides = []
    #pagina = 0

    constructor() {
        this.#nasaService = new NasaService();
    }

    pintarDates() {
        const dates = this.#nasaService.getDates();

        for(const date of dates){
            const option = document.createElement("option");
            option.innerText = date.label
            option.value = date.value
            document.querySelector("#dates").appendChild(option);
        }
    }

    pintarTaulaNasa(asteroides) {
        const table = document.createElement('table');

        const trHeader = document.createElement('tr');

        const thNom = document.createElement('th');
        thNom.textContent = "Nom"
        trHeader.appendChild(thNom);

        const thPerillos = document.createElement('th');
        thPerillos.textContent = "Es perillós?";
        trHeader.appendChild(thPerillos);

        const thDiametreMin = document.createElement('th');
        thDiametreMin.textContent = "Diàmetre mínim";
        trHeader.appendChild(thDiametreMin);

        const thDiametreMax = document.createElement('th');
        thDiametreMax.textContent = "Diàmetre màxim";
        trHeader.appendChild(thDiametreMax);

        const thURL = document.createElement('th');
        thURL.textContent = "URL";
        trHeader.appendChild(thURL);

        table.appendChild(trHeader);

        for(const asteroide of asteroides){
            const tr = document.createElement('tr');

            const thNom = document.createElement('td');
            thNom.textContent = asteroide.nom
            tr.appendChild(thNom);

            const thPerillos = document.createElement('td');
            thPerillos.textContent = asteroide.perillos ? "SI" : "NO"
            tr.appendChild(thPerillos);

            const thDiametreMin = document.createElement('td');
            thDiametreMin.textContent = asteroide.diametreMin
            tr.appendChild(thDiametreMin);

            const thDiametreMax = document.createElement('td');
            thDiametreMax.textContent = asteroide.diametreMax
            tr.appendChild(thDiametreMax);

            const tdURL = document.createElement('td');
            const a = document.createElement('a');
            a.href = asteroide.url;
            a.textContent = "FITXA";
            tdURL.appendChild(a);
            tr.appendChild(tdURL);

            table.appendChild(tr);
        }

        document.querySelector("#taula").appendChild(table);
    }

    //Paginacion
    iniciarBotons() {
        document.querySelector("#cerca").addEventListener("click", () => {
            const date = getSelectValues(document.querySelector("#dates"))[0];
            this.#nasaService.getAsteroides(date).then(asteroides => {
                this.#asteroides = asteroides;
                this.#pagina = 0;
                this.mostrarPagina();
            });
        });

        document.querySelector("#anterior").addEventListener("click", () => {
            this.#pagina--;
            this.mostrarPagina();
        });

        document.querySelector("#seguent").addEventListener("click", () => {
            this.#pagina++;
            this.mostrarPagina();
        });

        document.querySelector("#anterior").style.display = this.#pagina;
        document.querySelector("#seguent").style.display = this.#pagina;
    }

    mostrarPagina() {
        document.querySelector("#taula").innerHTML = "";
        const inici = this.#pagina * 5;
        this.pintarTaulaNasa(this.#asteroides.slice(inici, inici + 5)); //Muestro 5 asteroides por página
        document.querySelector("#anterior").style.display = this.#pagina;
        document.querySelector("#seguent").style.display = this.#pagina;
    }
}