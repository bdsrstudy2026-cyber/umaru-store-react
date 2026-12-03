import { useState } from 'react';
import { TIENDA } from '../data/tienda.js';
import { imagen } from '../utils/imagenes.js';
import { enlaceWhatsApp } from '../utils/whatsapp.js';
import { usePageTitle } from '../hooks/usePageTitle.js';

const TEMAS = ['Hacer un pedido', 'Consultar disponibilidad', 'Tallas y medidas', 'Otro tema'];

function validar(valores) {
  const errores = {};
  if (valores.nombre.trim().length < 2) errores.nombre = 'Escribe tu nombre (mínimo 2 letras).';
  if (valores.mensaje.trim().length < 10) errores.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).';
  return errores;
}

export default function Contacto() {
  usePageTitle('Contáctanos');
  const [valores, setValores] = useState({ nombre: '', tema: TEMAS[0], mensaje: '' });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  function alCambiar(e) {
    const { name, value } = e.target;
    setValores((v) => ({ ...v, [name]: value }));
    setEnviado(false);
    if (errores[name]) setErrores((er) => ({ ...er, [name]: undefined }));
  }

  function alEnviar(e) {
    e.preventDefault();
    const nuevos = validar(valores);
    setErrores(nuevos);
    if (Object.keys(nuevos).length > 0) return;

    const texto = `Hola ${TIENDA.nombre}, soy ${valores.nombre.trim()}.\nTema: ${valores.tema}\n\n${valores.mensaje.trim()}`;
    window.open(enlaceWhatsApp(texto), '_blank', 'noopener,noreferrer');
    setEnviado(true);
  }

  return (
    <div className="contenedor pagina">
      <header className="pagina__cabecera">
        <h1 className="titulo">Contáctanos</h1>
        <p>Escríbenos y te ayudamos a encontrar la prenda perfecta. Tu mensaje se envía por WhatsApp.</p>
      </header>

      <div className="contacto">
        <form className="formulario" onSubmit={alEnviar} noValidate>
          <div className="campo">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              value={valores.nombre}
              onChange={alCambiar}
              aria-invalid={Boolean(errores.nombre)}
              aria-describedby={errores.nombre ? 'error-nombre' : undefined}
            />
            {errores.nombre && (
              <p id="error-nombre" className="error-texto">
                {errores.nombre}
              </p>
            )}
          </div>

          <div className="campo">
            <label htmlFor="tema">Tema</label>
            <select id="tema" name="tema" value={valores.tema} onChange={alCambiar}>
              {TEMAS.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="campo">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="5"
              value={valores.mensaje}
              onChange={alCambiar}
              aria-invalid={Boolean(errores.mensaje)}
              aria-describedby={errores.mensaje ? 'error-mensaje' : undefined}
            />
            {errores.mensaje && (
              <p id="error-mensaje" className="error-texto">
                {errores.mensaje}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn--whatsapp">
            Enviar por WhatsApp
          </button>
          {enviado && (
            <p className="resumen__ok" role="status">
              Abrimos WhatsApp con tu mensaje. ¡Gracias por escribirnos!
            </p>
          )}
        </form>

        <div className="redes-contacto">
          <h2 className="redes-contacto__titulo">También en redes</h2>
          <a className="red" href={TIENDA.instagram} target="_blank" rel="noopener noreferrer">
            <img src={imagen('instagram.png')} alt="" width="48" height="48" />
            Instagram
          </a>
          <a className="red" href={TIENDA.facebook} target="_blank" rel="noopener noreferrer">
            <img src={imagen('facebook.png')} alt="" width="48" height="48" />
            Facebook
          </a>
          <a className="red" href={enlaceWhatsApp('Hola, quiero más información.')} target="_blank" rel="noopener noreferrer">
            <img src={imagen('whatsapp.png')} alt="" width="48" height="48" />
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
