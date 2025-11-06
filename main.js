async function ciapaTemperatura() {
const lat = document.getElementById("latidune").value; || 45;
const lon = document.getElementById("longilatidune").value; || 9;

const url = https://api.open-meteo.com/v1/forecast?latitude= + lat + "&longitude="" + lon + &current_weather=true`;

const risposta = await fetch(url);
const datJSON = await risposta.json();

const paragrafo = document.createElement("p");
paragrafo.innerHTML = "la temperatura è di; " + temperatura + "C°";
document.body.appendChild(paragrafo);
console.log(datiJSON);

console.log(risposta);




}