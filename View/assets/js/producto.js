$(function () {
    $('input[name="txtVariante"]').on('change', function () {
        var stock = parseInt($(this).data('stock'), 10);
        var $cantidad = $('#txtCantidad');
        $cantidad.attr('max', stock);
        if (parseInt($cantidad.val(), 10) > stock) { $cantidad.val(stock); }
    });

    $('input[name="txtVariante"]').rules('add', { messages: { required: 'Seleccione una presentación.' } });
    var validator = $('form.validar').data('validator');
    if (validator) {
        validator.settings.errorPlacement = function (error, element) {
            if (element.attr('name') === 'txtVariante') { error.appendTo('#errorVariante'); }
            else { error.insertAfter(element); }
        };
    }
});

// Agrega al carrito sin recargar la página
$(function () {
    $('#formAgregarCarrito').on('submit', function (evento) {
        var $formulario = $(this);
        evento.preventDefault();

        if (!$formulario.valid()) {
            return;
        }

        var $boton = $formulario.find('[name="btnAgregarCarrito"]').prop('disabled', true);

        $.ajax({
            url: window.location.href,
            type: 'POST',
            dataType: 'json',
            data: $formulario.serialize() + '&btnAgregarCarrito=1&ajax=1',
            success: function (respuesta) {
                actualizarContador(respuesta.cantidad);
                mostrarResultado(respuesta);
            },
            error: function () {
                window.location.reload();
            },
            complete: function () {
                $boton.prop('disabled', false);
            }
        });
    });

    function actualizarContador(cantidad) {
        var $enlace = $('.tienda-nav a[aria-label="Carrito"]');

        if (cantidad > 0 && !$enlace.find('.tienda-contador').length) {
            $enlace.append('<span class="tienda-contador"></span>');
        }
        $enlace.find('.tienda-contador').text(cantidad);
    }

    function mostrarResultado(respuesta) {
        var agregado = respuesta.tipo === 'success';
        var necesitaSesion = respuesta.tipo === 'info';

        Swal.fire({
            icon: respuesta.tipo === 'danger' ? 'error' : respuesta.tipo,
            text: respuesta.mensaje,
            showCancelButton: agregado || necesitaSesion,
            confirmButtonText: agregado ? 'Ver carrito' : (necesitaSesion ? 'Iniciar sesión' : 'Aceptar'),
            cancelButtonText: 'Seguir comprando'
        }).then(function (resultado) {
            if (resultado.isConfirmed && (agregado || necesitaSesion)) {
                window.location.href = respuesta.retorno;
            }
        });
    }
});
