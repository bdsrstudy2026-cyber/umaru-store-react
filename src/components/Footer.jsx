import { Link } from 'react-router-dom';
import { NAVEGACION, TIENDA } from '../data/tienda.js';
import { imagen } from '../utils/imagenes.js';
import { enlaceWhatsApp } from '../utils/whatsapp.js';

export default function Footer() {
  return (
    <footer className="pie">
      <div className="pie__interior">
        <div className="pie__marca">
          <img src={imagen('umaru.png')} alt="" width="56" height="50" />
          <p>Ropa aesthetic y oversize para que tengas un estilo único. Envío sin costo.</p>
        </div>

        <nav aria-label="Pie de página">
          <h2 className="pie__titulo">Explora</h2>
          <ul>
            {NAVEGACION.map((item) => (
              <li key={item.ruta}>
                <Link to={item.ruta}>{item.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="pie__titulo">Síguenos</h2>
          <ul className="pie__redes">
            <li>
              <a href={TIENDA.instagram} target="_blank" rel="noopener noreferrer">
                <img src={imagen('instagram.png')} alt="" width="22" height="22" />
                Instagram
              </a>
            </li>
            <li>
              <a href={TIENDA.facebook} target="_blank" rel="noopener noreferrer">
                <img src={imagen('facebook.png')} alt="" width="22" height="22" />
                Facebook
              </a>
            </li>
            <li>
              <a href={enlaceWhatsApp('Hola, quiero más información.')} target="_blank" rel="noopener noreferrer">
                <img src={imagen('whatsapp.png')} alt="" width="22" height="22" />
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="pie__copy">
        &copy; {TIENDA.anio} {TIENDA.nombre}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
