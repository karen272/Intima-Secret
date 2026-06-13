/* ÍNTIMA SECRET — App JS */

const LOGO_URL = 'img/logo.png';
const FOOTER_LOGO_URL = 'img/logo-footer.png';
const localImg = (file) => `img/products/${file}`;

const CONTACT = {
  phone: '11 5325-4399',
  phoneRaw: '+5491153254399',
  whatsapp: 'https://wa.me/5491153254399',
  email: 'intimasecretlenceria@gmail.com',
  instagram: 'https://instagram.com/intima_secretlenceria',
  instagramHandle: '@intima_secretlenceria'
};

const INFO_MODALS = {
  envios: {
    title: 'Información de Envíos',
    body: `
      <div class="info-modal-block">
        <h4>¿Cuál es el costo de envío?</h4>
        <p>El costo de envío se muestra según el total de la compra y tu ubicación, en el checkout, en el momento previo a la compra.</p>
      </div>
      <div class="info-modal-block">
        <h4>¿Cómo se realizan los envíos?</h4>
        <p>Se realizan por medio de Correo Argentino.</p>
      </div>
      <div class="info-modal-block">
        <h4>¿Dónde puedo recibir mi pedido?</h4>
        <p>Realizamos envíos a todo el país. También podés retirar gratis en cualquiera de nuestros locales de Zona Oeste.</p>
      </div>
      <div class="info-modal-block">
        <h4>¿Cuánto tarda en llegar el pedido?</h4>
        <p>El tiempo de entrega depende del tipo de envío seleccionado. En general, la demora es de entre 3 y 7 días hábiles luego de acreditado el pago.</p>
      </div>
    `
  },
  pagos: {
    title: 'Información de Pagos',
    body: `
      <div class="info-modal-block">
        <h4>¿Qué medios de pago aceptan?</h4>
        <p>Los pagos se realizan principalmente mediante <strong>Mercado Pago</strong>. También aceptamos tarjetas de crédito y débito, transferencia bancaria y efectivo al retirar en tienda.</p>
      </div>
      <div class="info-modal-block">
        <h4>¿Hay cuotas sin interés?</h4>
        <p>Sí, podés pagar en hasta <strong>3 cuotas sin interés</strong> con tarjetas de crédito: Visa, Mastercard y American Express.</p>
      </div>
      <div class="info-modal-block">
        <h4>¿Puedo pagar en efectivo?</h4>
        <p>Si elegís retirar en tienda y querés agregar más productos en el momento, podés abonarlos en efectivo al retirar tu pedido.</p>
      </div>
    `
  },
  compra: {
    title: 'Cómo Comprar',
    body: `
      <p class="info-modal-intro">Seguí estos pasos para realizar tu compra en Íntima Secret:</p>
      <ol class="info-modal-steps">
        <li>Elegí el producto que querés comprar.</li>
        <li>Hacé clic en el botón <strong>Agregar al carrito</strong>.</li>
        <li>Podés seguir agregando otros productos al carrito o hacer clic en <strong>Iniciar compra</strong>.</li>
        <li>Completá tus datos de contacto y hacé clic en <strong>Continuar</strong>.</li>
        <li>Ingresá la dirección adonde querés recibir el producto. Luego hacé clic en <strong>Continuar</strong>.</li>
        <li>Elegí el medio de pago. Una vez seleccionado, hacé clic en <strong>Continuar</strong>.</li>
        <li>En la página de confirmación, revisá toda la información de la compra y confirmá.</li>
        <li>Después de confirmar, recibirás un e-mail de nuestra parte.</li>
        <li>Una vez recibido el pago, enviaremos el comprobante y tu pedido.</li>
      </ol>
      <p class="info-modal-note">Respecto a los pagos online, se procesan mediante Mercado Pago de forma segura.</p>
    `
  },
  cambios: {
    title: 'Política de Devolución',
    body: `
      <p class="info-modal-intro">Podés realizar el cambio o devolución de los productos que compraste:</p>
      <ol class="info-modal-steps">
        <li>En cualquiera de nuestras tiendas, con el ticket de cambio.</li>
        <li>Desde tu domicilio, escribiendo a <a href="mailto:${CONTACT.email}">${CONTACT.email}</a>. ¡Nosotros te contactaremos a la brevedad!</li>
      </ol>
      <p class="info-modal-note">Las devoluciones solo pueden realizarse dentro de los <strong>15 días</strong> siguientes a la compra. Las prendas no pueden estar usadas ni percudidas.</p>
    `
  }
};

const STORE_LOCATIONS = [
  { address: 'Av. Perón 1265', city: 'San Miguel' },
  { address: 'Av. Perón 1447', city: 'San Miguel' },
  { address: 'Av. Perón 1665', city: 'San Miguel' },
  { address: 'Av. Perón 1692', city: 'San Miguel' },
  { address: 'Av. Balbín 1371', city: 'San Miguel' },
  { address: 'Av. Rivadavia 18208', city: 'Morón' }
];

const BRANDS = [
  { name: 'G3', src: 'img/brands/logos/g3.webp' },
  { name: 'Lody', src: 'img/brands/logos/lody.webp' },
  { name: 'XY', src: 'img/brands/logos/xy.webp' },
  { name: 'Mora', src: 'img/brands/logos/mora.webp' },
  { name: 'Andressa', src: 'img/brands/logos/andressa.webp' },
  { name: 'Sigry', src: 'img/brands/logos/sigry.webp' },
  { name: 'Belen', src: 'img/brands/logos/belen.webp' },
  { name: 'Lara Teens', src: 'img/brands/logos/lara-teens.webp' },
  { name: 'Dolcisima', src: 'img/brands/logos/dolcisima.webp' },
  { name: 'Elemento', src: 'img/brands/logos/elemento.webp' }
];

