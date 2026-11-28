// Example appliance data: each item has a name, power rating and saving tip.
var appliances = [
  { name: "LED bulb", watts: 9, tip: "LED bulbs use less power than many older bulbs." },
  { name: "Ceiling fan", watts: 75, tip: "Switch the fan off when nobody is in the room." },
  { name: "Television", watts: 100, tip: "Turn the television off instead of leaving it on standby." },
  { name: "Refrigerator", watts: 180, tip: "Keep the refrigerator door closed as much as possible." },
  { name: "Air conditioner", watts: 1500, tip: "Closing doors and setting a moderate temperature can reduce use." }
];

// Format money as Indian rupees, including thousands separators.
function formatRupees(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2
  }).format(amount);
}

// Fill the appliance list using a loop and the appliance array.
function addApplianceOptions() {
  var menu = document.getElementById("appliance");
  if (menu === null) return;

  for (var i = 0; i < appliances.length; i++) {
    var option = document.createElement("option");
    option.value = i;
    option.textContent = appliances[i].name + " (" + appliances[i].watts + " W)";
    menu.appendChild(option);
  }
}

// Show an estimated solar energy amount and monthly bill saving.
function calculateSolar(event) {
  event.preventDefault();
  var sizeText = document.getElementById("solar-size").value;
  var sunText = document.getElementById("sun-hours").value;
  var priceText = document.getElementById("solar-price").value;
  var costText = document.getElementById("solar-cost").value;
  var size = Number(sizeText);
  var sunHours = Number(sunText);
  var price = Number(priceText);
  var systemCost = Number(costText);
  var result = document.getElementById("solar-result");

  if (!Number.isFinite(size) || !Number.isFinite(sunHours) || !Number.isFinite(price) || !Number.isFinite(systemCost) ||
      size <= 0 || sunHours <= 0 || price <= 0 || systemCost <= 0) {
    showSolarError("Please enter a number greater than zero in each box.");
    result.classList.add("result-error");
  } else {
    result.classList.remove("result-error");
    var dailyEnergy = size * sunHours * 0.75;
    var monthlyEnergy = dailyEnergy * 30;
    var monthlySaving = monthlyEnergy * price;
    var yearlySaving = monthlySaving * 12;
    var carbonSaved = dailyEnergy * 365 * 0.82;

    document.getElementById("solar-placeholder").hidden = true;
    document.getElementById("solar-results").hidden = false;
    document.getElementById("solar-daily").textContent = dailyEnergy.toFixed(2) + " kWh";
    document.getElementById("solar-monthly").textContent = monthlyEnergy.toFixed(2) + " kWh";
    document.getElementById("solar-saving").textContent = formatRupees(monthlySaving);
    document.getElementById("solar-payback").textContent = (systemCost / yearlySaving).toFixed(1) + " years";
    document.getElementById("solar-carbon").textContent = carbonSaved.toFixed(0) + " kg";
  }
}

function showSolarError(message) {
  document.getElementById("solar-placeholder").hidden = false;
  document.getElementById("solar-placeholder").textContent = message;
  document.getElementById("solar-results").hidden = true;
}

// Show one appliance's estimated daily energy and monthly cost.
function calculateAppliance(event) {
  event.preventDefault();
  var menu = document.getElementById("appliance");
  var hoursText = document.getElementById("hours-used").value;
  var priceText = document.getElementById("appliance-price").value;
  var hours = Number(hoursText);
  var price = Number(priceText);
  var appliance = appliances[Number(menu.value)];
  var result = document.getElementById("appliance-result");

  if (!Number.isFinite(hours) || !Number.isFinite(price) || hours < 0 || hours > 24 || price <= 0 || appliance === undefined) {
    showApplianceError("Please enter hours from 0 to 24 and a price greater than zero.");
    result.classList.add("result-error");
  } else {
    result.classList.remove("result-error");
    var dailyEnergy = appliance.watts * hours / 1000;
    var monthlyCost = dailyEnergy * 30 * price;
    var savingTip = appliance.tip;

    if (dailyEnergy > 3) {
      savingTip = "This appliance uses quite a lot in this example. " + savingTip;
    }

    document.getElementById("appliance-placeholder").hidden = true;
    document.getElementById("appliance-results").hidden = false;
    document.getElementById("appliance-daily").textContent = dailyEnergy.toFixed(2) + " kWh";
    document.getElementById("appliance-cost").textContent = formatRupees(monthlyCost);
    document.getElementById("appliance-tip").textContent = "Tip: " + savingTip;

    var meterPercent = Math.min((dailyEnergy / 10) * 100, 100);
    document.getElementById("energy-meter").hidden = false;
    document.getElementById("meter-fill").style.width = meterPercent + "%";
    document.getElementById("meter-track").setAttribute("aria-valuenow", Math.min(dailyEnergy, 10).toFixed(2));
    document.getElementById("meter-label").textContent = dailyEnergy.toFixed(2) + " kWh per day (scale: 0 to 10)";
  }
}

function showApplianceError(message) {
  document.getElementById("appliance-placeholder").hidden = false;
  document.getElementById("appliance-placeholder").textContent = message;
  document.getElementById("appliance-results").hidden = true;
  document.getElementById("energy-meter").hidden = true;
  document.getElementById("meter-track").setAttribute("aria-valuenow", "0");
  document.getElementById("appliance-tip").textContent = "";
}

// Put the sample values back when either form is reset.
function resetResult(event) {
  var form = event.target;
  var resultId = form.id === "solar-form" ? "solar-result" : "appliance-result";
  var label = form.id === "solar-form" ? "Your solar estimate will appear here." : "Your appliance estimate will appear here.";
  var result = document.getElementById(resultId);
  if (form.id === "solar-form") {
    document.getElementById("solar-placeholder").hidden = false;
    document.getElementById("solar-placeholder").textContent = label;
    document.getElementById("solar-results").hidden = true;
  } else {
    document.getElementById("appliance-placeholder").hidden = false;
    document.getElementById("appliance-placeholder").textContent = label;
    document.getElementById("appliance-results").hidden = true;
    document.getElementById("energy-meter").hidden = true;
    document.getElementById("meter-track").setAttribute("aria-valuenow", "0");
    document.getElementById("appliance-tip").textContent = "";
  }
  result.classList.remove("result-error");
}

// Connect the page forms to their calculator functions.
document.addEventListener("DOMContentLoaded", function () {
  addApplianceOptions();
  document.getElementById("solar-form").addEventListener("submit", calculateSolar);
  document.getElementById("appliance-form").addEventListener("submit", calculateAppliance);
  document.getElementById("solar-form").addEventListener("reset", resetResult);
  document.getElementById("appliance-form").addEventListener("reset", resetResult);
});
