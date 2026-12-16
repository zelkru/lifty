// Cosas que usan varias pantallas
$(function () {

    // Con el ojo se muestra o se esconde la contraseña
    $(document).on('click', '.toggle-password', function () {
        var campo = $($(this).data('target'));
        var visible = campo.attr('type') === 'text';
        campo.attr('type', visible ? 'password' : 'text');
        $(this).find('i').toggleClass('ti-eye', visible).toggleClass('ti-eye-off', !visible);
    });

    // En el celular cada fila se ve como una tarjeta y cada dato lleva el nombre de su columna
    $('table.tabla-apilada').each(function () {
        var etiquetas = $(this).find('thead th').map(function () { return $(this).text().trim(); }).get();
        $(this).find('tbody tr').each(function () {
            $(this).children('td').each(function (indice) {
                if (!$(this).attr('data-etiqueta') && etiquetas[indice]) { $(this).attr('data-etiqueta', etiquetas[indice]); }
            });
        });
    });

    // Algunos formularios preguntan antes de enviarse (los que tienen data-confirm)
    $(document).on('submit', 'form[data-confirm]', function (evento) {
        var formulario = this;

        // Si ya se aceptó la pregunta, el formulario se envía
        if (formulario.dataset.confirmado) {
            delete formulario.dataset.confirmado;
            return;
        }

        // Si no, se frena el envío para preguntar primero
        evento.preventDefault();
        var boton = evento.originalEvent ? evento.originalEvent.submitter : null;

        // Esta es la ventana de Aceptar o Cancelar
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

    // Cada vez que se abre una ventana, primero se quitan los errores anteriores
    document.addEventListener('show.bs.modal', function (evento) {
        var boton = evento.relatedTarget;
        var modal = $(evento.target);
        var formulario = modal.find('form');

        if (!formulario.length) { return; }

        formulario.find('.is-invalid').removeClass('is-invalid');
        formulario.find('.invalid-feedback').remove();

        if (boton && boton.dataset && boton.dataset.fill) {
            // Si se abrió con Editar, los campos se llenan con los datos de esa fila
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
            // Si se abrió con Nuevo, la ventana sale en blanco
            formulario[0].reset();
            // Solo se borra el consecutivo, para no perder a cuál producto pertenece
            formulario.find('[name="txtConsecutivo"]').val('');
        }
    });
});

// Al escoger una opción el filtro se aplica de una vez
$(document).on('change', 'select[data-autoenvio]', function () {
    this.form.submit();
});
