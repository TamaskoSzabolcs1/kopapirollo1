let nev = "";
let tePontod = 0;
let gepPontja = 0;
 

function inditas() {

    nev = document.getElementById("nev").value;
    let email = document.getElementById("email").value;

    if (
        nev.length < 8 ||nev.length > 20) 
    {
        document.getElementById("nemhelyes").textContent = "A név hossza több mint 20 vagy kevesebb mint 8 karakter";
        return;
    }
    else if(email == "" ||nev == "")
    {
        document.getElementById("nemhelyes").textContent = "Üres a név vagy az email";
        return;
    }
    else if(!email.includes("@") ||!email.includes("."))
    {
        document.getElementById("nemhelyes").textContent = "Nem megfelelő formátumú az email cím";
        return;
    }

    document.getElementById("nemhelyes").textContent = "";

    document.getElementById("jatekosNeve").textContent = nev + " pontja";
    document.getElementById("jatek").style.display = "block";
}
function jatek(elem) {
 
    if (tePontod == 10 || gepPontja == 10) {
        return;
    }
 
    document.querySelectorAll(".jatekos-valasztas").forEach(function(kep) {
        kep.classList.toggle("kivalasztott", kep.dataset.valasztas === elem);
    });
 
    const valasztasok = ["ko", "papir", "ollo"];
    const gepValasztas = valasztasok[Math.floor(Math.random() * valasztasok.length)];
 
    const gepValasztasKep = document.getElementById("gepValasztasKep");
 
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
 
    document.getElementById("eredmeny").textContent = nev + ": " + eredmeny;
 
    document.getElementById("tePontod").textContent = tePontod;
    document.getElementById("gepPontja").textContent = gepPontja;
 
    if (tePontod == 10) {
        document.getElementById("eredmeny").textContent = nev + " megnyerte a játékot!";
    }
    else if (gepPontja == 10) {
        document.getElementById("eredmeny").textContent = "A gép nyert!";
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
 