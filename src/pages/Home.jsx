import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Carousel from '../components/Carousel.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import { productos } from '../data/productos.js';
import { inspiracion } from '../data/closet.js';
import { imagen } from '../utils/imagenes.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const destacados = productos.filter((p) => p.destacado).slice(0, 4);

const beneficios = [
  { icono: 'envio', titulo: 'Envío sin costo', texto: 'Recibe tus prendas sin pagar domicilio.' },
  { icono: 'etiqueta', titulo: 'Promociones', texto: 'Productos con descuento y combos de temporada.' },
  { icono: 'chat', titulo: 'Pide por WhatsApp', texto: 'Arma tu carrito y confirma tu pedido directo con nosotros.' },
];

const categorias = [
  { clave: 'mujer', titulo: 'Mujer', imagen: 'genero2.jpg', alt: 'Outfit aesthetic para mujer' },
  { clave: 'hombre', titulo: 'Hombre', imagen: 'genero1.jpg', alt: 'Outfit aesthetic para hombre' },
  { clave: 'kids', titulo: 'Kids', imagen: 'kids.jpg', alt: 'Outfit aesthetic para niños' },
];

export default function Home() {
  usePageTitle('');

  return (
    <>
      <section className="hero">
        <div className="hero__interior">
          <div className="hero__texto">
            <p className="sobretitulo">Colección aesthetic</p>
            <h1 className="hero__titulo">Ropa aesthetic y oversize para tu estilo</h1>
            <p className="hero__descripcion">
              Busos, chaquetas, pantalones y zapatillas para mujer y hombre. Elige tu talla, arma tu carrito
              y pide por WhatsApp sin costo de envío.
            </p>
            <div className="hero__botones">
              <Link to="/catalogo" className="btn btn--principal">
                Ver catálogo
                <Icon nombre="flecha" tamano={18} />
              </Link>
              <Link to="/outfit" className="btn btn--borde">
                Armá tu outfit
              </Link>
            </div>
          </div>

          <div className="hero__imagenes" aria-hidden="true">
            <img className="hero__foto hero__foto--grande" src={imagen('outfit-mujer.jpg')} alt="" />
            <img className="hero__foto hero__foto--a" src={imagen('buso-hombre.jpg')} alt="" />
            <img className="hero__foto hero__foto--b" src={imagen('beisbolera-hombre.jpg')} alt="" />
          </div>
        </div>
      </section>

      <section className="beneficios" aria-label="Beneficios">
        <ul className="beneficios__lista">
          {beneficios.map((b) => (
            <li key={b.titulo} className="beneficio">
              <span className="beneficio__icono">
                <Icon nombre={b.icono} tamano={26} />
              </span>
              <div>
                <h2 className="beneficio__titulo">{b.titulo}</h2>
                <p>{b.texto}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="seccion">
        <div className="contenedor">
          <header className="seccion__cabecera">
            <h2 className="titulo">Compra por género</h2>
            <p>Encuentra las prendas para mujer y hombre. Muy pronto, también para los más pequeños.</p>
          </header>
          <div className="categorias">
            {categorias.map((c) =>
              c.clave === 'kids' ? (
                <div key={c.clave} className="categoria categoria--pronto">
                  <img src={imagen(c.imagen)} alt={c.alt} loading="lazy" />
                  <span className="categoria__nombre">{c.titulo}</span>
                  <span className="categoria__pronto">Próximamente</span>
                </div>
              ) : (
                <Link key={c.clave} to={`/catalogo?genero=${c.clave}`} className="categoria">
                  <img src={imagen(c.imagen)} alt={c.alt} loading="lazy" />
                  <span className="categoria__nombre">{c.titulo}</span>
                </Link>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="seccion seccion--gris">
        <div className="contenedor">
          <header className="seccion__cabecera">
            <h2 className="titulo">Los favoritos</h2>
            <p>Las prendas que más se piden en Umaru Store.</p>
          </header>
          <ProductGrid lista={destacados} />
          <div className="seccion__pie">
            <Link to="/catalogo" className="btn btn--borde-oscuro">
              Ver todo el catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor contenedor--medio">
          <header className="seccion__cabecera">
            <h2 className="titulo">Inspiración</h2>
            <p>Ideas de looks y paletas para que armes tu estilo.</p>
          </header>
          <Carousel diapositivas={inspiracion} />
        </div>
      </section>

      <section className="seccion seccion--gris">
        <div className="contenedor promos">
          <article className="promo">
            <img src={imagen('armalo.jpg')} alt="Tres outfits armados con camisetas estampadas, jeans y zapatillas" loading="lazy" />
            <div className="promo__texto">
              <h2 className="titulo titulo--izq">Armá tu outfit</h2>
              <p>Combina busos, pantalones y zapatillas, mira el total y súmalo al carrito de un solo clic.</p>
              <Link to="/outfit" className="btn btn--principal">
                Armar mi outfit
              </Link>
            </div>
          </article>
          <article className="promo">
            <img src={imagen('closetaeste.jpg')} alt="Closet abierto con ropa en tonos neutros, bolsos y zapatos" loading="lazy" />
            <div className="promo__texto">
              <h2 className="titulo titulo--izq">Closet</h2>
              <p>Nuestra colección anterior: aún tenemos camisas, busos y productos anime disponibles.</p>
              <Link to="/closet" className="btn btn--principal">
                Ver el closet
              </Link>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
