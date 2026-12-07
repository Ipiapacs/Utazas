async function getCanada() {
    try {
        var response = await fetch(
            'https://api.restcountries.com/countries/v5?q=canada',
            { headers: { 'Authorization': 'Bearer rc_live_99e599bb004b4932b411f71d2ef706e8' } }
        );
        var data = await response.json();
        console.log(data);

        var country = data.data.objects[0].names.common;
        var continent = data.data.objects[0].continents[0];
        var region = data.data.objects[0].region;
        var description = data.data.objects[0].descriptions.long;
        var flag = data.data.objects[0].flag.url_png;
        var population = data.data.objects[0].population;

        document.querySelector(".canada").innerHTML = `
                        <div class="col-12 col-md-4">
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="al1.html" class="btn btn-primary mt-auto">Details</a>
                                </div>
                            </div>
                        </div>`

    } catch (error) {
        alert(error);
    }
}

async function getGreece() {
    try {
        var response = await fetch(
            'https://api.restcountries.com/countries/v5?q=greece',
            { headers: { 'Authorization': 'Bearer rc_live_99e599bb004b4932b411f71d2ef706e8' } }
        );
        var data = await response.json();
        console.log(data);

        var country = data.data.objects[0].names.common;
        var continent = data.data.objects[0].continents[0];
        var region = data.data.objects[0].region;
        var description = data.data.objects[0].descriptions.long;
        var flag = data.data.objects[0].flag.url_png;
        var population = data.data.objects[0].population;

        document.querySelector(".greece").innerHTML = `
                        <div class="col-12 col-md-4">
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="al2.html" class="btn btn-primary mt-auto">Details</a>
                                </div>
                            </div>
                        </div>`
    } catch (error) {
        alert(error);
    }
}

async function getItaly() {
    try {
        var response = await fetch(
            'https://api.restcountries.com/countries/v5?q=italy',
            { headers: { 'Authorization': 'Bearer rc_live_99e599bb004b4932b411f71d2ef706e8' } }
        );
        var data = await response.json();
        console.log(data);

        var country = data.data.objects[0].names.common;
        var continent = data.data.objects[0].continents[0];
        var region = data.data.objects[0].region;
        var description = data.data.objects[0].descriptions.long;
        var flag = data.data.objects[0].flag.url_png;
        var population = data.data.objects[0].population;

        document.querySelector(".italy").innerHTML = `
                        <div class="col-12 col-md-4">
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="al3.html" class="btn btn-primary mt-auto">Details</a>
                                </div>
                            </div>
                        </div>`
    } catch (error) {
        alert(error);
    }
}

async function getSpain() {
    try {
        var response = await fetch(
            'https://api.restcountries.com/countries/v5?q=spain',
            { headers: { 'Authorization': 'Bearer rc_live_99e599bb004b4932b411f71d2ef706e8' } }
        );
        var data = await response.json();
        console.log(data);

        var country = data.data.objects[0].names.common;
        var continent = data.data.objects[0].continents[0];
        var region = data.data.objects[0].region;
        var description = data.data.objects[0].descriptions.long;
        var flag = data.data.objects[0].flag.url_png;
        var population = data.data.objects[0].population;

        document.querySelector(".spain").innerHTML = `
                        <div class="col-12 col-md-4">
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="al4.html" class="btn btn-primary mt-auto">Details</a>
                                </div>
                            </div>
                        </div>`
    } catch (error) {
        alert(error);
    }
}

async function getFinland() {
    try {
        var response = await fetch(
            'https://api.restcountries.com/countries/v5?q=finland',
            { headers: { 'Authorization': 'Bearer rc_live_99e599bb004b4932b411f71d2ef706e8' } }
        );
        var data = await response.json();
        console.log(data);

        var country = data.data.objects[0].names.common;
        var continent = data.data.objects[0].continents[0];
        var region = data.data.objects[0].region;
        var description = data.data.objects[0].descriptions.long;
        var flag = data.data.objects[0].flag.url_png;
        var population = data.data.objects[0].population;

        document.querySelector(".finland").innerHTML = `
                        <div class="col-12 col-md-4">
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="al2.html" class="btn btn-primary mt-auto">Details</a>
                                </div>
                            </div>
                        </div>`
    } catch (error) {
        alert(error);
    }
}

getCanada();
getGreece();
getItaly();
getSpain();
getFinland();