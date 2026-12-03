// Carga todas las imágenes de src/assets/img y permite pedirlas por nombre de archivo
const archivos = import.meta.glob('../assets/img/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function imagen(nombre) {
  return archivos[`../assets/img/${nombre}`] || '';
}
