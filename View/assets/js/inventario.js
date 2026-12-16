// Con esta ventana se crea o se edita un producto.
// Si ya existía, Guardar lo actualiza. Si no, lo crea.
$('#modalProducto form').on('submit', function () {
    var editando = $(this).find('[name="txtConsecutivo"]').val() !== '';
    $('#btnGuardarProducto').attr('name', editando ? 'btnActualizarProducto' : 'btnRegistrarProducto');
});

// Estado y Destacado solo aparecen cuando se está editando
document.getElementById('modalProducto').addEventListener('show.bs.modal', function (evento) {
    var editando = evento.relatedTarget && evento.relatedTarget.dataset.fill;
    $('#grupoEstado, #grupoDestacado').toggle(!!editando);
    $('#tituloProducto').text(editando ? 'Editar producto' : 'Nuevo producto');
});
