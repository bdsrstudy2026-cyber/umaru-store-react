import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import { NAVEGACION } from '../data/tienda.js';
import { useCarrito } from '../context/CartContext.jsx';
import { imagen } from '../utils/imagenes.js';

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { cantidad, abrir } = useCarrito();
  const { pathname } = useLocation();

  // Al cambiar de página se cierra el menú móvil
  useEffect(() => {
    setMenuAbierto(false);
  }, [pathname]);

  // Escape cierra el menú móvil
  useEffect(() => {
    if (!menuAbierto) return undefined;
    const alTeclear = (e) => {
      if (e.key === 'Escape') setMenuAbierto(false);
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, [menuAbierto]);

  return (
    <header className="cabecera">
      <div className="cabecera__interior">
        <Link to="/" className="logo" aria-label="Umaru Store, ir al inicio">
          <img src={imagen('umaru.png')} alt="" width="48" height="43" />
          <span className="logo__texto">UMARU STORE</span>
        </Link>

        <nav
          id="menu-principal"
          className={menuAbierto ? 'menu menu--abierto' : 'menu'}
          aria-label="Principal"
        >
          {NAVEGACION.map((item) => (
            <NavLink key={item.ruta} to={item.ruta} end={item.exacto} className="menu__enlace">
              {item.texto}
            </NavLink>
          ))}
        </nav>

        <div className="cabecera__acciones">
          <button type="button" className="boton-icono" onClick={abrir} aria-label={`Abrir carrito, ${cantidad} productos`}>
            <Icon nombre="carrito" />
            {cantidad > 0 && <span className="insignia">{cantidad}</span>}
          </button>
          <button
            type="button"
            className="boton-icono boton-icono--menu"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-expanded={menuAbierto}
            aria-controls="menu-principal"
            aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          >
            <Icon nombre={menuAbierto ? 'cerrar' : 'menu'} />
          </button>
        </div>
      </div>
    </header>
  );
}
