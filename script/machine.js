// console.log('connected');

function getValueFromInput(id) {
  const input = document.getElementById(id);
  const value = input.value;
  console.log(id, value);
  return value;
}

function getBalance() {
  const balanecElement = document.getElementById('balance');
  const balance = balanecElement.innerText;
  console.log('current balance', Number(balance));
  return Number(balance);
}

// mechine - set balance
function setBalance(value) {
  const balanecElement = document.getElementById('balance');
  balanecElement.innerText = value;
}

// machine id > hide all> show id
function showOnly(id) {
  const addMoney = document.getElementById('add-money');
  const cashout = document.getElementById('cashout');
  console.log(` add money- ${addMoney} , cashout ${cashout}`);
  // sobaike hide kore deo
  addMoney.classList.add();
}
