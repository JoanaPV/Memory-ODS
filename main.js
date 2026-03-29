let correctes = [];
let seleccionat = [];
let baraja = [];
let tauler = [];
let inici;
let interval;
let hapasat;
function inicia (){
    document.getElementById("contenidor").innerHTML="";
    let dificultat = document.getElementById("nvl").value;
    correctes = [];
    seleccionat = [];
    baraja = [];
    tauler = [];
    inici=0;
    interval=0;
    hapasat=0;
    cont();
    function ficha(id,nom,src){
        this.id=id;
        this.nom=nom;
        this.src=src;
    }
    for(let i=1;i<=17;i++){
        if(i<=9){
            let carta = new ficha(i,"ODS "+i,"imatges/S-WEB-Goal-0"+i+".png")
            baraja.push(carta);
            baraja.push(carta);
        }else{
            let carta = new ficha(i,"ODS "+i,"imatges/S-WEB-Goal-"+i+".png")
            baraja.push(carta);
            baraja.push(carta);
        }
    }
    escollir(dificultat);
}

function escollir(dificultat){
    tauler=[];
    if(dificultat==="Facil"){
        facil(tauler,baraja);
    }
    if(dificultat==="Mig"){
        mig(tauler,baraja);
    }
    if(dificultat==="Dificil"){
        dificil(tauler,baraja);
    }
}

function barrejar() {
    tauler.sort(() => Math.random() - 0.5);
}
function facil(){
    for(i=0;i<10;i++){
        tauler.push(baraja[i]);
    }
    barrejar(tauler);
    mostrar(tauler,baraja);
}

function mig(){
    for(i=0;i<20;i++) {
        tauler.push(baraja[i]);
    }
    barrejar(tauler);
    mostrar(tauler);
}

function dificil(){
    for(i=0;i<30;i++){
        tauler.push(baraja[i]);
    }
    barrejar(tauler);
    mostrar(tauler);
}

function mostrar(){
    document.getElementById("contenidor").style.backgroundImage="url(imatges/fondotablero.png)";
    for(let a in tauler){
        let ficha = document.createElement("div");
        ficha.classList.add("items");
        ficha.dataset.id = tauler[a].id;
        ficha.innerHTML = "<img onclick='seleccionar(ficha)' src='" +tauler[a].src + "' alt='" + tauler[a].nom + "' width='100px' height='100px'>";
        ficha.onclick=()=>seleccionar(ficha);
        document.getElementById("contenidor").appendChild(ficha);
    }
}

function seleccionar(ficha) {
    if (seleccionat.length < 2 && !seleccionat.includes(ficha) && !correctes.includes(ficha)) {
        seleccionat.push(ficha);
        ficha.classList.add("mostrar");

        if (seleccionat.length === 2) {
            setTimeout(comparar, 2000);
        }
    }
}

function comparar() {
    if (seleccionat[0].dataset.id === seleccionat[1].dataset.id) {
        correctes.push(seleccionat[0], seleccionat[1]);
        if (correctes.length === tauler.length) {
            aturar();
            hapasat = Math.floor((Date.now() - inici) / 1000);
            document.getElementById("missatge").innerText = "Victoria!! Has aconseguit guanyar!"+" Temps: "+hapasat+" segons";
        }
    } else {
        //No em funcionava amb cap d'aquestes
        /*for(let i in seleccionat){
            i.classList.remove("mostrar");
        }*/
        /*for(let i=0;i<seleccionat.length;i++){
            i.classList.remove("mostrar");
        };*/
        seleccionat.forEach((a) => {
            a.classList.remove("mostrar");
        });
    }
    seleccionat = [];
}
function cont() {
    inici = Date.now();
    interval = setInterval(actualitzar, 1000);
}

function actualitzar() {
    let actual = Date.now();
    hapasat = Math.floor((actual - inici) / 1000);
    document.getElementById("missatge").innerText = "Temps: "+hapasat+" segons";
}

function aturar(){
        clearInterval(interval);
}




