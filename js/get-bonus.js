document.getElementById('get-bonus-btn').addEventListener('click', function (e) {
    e.preventDefault()
    const discount = parseInt(document.getElementById('get-bonus-amount').value);
    const newBalanceAll = parseInt(document.getElementById('balance').innerText);

    if (isNaN(discount) || discount <= 0) {
        alert('Please enter valid amount')
        return;
    }

    alert('Successful add bonus')

    const allNewBalance = newBalanceAll + discount;
    console.log(allNewBalance)
    document.getElementById('balance').innerText = allNewBalance;


})