const PRODUCTS = [
  {
    id: 1,
    name: 'Conjunto de Microfibra y Puntilla con Pasadores Strass. Corpiño con Arco. Tiro Alto',
    brand: 'Belen 4450',
    price: 23292,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'destacado',
    image: localImg('p4.webp'),
    images: [localImg('p4.webp')],
    sizes: ['85', '90', '95', '100'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Blanco', hex: '#f5f5f5' },
      { name: 'Nude', hex: '#d4b896' },
      { name: 'Rosa', hex: '#e8a8c8' }
    ],
    description: 'Conjunto de microfibra y puntilla con pasadores strass. Corpiño con arco y tiro alto. Composición: 90% poliéster, 10% elastano.'
  },
  {
    id: 2,
    name: 'Pack x3 Colaless de Microfibra',
    brand: 'Lara 5510',
    price: 10604,
    originalPrice: 12800,
    category: 'mujer',
    subcategory: 'bombachas',
    badge: 'oferta',
    image: localImg('p2.webp'),
    images: [localImg('p2.webp')],
    sizes: ['2', '3', '4', '5'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Blanco', hex: '#f5f5f5' },
      { name: 'Nude', hex: '#d4b896' }
    ],
    description: 'Pack de 3 colaless de microfibra. Suaves, cómodas y sin costuras visibles. Ideal para el uso diario.'
  },
  {
    id: 3,
    name: 'Body de Microfibra Engomada',
    brand: 'Sigry 7506',
    price: 28373,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'bodys',
    badge: 'nuevo',
    image: localImg('p3.webp'),
    images: [localImg('p3.webp')],
    sizes: ['85', '90', '95'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Rojo', hex: '#c41e3a' },
      { name: 'Nude', hex: '#d4b896' }
    ],
    description: 'Body de microfibra engomada con escote pronunciado. Perfecto para ocasiones especiales.'
  },
  {
    id: 4,
    name: 'BÓXER DE ALGODÓN C/ LYCRA ESTAMPADO',
    brand: 'Lody 960',
    price: 14333,
    originalPrice: null,
    category: 'hombre',
    subcategory: 'boxers',
    badge: 'destacado',
    image: localImg('p1.webp'),
    images: [localImg('p1.webp')],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Azul', hex: '#2c5282' },
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Gris', hex: '#9ca3af' }
    ],
    description: 'Bóxer de algodón con lycra estampado. Máxima comodidad y elasticidad para el día a día.'
  },
  {
    id: 5,
    name: 'Conjunto de Morley c/Puntilla y Colaless',
    brand: 'Fairuz 3055',
    price: 16182,
    originalPrice: 18900,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'oferta',
    image: localImg('p5.webp'),
    images: [localImg('p5.webp')],
    sizes: ['85', '90', '95', '100'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Gris', hex: '#9ca3af' },
      { name: 'Rosa', hex: '#e8a8c8' }
    ],
    description: 'Conjunto de morley con puntilla y colaless. Estilo casual y femenino.'
  },
  {
    id: 6,
    name: 'Medias de Nylon Tejido Fashion Panty 3/4 Amore Fina',
    brand: 'Mora 2394',
    price: 5875,
    originalPrice: null,
    category: 'medias',
    subcategory: 'medias',
    badge: null,
    image: localImg('p-medias.webp'),
    images: [localImg('p-medias.webp')],
    sizes: ['2', '3', '4'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Nude', hex: '#d4b896' }
    ],
    description: 'Medias de nylon tejido fashion panty 3/4. Amore fina, ideal para combinar.'
  },
  {
    id: 7,
    name: 'Corpiño Alg Lyc Taza Soft BASIC',
    brand: 'Dolcisima 1923C',
    price: 22386,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'corpiños',
    badge: 'nuevo',
    image: localImg('p8.webp'),
    images: [localImg('p8.webp')],
    sizes: ['85', '90', '95', '100', '105'],
    colors: [
      { name: 'Blanco', hex: '#f5f5f5' },
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Nude', hex: '#d4b896' }
    ],
    description: 'Corpiño de algodón y lycra taza soft. Básico imprescindible para tu guardarropa.'
  },
  {
    id: 8,
    name: 'Boxer de Niños de Algodón c/Lycra Estampado',
    brand: 'Lody Kids 629',
    price: 8820,
    originalPrice: null,
    category: 'niños',
    subcategory: 'boxers',
    badge: null,
    image: localImg('p-ninos.webp'),
    images: [localImg('p-ninos.webp')],
    sizes: ['4', '6', '8', '10', '12'],
    colors: [
      { name: 'Azul', hex: '#2c5282' },
      { name: 'Rojo', hex: '#c41e3a' },
      { name: 'Verde', hex: '#2d6a4f' }
    ],
    description: 'Boxer de niños de algodón con lycra estampado. Diseños divertidos y máxima comodidad.'
  },
  {
    id: 9,
    name: 'Conjunto Tasa Soft con Base en Microfibra Tres Piezas',
    brand: 'Natubel 299',
    price: 23500,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'destacado',
    image: localImg('p6.webp'),
    images: [localImg('p6.webp')],
    sizes: ['85', '90', '95', '100'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Blanco', hex: '#f5f5f5' },
      { name: 'Rojo', hex: '#c41e3a' }
    ],
    description: 'Conjunto tasa soft con base en microfibra tres piezas con colales y colales regulable.'
  },
  {
    id: 10,
    name: 'Corpiño Alg Lyc Taza Soft BASIC - Dolcisima 1923C',
    brand: 'Dolcisima 1923C',
    price: 22386,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'corpiños',
    badge: 'nuevo',
    image: localImg('n1.webp'),
    images: [localImg('n1.webp')],
    sizes: ['85', '90', '95', '100'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Blanco', hex: '#f5f5f5' },
      { name: 'Avellana', hex: '#d4b896' }
    ],
    description: 'Corpiño de algodón y lycra taza soft. Básico imprescindible para tu guardarropa.'
  },
  {
    id: 11,
    name: 'Conjunto Tul Cristal c/Detalle Microfibra Engomada Corpiño Triangulo Soft c/Detalle Bretel Cruzado Colaless',
    brand: 'Sigry 1310',
    price: 26653,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'nuevo',
    image: localImg('n2.webp'),
    images: [localImg('n2.webp')],
    sizes: ['85', '90', '95'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Rojo', hex: '#c41e3a' }
    ],
    description: 'Conjunto de tul cristal con detalle en microfibra engomada. Corpiño triángulo soft y colaless.'
  },
  {
    id: 12,
    name: 'Pack x3 Tiro Corto en Algodón con Lycra con Puntilla - Natubel 550',
    brand: 'Natubel 550',
    price: 26500,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'bombachas',
    badge: 'nuevo',
    image: localImg('n3.webp'),
    images: [localImg('n3.webp')],
    sizes: ['2', '3', '4', '5'],
    colors: [
      { name: 'Blanco', hex: '#f5f5f5' },
      { name: 'Nude', hex: '#d4b896' }
    ],
    description: 'Pack de 3 bombachas tiro corto en algodón con lycra y puntilla.'
  },
  {
    id: 13,
    name: 'Panty Infantil Trenzas de Nylon - Morita 1530',
    brand: 'Morita 1530',
    price: 9364,
    originalPrice: null,
    category: 'niños',
    subcategory: 'bombachas',
    badge: 'nuevo',
    image: localImg('n4.webp'),
    images: [localImg('n4.webp')],
    sizes: ['4', '6', '8', '10', '12'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Blanco', hex: '#f5f5f5' }
    ],
    description: 'Panty infantil trenzas de nylon. Cómodo y resistente para uso diario.'
  },
  {
    id: 14,
    name: 'Conjunto Bralette y Less Reg. de Puntilla con Argolla - Andressa L5734',
    brand: 'Andressa L5734',
    price: 27060,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'nuevo',
    image: localImg('n5.webp'),
    images: [localImg('n5.webp')],
    sizes: ['85', '90', '95'],
    colors: [
      { name: 'Rosa', hex: '#e91e8c' },
      { name: 'Negro', hex: '#1a1a1a' }
    ],
    description: 'Conjunto bralette y less regulable de puntilla con argolla.'
  },
  {
    id: 15,
    name: 'Body c/Aro de Puntilla y Tul/Lycra Forrado - Andressa L5722',
    brand: 'Andressa L5722',
    price: 46516,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'bodys',
    badge: 'nuevo',
    image: localImg('n6.webp'),
    images: [localImg('n6.webp')],
    sizes: ['85', '90', '95'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Rojo', hex: '#c41e3a' }
    ],
    description: 'Body con aro de puntilla y tul/lycra forrado.'
  },
  {
    id: 16,
    name: 'Conjunto de Algodón y Lycra Estampado. Corpiño Push Up Soft y Colaless',
    brand: 'Lara 5366',
    price: 19255,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'nuevo',
    image: localImg('n7.webp'),
    images: [localImg('n7.webp')],
    sizes: ['85', '90', '95', '100'],
    colors: [
      { name: 'Estampado', hex: '#6b7280' }
    ],
    description: 'Conjunto de algodón y lycra estampado. Corpiño push up soft y colaless.'
  },
  {
    id: 17,
    name: 'Conjunto Soutien con aro y less - Trenda 175',
    brand: 'Trenda 175',
    price: 38952,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'conjuntos',
    badge: 'nuevo',
    image: localImg('n8.webp'),
    images: [localImg('n8.webp')],
    sizes: ['85', '90', '95', '100'],
    colors: [
      { name: 'Beige', hex: '#d4b896' },
      { name: 'Negro', hex: '#1a1a1a' }
    ],
    description: 'Conjunto soutien con aro y less de encaje.'
  },
  {
    id: 18,
    name: 'Calza Efecto Piel - Maxima 130',
    brand: 'Maxima 130',
    price: 16170,
    originalPrice: null,
    category: 'mujer',
    subcategory: 'calzas',
    badge: 'nuevo',
    inStock: false,
    image: localImg('n9.webp'),
    images: [localImg('n9.webp')],
    sizes: ['2', '3', '4', '5'],
    colors: [
      { name: 'Negro', hex: '#1a1a1a' },
      { name: 'Nude', hex: '#d4b896' }
    ],
    description: 'Calza efecto piel. Ideal para combinar con looks casuales y deportivos.'
  }
];

