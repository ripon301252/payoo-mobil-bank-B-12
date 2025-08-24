
const pinCheck = 1234;
document.getElementById('transfer-money-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const accountNum = document.getElementById('User-Account-Number').value;
    const moneyAmount = parseInt(document.getElementById('cash-send').value);
    const pinNum = parseInt(document.getElementById('num-pin').value);
    const balanceAvailable = parseInt(document.getElementById('balance').innerText);




    if (accountNum.length < 11) {
        alert('Please provide valid account number')
        return;
    }

    if (pinNum !== pinCheck) {
        alert('please provide valid 4 digit number')
        return;
    }

    if (isNaN(moneyAmount) || moneyAmount <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful Send your Money')

    const balanceNew = balanceAvailable - moneyAmount;
    document.getElementById('balance').innerText = balanceNew;


   



})