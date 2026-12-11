let selectedhammer = Number(localStorage.getItem("selectedhammer"));

if (localStorage.getItem("shopmoney") != null) {
    shopmoney = Number(localStorage.getItem("shopmoney"));
}

function applyCursor() {
    document.body.style.cursor = `url('${hammerlist[selectedhammer].image}'), auto`;
}

function addGuthaben(shoppoints) {
    shopmoney += shoppoints;
    localStorage.setItem("shopmoney", shopmoney);
    showGuthaben();
}
function showGuthaben() {
    let guthaben = document.getElementById("guthaben");
    let shop_guthaben = document.getElementById("shop-guthaben");
    if (guthaben != null) {
        guthaben.innerText = "Guthaben: " + shopmoney + "€";
    }
    if (shop_guthaben != null) {
        shop_guthaben.innerText = "Guthaben: " + shopmoney + "€";

    }
}
showGuthaben();

let hammerlist = [
    {
        name: "Free Hammer",
        price: 0,
        image: "img/kladiva/free_hammer.png",
        owned: true,
    },
    {
        name: "Elektrotechnik Buch",
        price: 50,
        image: "img/kladiva/elektrotechnik_buch.png",
        owned: false
    },
    {
        name: "White Monster",
        price: 100,
        image: "img/kladiva/white_monster.png",
        owned: false
    },
    {
        name: "Red Bull",
        price: 100,
        image: "img/kladiva/redbull.png",
        owned: false
    },
    {
        name: "TI-30X Pro",
        price: 100,
        image: "img/kladiva/kalkulator.png",
        owned: false
    },
    {
        name: "Kaffee",
        price: 100,
        image: "img/kladiva/kava.png",
        owned: false
    },
    {
        name: "Lötkolben",
        price: 150,
        image: "img/kladiva/loetkolben.png",
        owned: false
    },
    {
        name: "Messschieber",
        price: 150,
        image: "img/kladiva/messschieber.png",
        owned: false
    },
    {
        name: "Goldhammer",
        price: 500,
        image: "img/kladiva/gold_hammer.png",
        owned: false
    },

];

if (localStorage.getItem("ownedHammers") != null) {
    let savedHammers = JSON.parse(localStorage.getItem("ownedHammers"));
    for (let i = 0; i < savedHammers.length; i++) {
        hammerlist[savedHammers[i]].owned = true;
    }
}
applyCursor();


function drawShop() {
    let hammers = document.getElementById("hammers");
    hammers.innerHTML = "";
    for (let i = 0; i < hammerlist.length; i++) {
        let hammer = hammerlist[i];
        let buttontext;
        if (hammer.owned) {
            if (i == selectedhammer) {
                buttontext = "Ausgewählt";
            }
            else {
                buttontext = "Auswählen";
            }
        }
        else {
            buttontext = "Kaufen";
        }
        let card = `<div class="hammer">
            <img src="${hammer.image}">
            <p>${hammer.name}</p>
            <p>${hammer.price}€</p>
            <button onclick ="clickHammer(${i})">${buttontext}</button>
        </div>`;
        hammers.innerHTML += card;
    }
}

function clickHammer(i) {
    let hammer = hammerlist[i];
    if (hammer.owned) {
        selectedhammer = i;
        drawShop();
    }
    else {
        if (shopmoney >= hammer.price) {
            shopmoney -= hammer.price;
            hammer.owned = true;
            localStorage.setItem("shopmoney", shopmoney);
            selectedhammer = i;
            drawShop();
            showGuthaben();
        }
    }
    let savedHammers = [];
    for (let j = 0; j < hammerlist.length; j++) {
        if (hammerlist[j].owned) {
            savedHammers.push(j);
        }

    }
    localStorage.setItem("selectedhammer", selectedhammer);
    localStorage.setItem("ownedHammers", JSON.stringify(savedHammers));
    applyCursor();
}

function openShop() {
    drawShop();
    showScreen("shop");
}

const backToStartButton = document.getElementById("back-to-start");
backToStartButton.addEventListener("click", function () {
    showScreen("start");
});

const shopButton = document.getElementById("show-shop");
shopButton.addEventListener("click", openShop);