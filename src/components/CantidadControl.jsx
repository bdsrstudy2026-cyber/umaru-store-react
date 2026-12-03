import Icon from './Icon.jsx';
import { MAX_POR_LINEA } from '../context/cartReducer.js';

export default function CantidadControl({ valor, onCambiar, minimo = 1, etiqueta = '' }) {
  return (
    <div className="cantidad" role="group" aria-label={`Cantidad ${etiqueta}`.trim()}>
      <button
        type="button"
        onClick={() => onCambiar(valor - 1)}
        disabled={valor <= minimo}
        aria-label="Quitar una unidad"
      >
        <Icon nombre="menos" tamano={16} />
      </button>
      <span aria-live="polite">{valor}</span>
      <button
        type="button"
        onClick={() => onCambiar(valor + 1)}
        disabled={valor >= MAX_POR_LINEA}
        aria-label="Agregar una unidad"
      >
        <Icon nombre="mas" tamano={16} />
      </button>
    </div>
  );
}
