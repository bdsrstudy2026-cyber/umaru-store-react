import { useMemo, useState } from 'react';
import Icon from '../components/Icon.jsx';
import { useCarrito } from '../context/CartContext.jsx';
import { productos, obtenerProducto, tallasDe, PIEZAS_OUTFIT } from '../data/productos.js';
import { imagen } from '../utils/imagenes.js';
import { formatearPrecio } from '../utils/formato.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const VACIO = { arriba: '', abajo: '', calzado: '' };

// Talla inicial: M para ropa y 40 para calzado
function tallaPorDefecto(producto) {
  return producto.tipo === 'calzado' ? '40' : 'M';
}

export default function ArmaOutfit() {
  usePageTitle('Armá tu outfit');
  const { agregar, abrir } = useCarrito();
  const [seleccion, setSeleccion] = useState(VACIO);
  const [tallas, setTallas] = useState({});
  const [agregado, setAgregado] = useState(false);

  const opciones = useMemo(
    () =>
      PIEZAS_OUTFIT.map((grupo) => ({
        ...grupo,
        productos: productos.filter((p) => grupo.tipos.includes(p.tipo)),
      })),
    [],
  );

  const piezas = PIEZAS_OUTFIT.map((g) => ({ grupo: g, producto: obtenerProducto(seleccion[g.clave]) })).filter(
    (x) => x.producto,
  );
  const total = piezas.reduce((suma, x) => suma + x.producto.precio, 0);

  function elegir(clave, producto) {
    setAgregado(false);
    setSeleccion((s) => ({ ...s, [clave]: s[clave] === producto.id ? '' : producto.id }));
    setTallas((t) => (t[producto.id] ? t : { ...t, [producto.id]: tallaPorDefecto(producto) }));
  }

  function sorprender() {
    setAgregado(false);
    const nueva = {};
    const nuevasTallas = {};
    opciones.forEach((g) => {
      const p = g.productos[Math.floor(Math.random() * g.productos.length)];
      nueva[g.clave] = p.id;
      nuevasTallas[p.id] = tallaPorDefecto(p);
    });
    setSeleccion(nueva);
    setTallas((t) => ({ ...nuevasTallas, ...t }));
  }

  function agregarOutfit() {
    piezas.forEach(({ producto }) => agregar(producto.id, tallas[producto.id] || tallaPorDefecto(producto)));
    setAgregado(true);
    abrir();
  }

  return (
    <div className="contenedor pagina">
      <header className="pagina__cabecera">
        <h1 className="titulo">Armá tu outfit</h1>
        <p>Elige una prenda de arriba, una de abajo y tus zapatillas. Mira el total y súmalo todo al carrito.</p>
      </header>

      <div className="outfit">
        <div className="outfit__opciones">
          {opciones.map((grupo) => (
            <section key={grupo.clave} aria-labelledby={`grupo-${grupo.clave}`}>
              <h2 id={`grupo-${grupo.clave}`} className="outfit__grupo">
                {grupo.titulo}
              </h2>
              <div className="outfit__lista">
                {grupo.productos.map((p) => {
                  const activo = seleccion[grupo.clave] === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={activo ? 'opcion opcion--activa' : 'opcion'}
                      aria-pressed={activo}
                      onClick={() => elegir(grupo.clave, p)}
                    >
                      <img src={imagen(p.imagen)} alt="" loading="lazy" />
                      <span className="opcion__nombre">{p.nombre}</span>
                      <span className="opcion__precio">{formatearPrecio(p.precio)}</span>
                      {activo && (
                        <span className="opcion__check">
                          <Icon nombre="check" tamano={16} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="resumen" aria-label="Tu outfit">
          <h2 className="resumen__titulo">Tu outfit</h2>

          {piezas.length === 0 ? (
            <p className="resumen__vacio">Aún no has elegido prendas. Toca una opción o prueba con “Sorpréndeme”.</p>
          ) : (
            <ul className="resumen__lista">
              {piezas.map(({ grupo, producto }) => (
                <li key={grupo.clave} className="pieza">
                  <img src={imagen(producto.imagen)} alt="" />
                  <div className="pieza__info">
                    <p className="pieza__grupo">{grupo.titulo}</p>
                    <p className="pieza__nombre">{producto.nombre}</p>
                    <div className="pieza__fila">
                      <label className="oculto-visual" htmlFor={`talla-${producto.id}`}>
                        Talla de {producto.nombre}
                      </label>
                      <select
                        id={`talla-${producto.id}`}
                        value={tallas[producto.id] || tallaPorDefecto(producto)}
                        onChange={(e) => setTallas((t) => ({ ...t, [producto.id]: e.target.value }))}
                      >
                        {tallasDe(producto).map((t) => (
                          <option key={t} value={t}>
                            Talla {t}
                          </option>
                        ))}
                      </select>
                      <span className="pieza__precio">{formatearPrecio(producto.precio)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="resumen__total">
            <span>Total del outfit</span>
            <strong>{formatearPrecio(total)}</strong>
          </div>

          <button type="button" className="btn btn--principal btn--ancho" onClick={agregarOutfit} disabled={piezas.length === 0}>
            Agregar outfit al carrito
          </button>
          {agregado && (
            <p className="resumen__ok" role="status">
              Outfit agregado al carrito.
            </p>
          )}
          <div className="resumen__extras">
            <button type="button" className="btn-texto" onClick={sorprender}>
              <Icon nombre="dado" tamano={16} /> Sorpréndeme
            </button>
            <button
              type="button"
              className="btn-texto"
              onClick={() => {
                setSeleccion(VACIO);
                setAgregado(false);
              }}
              disabled={piezas.length === 0}
            >
              Limpiar
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
