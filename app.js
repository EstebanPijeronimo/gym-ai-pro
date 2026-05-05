let user = null;
let selectedDays = [];
let chart;

const daysMap = ["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];

document.addEventListener("DOMContentLoaded", () => {

  console.log("JS cargado correctamente");

  const enterBtn = document.getElementById("enter");
  const generateBtn = document.getElementById("generate");
  const saveBtn = document.getElementById("saveWeight");

  const loginDiv = document.getElementById("login");
  const appDiv = document.getElementById("app");

  const nameInput = document.getElementById("name");
  const welcome = document.getElementById("welcome");

  const weightInput = document.getElementById("weight");
  const level = document.getElementById("level");

  const daysBtns = document.querySelectorAll(".day");

  // ================= LOGIN =================
  enterBtn.addEventListener("click", () => {

    const name = nameInput.value.trim();

    if(!name){
      alert("Escribe tu nombre");
      return;
    }

    user = name;

    loginDiv.classList.add("hidden");
    appDiv.classList.remove("hidden");

    welcome.innerText = "Hola " + user;

    loadData();
  });

  // ================= DAYS =================
  daysBtns.forEach((btn, i) => {

    btn.addEventListener("click", () => {

      btn.classList.toggle("active");

      const day = daysMap[i];

      if(selectedDays.includes(day)){
        selectedDays = selectedDays.filter(d => d !== day);
      } else {
        selectedDays.push(day);
      }

      console.log("Días:", selectedDays);
    });

  });

  // ================= ROUTINE =================
  generateBtn.addEventListener("click", () => {

    if(selectedDays.length === 0){
      alert("Selecciona días");
      return;
    }

    const lvl = level.value;

    let html = "<h2>Rutina generada</h2>";

    selectedDays.forEach(d => {
      html += `<p><b>${d}</b> - ${lvl}</p>`;
      html += `• Press banca 3x10<br>`;
      html += `• Sentadilla 3x10<br><br>`;
    });

    document.getElementById("routine").innerHTML = html;

    saveData();
  });

  // ================= WEIGHT =================
  saveBtn.addEventListener("click", () => {

    const w = Number(weightInput.value);

    if(!w){
      alert("Ingresa peso");
      return;
    }

    let db = getDB();

    if(!db[user]){
      db[user] = { weights: [], routine: "", days: [] };
    }

    db[user].weights.push({
      date: new Date().toLocaleDateString(),
      value: w
    });

    saveDB(db);

    updateChart();
  });

});

// ================= STORAGE =================
function getDB(){
  return JSON.parse(localStorage.getItem("gymDB")) || {};
}

function saveDB(db){
  localStorage.setItem("gymDB", JSON.stringify(db));
}

// ================= SAVE ROUTINE =================
function saveData(){

  let db = getDB();

  if(!db[user]){
    db[user] = { weights: [], routine: "", days: [] };
  }

  db[user].routine = document.getElementById("routine").innerHTML;
  db[user].days = selectedDays;

  saveDB(db);
}

// ================= LOAD =================
function loadData(){

  let db = getDB();

  if(db[user]){

    if(db[user].routine){
      document.getElementById("routine").innerHTML = db[user].routine;
    }

    selectedDays = db[user].days || [];

  }

  updateChart();
}

// ================= CHART =================
function updateChart(){

  let db = getDB();

  if(!db[user] || !db[user].weights) return;

  let data = db[user].weights;

  let labels = data.map(x => x.date);
  let values = data.map(x => x.value);

  if(chart) chart.destroy();

  chart = new Chart(document.getElementById("chart"), {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "Peso",
        data: values,
        tension: 0.4
      }]
    }
  });
}