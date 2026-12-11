var ar = document.querySelector(".cost");
var fo = document.querySelector(".fo");

document.querySelector(".calculation").addEventListener('click', () => {
    var fo = document.querySelector(".fo").value;
    var ar = document.querySelector(".cost").innerHTML;

    var koltseg = new Koltseg(parseInt(fo), parseInt(ar));
    var vegosszeg = koltseg.utazasKoltseg();

    document.querySelector(".costet").innerHTML = vegosszeg;
})

// Canada
async function save() {
    try {
        var nev = document.querySelector(".name").value
        var emberVelemeny = document.querySelector(".personReview").value;
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "username": nev,
                "review": emberVelemeny
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            alert("Save successful")
            velemeny()
        }
    } catch (error) {
        alert(error);
    }
}

async function velemeny() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas");
        var data = await response.json();
        document.querySelector(".review").innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const user = data[i];
            document.querySelector(".review").innerHTML += `<br> ${user.username} <br> ${user.review}`

        }

    } catch (error) {
        alert(error);
    }
}

// Greece
async function save2() {
    try {
        var nev = document.querySelector(".name2").value
        var emberVelemeny = document.querySelector(".personReview2").value;
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas2", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "username": nev,
                "review": emberVelemeny
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            alert("Save successful")
            velemeny2()
        }
    } catch (error) {
        alert(error);
    }
}

async function velemeny2() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas2");
        var data = await response.json();
        document.querySelector(".review2").innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const user = data[i];
            document.querySelector(".review2").innerHTML += `<br> ${user.username} <br> ${user.review}`

        }

    } catch (error) {
        alert(error);
    }
}

// Italy
async function save3() {
    try {
        var nev = document.querySelector(".name3").value
        var emberVelemeny = document.querySelector(".personReview3").value;
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas3", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "username": nev,
                "review": emberVelemeny
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            alert("Save successful")
            velemeny3()
        }
    } catch (error) {
        alert(error);
    }
}

async function velemeny3() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas3");
        var data = await response.json();
        document.querySelector(".review3").innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const user = data[i];
            document.querySelector(".review3").innerHTML += `<br> ${user.username} <br> ${user.review}`

        }

    } catch (error) {
        alert(error);
    }
}

// Spain
async function save4() {
    try {
        var nev = document.querySelector(".name4").value
        var emberVelemeny = document.querySelector(".personReview4").value;
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas4", {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify({
                "username": nev,
                "review": emberVelemeny
            })
        });
        var data = await response.json();
        if (data["message"] == "Data created") {
            alert("Save successful")
            velemeny4()
        }
    } catch (error) {
        alert(error);
    }
}

async function velemeny4() {
    try {
        var response = await fetch("https://reeldev.hu/api/6b1ba98ab1fe5761985593/utazas4");
        var data = await response.json();
        document.querySelector(".review4").innerHTML = "";

        for (let i = 0; i < data.length; i++) {
            const user = data[i];
            document.querySelector(".review4").innerHTML += `<br> ${user.username} <br> ${user.review}`

        }

    } catch (error) {
        alert(error);
    }
}