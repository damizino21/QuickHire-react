let speed = 0;
let fuel = 100;
let engineOn = false;

function updateDisplay() {
  document.getElementById("speed").innerText = speed;
  document.getElementById("fuel").innerText = fuel;
}

function startCar() {
  if (fuel > 0) {
    engineOn = true;
    document.getElementById("status").innerText = "Engine On";
    document.getElementById("status").style.color = "lightgreen";
  } else {
    alert("No fuel!");
  }
}

function stopCar() {
  engineOn = false;
  speed = 0;
  document.getElementById("status").innerText = "Engine Off";
  document.getElementById("status").style.color = "orange";
  updateDisplay();
}

function accelerate() {
  if (engineOn && fuel > 0) {
    speed += 10;
    fuel -= 5;

    if (fuel <= 0) {
      fuel = 0;
      stopCar();
      alert("Fuel finished!");
    }

    updateDisplay();
  }
}

function brake() {
  if (speed > 0) {
    speed -= 10;
    if (speed < 0) speed = 0;
    updateDisplay();
  }
}