import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { imagen } from '../utils/imagenes.js';

// Carrusel simple: avanza solo cada 5 segundos, se detiene al pasar el mouse
// o si la persona prefiere menos animaciones.
export default function Carousel({ diapositivas, intervalo = 5000 }) {
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = diapositivas.length;

  useEffect(() => {
    const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (pausado || menosMovimiento) return undefined;
    const id = setInterval(() => setActual((i) => (i + 1) % total), intervalo);
    return () => clearInterval(id);
  }, [pausado, total, intervalo]);

  const ir = (n) => setActual((n + total) % total);

  return (
    <div
      className="carrusel"
      role="region"
      aria-roledescription="carrusel"
      aria-label="Inspiración"
      onMouseEnter={() => setPausado(true)}
      onMouseLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={() => setPausado(false)}
    >
      <div className="carrusel__pistas">
        {diapositivas.map((d, i) => (
          <img
            key={d.imagen}
            src={imagen(d.imagen)}
            alt={d.alt}
            className={i === actual ? 'carrusel__imagen carrusel__imagen--activa' : 'carrusel__imagen'}
            aria-hidden={i !== actual}
            loading={i === 0 ? 'eager' : 'lazy'}
          />
        ))}
      </div>

      <button type="button" className="carrusel__flecha carrusel__flecha--izq" onClick={() => ir(actual - 1)} aria-label="Imagen anterior">
        <Icon nombre="izquierda" />
      </button>
      <button type="button" className="carrusel__flecha carrusel__flecha--der" onClick={() => ir(actual + 1)} aria-label="Imagen siguiente">
        <Icon nombre="derecha" />
      </button>

      <div className="carrusel__puntos">
        {diapositivas.map((d, i) => (
          <button
            key={d.imagen}
            type="button"
            className={i === actual ? 'punto punto--activo' : 'punto'}
            onClick={() => ir(i)}
            aria-label={`Ir a la imagen ${i + 1}`}
            aria-current={i === actual}
          />
        ))}
      </div>
    </div>
  );
}
