const name = document.querySelector('#name')
const email = document.querySelector('#email')
const phone = document.querySelector('#phone')
const password = document.querySelector('#password')
const form = document.querySelector('.interactive-form')

form.addEventListener('submit', function(event){
    event.preventDefault()

if(name.value === '' || name.value == 'null'){
    alert('Please enter your name')
}
if (name.value.length <5) {alert('Name must be at least 5 characters')}
if(name.value.lengthn >15) {alert('name must be less than 15 characters')}
if(name.value === "number or special characters") {alert('name must not contain numbers or special characters')}

if(email.value === '' || email.value == 'null'){
    alert('Please enter your email')
}
if(!email.value.includes('@') || !email.value.includes('.')){alert('Please enter a valid email address')}
if(phone.value === '' || phone.value == 'null'){
    alert('Please enter your phone number')
}

if(phone.value.length < 10 || phone.value.length > 15){alert('Phone number must be between 10 and 15 digits')}
if(!/^\d+$/.test(phone.value)){alert('Phone number must contain only digits')}

if(password.value === '' || password.value == 'null'){
    alert('Please enter your password')
}
if(password.value.length < 8){alert('Password must be at least 8 characters')}
if(!/[A-Z]/.test(password.value)){alert('Password must contain at least one uppercase letter')}
if(!/[a-z]/.test(password.value)){alert('Password must contain at least one lowercase letter')}
if(!/\d/.test(password.value)){alert('Password must contain at least one digit')}
if(!/[!@#$%^&*(),.?":{}|<>]/.test(password.value)){alert('Password must contain at least one special character')}    

})
