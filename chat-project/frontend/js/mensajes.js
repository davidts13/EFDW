// mensajes.js
document.addEventListener('DOMContentLoaded', () => {
  const token = sessionStorage.getItem('chatToken');
  const user = sessionStorage.getItem('chatUser');
  document.getElementById('navUser').textContent = user ? `@${user}` : '';

  if (!token) {
    alert('No estás autenticado. Redirigiendo al login.');
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.clear();
    window.location.href = 'index.html';
  });

  const form = document.getElementById('msgForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const contenido = document.getElementById('contenido').value.trim();
    const codSala = Number(document.getElementById('codSala').value || 0);

    if (!contenido) return showMsg('Escribe un mensaje', 'warning');

    const body = {
      Cod_Sala: codSala,
      Login_Emisor: user,
      Contenido: contenido
    };

    try {
      const resp = await fetch('https://backcvbgtmdesa.azurewebsites.net/api/Mensajes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token  // **OBLIGATORIO**
        },
        body: JSON.stringify(body)
      });

      if (!resp.ok) {
        const txt = await resp.text();
        showMsg('Error al enviar: ' + resp.status + ' ' + txt, 'danger');
        return;
      }

      showMsg('Mensaje enviado correctamente', 'success');
      form.reset();

    } catch (err) {
      console.error(err);
      showMsg('Error de red: ' + err.message, 'danger');
    }
  });
});

function showMsg(txt, type='info') {
  const el = document.getElementById('msgAlert');
  el.style.display = 'block';
  el.className = `alert alert-${type}`;
  el.textContent = txt;
}