function formatPrice(price) {
  return '$' + price.toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function normalizeSearchText(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function searchProducts(query) {
  const term = normalizeSearchText(query.trim());
  if (!term) return [];

  return PRODUCTS.filter(p => {
    const haystack = normalizeSearchText(`${p.name} ${p.description}`);
    return haystack.includes(term);
  });
}

function getBadgeHTML(badge) {
  const badges = {
    oferta: '<span class="product-badge badge-sale">Oferta</span>',
    nuevo: '<span class="product-badge badge-new">Nuevo</span>',
    destacado: '<span class="product-badge badge-featured">Destacado</span>'
  };
  return badge ? badges[badge] || '' : '';
}

function renderProductCard(product, style = 'store') {
  const cuota = Math.round(product.price / 3);

  if (style === 'store') {
    const discount = product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;

    return `
      <article class="store-card" data-id="${product.id}">
        <div class="store-card-media">
          <a href="producto.html?id=${product.id}" class="store-card-image">
            ${product.inStock === false ? '<span class="store-card-stock-badge">Sin stock</span>' : ''}
            <img src="${product.image}" alt="${product.name}" loading="lazy">
          </a>
          <button class="store-card-quick" data-add-cart="${product.id}" aria-label="Agregar al carrito">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          </button>
        </div>
        <div class="store-card-body">
          <span class="store-card-brand">${product.brand}</span>
          <h3 class="store-card-name">
            <a href="producto.html?id=${product.id}">${product.name}</a>
          </h3>
          <div class="store-card-pricing">
            <div class="store-card-price-row">
              <span class="store-card-price">${formatPrice(product.price)}</span>
              ${product.originalPrice ? `<span class="store-card-old">${formatPrice(product.originalPrice)}</span>` : ''}
              ${discount ? `<span class="store-card-off">${discount}% OFF</span>` : ''}
            </div>
            <p class="store-card-cuotas">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
              3 x ${formatPrice(cuota)} sin interés
            </p>
          </div>
          <button class="store-card-btn" data-add-cart="${product.id}">
            Agregar al carrito
          </button>
        </div>
      </article>
    `;
  }

  return `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image-wrap">
        <a href="producto.html?id=${product.id}" class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
        </a>
        <button class="product-add-btn" data-add-cart="${product.id}" aria-label="Agregar al carrito">+</button>
      </div>
      <div class="product-info">
        <h3 class="product-name"><a href="producto.html?id=${product.id}">${product.name}</a></h3>
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
        </div>
        <span class="price-installments">3 x ${formatPrice(Math.round(product.price / 3))} sin interés</span>
      </div>
    </article>
  `;
}

/* ---- Navigation / Categories ---- */
const catUrl = (category, sub = '') => {
  const params = new URLSearchParams();
  if (category) params.set('cat', category);
  if (sub) params.set('sub', sub);
  const query = params.toString();
  return query ? `productos.html?${query}` : 'productos.html';
};

const NAV_CATEGORIES = [
  {
    id: 'hombre',
    label: 'Hombre',
    href: catUrl('hombre'),
    sections: [
      {
        title: 'Ropa interior',
        links: [
          { label: 'Bóxers', href: catUrl('hombre', 'boxers') },
          { label: 'Slips', href: catUrl('hombre', 'boxers') },
          { label: 'Boxer niños', href: catUrl('niños', 'boxers') },
          { label: 'Boxer largo', href: catUrl('hombre', 'boxers') }
        ]
      },
      {
        title: 'Pijamas y más',
        links: [
          { label: 'Pijama', href: catUrl('hombre') },
          { label: 'Pijama especial', href: catUrl('hombre') },
          { label: 'Camiseta', href: catUrl('hombre') },
          { label: 'Camiseta térmica', href: catUrl('hombre') },
          { label: 'Medias térmicas', href: catUrl('medias') }
        ]
      }
    ]
  },
  {
    id: 'mujer',
    label: 'Mujer',
    href: catUrl('mujer'),
    sections: [
      {
        title: 'Destacados',
        links: [
          { label: 'Conjuntos', href: catUrl('mujer', 'conjuntos') },
          { label: 'Corpiños', href: catUrl('mujer', 'corpiños') },
          { label: 'Bombachas', href: catUrl('mujer', 'bombachas') },
          { label: 'Bodys', href: catUrl('mujer', 'bodys') },
          { label: 'Pijama', href: catUrl('mujer') },
          { label: 'Juvenil', href: catUrl('mujer') }
        ]
      },
      {
        title: 'Bombachas y nena',
        links: [
          { label: 'Nena', href: catUrl('mujer', 'bombachas') },
          { label: 'Conjunto principiante', href: catUrl('mujer', 'conjuntos') },
          { label: 'Vedetina', href: catUrl('mujer', 'bombachas') },
          { label: 'Colaless', href: catUrl('mujer', 'bombachas') },
          { label: 'Pantumedia', href: catUrl('mujer', 'bombachas') },
          { label: 'Pack x 3', href: catUrl('mujer', 'bombachas') }
        ]
      },
      {
        title: 'Moldeadores',
        links: [
          { label: 'Faja colaless baja', href: catUrl('mujer') },
          { label: 'Faja colaless alta', href: catUrl('mujer') },
          { label: 'Faja vedetina baja', href: catUrl('mujer') },
          { label: 'Faja vedetina alta', href: catUrl('mujer') },
          { label: 'Faja boxer', href: catUrl('mujer') },
          { label: 'Corpiño reductor', href: catUrl('mujer', 'corpiños') }
        ]
      },
      {
        title: 'Corte láser',
        links: [
          { label: 'Colaless corte láser', href: catUrl('mujer', 'bombachas') },
          { label: 'Vedetina corte láser', href: catUrl('mujer', 'bombachas') },
          { label: 'Boxer corte láser', href: catUrl('mujer', 'bombachas') },
          { label: 'Colaless con brillo', href: catUrl('mujer', 'bombachas') },
          { label: 'Bando corte láser', href: catUrl('mujer') }
        ]
      },
      {
        title: 'Ropa y accesorios',
        links: [
          { label: 'Camisetas', href: catUrl('mujer') },
          { label: 'Camisolin', href: catUrl('mujer') },
          { label: 'Boxer mujer', href: catUrl('mujer') },
          { label: 'Accesorios', href: catUrl('mujer') },
          { label: 'Medias', href: catUrl('medias') },
          { label: 'Morley', href: catUrl('mujer') }
        ]
      },
      {
        title: 'Deportivo y térmico',
        links: [
          { label: 'Deportivo', href: catUrl('mujer') },
          { label: 'Calza efecto piel', href: catUrl('mujer') },
          { label: 'Polera térmica', href: catUrl('mujer') },
          { label: 'Calza térmica', href: catUrl('mujer') },
          { label: 'Medias térmicas', href: catUrl('medias') },
          { label: 'Camisón maternal', href: catUrl('mujer') }
        ]
      },
      {
        title: 'Especiales',
        links: [
          { label: 'Sin costura', href: catUrl('mujer', 'bombachas') },
          { label: 'Bustier', href: catUrl('mujer', 'corpiños') },
          { label: 'Talle especial', href: catUrl('mujer') },
          { label: 'Mallas', href: catUrl('mujer') },
          { label: 'Bata sexy', href: catUrl('mujer') }
        ]
      }
    ]
  },
  {
    id: 'ninos',
    label: 'Niños',
    href: catUrl('niños'),
    sections: [
      {
        title: 'Niños',
        links: [
          { label: 'Bata', href: catUrl('niños') },
          { label: 'Camiseta térmica', href: catUrl('niños') },
          { label: 'Boxer niños', href: catUrl('niños', 'boxers') }
        ]
      }
    ]
  },
  {
    id: 'medias',
    label: 'Medias',
    href: catUrl('medias'),
    sections: [
      {
        title: 'Medias',
        links: [
          { label: 'Familiar', href: catUrl('medias') },
          { label: 'Soquete', href: catUrl('medias') },
          { label: 'Panty / 3/4', href: catUrl('medias') }
        ]
      }
    ]
  },
  {
    id: 'pijama',
    label: 'Pijama',
    href: catUrl('mujer'),
    sections: [
      {
        title: 'Pijamas',
        links: [
          { label: 'Pijama mujer', href: catUrl('mujer') },
          { label: 'Pijama hombre', href: catUrl('hombre') },
          { label: 'Pijama niños', href: catUrl('niños') }
        ]
      }
    ]
  },
  {
    id: 'deportivo',
    label: 'Deportivo',
    href: catUrl('mujer'),
    sections: [
      {
        title: 'Deportivo',
        links: [
          { label: 'Remera deportiva', href: catUrl('mujer') },
          { label: 'Top deportivo', href: catUrl('mujer') },
          { label: 'Calza modeladora', href: catUrl('mujer') },
          { label: 'Capri / dama', href: catUrl('mujer') },
          { label: 'Musculosa y short', href: catUrl('mujer') }
        ]
      }
    ]
  }
];

function renderMegaMenuPanel(category) {
  const sectionsHTML = category.sections.map(section => `
    <div class="mega-menu-section">
      ${section.title ? `<h4>${section.title}</h4>` : ''}
      <ul>
        ${section.links.map(link => `<li><a href="${link.href}">${link.label}</a></li>`).join('')}
      </ul>
    </div>
  `).join('');

  return `
    <div class="mega-menu-panel${category.id === NAV_CATEGORIES[0].id ? ' active' : ''}" data-panel="${category.id}">
      <div class="mega-menu-panel-header">
        <h3>${category.label}</h3>
        <a href="${category.href}">Ver todo en ${category.label}</a>
      </div>
      <div class="mega-menu-sections">${sectionsHTML}</div>
    </div>
  `;
}

function renderMobileCategories() {
  return NAV_CATEGORIES.map(cat => `
    <details class="mobile-nav-cat-group">
      <summary>${cat.label}</summary>
      <ul>
        <li><a href="${cat.href}">Ver todo en ${cat.label}</a></li>
        ${cat.sections.flatMap(s => s.links).map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}
      </ul>
    </details>
  `).join('');
}

function initCategoriesMenu(header) {
  const toggle = header.querySelector('#categories-toggle');
  const megaMenu = header.querySelector('#mega-menu');
  const tabs = header.querySelectorAll('.mega-menu-tab');
  const panels = header.querySelectorAll('.mega-menu-panel');

  function closeMegaMenu() {
    megaMenu?.classList.remove('open');
    toggle?.setAttribute('aria-expanded', 'false');
  }

  function openMegaMenu() {
    megaMenu?.classList.add('open');
    toggle?.setAttribute('aria-expanded', 'true');
  }

  toggle?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (megaMenu?.classList.contains('open')) closeMegaMenu();
    else openMegaMenu();
  });

  tabs.forEach(tab => {
    tab.addEventListener('mouseenter', () => {
      const id = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === id));
      panels.forEach(p => p.classList.toggle('active', p.dataset.panel === id));
    });
    tab.addEventListener('click', () => {
      const id = tab.dataset.tab;
      tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === id));
      panels.forEach(p => p.classList.toggle('active', p.dataset.panel === id));
    });
  });

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) closeMegaMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMegaMenu();
  });
}

