document.getElementById('login-button').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    if (username === '') {
      alert('Por favor, ingrese su nombre de usuario.');
      return;
    }
    if (password === '') {
      alert('Por favor, ingrese su contraseña.');
      return;
    }
    if (username === 'admin' && password === '12345') {
      window.location.href = 'Principal.html';
    } else {
      alert('Usuario o contraseña incorrectos.');
    }
});
