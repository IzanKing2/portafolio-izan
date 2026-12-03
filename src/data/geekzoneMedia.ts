import catalogo from '../assets/geekzone/catalogo.jpg';
import producto from '../assets/geekzone/producto.jpg';
import carrito from '../assets/geekzone/carrito.jpg';
import adminDashboard from '../assets/geekzone/admin-dashboard.jpg';
import adminProductos from '../assets/geekzone/admin-productos.jpg';
import type { ProjectMedia } from './betweenMedia';

/**
 * Desktop captures of the store and its admin panel running locally with the
 * seed data. Captions live in the translations (`mediaCaptions`).
 */
export const geekzoneMedia: ProjectMedia = {
  orientation: 'landscape',
  videos: [],
  gallery: [catalogo, producto, carrito, adminDashboard, adminProductos],
};
