/* ================================================
   paises.js  –  Lógica de la página de países
================================================ */

$(document).ready(function () {

  // Cargar destinos desde el backend
  cargarDestinos('all');

  // ── Botones de filtro ──────────────────────────
  $('.filter-btn').on('click', function () {

    // Cambiar botón activo
    $('.filter-btn').removeClass('btn-dark').addClass('btn-outline-dark');
    $(this).removeClass('btn-outline-dark').addClass('btn-dark');

    const filtro = $(this).data('filter');
    cargarDestinos(filtro);
  });

});

// ────────────────────────────────────────────────
//  Carga destinos desde el backend o muestra
//  los estáticos si el backend no responde
// ────────────────────────────────────────────────
function cargarDestinos(continente) {

  $('#destinos-grid').empty();
  $('#destinos-loading').show();
  $('#destinos-error').addClass('d-none');
  $('#destinos-estaticos').addClass('d-none');

  getDestinos(
    continente,

    // ✅ Éxito
    function (destinos) {
      $('#destinos-loading').hide();

      if (destinos.length === 0) {
        $('#destinos-grid').html(
          '<p class="text-center text-muted col-12 py-4">' +
          'No hay destinos en esta región por el momento.</p>'
        );
        return;
      }

      destinos.forEach(function (destino) {
        const html = crearCardDestino(destino);
        $('#destinos-grid').append(html);
      });

      // Activar animación de aparición
      setTimeout(function () {
        $('#destinos-grid .animate-card').each(function () {
          $(this).addClass('show');
        });
      }, 100);
    },

    // ❌ Error – mostrar datos estáticos
    function () {
      $('#destinos-loading').hide();
      $('#destinos-error').removeClass('d-none');

      // Mostrar versión estática con filtro manual
      $('#destinos-estaticos').removeClass('d-none');
      filtrarEstaticos(continente);

      setTimeout(function () {
        $('#destinos-estaticos .animate-card').each(function () {
          $(this).addClass('show');
        });
      }, 100);
    }
  );
}

// ────────────────────────────────────────────────
//  Crea el HTML de una card de destino
// ────────────────────────────────────────────────
function crearCardDestino(destino) {
  const imagen = getImagenPais(destino.pais, destino.imagen);
  return `
    <div class="col-lg-3 col-md-6 country-card" data-continent="${destino.continente}">
      <div class="card tour-card animate-card">
        <img src="${imagen}" class="card-img-top" alt="${destino.pais}"
             onerror="this.src='img/italia.jpg'">
        <div class="card-body text-center">
          <h5>${destino.pais}</h5>
          ${destino.descripcion
            ? `<p class="text-muted small">${destino.descripcion}</p>`
            : ''}
          <a href="contacto.html" class="btn btn-outline-dark btn-sm mt-1">
            <i class="bi bi-calendar-plus"></i> Reservar tour
          </a>
        </div>
      </div>
    </div>
  `;
}

// ────────────────────────────────────────────────
//  Filtro manual para el HTML estático (fallback)
// ────────────────────────────────────────────────
function filtrarEstaticos(filtro) {
  $('#destinos-estaticos .country-card').each(function () {
    const continente = $(this).data('continent');
    if (filtro === 'all' || continente === filtro) {
      $(this).show();
    } else {
      $(this).hide();
    }
  });
}
