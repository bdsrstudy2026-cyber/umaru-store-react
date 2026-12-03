import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';

const FOCALIZABLES =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Ventana modal accesible: se cierra con Escape o al hacer clic fuera,
// bloquea el scroll del fondo y mantiene el foco dentro mientras está abierta.
export default function Modal({ titulo, onCerrar, lateral = false, children }) {
  const ventana = useRef(null);

  useEffect(() => {
    const anterior = document.activeElement;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    ventana.current?.focus();

    return () => {
      document.body.style.overflow = overflowAnterior;
      if (anterior && anterior.focus) anterior.focus();
    };
  }, []);

  function alPulsarTecla(e) {
    if (e.key === 'Escape') {
      onCerrar();
      return;
    }
    if (e.key !== 'Tab') return;

    const elementos = ventana.current.querySelectorAll(FOCALIZABLES);
    if (elementos.length === 0) return;
    const primero = elementos[0];
    const ultimo = elementos[elementos.length - 1];

    if (e.shiftKey && document.activeElement === primero) {
      e.preventDefault();
      ultimo.focus();
    } else if (!e.shiftKey && document.activeElement === ultimo) {
      e.preventDefault();
      primero.focus();
    }
  }

  return createPortal(
    <div
      className="modal-fondo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div
        ref={ventana}
        className={lateral ? 'modal modal--lateral' : 'modal'}
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        tabIndex={-1}
        onKeyDown={alPulsarTecla}
      >
        <button type="button" className="modal__cerrar" onClick={onCerrar} aria-label="Cerrar">
          <Icon nombre="cerrar" />
        </button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
