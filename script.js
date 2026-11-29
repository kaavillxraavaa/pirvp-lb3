const form = document.getElementById('form');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 

    const petName = document.getElementById('petName').value.trim();
    const petAge = document.getElementById('petAge').value.trim();
    const ownerName = document.getElementById('ownerName').value.trim();
    const petType = document.getElementById('petType').value;
    const disease = document.getElementById('disease').value.trim();
    const phone = document.getElementById('phone').value.trim();

    const petNameError = document.getElementById('petNameError');
    const petAgeError = document.getElementById('petAgeError');
    const ownerNameError = document.getElementById('ownerNameError');
    const petTypeError = document.getElementById('petTypeError');
    const diseaseError = document.getElementById('diseaseError');
    const phoneError = document.getElementById('phoneError');
    const successMsg = document.getElementById('successMsg');

    petNameError.textContent = '';
    petAgeError.textContent = '';
    ownerNameError.textContent = '';
    petTypeError.textContent = '';
    diseaseError.textContent = '';
    phoneError.textContent = '';
    successMsg.textContent = '';

    let isValid = true;

    if (petName === '') {
        petNameError.textContent = 'Введите имя питомца';
        isValid = false;
    }

    if (petAge === '' || Number(petAge) <= 0 || Number(petAge) > 40) {
        petAgeError.textContent = 'Введите возраст от 1 до 40 лет';
        isValid = false;
    }

    if (ownerName === '') {
        ownerNameError.textContent = 'Введите имя владельца';
        isValid = false;
    }

    if (petType === '') {
        petTypeError.textContent = 'Выберите тип питомца';
        isValid = false;
    }

    if (disease.length < 5) {
        diseaseError.textContent = 'Опишите проблему (хотя бы 5 символов)';
        isValid = false;
    }

    if (phone.length < 10) {
        phoneError.textContent = 'Введите корректный номер телефона';
        isValid = false;
    }

    if (isValid) {
        successMsg.textContent = 'Заявка успешно отправлена! Мы ждём вас и питомца «' + petName + '».';
        form.reset();
    }
});
