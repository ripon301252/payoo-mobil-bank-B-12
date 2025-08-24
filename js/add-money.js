const validPin = 1234;

document.getElementById('add-money-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const bankName = document.getElementById('bank').value;
    const accountNumber = document.getElementById('account-number').value;
    const amount = parseInt(document.getElementById('amount').value);
    const pinNumber = parseInt(document.getElementById('pin-number').value);
    const balance = parseInt(document.getElementById('balance').innerText)

   

    if (accountNumber.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (pinNumber !== validPin) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(amount) || amount <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful Add your Money')

    const totalNewBalance = balance + amount;
   
    document.getElementById('balance').innerText = totalNewBalance;

    // console.log(bank, accountNumber, amount, pinNumber, totalNewBalance)
})