
import {LeafletMap, TileLayer, GeoJSON, Point} from 'leaflet';

const [estado, cidades] = await (async function() {
    const resp = await fetch("/static/json/geojs-15-mun.json");
    const json = await resp.json();

    const map = new Map();

    for (const cidade of json.features) {
        map.set(cidade.properties.id, cidade);
    }
    return [json, map];
})()

const map = new LeafletMap('map').setView([-3.675, -55.45], 6);

const tiles = new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let selectedjson = estado;
let selectedmap = new GeoJSON(estado, {
    // style: {
    //     color: "#"
    // }
    style: {
        stroke: false
    }
}).addTo(map)
let selectedelm;
let pontos = [];

class Elm {
    /** @type { string } */
    tag;
    /** @type { HTMLElement } */
    element;

    /**
     * @param {string} tag 
     */
    constructor(tag) {
        this.tag = tag;

        this.element = document.createElement(tag);
    }

    /**
     * @param  {...string} clslist 
     * @returns { Elm }
     */
    cls(...clslist) {
        return this;
    }

    /**
     * @param {...(ev: PointerEvent) => void} handlers
     * @returns {Elm}
     */
    click(...handlers) {
        for (const handler of handlers) {
            this.element.addEventListener("click", handler)
        }
        return this;
    }

    /**
     * @param  {...Elm} elements 
     * @returns {Elm}
     */
    childelm(...elements) {
        for (const element of elements) {
            this.element.append(element.element)
        }
        return this;
    }

    /**
     * @param  {...HTMLElement} elements 
     * @returns {Elm}
     */
    child(...elements) {
        for (const element of elements) {
            this.element.append(element)
        }
        return this
    }

    /**
     * @param {string} content 
     * @returns {Elm}
     */
    cont(content) {
        this.element.innerText = content;
        return this;
    }


    /**
     * @param {HTMLElement} element 
     * @param {Elm[]} elements
     */
    static addto(element, elements) {
        for (const elm of elements) {
            element.append(elm.element);
        }
    }
}

/**
 * @param {string} tag 
 * @returns {Elm}
 */
function nelm(tag) { return new Elm(tag) }

const elmbtncidades = [];
const elmbtncidadesmap = new Map();

const display = document.getElementById("selected-display");
const ind_estado = document.getElementById("ind-estado");
const ind_maiorpm25 = document.getElementById("maior-pm25");
const ind_maiorfrp = document.getElementById("maior-frp");
const ind_qnt_focos = document.getElementById("qnt-focos");
const ind_rel_focopm25 = document.getElementById("rel-foco-pm25");

let loading = false;
async function select(cidade) {
    if (loading) return;
    try {
        if (selectedjson == cidade) {
            selectedelm?.classList.remove("selected");
            selectedelm = null;
            selectedjson = estado;
            selectedmap?.removeFrom(map);
            selectedmap = new GeoJSON(estado, {
                style: {
                    stroke: false
                }
            }).addTo(map);
            chart.data.datasets[0].data = [ 0,0 ]
            chart.update();

            ind_estado.innerText = "-";
            ind_maiorfrp.innerText = "-";
            ind_maiorpm25.innerText = "-";
            ind_qnt_focos.innerText = "-";
            ind_rel_focopm25.innerText = '-';
            
            display.innerText = "Nenhum";
        } else {
            loading = true;

            for (const ponto of pontos) {
                ponto.removeFrom(map);
            }

            const stats = await estatisticas(cidade.properties.id);

            ind_maiorfrp.innerText = `${stats.maior_frp[0]} (dia ${stats.maior_frp[1]})`;
            ind_maiorpm25.innerText = `${stats.maior_pm25[0]} (dia ${stats.maior_pm25[1]})`;

            chart.data.datasets[0].data = [ stats.media_frp, stats.media_pm25 ]
            chart.update();

            ind_estado.innerText = getestado(stats.media_pm25);
            ind_qnt_focos.innerText = `${stats.qnt_focos}`
            ind_rel_focopm25.innerText = (stats.maior_frp[0] / stats.maior_pm25[0]).toFixed(2);

            selectedelm?.classList?.remove("selected");
            selectedelm = elmbtncidadesmap.get(cidade);
            selectedelm.classList.add("selected");
            selectedjson = cidade;
            selectedmap?.removeFrom(map);
            selectedmap = new GeoJSON(cidade).addTo(map);
    
            display.innerText = cidade.properties.name;
        }
    } finally {
        loading = false;
    }
}

async function estatisticas(id) {
    const focos = await (await fetch(`/focos/${id}`)).json();
    const pm25  = await (await fetch(`/pm25/${id}`)).json();

    pontos = [];
    let somafrp = 0;
    let somapm25 = 0;
    let maior_pm25 = [0, 0];
    let maior_frp = [0, 0];

    for (const dado of focos) {
        somafrp += dado.frp;

        let data =new Date(dado.data_hora_gmt).getDate()

        if (dado.frp > maior_frp[0]) {
            maior_frp[0] = dado.frp;
            maior_frp[1] = data;
        }
    }

    for (const dado of pm25) {
        somapm25 += dado.pm2_5_forecast_0;

        let data = Number(dado.data.substring(0, dado.data.indexOf("/")));

        if (maior_pm25[0] < dado.pm2_5_forecast_0) {
            maior_pm25[0] = dado.pm2_5_forecast_0;
            maior_pm25[1] = data;
        }
    }

    const media_frp = somafrp / focos.length;
    const media_pm25 = somapm25 / pm25.length;

    return {
        qnt_focos: focos.length,
        media_frp,
        media_pm25,
        maior_frp,
        maior_pm25,
    }
}

for (const cidade of cidades.values()) {
    const elm = nelm("div")
        .childelm(
            nelm("p").cont(cidade.properties.name),
        ).click(() => {
            select(cidade)
        })
    elmbtncidades.push(elm);
    elmbtncidadesmap.set(cidade, elm.element);
}

Elm.addto(document.getElementById("list-cities"), elmbtncidades);

// https://iema.es.gov.br/qualidadedoar/indicedequalidadedoar
function getestado(concentracao) {
    if (concentracao <= 15) {
        return "Boa"
    } else if (concentracao <= 50) {
        return "Moderada"
    } else if (concentracao <= 75) {
        return "Ruim"
    } else if (concentracao <= 125) {
        return "Muito ruim"
    } else {
        return "Péssima"
    }
}


const chart = new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
        labels: ["Média FRP", "Média pm2.5"],
        datasets: [{
            label: "Médias",
            data: [0,0],
            borderWidth: 1,
            backgroundColor: [
                "#f5e09a",
                "#f59d9a"
            ]
        }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
});
