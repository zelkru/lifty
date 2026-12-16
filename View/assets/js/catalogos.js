// Esta misma ventana se usa para las categorías y para las marcas
document.getElementById('modalMaestro').addEventListener('show.bs.modal', function (evento) {
    var boton = evento.relatedTarget;
    // Según el botón que se haya tocado, se guarda una categoría o una marca
    $('#btnGuardarMaestro').attr('name', boton.dataset.boton);
    $('#tituloMaestro').text(boton.dataset.titulo);
    // El Estado solo aparece cuando se está editando
    $('#grupoEstadoMaestro').toggle(!!boton.dataset.fill);
});
