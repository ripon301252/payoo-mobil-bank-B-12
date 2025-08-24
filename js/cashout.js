
const pinValid = 1234;
document.getElementById('cash-out-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const numberAccount = document.getElementById('agent-number').value;
    const amountMoney = parseInt(document.getElementById('cash-withdraw').value);
    const numberPin = parseInt(document.getElementById('number-pin').value);
    const availableBalance = parseInt(document.getElementById('balance').innerText);




    if (numberAccount.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (numberPin !== pinValid) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(amountMoney) || amountMoney <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful withdraw your Money')

    const newBalance = availableBalance - amountMoney;
    document.getElementById('balance').innerText = newBalance;


   



})