const checkPin = 1234;

document.getElementById('pay-bill-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const payName = document.getElementById('pay-name').value;
    const accountNum = document.getElementById('biller-account-number').value;
    const amountNum = parseInt(document.getElementById('bill-amount').value);
    const pinNum = parseInt(document.getElementById('bill-pin-number').value);
    const allBalance = parseInt(document.getElementById('balance').innerText)

   

    if (accountNum.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (pinNum !== checkPin) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(amountNum) || amountNum <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful Pay Bill')

    const newTotalBalance = allBalance - amountNum;;
    document.getElementById('balance').innerText = newTotalBalance;

    // console.log(bank, accountNumber, amount, pinNumber, totalNewBalance)
})