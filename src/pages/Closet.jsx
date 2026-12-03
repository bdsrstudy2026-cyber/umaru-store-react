import { useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from '../components/Modal.jsx';
import { closet } from '../data/closet.js';
import { imagen } from '../utils/imagenes.js';
import { enlaceWhatsApp } from '../utils/whatsapp.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function Closet() {
  usePageTitle('Closet');
  const [elegida, setElegida] = useState(null);

  return (
    <div className="contenedor pagina">
      <header className="pagina__cabecera">
        <h1 className="titulo">Closet</h1>
        <p>
          Nuestra colección anterior: aún tenemos camisas, busos y productos anime disponibles. Toca una
          prenda para verla en grande y consultar disponibilidad.
        </p>
      </header>

      <div className="galeria">
        {closet.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className={`galeria__item galeria__item--${i + 1}`}
            onClick={() => setElegida(c)}
            aria-label={`Ver ${c.nombre}`}
          >
            <img src={imagen(c.imagen)} alt={c.nombre} loading="lazy" />
          </button>
        ))}
      </div>

      <p className="nota">
        ¿Buscas pantalones o buso patchwork? Mira el <Link to="/catalogo">catálogo completo</Link>.
      </p>

      {elegida && (
        <Modal titulo={elegida.nombre} onCerrar={() => setElegida(null)}>
          <div className="visor">
            <img src={imagen(elegida.imagen)} alt={elegida.nombre} />
            <div className="visor__info">
              <h2 className="detalle__titulo">{elegida.nombre}</h2>
              <p className="detalle__texto">Colección anterior. Escríbenos para confirmar tallas y disponibilidad.</p>
              <a
                className="btn btn--whatsapp"
                href={enlaceWhatsApp(`Hola, quiero consultar la disponibilidad de: ${elegida.nombre} (colección closet).`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
