import { imagen } from '../utils/imagenes.js';
import { formatearPrecio } from '../utils/formato.js';
import { TIPOS } from '../data/productos.js';

export default function ProductCard({ producto, onElegir }) {
  return (
    <article className="producto">
      <button
        type="button"
        className="producto__imagen"
        onClick={() => onElegir(producto)}
        aria-label={`Ver ${producto.nombre}`}
      >
        <img src={imagen(producto.imagen)} alt={producto.nombre} loading="lazy" />
        {producto.etiqueta && <span className="producto__etiqueta">{producto.etiqueta}</span>}
      </button>
      <div className="producto__cuerpo">
        <p className="producto__tipo">{TIPOS[producto.tipo]}</p>
        <h3 className="producto__nombre">{producto.nombre}</h3>
        <p className="producto__precio">{formatearPrecio(producto.precio)}</p>
        <button type="button" className="btn btn--oscuro btn--chico" onClick={() => onElegir(producto)}>
          Elegir talla
        </button>
      </div>
    </article>
  );
}
