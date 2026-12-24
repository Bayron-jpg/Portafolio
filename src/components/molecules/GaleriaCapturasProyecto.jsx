import { useState } from 'react'

export function GaleriaCapturasProyecto({
  titulo,
  capturaPrincipal,
  capturasAdicionales = [],
}) {
  const [indiceActual, setIndiceActual] = useState(0)
  const capturasVisibles = capturasAdicionales
  const totalCapturas = capturasVisibles.length
  const capturaActual = capturasVisibles[indiceActual]
  const tarjetasCarrusel =
    totalCapturas > 2
      ? [
          {
            captura:
              capturasVisibles[
                (indiceActual - 1 + totalCapturas) % totalCapturas
              ],
            posicion: 'anterior',
          },
          { captura: capturaActual, posicion: 'actual' },
          {
            captura: capturasVisibles[(indiceActual + 1) % totalCapturas],
            posicion: 'siguiente',
          },
        ]
      : totalCapturas === 2
        ? [
            { captura: capturaActual, posicion: 'actual' },
            {
              captura: capturasVisibles[(indiceActual + 1) % totalCapturas],
              posicion: 'siguiente',
            },
          ]
        : [{ captura: capturaActual, posicion: 'actual' }]

  function moverCarrusel(direccion) {
    setIndiceActual(
      (indice) => (indice + direccion + totalCapturas) % totalCapturas,
    )
  }

  return (
    <>
      <figure className="detalle-proyecto__captura-principal">
        {capturaPrincipal ? (
          <img
            src={capturaPrincipal}
            alt={`Captura principal de ${titulo}`}
          />
        ) : (
          <div className="detalle-proyecto__captura-vacia">
            Captura principal pendiente
          </div>
        )}
      </figure>

      <section
        className="detalle-proyecto__adicionales"
        aria-labelledby="capturas-adicionales-titulo"
      >
        <h2 id="capturas-adicionales-titulo">Capturas adicionales</h2>
        {totalCapturas > 0 ? (
          <>
            <div
              id="galeria-capturas"
              className="capturas-carrusel"
              role="region"
              aria-roledescription="carrusel"
              aria-label={`Capturas adicionales de ${titulo}`}
            >
              <div className="capturas-carrusel__escenario">
                {tarjetasCarrusel.map(({ captura, posicion }) => (
                  <button
                    key={captura.titulo}
                    type="button"
                    className={`capturas-carrusel__tarjeta capturas-carrusel__tarjeta--${posicion}`}
                    onClick={() =>
                      setIndiceActual(capturasVisibles.indexOf(captura))
                    }
                    aria-label={`Mostrar captura: ${captura.titulo}`}
                    aria-pressed={posicion === 'actual'}
                  >
                    <img
                      src={captura.imagen}
                      alt={posicion === 'actual' ? captura.titulo : ''}
                    />
                    {posicion === 'actual' && (
                      <span className="capturas-carrusel__leyenda">
                        <span>
                          {captura.grupo || 'Capturas adicionales'}
                        </span>
                        <strong>{captura.titulo}</strong>
                      </span>
                    )}
                  </button>
                ))}
                {totalCapturas > 1 && (
                  <>
                    <button
                      type="button"
                      className="capturas-carrusel__control capturas-carrusel__control--anterior"
                      onClick={() => moverCarrusel(-1)}
                      aria-label="Captura anterior"
                    >
                      ‹
                    </button>
                    <button
                      type="button"
                      className="capturas-carrusel__control capturas-carrusel__control--siguiente"
                      onClick={() => moverCarrusel(1)}
                      aria-label="Captura siguiente"
                    >
                      ›
                    </button>
                  </>
                )}
              </div>
              <p className="capturas-carrusel__contador">
                {indiceActual + 1} / {totalCapturas}
              </p>
            </div>
          </>
        ) : (
          <p className="detalle-proyecto__sin-capturas">
            Aún no hay capturas adicionales para este proyecto.
          </p>
        )}
      </section>
    </>
  )
}
