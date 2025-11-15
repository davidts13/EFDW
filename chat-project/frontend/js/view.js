document.addEventListener('DOMContentLoaded', () => {
  const codSala = 1; // Cambia esto al código de sala que quieras
  fetchMessages(codSala);
});

async function fetchMessages(codSala) {
  try {
    if (!codSala) {
      document.getElementById('messagesList').innerHTML = `<div class="alert alert-warning">Falta Cod_Sala para obtener mensajes.</div>`;
      return;
    }

    const limit = 10000;
    const order = 'asc';
    const url = `http://localhost:3000/api/chat/messages?Cod_Sala=${codSala}&limit=${limit}&order=${order}`;

    const resp = await fetch(url);
    if (!resp.ok) {
      document.getElementById('messagesList').innerHTML = `<div class="alert alert-danger">Error al obtener mensajes: ${resp.status}</div>`;
      return;
    }

    const mensajes = await resp.json();
    const container = document.getElementById('messagesList');
    container.innerHTML = '';

    if (mensajes.length === 0) {
      container.innerHTML = '<div class="text-muted">No hay mensajes aún.</div>';
      return;
    }

    mensajes.forEach(m => {
      const fecha = new Date(m.Fecha_Envio).toLocaleString();
      const item = document.createElement('div');
      item.className = 'list-group-item';
      item.innerHTML = `<div class="fw-bold">${m.Login_Emisor} <small class="text-muted">[${fecha}]</small></div>
                        <div>${escapeHtml(m.Contenido)}</div>`;
      container.appendChild(item);
    });

  } catch (err) {
    console.error(err);
    document.getElementById('messagesList').innerHTML = `<div class="alert alert-danger">Error de red: ${err.message}</div>`;
  }
}

function escapeHtml(unsafe) {
  return unsafe
    ? unsafe.replace(/[&<"'>]/g, (m) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))
    : '';
}
