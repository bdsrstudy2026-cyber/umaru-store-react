import { TIENDA } from '../data/tienda.js';
import { formatearPrecio } from './formato.js';

export function enlaceWhatsApp(texto) {
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(texto)}`;
}

// Arma el mensaje del pedido con las líneas del carrito
export function mensajePedido(lineas, total) {
  const detalle = lineas
    .map(
      (l) =>
        `- ${l.cantidad} x ${l.producto.nombre} (talla ${l.talla}): ${formatearPrecio(l.subtotal)}`,
    )
    .join('\n');
  return `Hola ${TIENDA.nombre}, quiero hacer este pedido:\n\n${detalle}\n\nTotal: ${formatearPrecio(total)}\nEnvío sin costo.\n\n¿Me ayudan a confirmarlo?`;
}
