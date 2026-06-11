const fullname = document.querySelector('#name');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');
const submit = document.querySelector('#button');
const subject = document.querySelector('#subject');
const message = document.querySelector('#message');
const errorMessages = document.querySelectorAll('.error');
const form = document.querySelector('#form');
const success = document.querySelector('.success');

form.addEventListener('submit', function(e){
    e.preventDefault();
    let hasError = false;

    errorMessages.forEach(msg => msg.textContent = '');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if(fullname.value.length < 6){
        errorMessages[0].textContent = "Character must exceed 6 characters";
        errorMessages[0].classList.replace('hidden', 'block');
        hasError = true;
        
    }
    if (!emailRegex.test(email.value)) {
        errorMessages[1].textContent = "Please enter a valid email";
        errorMessages[1].classList.replace('hidden', 'block');
        hasError = true;
    }
    if(phone.value.trim() === ''){
        errorMessages[2].textContent = 'Please enter your phone number';
        errorMessages[2].classList.replace('hidden', 'block');
        hasError = true;
    }
    if(subject.value.trim() === ''){
        errorMessages[3].textContent = 'Please enter a subject';
        errorMessages[3].classList.replace('hidden', 'block');
        hasError = true;
    }
    if(message.value.trim() === ''){
        errorMessages[4].textContent = 'Please enter a message';
        errorMessages[4].classList.replace('hidden', 'block');
        hasError = true;
    }
    if( !hasError){
        success.textContent = 'Form success';
        success.classList.replace('hidden', 'flex');
        success.classList.add('flex-col')
        form.reset();

        setTimeout(() => {
        success.textContent = '';
        success.classList.replace('block', 'hidden');
    }, 3000);
    }
})