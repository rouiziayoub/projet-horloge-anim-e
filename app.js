let container = document.getElementById("root");

// Créer conteneur horloge + drapeau
let horlogeContainer = document.createElement("div");
horlogeContainer.id = "horloge-container";
container.appendChild(horlogeContainer);

let heure = document.createElement("div");
heure.id = "horloge";
horlogeContainer.appendChild(heure);

let drapeau = document.createElement("div");
drapeau.id = "drapeau";
horlogeContainer.appendChild(drapeau);

let moi = document.createElement("div");
moi.id = "date";
container.appendChild(moi);

let selectPays = document.getElementById("pays-select");
let paysChoisi = selectPays.value;

selectPays.addEventListener("change", () => {
    paysChoisi = selectPays.value;
    afficherHeure();
});

function afficherHeure() {
    let maintenant = new Date();
    let heureLocale = getTimeForCountry(paysChoisi, maintenant);

    let heures = String(heureLocale.hours).padStart(2, "0");
    let minutes = String(heureLocale.minutes).padStart(2, "0");
    let secondes = String(heureLocale.seconds).padStart(2, "0");

    heure.textContent = `${heures}:${minutes}:${secondes}`;
    drapeau.textContent = getFlag(paysChoisi);

    let options;
    switch(paysChoisi) {
        case "fr":
        case "ma":
            options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
            break;
        case "jp":
            options = { weekday: "short", year: "numeric", month: "numeric", day: "numeric" };
            break;
        case "us":
            options = { weekday: "short", year: "numeric", month: "short", day: "numeric" };
            break;
        default:
            options = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    }

    let dateLocale = maintenant.toLocaleDateString(getLang(paysChoisi), options);
    moi.textContent = dateLocale;

    changerFond();
}

function getLang(pays) {
    switch(pays) {
        case "fr": return "fr-FR";
        case "ma": return "fr-MA";
        case "jp": return "ja-JP";
        case "us": return "en-US";
        default: return "fr-FR";
    }
}

function getFlag(pays) {
    switch(pays) {
        case "fr": return "🇫🇷";
        case "ma": return "🇲🇦";
        case "jp": return "🇯🇵";
        case "us": return "🇺🇸";
        default: return "🏳️";
    }
}

function getTimeForCountry(pays, date) {
    let utc = date.getTime() + date.getTimezoneOffset() * 60000;
    let offset;
    switch(pays) {
        case "fr": offset = 2; break;
        case "ma": offset = 1; break;
        case "jp": offset = 9; break;
        case "us": offset = -4; break;
        default: offset = 2;
    }
    let localeDate = new Date(utc + (3600000 * offset));
    return {
        hours: localeDate.getHours(),
        minutes: localeDate.getMinutes(),
        seconds: localeDate.getSeconds()
    };
}

function changerFond() {
    let couleurs = [
        "linear-gradient(135deg, #1e3c72, #2a5298)",
        "linear-gradient(135deg, #ff7e5f, #feb47b)",
        "linear-gradient(135deg, #00c3ff, #ffff1c)",
        "linear-gradient(135deg, #ff00c3, #00ffae)",
        "linear-gradient(135deg, #11998e, #38ef7d)"
    ];
    document.body.style.background = couleurs[Math.floor(Math.random() * couleurs.length)];
}

setInterval(afficherHeure, 1000);
afficherHeure();
