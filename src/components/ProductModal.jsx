import { useState } from 'react';
import Modal from './Modal.jsx';
import CantidadControl from './CantidadControl.jsx';
import { useCarrito } from '../context/CartContext.jsx';
import { tallasDe, TIPOS } from '../data/productos.js';
import { imagen } from '../utils/imagenes.js';
import { formatearPrecio } from '../utils/formato.js';

export default function ProductModal({ producto, onCerrar }) {
  const { agregar, abrir } = useCarrito();
  const [talla, setTalla] = useState('');
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState(false);

  function alAgregar() {
    if (!talla) {
      setError(true);
      return;
    }
    agregar(producto.id, talla, cantidad);
    onCerrar();
    abrir();
  }

  return (
    <Modal titulo={producto.nombre} onCerrar={onCerrar}>
      <div className="detalle">
        <img className="detalle__imagen" src={imagen(producto.imagen)} alt={producto.nombre} />
        <div className="detalle__info">
          <p className="producto__tipo">{TIPOS[producto.tipo]}</p>
          <h2 className="detalle__titulo">{producto.nombre}</h2>
          <p className="detalle__precio">{formatearPrecio(producto.precio)}</p>
          <p className="detalle__texto">{producto.descripcion}</p>
          <p className="detalle__envio">Envío sin costo</p>

          <fieldset className="tallas">
            <legend>Talla</legend>
            <div className="tallas__lista">
              {tallasDe(producto).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={talla === t ? 'talla talla--activa' : 'talla'}
                  aria-pressed={talla === t}
                  onClick={() => {
                    setTalla(t);
                    setError(false);
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
            {error && (
              <p className="error-texto" role="alert">
                Elige una talla para continuar.
              </p>
            )}
          </fieldset>

          <div className="detalle__acciones">
            <CantidadControl valor={cantidad} onCambiar={setCantidad} etiqueta={producto.nombre} />
            <button type="button" className="btn btn--principal" onClick={alAgregar}>
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
