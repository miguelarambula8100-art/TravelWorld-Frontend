/* ================================================
   contacto.js  –  Lógica de la página de contacto
   Carga tours del backend y envía reservas con AJAX
================================================ */

$(document).ready(function () {

  // Cargar tours en el select del formulario
  cargarToursEnSelect();

  // Evento del botón enviar
  $('#btn-reservar').on('click', function () {
    enviarReserva();
  });

});

// ────────────────────────────────────────────────
//  Carga los tours disponibles en el <select>
// ────────────────────────────────────────────────
function cargarToursEnSelect() {

  getTours(
    // ✅ Éxito
    function (tours) {
      $('#tour-select').empty();

      if (tours.length === 0) {
        $('#tour-select').append('<option value="">No hay tours disponibles</option>');
        $('#tours-nota').text('Contáctanos directamente para más información.');
        return;
      }

      $('#tour-select').append('<option value="">-- Selecciona un tour --</option>');

      tours.forEach(function (tour) {
        const fecha  = formatearFecha(tour.fechaSalida);
        const precio = tour.precio ? ' · $' + tour.precio.toLocaleString('es-MX') : '';
        const disponible = tour.disponible !== false && tour.cuposDisponibles > 0;

        const opcion = `<option value="${tour._id}" ${!disponible ? 'disabled' : ''}>
          ${tour.nombre || tour.pais} – ${fecha}${precio}
          ${!disponible ? ' (Sin cupos)' : ''}
        </option>`;

        $('#tour-select').append(opcion);
      });

      $('#tours-nota').text('');
    },

    // ❌ Error – backend apagado
    function () {
      $('#tour-select').empty().append(
        '<option value="">-- Backend no disponible --</option>'
      );
      $('#tours-nota').html(
        '<span class="text-warning">' +
        '<i class="bi bi-exclamation-triangle"></i> ' +
        'El servidor no responde. Escríbenos a info@travelworld.mx</span>'
      );
    }
  );
}

// ────────────────────────────────────────────────
//  Valida y envía el formulario al backend
// ────────────────────────────────────────────────
function enviarReserva() {

  // Ocultar alertas previas
  $('#alerta-exito').addClass('d-none');
  $('#alerta-error').addClass('d-none');

  // Leer valores del formulario
  const nombre    = $.trim($('#nombre').val());
  const email     = $.trim($('#email').val());
  const telefono  = $.trim($('#telefono').val());
  const tourId    = $('#tour-select').val();
  const pasajeros = parseInt($('#pasajeros').val());
  const notas     = $.trim($('#notas').val());

  // ── Validaciones ─────────────────────────────
  if (!nombre) {
    mostrarError('Por favor ingresa tu nombre completo.');
    $('#nombre').focus();
    return;
  }
  if (!email || !email.includes('@')) {
    mostrarError('Por favor ingresa un email válido.');
    $('#email').focus();
    return;
  }
  if (!telefono) {
    mostrarError('Por favor ingresa tu número de teléfono.');
    $('#telefono').focus();
    return;
  }
  if (!tourId) {
    mostrarError('Por favor selecciona un tour.');
    $('#tour-select').focus();
    return;
  }
  if (!pasajeros || pasajeros < 1) {
    mostrarError('El número de pasajeros debe ser al menos 1.');
    $('#pasajeros').focus();
    return;
  }

  // ── Preparar datos ───────────────────────────
  const datos = {
    nombreCliente:    nombre,
    email:            email,
    telefono:         telefono,
    tour:             tourId,
    numeroPasajeros:  pasajeros,
    notas:            notas
  };

  // ── Mostrar spinner en el botón ──────────────
  $('#btn-texto').addClass('d-none');
  $('#btn-spinner').removeClass('d-none');
  $('#btn-reservar').prop('disabled', true);

  // ── Llamada AJAX al backend ──────────────────
  crearReserva(
    datos,

    // ✅ Reserva creada con éxito
    function (respuesta) {
      resetearBoton();
      $('#alerta-exito').removeClass('d-none');

      // Limpiar formulario
      $('#nombre').val('');
      $('#email').val('');
      $('#telefono').val('');
      $('#pasajeros').val(1);
      $('#notas').val('');
      $('#tour-select').prop('selectedIndex', 0);

      // Scroll hacia la alerta
      $('html, body').animate({
        scrollTop: $('#alerta-exito').offset().top - 120
      }, 500);
    },

    // ❌ Error al crear reserva
    function (mensajeError) {
      resetearBoton();
      mostrarError(mensajeError);
    }
  );
}

// ────────────────────────────────────────────────
//  Helpers
// ────────────────────────────────────────────────
function mostrarError(mensaje) {
  $('#error-msg').text(mensaje);
  $('#alerta-error').removeClass('d-none');
  $('html, body').animate({
    scrollTop: $('#alerta-error').offset().top - 120
  }, 400);
}

function resetearBoton() {
  $('#btn-texto').removeClass('d-none');
  $('#btn-spinner').addClass('d-none');
  $('#btn-reservar').prop('disabled', false);
}
