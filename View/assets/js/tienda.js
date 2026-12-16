// Aquí están los efectos de la tienda
$(function () {
    // Con la clase "js" el CSS sabe que puede usar las animaciones
    $('html').addClass('js');
    // Hay personas que desactivan las animaciones en su equipo
    var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var $ventana = $(window);

    // Deja un número entre 0 y 1, se usa en la animación de abajo
    function limitarEntreCeroYUno(valor) {
        return Math.min(1, Math.max(0, valor));
    }

    // Al bajar en la página cambia el estilo del menú de arriba
    function marcarScroll() {
        $('.tienda-nav').toggleClass('scrolled', $ventana.scrollTop() > 8);
    }

    $ventana.on('scroll', marcarScroll);
    marcarScroll();

    // Si las animaciones están desactivadas, todo sale fijo
    if (sinMovimiento) {
        $('.rv').addClass('vis');
        $('.revela-stage').css({ '--p': 1, '--t': 1, '--u': 1 });
        return;
    }

    // Este es el cintillo que se mueve en el inicio
    var $pista = $('#cintaPista');
    if ($pista.length) {
        var posicion = 0;
        var scrollAnterior = $ventana.scrollTop();
        var impulso = 0;

        // Se repite todo el tiempo para que el cintillo avance, y al hacer scroll va más rápido
        (function moverCinta() {
            var scrollActual = $ventana.scrollTop();
            impulso = impulso * 0.92 + Math.abs(scrollActual - scrollAnterior) * 0.35;
            scrollAnterior = scrollActual;
            posicion += 0.9 + impulso;

            // Como el texto está repetido, a la mitad vuelve a empezar y no se nota
            var mitadDeLaPista = $pista[0].scrollWidth / 2;
            if (posicion >= mitadDeLaPista) {
                posicion -= mitadDeLaPista;
            }

            $pista[0].style.transform = 'translateX(' + (-posicion).toFixed(1) + 'px)';
            window.requestAnimationFrame(moverCinta);
        })();
    }

    // Las tarjetas de productos se inclinan hacia donde esté el mouse
    $(document).on('mousemove', '.pcard', function (evento) {
        var caja = this.getBoundingClientRect();
        var desplazamientoX = (evento.clientX - caja.left) / caja.width - 0.5;
        var desplazamientoY = (evento.clientY - caja.top) / caja.height - 0.5;
        this.style.setProperty('--rx', (-desplazamientoY * 6).toFixed(2) + 'deg');
        this.style.setProperty('--ry', (desplazamientoX * 6).toFixed(2) + 'deg');
    }).on('mouseleave', '.pcard', function () {
        // Al quitar el mouse la tarjeta se endereza
        this.style.setProperty('--rx', '0deg');
        this.style.setProperty('--ry', '0deg');
    });

    var $elementosPorRevelar = $('.rv');

    // Con esto los elementos van apareciendo suavemente al bajar
    function revelarVisibles() {
        var limiteVisible = $ventana.scrollTop() + $ventana.height() * 0.92;

        $elementosPorRevelar.not('.vis').each(function (indice) {
            if ($(this).offset().top < limiteVisible) {
                var $elemento = $(this);
                setTimeout(function () { $elemento.addClass('vis'); }, (indice % 5) * 70);
            }
        });
    }

    $ventana.on('scroll resize', revelarVisibles);
    revelarVisibles();

    // Esta es la sección "Deja de adivinar", que se anima al bajar
    var $seccionRevela = $('#revela');
    if ($seccionRevela.length) {
        var escena = $seccionRevela.find('.revela-stage')[0];

        // Calcula cuánto se ha bajado y le pasa ese dato al CSS
        var actualizarRevela = function () {
            var altoVentana = $ventana.height();
            var distanciaArriba = $seccionRevela[0].getBoundingClientRect().top;
            var progreso = limitarEntreCeroYUno((altoVentana * 0.95 - distanciaArriba) / (altoVentana * 0.7));

            escena.style.setProperty('--p', progreso.toFixed(4));
            escena.style.setProperty('--t', limitarEntreCeroYUno((progreso - 0.2) / 0.45).toFixed(4));
            escena.style.setProperty('--u', limitarEntreCeroYUno((progreso - 0.5) / 0.3).toFixed(4));
        };

        $ventana.on('scroll resize', actualizarRevela);
        actualizarRevela();
    }
});
