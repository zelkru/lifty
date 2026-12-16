// Comportamientos comunes: contraseñas, tablas en móvil, confirmaciones, ventanas y filtros
$(function () {

    $(document).on('click', '.toggle-password', function () {
        var campo = $($(this).data('target'));
        var visible = campo.attr('type') === 'text';
        campo.attr('type', visible ? 'password' : 'text');
        $(this).find('i').toggleClass('ti-eye', visible).toggleClass('ti-eye-off', !visible);
    });

    $('table.tabla-apilada').each(function () {
        var etiquetas = $(this).find('thead th').map(function () { return $(this).text().trim(); }).get();
        $(this).find('tbody tr').each(function () {
            $(this).children('td').each(function (indice) {
                if (!$(this).attr('data-etiqueta') && etiquetas[indice]) { $(this).attr('data-etiqueta', etiquetas[indice]); }
            });
        });
    });

    // Pide confirmación antes de enviar los formularios con data-confirm
    $(document).on('submit', 'form[data-confirm]', function (evento) {
        var formulario = this;

        if (formulario.dataset.confirmado) {
            delete formulario.dataset.confirmado;
            return;
        }

        evento.preventDefault();
        var boton = evento.originalEvent ? evento.originalEvent.submitter : null;

        Swal.fire({
            icon: 'question',
            text: $(formulario).data('confirm'),
            showCancelButton: true,
            confirmButtonText: 'Aceptar',
            cancelButtonText: 'Cancelar'
        }).then(function (resultado) {
            if (resultado.isConfirmed) {
                formulario.dataset.confirmado = '1';
                formulario.requestSubmit(boton);
            }
        });
    });

    document.addEventListener('show.bs.modal', function (evento) {
        var boton = evento.relatedTarget;
        var modal = $(evento.target);
        var formulario = modal.find('form');

        if (!formulario.length) { return; }

        formulario.find('.is-invalid').removeClass('is-invalid');
        formulario.find('.invalid-feedback').remove();

        if (boton && boton.dataset && boton.dataset.fill) {
            var datos = JSON.parse(boton.dataset.fill);
            Object.keys(datos).forEach(function (nombre) {
                var campo = formulario.find('[name="' + nombre + '"]');

                if (campo.is(':checkbox')) {
                    campo.prop('checked', String(datos[nombre]) === campo.val());
                }
                else {
                    campo.val(datos[nombre]);
                }
            });
        }
        else if (boton && boton.dataset && boton.dataset.nuevo !== undefined) {
            formulario[0].reset();
            // Solo se limpia el identificador; los demás campos ocultos (como el producto) se conservan
            formulario.find('[name="txtConsecutivo"]').val('');
        }
    });
});

$(document).on('change', 'select[data-autoenvio]', function () {
    this.form.submit();
});
