// Aquí están las validaciones de los formularios
$(function () {

    // Se ponen en español los mensajes de error
    $.extend($.validator.messages, {
        required: 'Este campo es obligatorio.',
        email: 'Ingrese un correo electrónico válido.',
        number: 'Ingrese un número válido.',
        digits: 'Solo se permiten números.',
        url: 'Ingrese una dirección web válida (https://...).',
        equalTo: 'Los valores no coinciden.',
        maxlength: $.validator.format('Máximo {0} caracteres.'),
        minlength: $.validator.format('Ingrese al menos {0} caracteres.'),
        min: $.validator.format('Ingrese un valor mayor o igual a {0}.'),
        max: $.validator.format('Ingrese un valor menor o igual a {0}.')
    });

    // El teléfono lleva 8 números
    $.validator.addMethod('telefono', function (value, element) {
        return this.optional(element) || /^[0-9]{8}$/.test(value);
    }, 'El teléfono debe tener 8 dígitos.');

    // La contraseña pide mínimo 8 caracteres, con letras y números
    $.validator.addMethod('contrasenna', function (value, element) {
        return this.optional(element) || (value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value));
    }, 'Mínimo 8 caracteres, con letras y números.');

    // El vencimiento de la tarjeta se escribe como MM/AA
    $.validator.addMethod('vencimiento', function (value, element) {
        return this.optional(element) || /^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(value);
    }, 'Use el formato MM/AA.');

    // Revisa que la tarjeta no esté vencida
    $.validator.addMethod('vigente', function (value, element) {
        var partes = value.split('/');
        var hoy = new Date();
        var finDeMes = new Date(2000 + parseInt(partes[1], 10), parseInt(partes[0], 10), 1);
        return this.optional(element) || partes.length !== 2 || finDeMes > hoy;
    }, 'La tarjeta está vencida.');

    // El número de tarjeta lleva entre 13 y 19 números
    $.validator.addMethod('tarjeta', function (value, element) {
        return this.optional(element) || /^[0-9]{13,19}$/.test(value.replace(/\s+/g, ''));
    }, 'El número de tarjeta debe tener entre 13 y 19 dígitos.');

    // Cuando hay un error, el campo se marca en rojo y el mensaje sale debajo
    $.validator.setDefaults({
        errorElement: 'div',
        errorClass: 'invalid-feedback d-block',
        highlight: function (element) { $(element).addClass('is-invalid'); },
        unhighlight: function (element) { $(element).removeClass('is-invalid'); },
        errorPlacement: function (error, element) {
            var grupo = element.closest('.input-group');
            error.insertAfter(grupo.length ? grupo : element);
        }
    });

    // Se validan todos los formularios que tengan la clase "validar"
    $('form.validar').each(function () {
        $(this).validate();
    });
});
