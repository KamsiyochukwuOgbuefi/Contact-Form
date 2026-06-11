const fullname = document.querySelector('#name');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');
const submit = document.querySelector('#button');
const subject = document.querySelector('#subject');
const message = document.querySelector('#message');
const errorMessages = document.querySelectorAll('.error');
const form = document.querySelector('#form');
const success = document.querySelector('.success');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    let hasError = false;

    errorMessages.forEach(msg => {
        msg.textContent = '';
        msg.classList.replace('block', 'hidden');
    });

    success.classList.replace('block', 'hidden');

    [fullname, email, phone, subject, message].forEach(input => {
        input.classList.remove('ring-2', 'ring-red-500', 'ring-green-500');
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (fullname.value.length < 6) {
        errorMessages[0].textContent = "Name must exceed 6 characters";
        errorMessages[0].classList.replace('hidden', 'block');
        fullname.classList.add('ring-2', 'ring-red-500');
        hasError = true;
    }
    if (!emailRegex.test(email.value)) {
        errorMessages[1].textContent = "Please enter a valid email";
        errorMessages[1].classList.replace('hidden', 'block');
        email.classList.add('ring-2', 'ring-red-500');
        hasError = true;
    }
    if (phone.value.trim() === '') {
        errorMessages[2].textContent = 'Please enter your phone number';
        errorMessages[2].classList.replace('hidden', 'block');
        phone.classList.add('ring-2', 'ring-red-500');
        hasError = true;
    }
    if (subject.value.trim() === '') {
        errorMessages[3].textContent = 'Please enter a subject';
        errorMessages[3].classList.replace('hidden', 'block');
        subject.classList.add('ring-2', 'ring-red-500');
        hasError = true;
    }
    if (message.value.trim() === '') {
        errorMessages[4].textContent = 'Please enter a message';
        errorMessages[4].classList.replace('hidden', 'block');
        message.classList.add('ring-2', 'ring-red-500');
        hasError = true;
    }

    if (!hasError) {
        [fullname, email, phone, subject, message].forEach(input => {
            input.classList.add('ring-2', 'ring-green-500');
        });

        success.textContent = 'Form submitted successfully!';
        success.classList.replace('hidden', 'block');
        form.reset();

        setTimeout(() => {
            success.textContent = '';
            success.classList.replace('block', 'hidden');
            [fullname, email, phone, subject, message].forEach(input => {
                input.classList.remove('ring-2', 'ring-green-500');
            });
        }, 3000);
    }
});