/* ---- Header & Footer ---- */
function initHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;

  const currentPage = document.body.dataset.page || 'home';

  const contactHref = currentPage === 'home' ? '#contacto' : 'index.html#contacto';
  const megaTabsHTML = NAV_CATEGORIES.map((cat, i) => `
    <button type="button" class="mega-menu-tab${i === 0 ? ' active' : ''}" data-tab="${cat.id}">${cat.label}</button>
  `).join('');
  const megaPanelsHTML = NAV_CATEGORIES.map(renderMegaMenuPanel).join('');

  header.innerHTML = `
    <div class="header">
      <div class="container header-inner">
        <button class="menu-toggle header-menu-toggle" type="button" aria-label="Menú" aria-expanded="false" aria-controls="mobile-nav">
          <span></span><span></span><span></span>
        </button>
        <a href="index.html" class="logo">
          <img src="${LOGO_URL}" alt="Íntima Secret Lencería">
        </a>
        <div class="header-search-wrap" id="header-search">
          <form class="header-search-form" id="search-form" role="search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input type="search" id="search-input" placeholder="Buscar por nombre o descripción..." autocomplete="off" enterkeyhint="search" aria-label="Buscar productos">
            <button type="button" class="header-search-close" id="search-close" aria-label="Cerrar búsqueda">&times;</button>
          </form>
          <div class="header-search-results" id="search-results" hidden></div>
        </div>
        <div class="header-actions">
          <button class="btn-icon header-search-toggle" id="search-toggle" type="button" aria-label="Buscar" aria-expanded="false" aria-controls="header-search">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </button>
          <button class="btn-icon" type="button" aria-label="Mi cuenta">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </button>
          <button class="btn-icon cart-badge" type="button" aria-label="Carrito">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="cart-count">0</span>
          </button>
        </div>
      </div>
    </div>
    <div class="subnav-wrapper">
      <nav class="subnav-bar" aria-label="Navegación principal">
        <div class="container subnav-inner">
          <button type="button" class="subnav-categories-btn" id="categories-toggle" aria-expanded="false" aria-controls="mega-menu">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
            Categorías
          </button>
          <div class="subnav-links">
            <a href="index.html" class="${currentPage === 'home' ? 'active' : ''}">Inicio</a>
            <a href="productos.html" class="${currentPage === 'catalog' ? 'active' : ''}">Productos</a>
            <a href="${catUrl('hombre')}">Hombre</a>
            <a href="${catUrl('mujer')}">Mujer</a>
            <a href="${catUrl('niños')}">Niños</a>
            <a href="${contactHref}">Contacto</a>
            <a href="#" data-info-modal="compra">Cómo Comprar</a>
            <a href="#" data-info-modal="cambios">Política de Devolución</a>
            <a href="#" data-info-modal="envios">Información de Envíos</a>
          </div>
        </div>
      </nav>
      <div class="mega-menu" id="mega-menu" role="region" aria-label="Explorar categorías">
        <div class="container mega-menu-inner">
          <div class="mega-menu-tabs" role="tablist">
            ${megaTabsHTML}
            <a href="productos.html" class="mega-menu-tab mega-menu-tab-all">Ver todos los productos</a>
          </div>
          <div class="mega-menu-panels">
            ${megaPanelsHTML}
          </div>
        </div>
      </div>
    </div>
    <nav class="mobile-nav" id="mobile-nav" aria-label="Menú móvil">
      <div class="mobile-nav-categories">
        <button type="button" id="mobile-categories-toggle" aria-expanded="false">
          Categorías
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div id="mobile-categories-list" hidden>${renderMobileCategories()}</div>
      </div>
      <a href="index.html">Inicio</a>
      <a href="productos.html">Productos</a>
      <a href="${catUrl('hombre')}">Hombre</a>
      <a href="${catUrl('mujer')}">Mujer</a>
      <a href="${catUrl('niños')}">Niños</a>
      <a href="${contactHref}">Contacto</a>
      <a href="#" data-info-modal="compra">Cómo Comprar</a>
      <a href="#" data-info-modal="cambios">Política de Devolución</a>
      <a href="#" data-info-modal="envios">Información de Envíos</a>
    </nav>
  `;

  const menuToggle = header.querySelector('.menu-toggle');
  const mobileNav = header.querySelector('#mobile-nav');
  const mobileCatToggle = header.querySelector('#mobile-categories-toggle');
  const mobileCatList = header.querySelector('#mobile-categories-list');

  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileNav.classList.contains('open');
    menuToggle.classList.toggle('active', isOpen);
    mobileNav.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  mobileCatToggle?.addEventListener('click', () => {
    const open = mobileCatList.hidden;
    mobileCatList.hidden = !open;
    mobileCatToggle.setAttribute('aria-expanded', String(open));
  });

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 20);
  });

  initCategoriesMenu(header);
  initSearch();
}

