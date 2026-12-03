import { useState } from 'react';
import ProductCard from './ProductCard.jsx';
import ProductModal from './ProductModal.jsx';

// Cuadrícula de productos. Al elegir uno se abre su ventana de detalle.
export default function ProductGrid({ lista }) {
  const [elegido, setElegido] = useState(null);

  return (
    <>
      <div className="cuadricula-productos">
        {lista.map((p) => (
          <ProductCard key={p.id} producto={p} onElegir={setElegido} />
        ))}
      </div>
      {elegido && <ProductModal producto={elegido} onCerrar={() => setElegido(null)} />}
    </>
  );
}
