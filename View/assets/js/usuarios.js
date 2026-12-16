// Con esta ventana se crea o se edita un usuario
document.getElementById('modalUsuario').addEventListener('show.bs.modal', function (evento) {
    var boton = evento.relatedTarget;
    // Primero se revisa si es nuevo, si se está editando o si es la cuenta propia
    var editando = !!(boton && boton.dataset.fill);
    var esCuentaPropia = editando && boton.dataset.propio === '1';
    var $contrasenna = $('#txtContrasenna');
    var ayudaContrasenna = 'Mínimo 8 caracteres, con letras y números.';

    $('#tituloUsuario').text(editando ? 'Editar usuario' : 'Nuevo usuario');
    // Nadie puede cambiarse su propio rol ni inactivarse
    $('#grupoEstadoUsuario').toggle(editando && !esCuentaPropia);
    $('#txtRol').prop('disabled', esCuentaPropia);
    $('#avisoPropio').toggle(esCuentaPropia);
    // Al crear se pide contraseña, al editar se puede dejar vacía
    $('#etiquetaContrasenna').text(editando ? 'Nueva contraseña (opcional)' : 'Contraseña inicial');
    $('#ayudaContrasenna').text(editando ? 'Déjela vacía para conservar la actual. ' + ayudaContrasenna : ayudaContrasenna);
    $contrasenna.prop('required', !editando);

    // Esto es para que la validación note ese cambio
    if ($contrasenna.data('rule-required') !== undefined) {
        $contrasenna.removeData('rule-required');
    }
    // Si es un usuario nuevo, la ventana sale en blanco
    if (!editando) {
        $('#modalUsuario form')[0].reset();
    }
});

// El rol se vuelve a habilitar para que se envíe al guardar
$('#modalUsuario form').on('submit', function () {
    $('#txtRol').prop('disabled', false);
});
