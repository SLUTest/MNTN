const burger = document.querySelector('.burger');
const header = document.querySelector('.header');
const login = document.querySelector('.login');
const formClose = document.querySelector('.form-close');
const wrapForm = document.querySelector('.wrap-form');
const body = document.querySelector('body');
const formFields = document.querySelectorAll('.form-field');
const btn = document.querySelector('.btn');
const form = document.querySelector('.form');
const formWelcome = document.querySelector('.form-welcome');
const loginField = document.querySelector('.welcome-login');

burger.addEventListener("click", () => {
    header.classList.toggle('open');
})

login.addEventListener('click', (elem) => {
    elem.preventDefault();
    wrapForm.classList.add('active');
    body.style.overflow = "hidden";
})

formClose.addEventListener('click', () => {
    wrapForm.classList.remove('active');
    removeForm();
})


formFields.forEach(field => {
    field.addEventListener('input', function () {
        if (field.value.trim() === '') {
            field.classList.add('error');
            btn.disabled = true;
        } else {
            field.classList.remove('error');
            checkFormValidity();
        }
    });
});

function checkFormValidity() {
    let isValid = true;
    formFields.forEach(field => {
        if (field.value.trim() === '') {
            isValid = false;
        }
    });
    btn.disabled = !isValid;
}

btn.addEventListener('click', function () {
    loginField.textContent = document.getElementById('login').value;
    form.classList.add('none');
    formWelcome.classList.remove('none');
    setTimeout(() => {
        wrapForm.classList.remove('active');
        removeForm();
    }, 3000);
});

let removeForm = () => {
    body.removeAttribute('style');
    form.classList.remove('none');
    formWelcome.classList.add('none');
    formFields.forEach(field => {
        field.value = '';
    });
}