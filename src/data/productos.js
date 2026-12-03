// Catálogo de productos.
// IMPORTANTE: los precios son de ejemplo (en pesos colombianos). Cámbialos por los reales.

export const TALLAS_ROPA = ['S', 'M', 'L', 'XL'];
export const TALLAS_CALZADO = ['37', '38', '39', '40', '41', '42'];

export const TIPOS = {
  buso: 'Busos',
  chaqueta: 'Chaquetas',
  pantalon: 'Pantalones',
  calzado: 'Calzado',
  outfit: 'Outfits completos',
};

export const GENEROS = {
  mujer: 'Mujer',
  hombre: 'Hombre',
};

export const productos = [
  {
    id: 'militar-coreano',
    nombre: 'Pantalón militar coreano',
    descripcion: 'Facha aesthetic estilo militar coreano, para combinar con botas black rino.',
    precio: 129900,
    genero: 'hombre',
    tipo: 'pantalon',
    imagen: 'pantalon-hombre.jpg',
    destacado: true,
  },
  {
    id: 'buso-patchwork',
    nombre: 'Buso patchwork',
    descripcion: 'Buso casual de poliéster con patrón patchwork, ideal para otoño e invierno. Marca Birghwater.',
    precio: 119900,
    genero: 'hombre',
    tipo: 'buso',
    imagen: 'buso.jpg',
    etiqueta: 'Nuevo',
  },
  {
    id: 'aesthetic-woman',
    nombre: 'Outfit Aesthetic Woman',
    descripcion: 'Jean y camisa oversize, junto con zapatillas Nike over white.',
    precio: 159900,
    genero: 'mujer',
    tipo: 'outfit',
    imagen: 'outfit-mujer.jpg',
    destacado: true,
  },
  {
    id: 'living-teen',
    nombre: 'Outfit Living Teen',
    descripcion: 'Jean y camisa leñadora oversize, junto con zapatillas Nike over white pure.',
    precio: 164900,
    genero: 'mujer',
    tipo: 'outfit',
    imagen: 'outfit-mujer-1.jpg',
  },
  {
    id: 'beisbolera-green-sand',
    nombre: 'Beisbolera green and sand',
    descripcion: 'Beisbolera aesthetic green and sand oversize para hombre.',
    precio: 149900,
    genero: 'hombre',
    tipo: 'chaqueta',
    imagen: 'beisbolera-hombre.jpg',
    destacado: true,
    etiqueta: 'Más vendido',
  },
  {
    id: 'buso-elefante',
    nombre: 'Buso oversize elefante',
    descripcion: 'Buso oversize verde elefante graffiti fire.',
    precio: 124900,
    genero: 'hombre',
    tipo: 'buso',
    imagen: 'buso-hombre.jpg',
  },
  {
    id: 'buso-malibu',
    nombre: 'Buso oversize Malibu grey',
    descripcion: 'Buso oversize para mujer Malibu grey.',
    precio: 119900,
    genero: 'mujer',
    tipo: 'buso',
    imagen: 'buso-mujer-1.jpg',
    destacado: true,
  },
  {
    id: 'buso-rosa-terciopelo',
    nombre: 'Buso rosa terciopelo',
    descripcion: 'Buso florida rosado oversize para mujer.',
    precio: 124900,
    genero: 'mujer',
    tipo: 'buso',
    imagen: 'buso-mujer.jpg',
  },
  {
    id: 'jogger-anime-negro',
    nombre: 'Jogger anime negro',
    descripcion: 'Jogger negro con estampado anime, de la colección anterior.',
    precio: 89900,
    genero: 'unisex',
    tipo: 'pantalon',
    imagen: 'jogger-negro.png',
  },
  {
    id: 'jogger-anime-azul',
    nombre: 'Jogger anime azul',
    descripcion: 'Jogger azul con estampado anime, de la colección anterior.',
    precio: 89900,
    genero: 'unisex',
    tipo: 'pantalon',
    imagen: 'jogger-azul.png',
  },
  {
    id: 'nike-superrep-go',
    nombre: 'Nike SuperRep Go',
    descripcion: 'Recorre el camino a tu manera con diseños contemporáneos y acabados artesanales. Que la comodidad siempre esté en tus planes.',
    precio: 289900,
    genero: 'unisex',
    tipo: 'calzado',
    imagen: 'zapatilla-wrap.jpg',
  },
  {
    id: 'free-run-flyknit',
    nombre: 'Free Run Flyknit',
    descripcion: 'Que la comodidad siempre esté en tus planes, siéntete libre de crear un estilo único.',
    precio: 269900,
    genero: 'unisex',
    tipo: 'calzado',
    imagen: 'zapatilla-wrap1.jpg',
  },
  {
    id: 'black-toe-union',
    nombre: 'Black Toe Union',
    descripcion: 'El Air Jordan 1 Mid SE Union Black Toe está confeccionado en cuero blanco con revestimientos de gamuza gris claro.',
    precio: 389900,
    genero: 'unisex',
    tipo: 'calzado',
    imagen: 'zapatilla-wrap2.jpg',
  },
  {
    id: 'retro-high-og',
    nombre: 'Retro High OG',
    descripcion: 'Familiar pero siempre fresco, el icónico Air Jordan 1 se remasterizó para la cultura de los fanáticos de las zapatillas deportivas de hoy.',
    precio: 359900,
    genero: 'unisex',
    tipo: 'calzado',
    imagen: 'zapatilla-wrap3.jpg',
  },
  {
    id: 'off-white-air-jordan',
    nombre: 'Off-White Air Jordan',
    descripcion: 'La OFF-WHITE x Air Jordan 1 de Virgil Abloh es la zapatilla del año 2017. La zapatilla absolutamente para todos.',
    precio: 459900,
    genero: 'unisex',
    tipo: 'calzado',
    imagen: 'zapatilla-wrap5.jpg',
  },
];

export function obtenerProducto(id) {
  return productos.find((p) => p.id === id);
}

export function tallasDe(producto) {
  if (producto.tipo === 'calzado') return TALLAS_CALZADO;
  if (producto.tipo === 'outfit') return ['S', 'M', 'L'];
  return TALLAS_ROPA;
}

// Grupos para el armador de outfits
export const PIEZAS_OUTFIT = [
  { clave: 'arriba', titulo: 'Parte de arriba', tipos: ['buso', 'chaqueta'] },
  { clave: 'abajo', titulo: 'Parte de abajo', tipos: ['pantalon'] },
  { clave: 'calzado', titulo: 'Calzado', tipos: ['calzado'] },
];
