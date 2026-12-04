
let nev = "";
let tePontod = 0;
let gepPontja = 0;
let aktualisFelhasznalo = null;

let felhasznalok = [
    {
    }
];

function regisztracio() {

    let nev = document.getElementById("nev").value;
    let email = document.getElementById("email").value;

    if (nev.length < 8 || nev.length > 20) {
        document.getElementById("nemhelyes").textContent =
            "A név hossza minimum 8 és maximum 20 karakter lehet!";
        return;
    }
    else if (email == "" || nev == "") {
        document.getElementById("nemhelyes").textContent =
            "Üres a név vagy az email!";
        return;
    }
    else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("nemhelyes").textContent =
            "Nem megfelelő formátumú az email cím!";
        return;
    }
    else if (!/^[A-ZÁÉÍÓÖŐÚÜŰ ]+$/i.test(nev)) {
        document.getElementById("nemhelyes").textContent =
            "A név csak betűket tartalmazhat!";
        return;
    }

    let letezik = false;

    for (let i = 0; i < felhasznalok.length; i++) {

        if (felhasznalok[i].nev.toLowerCase() == nev.toLowerCase() || felhasznalok[i].email.toLowerCase() == email.toLowerCase())
            {
            letezik = true;
            break;
        }
    }

    if (letezik == true) {
        document.getElementById("nemhelyes").textContent =
            "Ez a név vagy e-mail cím már regisztrálva van.";
        return;
    }

    felhasznalok.push({
        nev: nev,
        email: email,
        nyeresSzam: 0
    });

    document.getElementById("nemhelyes").textContent =
        "Sikeresen regisztráltál, innentől bejelentkezhetsz.";

    document.getElementById("nev").value = "";
    document.getElementById("email").value = "";
}


function belepes() {

    let nev = document.getElementById("nev").value;
    let email = document.getElementById("email").value;

    if (nev.length < 8 || nev.length > 20) {
        document.getElementById("nemhelyes").textContent =
            "A név hossza minimum 8 és maximum 20 karakter lehet!";
        return;
    }
    else if (email == "" || nev == "") {
        document.getElementById("nemhelyes").textContent =
            "Üres a név vagy az email!";
        return;
    }
    else if (!email.includes("@") || !email.includes(".")) {
        document.getElementById("nemhelyes").textContent =
            "Nem megfelelő formátumú az email cím!";
        return;
    }

    aktualisFelhasznalo = null;

    for (let i = 0; i < felhasznalok.length; i++) {

        if (felhasznalok[i].nev.toLowerCase() == nev.toLowerCase() && felhasznalok[i].email.toLowerCase() == email.toLowerCase())
            {
            aktualisFelhasznalo = felhasznalok[i];
            break;
        }
    }

    if (!aktualisFelhasznalo) {
        document.getElementById("nemhelyes").textContent =
            "Nincs ilyen regisztrált felhasználó!";
        return;
    }

    document.getElementById("nemhelyes").textContent = "";

    document.getElementById("jatekosNeve").textContent =
        aktualisFelhasznalo.nev + " pontja";

    document.querySelector("form").style.display = "none";
    document.getElementById("jatek").style.display = "block";

    ujrakezdes();
}


function jatek(elem) {

    if (tePontod == 10 || gepPontja == 10) {
        return;
    }

    document.querySelectorAll(".jatekos-valasztas").forEach(function(kep) {
        kep.classList.toggle(
            "kivalasztott",
            kep.dataset.valasztas === elem
        );
    });

    const valasztasok = ["ko", "papir", "ollo"];

    const gepValasztas =
        valasztasok[Math.floor(Math.random() * valasztasok.length)];

    const gepValasztasKep =
        document.getElementById("gepValasztasKep");

    gepValasztasKep.src = `img/${gepValasztas}.png`;

    let eredmeny;

    if (elem === gepValasztas) {
        eredmeny = "Döntetlen!";
    }
    else if (
        (elem === "ko" && gepValasztas === "ollo") ||
        (elem === "papir" && gepValasztas === "ko") ||
        (elem === "ollo" && gepValasztas === "papir")
    ) {
        eredmeny = "Nyertél!";
        tePontod++;
    }
    else {
        eredmeny = "Vesztettél!";
        gepPontja++;
    }

    document.getElementById("eredmeny").textContent =
        aktualisFelhasznalo.nev + ": " + eredmeny;

    document.getElementById("tePontod").textContent = tePontod;
    document.getElementById("gepPontja").textContent = gepPontja;

    if (tePontod == 10) {

        document.getElementById("eredmeny").textContent =
            aktualisFelhasznalo.nev + " megnyerte a játékot!";

        aktualisFelhasznalo.nyeresSzam++;

        document.getElementById("osszpont").textContent = "Nyeréseid száma: " + aktualisFelhasznalo.nyeresSzam;
    }
    else if (gepPontja == 10) {

        document.getElementById("eredmeny").textContent =
            "A gép nyert!";
    }
}


function ujrakezdes() {

    tePontod = 0;
    gepPontja = 0;

    document.getElementById("tePontod").textContent = 0;
    document.getElementById("gepPontja").textContent = 0;

    document.getElementById("eredmeny").textContent = "";

    document.getElementById("gepValasztasKep").src = "img/ko.png";

    document.querySelectorAll(".jatekos-valasztas").forEach(function(kep) {
        kep.classList.remove("kivalasztott");
    });
}
