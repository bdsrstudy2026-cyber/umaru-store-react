import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle.js';

export default function NoEncontrada() {
  usePageTitle('Página no encontrada');

  return (
    <div className="contenedor pagina vacio">
      <h1 className="titulo">Página no encontrada</h1>
      <p>La página que buscas no existe o cambió de lugar.</p>
      <Link to="/" className="btn btn--principal">
        Volver al inicio
      </Link>
    </div>
  );
}
