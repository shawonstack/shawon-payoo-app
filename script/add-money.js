document.getElementById('add-money-btn').addEventListener('click', function () {
  // step-1: get bank account
  const bankAccount = getValueFromInput('add-money-bank');
  if (bankAccount === 'Select A Bank') {
    alert('please select a bank');
    return;
  }
  // get bank account number
  const accno = getValueFromInput('add-money-number');
  if (accno.length != 11) {
    alert('invalid acc no');
    return;
  }

  // step 3- get ammount
  const ammount = getValueFromInput('add-money-ammount');
  const currentBalance = getBalance();
  const newBalance = currentBalance + Number(ammount);
  // console.log(newBalance);
  const pin = getValueFromInput('add-money-pin');
  if (pin === '1213') {
    alert('add money success');
    setBalance(newBalance);
  } else {
    alert('invalid pin');
    return;
  }
});
