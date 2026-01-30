function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function play(choice) {
  const d1 = rollDice();
  const d2 = rollDice();
  const d3 = rollDice();

  const total = d1 + d2 + d3;

  document.getElementById("d1").innerText = d1;
  document.getElementById("d2").innerText = d2;
  document.getElementById("d3").innerText = d3;
  document.getElementById("total").innerText = "Tổng: " + total;

  let result = "";
  if (total >= 11) {
    result = "tai";
  } else {
    result = "xiu";
  }

  if (choice === result) {
    document.getElementById("result").innerText = "🎉 BẠN THẮNG!";
  } else {
    document.getElementById("result").innerText = "💀 BẠN THUA!";
  }
}
