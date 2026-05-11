/* ================================================
   index.js  –  Lógica de la página de inicio
================================================ */

$(document).ready(function () {

  // ── Cargar tours desde el backend ──────────────
  cargarToursHome();

  // ── Animación de scroll para cards ─────────────
  const observerOpciones = { threshold: 0.15 };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, observerOpciones);

  // Observar las cards estáticas (why, testimonios)
  document.querySelectorAll('.animate-card').forEach(function (card) {
    observer.observe(card);
  });

});

// ────────────────────────────────────────────────
//  Carga los tours y los pinta en el grid
// ────────────────────────────────────────────────
function cargarToursHome() {
  getTours(
    // ✅ Éxito
    function (tours) {
      $('#tours-loading').hide();

      if (tours.length === 0) {
        // Backend responde pero no hay datos
        $('#tours-grid').html(
          '<p class="text-center text-muted">No hay tours disponibles por el momento. ' +
          '<a href="contacto.html">Contáctanos</a> para más información.</p>'
        );
        return;
      }

      // Mostrar los primeros 4 tours (home)
      const toursParaMostrar = tours.slice(0, 4);

      toursParaMostrar.forEach(function (tour) {
        const html = crearCardTour(tour);
        $('#tours-grid').append(html);
      });

      // Animar cards recién creadas
      setTimeout(function () {
        $('#tours-grid .animate-card').each(function () {
          $(this).addClass('show');
        });
      }, 100);
    },

    // ❌ Error – el backend no está corriendo
    function () {
      $('#tours-loading').hide();
      $('#tours-error').removeClass('d-none');
      // Mostrar tours de respaldo (estáticos)
      mostrarToursEstaticos();
    }
  );
}

// ────────────────────────────────────────────────
//  Genera el HTML de una card de tour
// ────────────────────────────────────────────────
function crearCardTour(tour) {
  const imagen = getImagenPais(tour.pais, tour.imagen);
  const fecha  = formatearFecha(tour.fechaSalida);
  const precio = tour.precio ? '$' + tour.precio.toLocaleString('es-MX') : '';
  const cupos  = tour.cuposDisponibles !== undefined ? tour.cuposDisponibles + ' cupos' : '';
  const disponible = tour.disponible !== false;

  return `
    <div class="col-lg-3 col-md-6">
      <div class="card tour-card animate-card">
        <img src="${imagen}" class="card-img-top" alt="${tour.pais || 'Destino'}"
             onerror="this.src='img/italia.jpg'">
        <div class="card-body">
          <h5 class="mb-1">${tour.nombre || tour.pais}</h5>
          <p class="text-muted small mb-2"><i class="bi bi-calendar3"></i> Salida: ${fecha}</p>
          ${precio ? `<p class="mb-2"><span class="badge-precio">${precio}</span></p>` : ''}
          ${cupos ? `<p class="text-muted small mb-3"><span class="badge badge-cupos bg-light text-dark border">${cupos}</span></p>` : ''}
          ${disponible
            ? `<a href="contacto.html" class="btn btn-dark w-100">Reservar</a>`
            : `<button class="btn btn-secondary w-100" disabled>Sin cupos</button>`
          }
        </div>
      </div>
    </div>
  `;
}

// ────────────────────────────────────────────────
//  Fallback: tours estáticos si el backend falla
// ────────────────────────────────────────────────
function mostrarToursEstaticos() {
  const toursEstaticos = [
    { nombre: 'Tour Italia',  pais: 'italia',  fechaSalida: '2026-06-01', precio: 35000 },
    { nombre: 'Tour Perú',    pais: 'peru',    fechaSalida: '2026-07-01', precio: 22000 },
    { nombre: 'Tour Grecia',  pais: 'grecia',  fechaSalida: '2026-08-01', precio: 38000 },
    { nombre: 'Tour Egipto',  pais: 'egipto',  fechaSalida: '2026-09-01', precio: 28000 },
  ];

  toursEstaticos.forEach(function (tour) {
    const html = crearCardTour(tour);
    $('#tours-grid').append(html);
  });

  setTimeout(function () {
    $('#tours-grid .animate-card').each(function () {
      $(this).addClass('show');
    });
  }, 100);
}