function initSearch() {
  const header = document.getElementById('site-header');
  const toggle = document.getElementById('search-toggle');
  const form = document.getElementById('search-form');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  const closeBtn = document.getElementById('search-close');
  const searchWrap = document.getElementById('header-search');
  if (!header || !toggle || !form || !input || !results || !searchWrap) return;

  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';

  function renderSearchResults(query) {
    const matches = searchProducts(query);

    if (!query.trim()) {
      results.hidden = true;
      results.innerHTML = '';
      return;
    }

    results.hidden = false;

    if (!matches.length) {
      results.innerHTML = `<p class="search-empty">No encontramos productos para "<strong>${query.trim()}</strong>".</p>`;
      return;
    }

    const preview = matches.slice(0, 6);
    results.innerHTML = `
      <p class="search-count">${matches.length} resultado${matches.length !== 1 ? 's' : ''}</p>
      <ul class="search-results-list">
        ${preview.map(p => `
          <li>
            <a href="producto.html?id=${p.id}" class="search-result-item">
              <img src="${p.image}" alt="">
              <span>
                <strong>${p.name}</strong>
                <small>${p.brand} · ${formatPrice(p.price)}</small>
              </span>
            </a>
          </li>
        `).join('')}
      </ul>
      ${matches.length > 6 ? `<a href="productos.html?q=${encodeURIComponent(query.trim())}" class="search-view-all">Ver todos los resultados (${matches.length})</a>` : ''}
    `;
  }

  function openSearch(prefill = '') {
    document.getElementById('mega-menu')?.classList.remove('open');
    document.getElementById('categories-toggle')?.setAttribute('aria-expanded', 'false');
    header.classList.add('search-open');
    toggle.setAttribute('aria-expanded', 'true');
    input.value = prefill;
    renderSearchResults(prefill);
    setTimeout(() => input.focus(), 50);
  }

  function closeSearch() {
    header.classList.remove('search-open');
    toggle.setAttribute('aria-expanded', 'false');
    input.value = '';
    results.hidden = true;
    results.innerHTML = '';
  }

  function submitSearch(query) {
    const term = query.trim();
    if (!term) return;

    if (document.body.dataset.page === 'catalog') {
      closeSearch();
      window.dispatchEvent(new CustomEvent('catalog-search', { detail: { query: term } }));
      return;
    }

    window.location.href = `productos.html?q=${encodeURIComponent(term)}`;
  }

  toggle.addEventListener('click', () => {
    if (header.classList.contains('search-open')) closeSearch();
    else openSearch(initialQuery);
  });

  closeBtn?.addEventListener('click', closeSearch);

  input.addEventListener('input', () => renderSearchResults(input.value));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitSearch(input.value);
  });

  document.addEventListener('click', (e) => {
    if (!header.classList.contains('search-open')) return;
    if (searchWrap.contains(e.target) || toggle.contains(e.target)) return;
    closeSearch();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('search-open')) closeSearch();
  });
}

function openInfoModal(id) {
  const data = INFO_MODALS[id];
  if (!data) return;

  const overlay = document.getElementById('info-modal-overlay');
  const titleEl = document.getElementById('info-modal-title');
  const bodyEl = document.getElementById('info-modal-body');
  if (!overlay || !titleEl || !bodyEl) return;

  titleEl.textContent = data.title;
  bodyEl.innerHTML = data.body;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  document.getElementById('info-modal-accept')?.focus();
}

function closeInfoModal() {
  const overlay = document.getElementById('info-modal-overlay');
  if (!overlay) return;

  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function initInfoModals() {
  if (!document.getElementById('info-modal-overlay')) {
    const overlay = document.createElement('div');
    overlay.id = 'info-modal-overlay';
    overlay.className = 'info-modal-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <div class="info-modal-backdrop" data-close-info-modal></div>
      <div class="info-modal-card" role="dialog" aria-modal="true" aria-labelledby="info-modal-title">
        <div class="info-modal-header">
          <h2 id="info-modal-title"></h2>
          <button type="button" class="info-modal-close" data-close-info-modal aria-label="Cerrar">&times;</button>
        </div>
        <div class="info-modal-body" id="info-modal-body"></div>
        <div class="info-modal-footer">
          <button type="button" class="btn btn-primary" id="info-modal-accept" data-close-info-modal>Aceptar</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-info-modal]');
    if (trigger) {
      e.preventDefault();
      document.querySelector('.mobile-nav.open')?.classList.remove('open');
      document.querySelector('.menu-toggle.active')?.classList.remove('active');
      openInfoModal(trigger.dataset.infoModal);
      return;
    }

    if (e.target.closest('[data-close-info-modal]')) {
      e.preventDefault();
      closeInfoModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('info-modal-overlay')?.classList.contains('open')) {
      closeInfoModal();
    }
  });
}

