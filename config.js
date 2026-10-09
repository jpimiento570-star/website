/**
 * JIP · Configuración del sitio
 * Este es el único archivo que hay que editar para conectar el formulario y ajustar datos.
 */
window.JIP_CONFIG = {
  // ── LeadFlow (panel → Ajustes → Formulario del sitio)
  // Mientras sigan los valores de ejemplo, el formulario abre WhatsApp con los datos como respaldo.
  leadflowEndpoint: 'https://euyhvnrmdhomjniyzedn.supabase.co/functions/v1/lead-ingest',
  formKey: '78dc18efd74f8432cb1984c82d3b1b28',

  // ── WhatsApp de ventas y soporte (con indicativo, sin +)
  whatsapp: '573143049755',

  // ── Redes sociales: deja vacío '' para ocultar el ícono
  socials: {
    facebook: '',
    instagram: '',
    tiktok: '',
    youtube: '',
  },

  // ── Planes de fibra óptica (sección de planes, asesor de velocidad y formulario)
  planes: [
    { mbps: 60,  precio: 65000,  ideal: 'Navegar, redes sociales y streaming en HD para 1 o 2 personas.' },
    { mbps: 100, precio: 70000,  ideal: 'Familias que ven series y hacen videollamadas al tiempo.' },
    { mbps: 200, precio: 100000, ideal: 'Teletrabajo, clases virtuales, streaming en 4K y gaming.', destacado: true },
    { mbps: 300, precio: 150000, ideal: 'Hogares con muchos dispositivos, cámaras y oficina en casa.' },
    { mbps: 500, precio: 200000, ideal: 'Negocios, creadores de contenido y cargas pesadas.' },
  ],

  // ── Planes de internet por antena / radioenlace (sección de internet rural y formulario)
  planesAntena: [
    { mbps: 10, precio: 50000,  ideal: 'Navegar, WhatsApp, correo y redes sociales.' },
    { mbps: 15, precio: 60000,  ideal: 'Clases virtuales y videollamadas.' },
    { mbps: 20, precio: 80000,  ideal: 'Teletrabajo, series en HD y cámaras de la finca.', destacado: true },
    { mbps: 30, precio: 100000, ideal: 'Varias personas conectadas a la vez y pequeños negocios.' },
  ],

  // ── Tarifas de cámaras de seguridad (sección de seguridad y formulario)
  serviciosCamaras: [
    { nombre: 'Instalación de cámara', precio: 60000, detalle: 'Por cámara. Fijación, conexión y configuración para verla en tu celular.' },
    { nombre: 'Mantenimiento de cámaras', precio: 60000, detalle: 'Limpieza, ajuste de ángulo, revisión de conectores y de la imagen.' },
    { nombre: 'Mantenimiento de DVR', precio: 60000, detalle: 'Revisión del grabador, el disco, las grabaciones y el acceso remoto.' },
  ],

  // ── Zonas de cobertura. tipo: 'fibra' | 'radio' | 'mixta'
  zonas: [
    { nombre: 'Piedecuesta centro', tipo: 'fibra' },
    { nombre: 'La Inmaculada', tipo: 'fibra' },
    { nombre: 'Brisas del Río', tipo: 'fibra' },
    { nombre: 'La Colina', tipo: 'fibra' },
    { nombre: 'Colorados', tipo: 'mixta' },
    { nombre: 'Transpiedecuesta', tipo: 'mixta' },
    { nombre: 'La Venta', tipo: 'mixta' },
    { nombre: 'El Guamo', tipo: 'mixta' },
    { nombre: 'Ciudad Teyuna', tipo: 'mixta' },
    { nombre: 'Villa Marcela', tipo: 'mixta' },
    { nombre: 'El Guayabal', tipo: 'mixta' },
    { nombre: 'Parcelación Bosques de Acuarela', tipo: 'mixta' },
    { nombre: 'Mesa de los Santos', tipo: 'radio' },
    { nombre: 'El Carreño', tipo: 'radio' },
    { nombre: 'Vereda La Unión', tipo: 'radio' },
  ],
};
