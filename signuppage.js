function validateForm() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();

    if (!username) {
        alert('Username is required');
        return false;
    }

    if (!password) {
        alert('Password is required');
        return false;
    }

    const passwordPattern = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordPattern.test(password)) {
        alert('Password must be at least 8 characters long, contain at least one capital letter and one digit');
        return false;
    }

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return false;
    }

    alert('Account created successfully!');
    setUserCredentials(username, password); 
    resetForm();
    return true;
}

function resetForm() {
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    document.getElementById('confirm-password').value = '';
    document.getElementById('confirm-password').style.borderColor = '#FCF6F5';
}


document.getElementById('password').addEventListener('input', checkPasswordMatch);
document.getElementById('confirm-password').addEventListener('input', checkPasswordMatch);

function checkPasswordMatch() {
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirm-password').value.trim();

    if (password && confirmPassword && password !== confirmPassword) {
        document.getElementById('confirm-password').style.borderColor = 'red';
    } else {
        document.getElementById('confirm-password').style.borderColor = '#FCF6F5';
    }
}

function setUserCredentials(username, password) {
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);
}