function initContactSection() {
  const container = document.getElementById('site-contact');
  if (!container) return;

  const locationsHTML = STORE_LOCATIONS.map(loc => `
    <li class="contact-location-item">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
      <span><strong>${loc.address}</strong> — ${loc.city}</span>
    </li>
  `).join('');

  container.innerHTML = `
    <section class="contact-cta-section" id="contacto">
      <div class="container">
        <div class="contact-cta-grid">
          <div class="contact-cta-newsletter">
            <span class="contact-cta-label">Estamos para ayudarte</span>
            <h2>¿Tenés alguna consulta?</h2>
            <p>Suscribite al newsletter para ofertas exclusivas o dejanos tu consulta. Respondemos todas tus dudas sobre productos, talles, envíos y más.</p>
            <form class="contact-newsletter-form" id="contact-newsletter-form">
              <input type="text" name="name" placeholder="Tu nombre" aria-label="Tu nombre">
              <input type="email" name="email" placeholder="Tu email" required aria-label="Tu email">
              <textarea name="message" rows="3" placeholder="Tu consulta (opcional)" aria-label="Tu consulta"></textarea>
              <button type="submit" class="btn btn-primary">Enviar consulta</button>
            </form>
          </div>
          <div class="contact-cta-aside">
            <div class="contact-channels-card">
              <h3>Contactanos</h3>
              <div class="contact-channels-list">
              <a href="tel:${CONTACT.phoneRaw}" class="contact-channel">
                <span class="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                </span>
                <span class="contact-channel-text">
                  <strong>${CONTACT.phone}</strong>
                  <small>Llamanos o escribinos</small>
                </span>
              </a>
              <a href="${CONTACT.whatsapp}" target="_blank" rel="noopener" class="contact-channel">
                <span class="contact-channel-icon contact-channel-icon--wa">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </span>
                <span class="contact-channel-text">
                  <strong>WhatsApp</strong>
                  <small>Chateá con nosotros</small>
                </span>
              </a>
              <a href="mailto:${CONTACT.email}" class="contact-channel contact-channel--email">
                <span class="contact-channel-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </span>
                <span class="contact-channel-text">
                  <strong>${CONTACT.email}</strong>
                  <small>Email</small>
                </span>
              </a>
              <a href="${CONTACT.instagram}" target="_blank" rel="noopener" class="contact-channel">
                <span class="contact-channel-icon contact-channel-icon--ig">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/></svg>
                </span>
                <span class="contact-channel-text">
                  <strong>${CONTACT.instagramHandle}</strong>
                  <small>Seguinos en Instagram</small>
                </span>
              </a>
              </div>
            </div>
            <div class="contact-locations-card">
              <h3>Nuestros locales</h3>
              <p class="contact-locations-zone">Zona Oeste — Buenos Aires</p>
              <ul class="contact-locations-list">${locationsHTML}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;

  document.getElementById('contact-newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('¡Gracias! Recibimos tu consulta. Te responderemos pronto.');
    e.target.reset();
  });
}

function initFooter() {
  const footer = document.getElementById('site-footer');
  if (!footer) return;

  footer.className = 'footer';

  footer.innerHTML = `
    <div class="container">
      <div class="footer-pink-grid">
        <div class="footer-col">
          <a href="https://instagram.com/intima_secretlenceria" target="_blank" class="footer-ig" aria-label="Instagram">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/></svg>
          </a>
          <p><a href="tel:${CONTACT.phoneRaw}">${CONTACT.phoneRaw}</a></p>
          <p><a href="tel:${CONTACT.phoneRaw}">${CONTACT.phone}</a></p>
          <p><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
          <p class="footer-address">Av. Perón 1265 (San Miguel)<br>Av. Perón 1447 (San Miguel)<br>Av. Perón 1665 (San Miguel)<br>Av. Perón 1692 (San Miguel)<br>Av. Balbín 1371 (San Miguel)<br>Av. Rivadavia 18208 (Morón) ZONA OESTE</p>
        </div>
        <div class="footer-col footer-nav">
          <a href="index.html">Inicio</a>
          <a href="productos.html">Productos</a>
          <a href="productos.html?cat=hombre">Hombre</a>
          <a href="productos.html?cat=mujer">Mujer</a>
          <a href="productos.html?cat=niños">Niños</a>
          <a href="index.html#contacto">Contacto</a>
          <a href="#" data-info-modal="compra">Cómo Comprar</a>
          <a href="#" data-info-modal="cambios">Política de Devolución</a>
          <a href="#" data-info-modal="envios">Información de Envíos</a>
          <a href="#" data-info-modal="pagos">Información de Pagos</a>
        </div>
        <div class="footer-col footer-newsletter">
          <h4>Newsletter</h4>
          <form class="footer-newsletter-form" id="footer-newsletter-form">
            <input type="email" placeholder="Email" required aria-label="Email">
            <button type="submit">Enviar</button>
          </form>
        </div>
      </div>
      <div class="footer-pink-bottom">
        <a href="index.html" class="footer-logo-circle">
          <img src="${FOOTER_LOGO_URL}" alt="Íntima Secret Lencería">
        </a>
        <div class="footer-legal">
          <a href="#">Defensa de las y los consumidores. Para reclamos ingresá acá.</a>
          <a href="#">Botón de arrepentimiento</a>
          <p>Copyright Intima Secret Lencería - 30718023749 - 2026. Todos los derechos reservados.</p>
        </div>
      </div>
    </div>
  `;

  document.getElementById('footer-newsletter-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('¡Gracias por suscribirte!');
    e.target.reset();
  });
}

/* ---- Toast ---- */
let cartCount = 0;

function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
    <span>${message}</span>
  `;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

function updateCartCount() {
  document.querySelectorAll('.cart-count').forEach(el => {
    el.textContent = cartCount;
  });
}

function initCartButtons() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-cart]');
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    cartCount++;
    updateCartCount();
    showToast('¡Producto agregado al carrito!');
  });
}

/* ---- Scroll Animations ---- */
let fadeObserver;

function initScrollAnimations() {
  if (!fadeObserver) {
    fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px 0px 0px' });
  }

  document.querySelectorAll('.fade-in:not([data-observed])').forEach(el => {
    el.dataset.observed = '1';
    fadeObserver.observe(el);
  });
}

/* ---- Home Page ---- */
function initHome() {
  const featuredGrid = document.getElementById('featured-products');
  const offersGrid = document.getElementById('offers-products');

  const featuredIds = [4, 2, 3, 1, 9, 6, 7, 5];

  if (featuredGrid) {
    featuredGrid.innerHTML = featuredIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(Boolean)
      .map(p => renderProductCard(p, 'store'))
      .join('');
  }

  if (offersGrid) {
    offersGrid.innerHTML = PRODUCTS.filter(p => p.badge === 'oferta')
      .map(p => renderProductCard(p, 'store'))
      .join('');
  }

  const newProductsGrid = document.getElementById('new-products-grid');
  const newProductIds = [10, 11, 12, 13, 14, 15, 16, 17, 18];
  if (newProductsGrid) {
    newProductsGrid.innerHTML = newProductIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(Boolean)
      .map(p => renderProductCard(p, 'store'))
      .join('');
  }

  initBrandsCarousel();
  initTestimonialsCarousel();
  initScrollAnimations();
}

/* ---- Catalog Page ---- */
function initCatalog() {
  const grid = document.getElementById('catalog-products');
  const countEl = document.getElementById('product-count');
  const tagsEl = document.getElementById('active-filters');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  let activeFilters = {
    category: params.get('cat') || '',
    subcategory: params.get('sub') || '',
    search: params.get('q') || '',
    sizes: [],
    priceRange: '',
    badges: []
  };

  function getFilteredProducts() {
    const searchMatches = activeFilters.search ? searchProducts(activeFilters.search) : null;
    const searchIds = searchMatches ? new Set(searchMatches.map(p => p.id)) : null;

    return PRODUCTS.filter(p => {
      if (searchIds && !searchIds.has(p.id)) return false;
      if (activeFilters.category && p.category !== activeFilters.category) return false;
      if (activeFilters.subcategory && p.subcategory !== activeFilters.subcategory) return false;
      if (activeFilters.badges.length && !activeFilters.badges.includes(p.badge)) return false;
      if (activeFilters.priceRange) {
        const [min, max] = activeFilters.priceRange.split('-').map(Number);
        if (p.price < min || (max && p.price > max)) return false;
      }
      return true;
    });
  }

  function updateSearchUrl() {
    const url = new URL(window.location.href);
    if (activeFilters.search) url.searchParams.set('q', activeFilters.search);
    else url.searchParams.delete('q');
    window.history.replaceState({}, '', url);
  }

  function renderFilters() {
    if (!tagsEl) return;
    const tags = [];
    if (activeFilters.category) tags.push({ key: 'category', label: activeFilters.category });
    if (activeFilters.subcategory) tags.push({ key: 'subcategory', label: activeFilters.subcategory });
    if (activeFilters.search) tags.push({ key: 'search', label: `Búsqueda: ${activeFilters.search}`, value: activeFilters.search });
    activeFilters.badges.forEach(b => tags.push({ key: 'badge', label: b, value: b }));

    tagsEl.innerHTML = tags.map(t => `
      <span class="filter-tag">
        ${t.label}
        <button data-remove="${t.key}" data-value="${t.value || ''}">&times;</button>
      </span>
    `).join('');
  }

  function renderCatalog() {
    let products = getFilteredProducts();
    const sort = document.getElementById('sort-select')?.value;

    if (sort === 'price-asc') products.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') products.sort((a, b) => b.price - a.price);
    else if (sort === 'name') products.sort((a, b) => a.name.localeCompare(b.name));

    grid.innerHTML = products.length
      ? products.map(p => renderProductCard(p, 'store')).join('')
      : `<p style="grid-column:1/-1;text-align:center;padding:48px;color:var(--color-text-muted)">${activeFilters.search ? 'No se encontraron productos para tu búsqueda.' : 'No se encontraron productos con estos filtros.'}</p>`;

    if (countEl) countEl.textContent = `${products.length} producto${products.length !== 1 ? 's' : ''}`;
    renderFilters();
    initScrollAnimations();
  }

  /* Pre-check filters from URL */
  if (activeFilters.category) {
    const catInput = document.querySelector(`input[name="category"][value="${activeFilters.category}"]`);
    if (catInput) catInput.checked = true;
  }

  const badgeParam = params.get('badge');
  if (badgeParam) {
    activeFilters.badges = [badgeParam];
    const badgeInput = document.querySelector(`input[name="badge"][value="${badgeParam}"]`);
    if (badgeInput) badgeInput.checked = true;
  }

  document.querySelectorAll('input[name="category"]').forEach(input => {
    input.addEventListener('change', () => {
      activeFilters.category = input.checked ? input.value : '';
      renderCatalog();
    });
  });

  document.querySelectorAll('input[name="badge"]').forEach(input => {
    input.addEventListener('change', () => {
      if (input.checked) activeFilters.badges.push(input.value);
      else activeFilters.badges = activeFilters.badges.filter(b => b !== input.value);
      renderCatalog();
    });
  });

  document.querySelectorAll('input[name="price"]').forEach(input => {
    input.addEventListener('change', () => {
      activeFilters.priceRange = input.checked ? input.value : '';
      renderCatalog();
    });
  });

  document.getElementById('sort-select')?.addEventListener('change', renderCatalog);

  tagsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove]');
    if (!btn) return;
    const key = btn.dataset.remove;
    const value = btn.dataset.value;
    if (key === 'category') {
      activeFilters.category = '';
      document.querySelectorAll('input[name="category"]').forEach(i => i.checked = false);
    } else if (key === 'subcategory') {
      activeFilters.subcategory = '';
    } else if (key === 'badge') {
      activeFilters.badges = activeFilters.badges.filter(b => b !== value);
      document.querySelector(`input[name="badge"][value="${value}"]`).checked = false;
    } else if (key === 'search') {
      activeFilters.search = '';
      updateSearchUrl();
    }
    renderCatalog();
  });

  window.addEventListener('catalog-search', (e) => {
    activeFilters.search = e.detail.query || '';
    updateSearchUrl();
    renderCatalog();
  });

  /* Mobile filter toggle */
  const filterToggle = document.getElementById('filter-toggle');
  const filtersSidebar = document.getElementById('filters-sidebar');
  const filtersClose = document.getElementById('filters-close');

  filterToggle?.addEventListener('click', () => filtersSidebar?.classList.add('open'));
  filtersClose?.addEventListener('click', () => filtersSidebar?.classList.remove('open'));

  renderCatalog();
}

