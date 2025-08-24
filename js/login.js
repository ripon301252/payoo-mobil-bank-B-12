document.getElementById('login-btn').addEventListener('click', function(e){
    e.preventDefault()
    const mobileNumber = 1738185171;
    const pinNumber = 1234;

    const mobileNumberValue = document.getElementById('mobile-num').value;
    const mobileNumberValueConverted = parseInt(mobileNumberValue)
    
    const pinNumberValue = document.getElementById('pin-num').value;
    const pinNumberValueConverted = parseInt(pinNumberValue)
        
    if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber ){
        window.location.href='./home.html'
    }
    else if(mobileNumberValueConverted !== mobileNumber && mobileNumberValueConverted > 0){
        alert('Mobile Number No Matched')
        // alert('Mobile Number or Pin No Matched')
    }
    else if(pinNumberValueConverted !== pinNumber && pinNumberValueConverted  > 0) {
        alert('Pin Number No Matched')
    }
    else{
        alert('Please! fill-Up Your Input Box')
    }
})