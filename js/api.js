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
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="canada.html" class="btn btn-primary mt-auto">Details</a><br>
                                    <button type="button" class="btn btn-primary" onclick="addToWishlist('${country}', '${continent}', '${region}', '${population}', '${description}')">Wishlist</button>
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
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="greece.html" class="btn btn-primary mt-auto">Details</a><br>
                                    <button type="button" class="btn btn-primary" onclick="addToWishlist('${country}', '${continent}', '${region}', '${population}', '${description}')">Wishlist</button>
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
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="italy.html" class="btn btn-primary mt-auto">Details</a><br>
                                    <button type="button" class="btn btn-primary" onclick="addToWishlist('${country}', '${continent}', '${region}', '${population}', '${description}')">Wishlist</button>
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
                            <div class="card h-100">
                                <img src="${flag}" class="card-img-top" alt="flag" title="flag">
                                <div class="card-body d-flex flex-column">
                                    <h5 class="card-title">${country}</h5>
                                    <p class="card-text">Continent: ${continent}</p>
                                    <p class="card-text">Region: ${region}</p>
                                    <p class="card-text">Population: ${population}</p>
                                    <p class="card-text">${description}</p>
                                    <a href="spain.html" class="btn btn-primary mt-auto">Details</a><br>
                                    <button type="button" class="btn btn-primary" onclick="addToWishlist('${country}', '${continent}', '${region}', '${population}', '${description}')">Wishlist</button>                            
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

var kontinensek = ["Összes", "Európa", "Amerika"];

var select = document.querySelector(".kontinensSelect");

for (let i = 0; i < kontinensek.length; i++) {
    select.innerHTML += `<option>${kontinensek[i]}</option>`;
}

document.querySelector(".szuresGomb").addEventListener("click", () => {
    document.querySelector(".canada").innerHTML = "";
    document.querySelector(".greece").innerHTML = "";
    document.querySelector(".italy").innerHTML = "";
    document.querySelector(".spain").innerHTML = "";

    if (select.value === "Európa") {
        getGreece();
        getItaly();
        getSpain();
    } else if (select.value === "Amerika") {
        getCanada();
    } else {
        getCanada();
        getGreece();
        getItaly();
        getSpain();
    }
});

var keresesInput = document.querySelector(".keresesInput");
var keresesGomb = document.querySelector(".keresesGomb");
var kartyak = document.querySelectorAll(".canada, .greece, .italy, .spain");

keresesGomb.addEventListener("click", () => {
    var keresettSzo = keresesInput.value.trim().toLowerCase();

    for (var kartya of kartyak) {
        var szoveg = kartya.innerHTML.toLowerCase();

        if (keresettSzo === "" || szoveg.includes(keresettSzo)) {
            kartya.style.display = "";
        } else {
            kartya.style.display = "none";
        }
    }
});

function addToWishlist(country, continent, region, population, description) {
    document.querySelector(".wishlistItems").innerHTML += `
        <div class="card mb-3">
            <div class="card-body">
                <h5 class="card-title">${country}</h5>
                <p class="card-text">Continent: ${continent}</p>
                <p class="card-text">Region: ${region}</p>
                <p class="card-text">Population: ${population}</p>
                <p class="card-text">${description}</p>
            </div>
        </div>
    `;
}