/* ---- Product Detail ---- */
function initProductDetail() {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'), 10);
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  document.title = `${product.name} — Íntima Secret`;

  const mainImg = document.getElementById('gallery-main-img');
  const thumbsContainer = document.getElementById('gallery-thumbs');
  const infoContainer = document.getElementById('product-info');
  const descriptionContainer = document.getElementById('product-description');

  if (mainImg) mainImg.src = product.images[0];
  if (mainImg) mainImg.alt = product.name;

  if (thumbsContainer) {
    thumbsContainer.innerHTML = product.images.map((img, i) => `
      <button class="gallery-thumb ${i === 0 ? 'active' : ''}" data-img="${img}">
        <img src="${img}" alt="Vista ${i + 1}">
      </button>
    `).join('');

    thumbsContainer.addEventListener('click', (e) => {
      const thumb = e.target.closest('.gallery-thumb');
      if (!thumb) return;
      thumbsContainer.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
      thumb.classList.add('active');
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = thumb.dataset.img;
        mainImg.style.opacity = '1';
      }, 150);
    });
  }

  if (infoContainer) {
    const discount = product.originalPrice
      ? Math.round((1 - product.price / product.originalPrice) * 100)
      : 0;

    infoContainer.innerHTML = `
      ${getBadgeHTML(product.badge)}
      <span class="product-detail-brand">${product.brand}</span>
      <h1>${product.name}</h1>
      <div class="product-detail-price">
        <div class="product-price">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="price-original">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <p class="price-installments">3 cuotas sin interés de <strong>${formatPrice(Math.round(product.price / 3))}</strong></p>
        ${discount ? `<p style="color:var(--color-sale);font-size:0.85rem;font-weight:600;margin-top:4px">${discount}% OFF</p>` : ''}
      </div>

      <div class="color-selector">
        <h4>Color: <span class="color-selected-label" id="color-label">${product.colors[0].name}</span></h4>
        <div class="color-options">
          ${product.colors.map((c, i) => `
            <button type="button" class="color-btn ${i === 0 ? 'active' : ''}" data-color="${c.name}" aria-label="${c.name}" title="${c.name}" style="--swatch-color: ${c.hex}">
              <span class="color-swatch"></span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="size-selector">
        <h4>
          Talle
          <a href="#" class="size-guide-link">Guía de talles</a>
        </h4>
        <div class="size-options">
          ${product.sizes.map((s, i) => `
            <button type="button" class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
          `).join('')}
        </div>
      </div>

      <div class="product-actions">
        <div class="quantity-selector" role="group" aria-label="Cantidad">
          <button type="button" class="quantity-btn" id="quantity-minus" aria-label="Disminuir cantidad" disabled>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <input type="number" class="quantity-input" id="product-quantity" value="1" min="1" max="99" aria-label="Cantidad">
          <button type="button" class="quantity-btn" id="quantity-plus" aria-label="Aumentar cantidad">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
        <button type="button" class="btn btn-primary" id="add-to-cart">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          Agregar al carrito
        </button>
      </div>

      <div class="trust-blocks">
        <div class="trust-block">
          <div class="trust-block-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
          </div>
          <div>
            <h5>Envío a todo el país</h5>
            <p>Calculá el costo con tu código postal. Retiro gratis en sucursales.</p>
          </div>
        </div>
        <div class="trust-block">
          <div class="trust-block-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
          </div>
          <div>
            <h5>3 cuotas sin interés</h5>
            <p>Todas las tarjetas. También Mercado Pago y transferencia.</p>
          </div>
        </div>
        <div class="trust-block">
          <div class="trust-block-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          </div>
          <div>
            <h5>Cambios y devoluciones</h5>
            <p>30 días para cambiar. Política clara y sin complicaciones.</p>
          </div>
        </div>
        <div class="trust-block">
          <div class="trust-block-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div>
            <h5>Compra protegida</h5>
            <p>+15 años de experiencia. Atención personalizada en 6 sucursales.</p>
          </div>
        </div>
      </div>
    `;

    const colorLabel = infoContainer.querySelector('#color-label');
    infoContainer.querySelectorAll('.color-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        infoContainer.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        if (colorLabel) colorLabel.textContent = btn.dataset.color;
      });
    });

    infoContainer.querySelectorAll('.size-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        infoContainer.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    const quantityInput = document.getElementById('product-quantity');
    const minusBtn = document.getElementById('quantity-minus');
    const plusBtn = document.getElementById('quantity-plus');

    function getQuantity() {
      const value = parseInt(quantityInput?.value, 10);
      return Number.isFinite(value) && value > 0 ? value : 1;
    }

    function setQuantity(value) {
      const qty = Math.min(99, Math.max(1, value));
      if (quantityInput) quantityInput.value = qty;
      minusBtn?.toggleAttribute('disabled', qty <= 1);
      plusBtn?.toggleAttribute('disabled', qty >= 99);
    }

    minusBtn?.addEventListener('click', () => setQuantity(getQuantity() - 1));
    plusBtn?.addEventListener('click', () => setQuantity(getQuantity() + 1));
    quantityInput?.addEventListener('change', () => setQuantity(getQuantity()));
    quantityInput?.addEventListener('blur', () => setQuantity(getQuantity()));

    document.getElementById('add-to-cart')?.addEventListener('click', () => {
      const qty = getQuantity();
      cartCount += qty;
      updateCartCount();
      showToast(qty === 1 ? '¡Producto agregado al carrito!' : `¡${qty} productos agregados al carrito!`);
    });
  }

  if (descriptionContainer) {
    descriptionContainer.innerHTML = `
      <div class="product-description-inner">
        <h2 class="product-description-title">Descripción del producto</h2>
        <p class="product-description-text">${product.description}</p>
      </div>
    `;
  }

  /* Related products */
  const relatedProducts = PRODUCTS
    .filter(p => p.id !== product.id && p.category === product.category)
    .slice(0, 8);

  const relatedSection = document.querySelector('.related-products-section');
  if (!relatedProducts.length) {
    relatedSection?.remove();
  } else {
    initProductsCarousel({
      carouselId: 'related-products-carousel',
      trackId: 'related-products-track',
      dotsId: 'related-products-dots',
      prevId: 'related-products-prev',
      nextId: 'related-products-next',
      products: relatedProducts,
      dotsLabel: 'relacionados',
      autoplayMs: 6000,
      getPerView: getRelatedProductsPerView
    });
  }
}

/* ---- Banner Carousel ---- */
function renderBrandsMarqueeSet(brands, hidden = false) {
  const logos = brands.map(b => `
    <a class="brands-marquee-link" href="productos.html" title="${b.name}"${hidden ? ' tabindex="-1"' : ''}>
      <img src="${b.src}" alt="${hidden ? '' : b.name}" loading="lazy" width="120" height="52"${hidden ? ' aria-hidden="true"' : ''}>
    </a>
  `).join('');

  return `<div class="brands-marquee-set"${hidden ? ' aria-hidden="true"' : ''}>${logos}</div>`;
}

function initBrandsCarousel() {
  const track = document.getElementById('brands-track');
  if (!track) return;

  track.innerHTML =
    renderBrandsMarqueeSet(BRANDS) +
    renderBrandsMarqueeSet(BRANDS, true);
}

function initBannerCarousel() {
  const track = document.getElementById('banner-track');
  const dotsContainer = document.getElementById('banner-dots');
  if (!track || !dotsContainer) return;

  const slides = track.querySelectorAll('.banner-slide');
  let current = 0;
  let autoplay;

  const dots = [];

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startAutoplay() {
    autoplay = setInterval(next, 5500);
  }

  function resetAutoplay() {
    clearInterval(autoplay);
    startAutoplay();
  }

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = `carousel-dot${i === 0 ? ' active' : ''}`;
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => { goTo(i); resetAutoplay(); });
    dotsContainer.appendChild(dot);
    dots.push(dot);
  });

  document.getElementById('banner-next')?.addEventListener('click', () => { next(); resetAutoplay(); });
  document.getElementById('banner-prev')?.addEventListener('click', () => { prev(); resetAutoplay(); });

  startAutoplay();
}

function getProductsCarouselPerView() {
  const w = window.innerWidth;
  if (w >= 1024) return 4;
  if (w >= 640) return 3;
  return 2;
}

function getRelatedProductsPerView() {
  const w = window.innerWidth;
  if (w >= 1024) return 5;
  if (w >= 768) return 4;
  if (w >= 480) return 3;
  return 2;
}

function syncStoreCarouselMetrics(carousel, perView) {
  const container = carousel.closest('.container');
  if (!container) return;

  const containerStyles = getComputedStyle(container);
  const padX = parseFloat(containerStyles.paddingLeft) + parseFloat(containerStyles.paddingRight);
  const sampleInner = carousel.querySelector('.products-carousel-slide-inner');
  const gap = parseFloat(getComputedStyle(sampleInner || carousel).getPropertyValue('--carousel-gap')) || 12;
  const available = container.clientWidth - padX;
  const cardWidth = Math.floor((available - gap * (perView - 1)) / perView);

  carousel.style.setProperty('--store-card-w', `${Math.max(cardWidth, 0)}px`);
}

function initProductsCarousel({
  carouselId,
  trackId,
  dotsId,
  prevId,
  nextId,
  products,
  dotsLabel = 'productos',
  autoplayMs = 7000,
  getPerView = getProductsCarouselPerView,
  cardStyle = 'store'
}) {
  const carousel = document.getElementById(carouselId);
  const track = document.getElementById(trackId);
  const dotsContainer = document.getElementById(dotsId);
  const prevBtn = document.getElementById(prevId);
  const nextBtn = document.getElementById(nextId);
  if (!carousel || !track || !dotsContainer || !products.length) return;

  let current = 0;
  let slideCount = 0;
  let autoplay;

  function build() {
    clearInterval(autoplay);
    const perView = getPerView();
    const slides = [];

    for (let i = 0; i < products.length; i += perView) {
      slides.push(products.slice(i, i + perView));
    }

    slideCount = slides.length;
    current = Math.min(current, Math.max(slideCount - 1, 0));
    track.innerHTML = slides.map(chunk => `
      <div class="products-carousel-slide">
        <div class="products-carousel-slide-inner" style="--per-view:${perView}">
          ${chunk.map(p => renderProductCard(p, cardStyle)).join('')}
        </div>
      </div>
    `).join('');

    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === current ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Página ${i + 1} de ${dotsLabel}`);
      dot.addEventListener('click', () => { goTo(i); resetAutoplay(); });
      dotsContainer.appendChild(dot);
    });

    carousel.classList.toggle('is-single-slide', slideCount <= 1);
    if (carousel.classList.contains('products-carousel--store')) {
      syncStoreCarouselMetrics(carousel, perView);
    }
    goTo(current, false);
    if (slideCount > 1) {
      autoplay = setInterval(() => goTo(current + 1), autoplayMs);
    }
  }

  function goTo(index, animate = true) {
    if (!slideCount) return;
    current = (index + slideCount) % slideCount;
    track.style.transition = animate ? 'transform 0.45s ease' : 'none';
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function resetAutoplay() {
    clearInterval(autoplay);
    if (slideCount > 1) autoplay = setInterval(() => goTo(current + 1), autoplayMs);
  }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 150);
  });

  build();
}

