function validateLogin() {
    const enteredUsername = document.getElementById('username1').value.trim();
    const enteredPassword = document.getElementById('password1').value.trim();
    const storedUsername = localStorage.getItem('username');
    const storedPassword = localStorage.getItem('password');

    if (enteredUsername === storedUsername && enteredPassword === storedPassword) {
        window.location.href = 'selection.html';
    } else {
        alert('Invalid username or password.');
    }
}
