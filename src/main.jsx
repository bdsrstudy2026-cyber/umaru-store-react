import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { CartProvider } from './context/CartContext.jsx';
import './styles/base.css';
import './styles/layout.css';
import './styles/componentes.css';
import './styles/paginas.css';

// HashRouter: funciona en cualquier hosting estático sin configurar redirecciones
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <CartProvider>
        <App />
      </CartProvider>
    </HashRouter>
  </StrictMode>,
);