/* ---- Testimonials ---- */
function getTestimonialsPerView() {
  const w = window.innerWidth;
  if (w >= 992) return 3;
  if (w >= 768) return 2;
  return 1;
}

function initTestimonialsCarousel() {
  const carousel = document.getElementById('testimonials-carousel');
  const track = document.getElementById('testimonials-track');
  const dotsContainer = document.getElementById('testimonials-dots');
  const prevBtn = document.getElementById('testimonials-prev');
  const nextBtn = document.getElementById('testimonials-next');
  if (!carousel || !track || !dotsContainer) return;

  const sourceCards = [...track.querySelectorAll('.testimonial-card')].map(card => card.outerHTML);
  if (!sourceCards.length) return;

  let current = 0;
  let slideCount = 0;
  let autoplay;

  function build() {
    clearInterval(autoplay);
    const perView = getTestimonialsPerView();
    const slides = [];

    for (let i = 0; i < sourceCards.length; i += perView) {
      slides.push(sourceCards.slice(i, i + perView));
    }

    slideCount = slides.length;
    current = Math.min(current, Math.max(slideCount - 1, 0));
    track.innerHTML = slides.map(chunk => `
      <div class="testimonials-carousel-slide">
        <div class="testimonials-carousel-slide-inner" style="--per-view:${perView}">
          ${chunk.join('')}
        </div>
      </div>
    `).join('');

    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === current ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Página ${i + 1} de testimonios`);
      dot.addEventListener('click', () => { goTo(i); resetAutoplay(); });
      dotsContainer.appendChild(dot);
    });

    carousel.classList.toggle('is-single-slide', slideCount <= 1);
    goTo(current, false);
    if (slideCount > 1) {
      autoplay = setInterval(() => goTo(current + 1), 6000);
    }
  }

  function goTo(index, animate = true) {
    if (!slideCount) return;
    current = (index + slideCount) % slideCount;
    track.style.transition = animate ? 'transform 0.45s ease' : 'none';
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  function resetAutoplay() {
    clearInterval(autoplay);
    if (slideCount > 1) autoplay = setInterval(() => goTo(current + 1), 6000);
  }

  prevBtn?.addEventListener('click', () => { goTo(current - 1); resetAutoplay(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); resetAutoplay(); });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(build, 150);
  });

  build();
}

/* ---- Init ---- */
document.addEventListener('DOMContentLoaded', () => {
  initInfoModals();
  initHeader();
  initContactSection();
  initFooter();
  initCartButtons();

  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  else if (page === 'catalog') initCatalog();
  else if (page === 'product') initProductDetail();

  initScrollAnimations();
});
