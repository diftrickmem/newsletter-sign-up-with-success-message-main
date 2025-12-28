const formCard = document.getElementById('formCard');
const formTnx = document.getElementById('formTnx');
const tnxEmail = document.getElementById('tnxEmail');
const emailInput = document.getElementById('email');
const dissmissBtn = document.getElementById('dismissBtn');

form.addEventListener('submit', function(event) {
    event.preventDefault();
    tnxEmail.textContent = emailInput.value;
    formCard.classList.toggle('hidden');
    formTnx.classList.toggle('hidden');
}); 

dissmissBtn.addEventListener('click', () => {
    formTnx.classList.toggle('hidden');
    formCard.classList.toggle('hidden');
    emailInput.value = '';
});