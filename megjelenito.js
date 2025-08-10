import { FUTOK } from "./adatok.js";

export default class Megjelenito {
    #szuloElem;
    #lista = [];
    constructor(szuloElem){
        this.#szuloElem=szuloElem;
        this.#lista = FUTOK;
        this.megjelenito();
    }

    megjelenito(){
        for (let i = 0; i < this.#lista.length; i++) {
            const listaElemek = this.#lista[i];
            const elem = document.createElement("div");
            elem.classList.add("elem");
            elem.innerHTML = `
                <h2>${listaElemek.nev}</h2>
                <p>Nemzetiség: ${listaElemek.nemzetiseg}</p>
                <p>Verseny idő: ${listaElemek.versenyIdo}</p>
                <p>Versenyszám: ${listaElemek.versenySzam}</p>
            `;
            this.#szuloElem.appendChild(elem);
            
        }
    }
}