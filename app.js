

// URL del Apps Script (reemplaza por tu URL si cambia)
const scriptUrl = "https://script.google.com/macros/s/AKfycbxro0nMSjI0PyAHToPsK1oeO6g2J4ekKgn2Yza92-y6X6Jx2Gc5zflw1LKRQGJMFDPz/exec";

export function renderTable(data, containerId = 'table-container') {
  if (!Array.isArray(data) || data.length === 0) {
    document.getElementById(containerId).innerHTML = '<p style="text-align:center;color:#888;">No hay datos para mostrar.</p>';
    return;
  }
  const headers = Object.keys(data[0]);
  let table = '<table><thead><tr>';
  headers.forEach(h => {
    table += `<th>${h}</th>`;
  });
  table += '</tr></thead><tbody>';
  data.forEach(row => {
    table += '<tr>';
    headers.forEach(h => {
      table += `<td>${row[h] ?? ''}</td>`;
    });
    table += '</tr>';
  });
  table += '</tbody></table>';
  document.getElementById(containerId).innerHTML = table;
}

function getParamFromUrl(name) {
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

function decodeBase64ToJson(base64) {
  try {
    const json = atob(base64);
    return JSON.parse(json);
  } catch (e) {
    return null;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Si hay data en la URL, decodifica y muestra
  const dataParam = getParamFromUrl('data');
  if (dataParam) {
    const data = decodeBase64ToJson(dataParam);
    if (data) {
      renderTable(data);
    } else {
      document.getElementById('table-container').innerHTML = `<p style='color:red;text-align:center;'>Error al decodificar los datos.</p>`;
    }
    // Limpia la URL para que no quede el parámetro data
    if (window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.delete('data');
      window.history.replaceState({}, document.title, url.pathname);
    }
    return;
  }

  // Si no hay data, configura el botón para redirigir
  const btn = document.getElementById('fetch-data-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      btn.disabled = true;
      btn.textContent = 'Redirigiendo...';
      // Redirige al Apps Script con redirect de vuelta a esta página
      const redirectUrl = window.location.origin + window.location.pathname;
      window.location.href = `${scriptUrl}?redirect=${encodeURIComponent(redirectUrl)}`;
    });
  }
});
