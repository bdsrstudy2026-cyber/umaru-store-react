import { useEffect } from 'react';

// Cambia el título de la pestaña según la página
export function usePageTitle(titulo) {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Umaru Store` : 'Umaru Store | Ropa aesthetic y oversize';
  }, [titulo]);
}
