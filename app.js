const juego = document.querySelector('#juego');
const botonNuevo = document.querySelector('button');
const contadorPuntaje = document.querySelector('#puntaje');

let primeraTarjetaSeleccionada = null;
let puntaje = 0;

function iniciarJuego() {
    const valores = [
        '😹', '😹', '💀', '💀',
        '☠', '☠', '😎', '😎',
        '👻', '👻', '🤡', '🤡',
        '🌸', '🌸', '🎅🏻', '🎅🏻'
    ];

    valores.sort(() => Math.random() - 0.5);

    valores.forEach((valor) => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('tarjeta');
        tarjeta.dataset.valor = valor;

        tarjeta.addEventListener('click', function() {
            if (tarjeta.classList.contains('revelado') || primeraTarjetaSeleccionada === tarjeta) {
                return;
            }

            tarjeta.classList.add('revelado');
            tarjeta.textContent = valor;

            if (!primeraTarjetaSeleccionada) {
                primeraTarjetaSeleccionada = tarjeta;
            } else {
                if (primeraTarjetaSeleccionada.dataset.valor === tarjeta.dataset.valor) {
                    primeraTarjetaSeleccionada = null;
                    puntaje++;
                    contadorPuntaje.textContent = puntaje;
                } else {
                    const tarjetaTemporal = primeraTarjetaSeleccionada;
                    setTimeout(() => {
                        tarjetaTemporal.classList.remove('revelado');
                        tarjeta.classList.remove('revelado');
                        tarjetaTemporal.textContent = '';
                        tarjeta.textContent = '';
                        primeraTarjetaSeleccionada = null;
                    }, 700);
                }

                if (puntaje === 8) {
                    setTimeout(() => alert('¡Ganaste!'), 200);
                }
            }
        });
        juego.appendChild(tarjeta);
    });
}

botonNuevo.addEventListener('click', () => {
    juego.innerHTML = '';
    puntaje = 0;
    contadorPuntaje.textContent = puntaje;
    primeraTarjetaSeleccionada = null;
    iniciarJuego();
});

iniciarJuego();