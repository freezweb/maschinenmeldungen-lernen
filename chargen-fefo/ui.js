"use strict";
const sample = {
  kind:"HYPOTHETISCH", planDate:"2026-12-19", material:"DEMO-M1", requiredG:7000,
  lots:[
    {id:"DEMO-A",material:"DEMO-M1",received:"2026-11-01",usableThrough:"2027-02-01",onHandG:5000,reservedG:1000,status:"released"},
    {id:"DEMO-B",material:"DEMO-M1",received:"2026-12-01",usableThrough:"2027-01-05",onHandG:4000,reservedG:1000,status:"released"},
    {id:"DEMO-C",material:"DEMO-M1",received:"2026-10-01",usableThrough:"2026-12-18",onHandG:9000,reservedG:0,status:"released"},
    {id:"DEMO-D",material:"DEMO-M1",received:"2026-11-05",usableThrough:"2027-01-02",onHandG:2000,reservedG:0,status:"hold"}
  ]
};
const input = document.getElementById("input"), result = document.getElementById("result");
function calculate() {
  try { result.textContent = JSON.stringify(plan(JSON.parse(input.value)), null, 2); }
  catch (e) { result.textContent = "Fehler: " + e.message; }
}
function reset() { input.value = JSON.stringify(sample, null, 2); calculate(); }
document.getElementById("run").addEventListener("click", calculate);
document.getElementById("reset").addEventListener("click", reset);
reset();
