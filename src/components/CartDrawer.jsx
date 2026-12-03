import { Link } from 'react-router-dom';
import Modal from './Modal.jsx';
import CantidadControl from './CantidadControl.jsx';
import Icon from './Icon.jsx';
import { useCarrito } from '../context/CartContext.jsx';
import { imagen } from '../utils/imagenes.js';
import { formatearPrecio } from '../utils/formato.js';
import { enlaceWhatsApp, mensajePedido } from '../utils/whatsapp.js';

export default function CartDrawer() {
  const { abierto, cerrar, lineas, total, cantidad, cambiarCantidad, quitar, vaciar } = useCarrito();

  if (!abierto) return null;

  return (
    <Modal titulo="Carrito de compras" onCerrar={cerrar} lateral>
      <div className="carrito">
        <h2 className="carrito__titulo">Tu carrito ({cantidad})</h2>

        {lineas.length === 0 ? (
          <div className="carrito__vacio">
            <p>Tu carrito está vacío.</p>
            <Link to="/catalogo" className="btn btn--principal" onClick={cerrar}>
              Ver el catálogo
            </Link>
          </div>
        ) : (
          <>
            <ul className="carrito__lista">
              {lineas.map((l) => (
                <li key={l.clave} className="linea">
                  <img src={imagen(l.producto.imagen)} alt="" className="linea__imagen" />
                  <div className="linea__info">
                    <p className="linea__nombre">{l.producto.nombre}</p>
                    <p className="linea__talla">Talla {l.talla}</p>
                    <div className="linea__fila">
                      <CantidadControl
                        valor={l.cantidad}
                        onCambiar={(n) => cambiarCantidad(l.clave, n)}
                        minimo={1}
                        etiqueta={l.producto.nombre}
                      />
                      <p className="linea__precio">{formatearPrecio(l.subtotal)}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="linea__quitar"
                    onClick={() => quitar(l.clave)}
                    aria-label={`Quitar ${l.producto.nombre}`}
                  >
                    <Icon nombre="basura" tamano={18} />
                  </button>
                </li>
              ))}
            </ul>

            <div className="carrito__pie">
              <div className="carrito__total">
                <span>Total</span>
                <strong>{formatearPrecio(total)}</strong>
              </div>
              <p className="carrito__nota">Envío sin costo. El pedido se confirma por WhatsApp.</p>
              <a
                className="btn btn--whatsapp"
                href={enlaceWhatsApp(mensajePedido(lineas, total))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon nombre="chat" tamano={20} />
                Pedir por WhatsApp
              </a>
              <button type="button" className="btn-texto" onClick={vaciar}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
