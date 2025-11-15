// auth.js
const loginForm = document.getElementById('loginForm');
const alertBox = document.getElementById('alert');

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value;

  // Construir el JSON que pide la API
  const body = { Username: user, Password: pass };

  try {
    // Opción A: llamar directamente al endpoint público (si CORS lo permite)
    const resp = await fetch('https://backcvbgtmdesa.azurewebsites.net/api/login/authenticate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!resp.ok) {
      const txt = await resp.text();
      showAlert('Error en autenticación: ' + resp.status + ' ' + txt, 'danger');
      return;
    }

    const data = await resp.json();
    // Suponemos que viene algo como { token: '...' } o similar.
    // Revisa la respuesta real; puede venir con otra llave (ej: response.token)
    const token = data?.token || data?.Token || data?.accessToken || data?.AccessToken;

    if (!token) {
      showAlert('No se recibió token en la respuesta. Revisa la API.', 'danger');
      console.log('Respuesta completa:', data);
      return;
    }

    // Guardar token (sessionStorage recomendado durante la sesión)
    sessionStorage.setItem('chatToken', token);
    sessionStorage.setItem('chatUser', user);

    showAlert('Autenticación exitosa. Redirigiendo...', 'success');

    // Redirigir a la página de chat
    setTimeout(() => window.location.href = 'chat.html', 700);

  } catch (err) {
    console.error(err);
    showAlert('Error de red o servidor: ' + err.message, 'danger');
  }
});

function showAlert(msg, type='info') {
  alertBox.style.display = 'block';
  alertBox.className = `alert alert-${type}`;
  alertBox.textContent = msg;
}
