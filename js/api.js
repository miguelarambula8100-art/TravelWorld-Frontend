/* ================================================
   api.js  –  Configuración central de la API
   Cambia API_BASE si tu backend corre en otro puerto
================================================ */

const API_BASE = 'http://localhost:3000/api';

// ──────────────────────────────────────────────
//  TOURS  –  GET todos los tours disponibles
// ──────────────────────────────────────────────
function getTours(callback, errorCallback) {
  $.ajax({
    url: API_BASE + '/tours',
    method: 'GET',
    success: function(response) {
      callback(response.tours || []);
    },
    error: function(xhr, status, error) {
      console.error('Error al obtener tours:', error);
      if (errorCallback) errorCallback(error);
    }
  });
}

// ──────────────────────────────────────────────
//  DESTINOS  –  GET todos los destinos
// ──────────────────────────────────────────────
function getDestinos(continente, callback, errorCallback) {
  let url = API_BASE + '/destinos';
  if (continente && continente !== 'all') {
    url += '?continente=' + continente;
  }
  $.ajax({
    url: url,
    method: 'GET',
    success: function(response) {
      callback(response.destinos || []);
    },
    error: function(xhr, status, error) {
      console.error('Error al obtener destinos:', error);
      if (errorCallback) errorCallback(error);
    }
  });
}

// ──────────────────────────────────────────────
//  RESERVAS  –  POST nueva reserva
// ──────────────────────────────────────────────
function crearReserva(datos, successCallback, errorCallback) {
  $.ajax({
    url: API_BASE + '/reservas',
    method: 'POST',
    contentType: 'application/json',
    data: JSON.stringify(datos),
    success: function(response) {
      successCallback(response);
    },
    error: function(xhr) {
      let msg = 'Error al enviar la reserva.';
      if (xhr.responseJSON && xhr.responseJSON.mensaje) {
        msg = xhr.responseJSON.mensaje;
      } else if (xhr.responseJSON && xhr.responseJSON.error) {
        msg = xhr.responseJSON.error;
      }
      if (errorCallback) errorCallback(msg);
    }
  });
}

// ──────────────────────────────────────────────
//  HELPER  –  Formatea fecha bonita
// ──────────────────────────────────────────────
function formatearFecha(fechaISO) {
  if (!fechaISO) return 'Por confirmar';
  const fecha = new Date(fechaISO);
  return fecha.toLocaleDateString('es-MX', {
    year: 'numeric', month: 'long', day: 'numeric'
  });
}

// ──────────────────────────────────────────────
//  HELPER  –  Imagen por país (fallback)
// ──────────────────────────────────────────────
const IMAGENES_PAIS = {
  'italia':      'img/italia.jpg',
  'francia':     'img/francia.jpg',
  'grecia':      'img/grecia.jpg',
  'islandia':    'img/islandia.jpg',
  'japón':       'img/japon.jpg',
  'japon':       'img/japon.jpg',
  'tailandia':   'img/tailandia.jpg',
  'vietnam':     'img/vietnam.jpg',
  'china':       'img/china.jpg',
  'méxico':      'img/mexico.jpg',
  'mexico':      'img/mexico.jpg',
  'perú':        'img/peru.jpg',
  'peru':        'img/peru.jpg',
  'bolivia':     'img/bolivia.jpg',
  'brasil':      'img/brasil.jpg',
  'costa rica':  'img/costa_rica.jpg',
  'egipto':      'img/egipto.jpg',
  'marruecos':   'img/marruecos.jpg',
  'tanzania':    'img/tanzania.jpg',
};

function getImagenPais(pais, imagenDelBackend) {
  if (imagenDelBackend && imagenDelBackend !== '') return imagenDelBackend;
  const key = (pais || '').toLowerCase();
  return IMAGENES_PAIS[key] || 'img/italia.jpg';
}
