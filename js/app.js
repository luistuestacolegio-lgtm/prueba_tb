// =========================================================
// 1. DATOS DEL CATÁLOGO (3 recomendados por IA + 6 extra para búsqueda)
// =========================================================
const catalogo = [
  {
    id: 'pollo',
    recomendado: true,
    puesto: 'Avícola Doña Rosa · Puesto 14',
    producto: 'Pollo fresco entero (1 kg)',
    precio: 11.50,
    disponible: true,
    cercania: 1,
    calificacion: 4.9,
    etiquetaFoto: 'Pollo fresco',
    fondoFoto: '%23E6F2F3',
    colorFoto: '%23FF8A3D'
  },
  {
    id: 'papa',
    recomendado: true,
    puesto: 'Verdulería Don Lucho · Puesto 8',
    producto: 'Papa amarilla tumbay (1 kg)',
    precio: 4.80,
    disponible: true,
    cercania: 2,
    calificacion: 4.7,
    etiquetaFoto: 'Papa amarilla',
    fondoFoto: '%23FFF3E0',
    colorFoto: '%23E0A800'
  },
  {
    id: 'frutas',
    recomendado: true,
    puesto: 'Frutería La Limeña · Puesto 22',
    producto: 'Mandarina dulce de Huaral (1 kg)',
    precio: 5.50,
    disponible: false,
    cercania: 3,
    calificacion: 4.8,
    etiquetaFoto: 'Frutas frescas',
    fondoFoto: '%23E8F5E9',
    colorFoto: '%23FF8A3D'
  },
  // Productos adicionales que aparecen al buscar
  {
    id: 'pechuga',
    recomendado: false,
    puesto: 'Avícola Doña Rosa · Puesto 14',
    producto: 'Pechuga de pollo sin hueso (1 kg)',
    precio: 16.00,
    disponible: true,
    cercania: 1,
    calificacion: 4.9,
    etiquetaFoto: 'Pechuga',
    fondoFoto: '%23E6F2F3',
    colorFoto: '%23FF8A3D'
  },
  {
    id: 'limon',
    recomendado: false,
    puesto: 'Verdulería Don Lucho · Puesto 8',
    producto: 'Limón sutil de Piura (1 kg)',
    precio: 6.20,
    disponible: true,
    cercania: 2,
    calificacion: 4.7,
    etiquetaFoto: 'Limón sutil',
    fondoFoto: '%23E8F5E9',
    colorFoto: '%232E7D32'
  },
  {
    id: 'tomate',
    recomendado: false,
    puesto: 'Verdulería Santa Anita · Puesto 19',
    producto: 'Tomate italiano fresco (1 kg)',
    precio: 4.50,
    disponible: true,
    cercania: 4,
    calificacion: 4.6,
    etiquetaFoto: 'Tomate',
    fondoFoto: '%23FFEBEE',
    colorFoto: '%23C62828'
  },
  {
    id: 'pescado',
    recomendado: false,
    puesto: 'Pescadería El Callao · Puesto 3',
    producto: 'Filete de bonito fresco (1 kg)',
    precio: 14.00,
    disponible: true,
    cercania: 2,
    calificacion: 4.8,
    etiquetaFoto: 'Pescado bonito',
    fondoFoto: '%23E3F2FD',
    colorFoto: '%231F6F78'
  },
  {
    id: 'huevos',
    recomendado: false,
    puesto: 'Abarrotes Don Pepe · Puesto 11',
    producto: 'Huevos pardos de corral (1 kg)',
    precio: 9.80,
    disponible: true,
    cercania: 3,
    calificacion: 4.8,
    etiquetaFoto: 'Huevos',
    fondoFoto: '%23FFF8E1',
    colorFoto: '%23D97706'
  },
  {
    id: 'arroz',
    recomendado: false,
    puesto: 'Abarrotes Don Pepe · Puesto 11',
    producto: 'Arroz superior costeño (1 kg)',
    precio: 4.90,
    disponible: true,
    cercania: 3,
    calificacion: 4.7,
    etiquetaFoto: 'Arroz',
    fondoFoto: '%23F1F5F9',
    colorFoto: '%231F6F78'
  }
];

// =========================================================
// 2. ESTADO DE LA APLICACIÓN
// =========================================================
let carrito = [];
let filtroActivo = 'cercania';
let textoBusqueda = '';
const idsDescartados = new Set();

// Pedidos iniciales de ejemplo si aún no hay historial guardado
const pedidosPorDefecto = [
  {
    id: 'ejemplo-1',
    horario: '19:00',
    modalidad: 'Delivery a domicilio',
    total: 11.50,
    productos: [
      { id: 'pollo', puesto: 'Avícola Doña Rosa · Puesto 14', producto: 'Pollo fresco entero (1 kg)', precio: 11.50 }
    ]
  },
  {
    id: 'ejemplo-2',
    horario: '15:00',
    modalidad: 'Recojo en puesto',
    total: 4.80,
    productos: [
      { id: 'papa', puesto: 'Verdulería Don Lucho · Puesto 8', producto: 'Papa amarilla tumbay (1 kg)', precio: 4.80 }
    ]
  }
];

// Cargamos el historial real desde localStorage
let historialPedidos = JSON.parse(localStorage.getItem('caserita_pedidos')) || pedidosPorDefecto;

// =========================================================
// 3. SELECCIÓN DE ELEMENTOS DEL DOM
// =========================================================
const pantallas = document.querySelectorAll('.pantalla');
const botonesNavegacion = document.querySelectorAll('[data-ir]');
const enlacesMenu = document.querySelectorAll('.enlace-menu');

const btnMenu = document.getElementById('btn-menu');
const menuPrincipal = document.getElementById('menu-principal');

const formBuscador = document.getElementById('form-buscador');
const inputBuscar = document.getElementById('input-buscar');
const btnMicrofono = document.getElementById('btn-microfono');
const mensajeBusqueda = document.getElementById('mensaje-busqueda');
const tituloLista = document.getElementById('titulo-lista');

const botonesFiltro = document.querySelectorAll('.btn-filtro');
const listaTarjetas = document.getElementById('lista-tarjetas');
const contadorCarrito = document.getElementById('contador-carrito');

const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const formConfirmar = document.getElementById('form-confirmar');
const campoModalidad = document.getElementById('modalidad');
const campoHorario = document.getElementById('horario');
const campoNombre = document.getElementById('nombre');
const campoCelular = document.getElementById('celular');
const mensajeError = document.getElementById('mensaje-error');

const estadoActual = document.getElementById('estado-actual');
const listaUltimos = document.getElementById('lista-ultimos');

const modalConfirmacion = document.getElementById('modal-confirmacion');
const textoModal = document.getElementById('texto-modal');
const btnVolverModal = document.getElementById('btn-volver-modal');

// =========================================================
// 4. FUNCIONES DE APOYO
// =========================================================

// Quita tildes y pasa a minúsculas para que "limon" encuentre "Limón"
function normalizarTexto(texto) {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

// Genera una imagen SVG en línea para cada producto
function crearFotoSVG(item) {
  return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 180'><rect width='320' height='180' fill='${item.fondoFoto}'/><circle cx='160' cy='80' r='34' fill='${item.colorFoto}'/><text x='160' y='150' font-family='sans-serif' font-size='20' text-anchor='middle' fill='%231F6F78'>${item.etiquetaFoto}</text></svg>`;
}

// Cambia entre pantallas
function mostrarPantalla(idDestino) {
  pantallas.forEach((pantalla) => {
    pantalla.classList.toggle('oculto', pantalla.id !== idDestino);
  });

  enlacesMenu.forEach((enlace) => {
    enlace.classList.toggle('activo', enlace.dataset.ir === idDestino);
  });

  menuPrincipal.classList.remove('abierto');
  btnMenu.setAttribute('aria-expanded', 'false');

  if (idDestino === 'confirmar') {
    actualizarResumenCarrito();
  }
  if (idDestino === 'mis-pedidos') {
    renderizarMisPedidos();
  }
}

// =========================================================
// 5. DIBUJAR TARJETAS (RECOMENDADOS O RESULTADOS DE BÚSQUEDA)
// =========================================================
function renderizarTarjetas() {
  const termino = normalizarTexto(textoBusqueda);

  // Si no hay búsqueda, mostramos solo las 3 recomendadas por IA.
  // Si hay búsqueda, buscamos en TODO el catálogo (9 productos).
  let productosVisibles = catalogo.filter((item) => {
    if (idsDescartados.has(item.id)) return false;

    if (!termino) {
      return item.recomendado;
    }

    const textoItem = normalizarTexto(`${item.puesto} ${item.producto}`);
    return textoItem.includes(termino);
  });

  // Ordenamos según el filtro activo
  productosVisibles.sort((a, b) => {
    if (filtroActivo === 'precio') return a.precio - b.precio;
    if (filtroActivo === 'calificacion') return b.calificacion - a.calificacion;
    return a.cercania - b.cercania;
  });

  // Actualizamos título y mensaje de ayuda
  if (termino) {
    tituloLista.textContent = `Resultados de búsqueda (${productosVisibles.length})`;
    mensajeBusqueda.textContent = productosVisibles.length > 0
      ? `Mostrando ${productosVisibles.length} producto(s) para "${textoBusqueda}". Borra el buscador para ver los recomendados.`
      : `No encontramos "${textoBusqueda}". Prueba con: pollo, papa, limón, tomate, pescado, huevos o arroz.`;
  } else {
    tituloLista.textContent = 'Establecimientos recomendados por IA';
    mensajeBusqueda.textContent = '';
  }

  // Dibujamos las tarjetas en el DOM
  listaTarjetas.innerHTML = '';

  productosVisibles.forEach((item) => {
    const estaEnCarrito = carrito.some((prod) => prod.id === item.id);

    const tarjeta = document.createElement('article');
    tarjeta.className = 'tarjeta';

    tarjeta.innerHTML = `
      <span class="etiqueta-ia">${item.recomendado ? 'Sugerido por IA' : 'Catálogo de mercado'}</span>
      <img src="${crearFotoSVG(item)}" alt="Foto ilustrativa de ${item.producto} en ${item.puesto}">
      <h3>${item.puesto}</h3>
      <p class="producto">${item.producto}</p>
      <p class="precio">S/ ${item.precio.toFixed(2)}</p>
      <p class="estado ${item.disponible ? 'disponible' : 'agotado'}">
        ${item.disponible ? 'Disponible' : 'Agotado'}
      </p>
      <div class="acciones-tarjeta">
        <button type="button" class="btn-accion btn-agregar" ${item.disponible ? '' : 'disabled'}>
          ${!item.disponible ? 'Agotado' : (estaEnCarrito ? '✓ Agregado' : 'Agregar')}
        </button>
        <button type="button" class="btn-secundario btn-descartar">Descartar</button>
      </div>
    `;

    // Evento "Agregar"
    const btnAgregar = tarjeta.querySelector('.btn-agregar');
    btnAgregar.addEventListener('click', () => {
      const yaExiste = carrito.some((prod) => prod.id === item.id);

      if (!yaExiste) {
        carrito.push({
          id: item.id,
          puesto: item.puesto,
          producto: item.producto,
          precio: item.precio
        });
        btnAgregar.textContent = '✓ Agregado';
      } else {
        carrito = carrito.filter((prod) => prod.id !== item.id);
        btnAgregar.textContent = 'Agregar';
      }

      contadorCarrito.textContent = String(carrito.length);
    });

    // Evento "Descartar"
    const btnDescartar = tarjeta.querySelector('.btn-descartar');
    btnDescartar.addEventListener('click', () => {
      idsDescartados.add(item.id);
      renderizarTarjetas();
    });

    listaTarjetas.appendChild(tarjeta);
  });
}

// =========================================================
// 6. RESUMEN DEL CARRITO (PANTALLA 2)
// =========================================================
function actualizarResumenCarrito() {
  listaCarrito.innerHTML = '';

  if (carrito.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'Aún no has agregado productos.';
    listaCarrito.appendChild(li);
    totalCarrito.textContent = 'S/ 0.00';
    return;
  }

  let total = 0;
  carrito.forEach((item) => {
    total += item.precio;
    const li = document.createElement('li');
    li.textContent = `${item.producto} (${item.puesto}) — S/ ${item.precio.toFixed(2)}`;
    listaCarrito.appendChild(li);
  });

  totalCarrito.textContent = `S/ ${total.toFixed(2)}`;
}

// =========================================================
// 7. HISTORIAL REAL Y BOTÓN "REPETIR" (PANTALLA 3)
// =========================================================
function renderizarMisPedidos() {
  // Mostramos el horario del pedido más reciente en la tarjeta superior
  if (historialPedidos.length > 0) {
    estadoActual.textContent = `En camino · llega a las ${historialPedidos[0].horario}`;
  }

  listaUltimos.innerHTML = '';

  historialPedidos.forEach((pedido) => {
    const li = document.createElement('li');
    li.className = 'item-pedido';

    // Resumimos los nombres de los productos de ese pedido
    const nombresProductos = pedido.productos.map((p) => p.producto).join(', ');

    li.innerHTML = `
      <div>
        <strong>${nombresProductos}</strong>
        <p>${pedido.modalidad} · Horario: ${pedido.horario} · Total: S/ ${pedido.total.toFixed(2)}</p>
      </div>
      <button type="button" class="btn-accion btn-repetir">Repetir</button>
    `;

    // Al pulsar "Repetir", copiamos TODOS los productos de ese pedido al carrito
    const btnRepetir = li.querySelector('.btn-repetir');
    btnRepetir.addEventListener('click', () => {
      carrito = pedido.productos.map((p) => ({ ...p }));
      contadorCarrito.textContent = String(carrito.length);
      renderizarTarjetas(); // Sincroniza los botones "✓ Agregado" en Pedir
      mostrarPantalla('confirmar');
    });

    listaUltimos.appendChild(li);
  });
}

// =========================================================
// 8. EVENTOS PRINCIPALES
// =========================================================

// Navegación
botonesNavegacion.forEach((boton) => {
  boton.addEventListener('click', (evento) => {
    evento.preventDefault();
    mostrarPantalla(boton.dataset.ir);
  });
});

// Menú móvil ☰
btnMenu.addEventListener('click', () => {
  const estaAbierto = menuPrincipal.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', String(estaAbierto));
});

// Buscador (al enviar con lupa o Enter)
formBuscador.addEventListener('submit', (evento) => {
  evento.preventDefault();
  textoBusqueda = inputBuscar.value;
  renderizarTarjetas();
});

// Si el usuario borra el texto del buscador, vuelve a mostrar los 3 recomendados
inputBuscar.addEventListener('input', () => {
  if (inputBuscar.value.trim() === '') {
    textoBusqueda = '';
    renderizarTarjetas();
  }
});

// Botón micrófono (simula voz y busca de inmediato)
btnMicrofono.addEventListener('click', () => {
  inputBuscar.value = 'pollo';
  textoBusqueda = 'pollo';
  renderizarTarjetas();
});

// Filtros
botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => {
    botonesFiltro.forEach((b) => b.classList.remove('activo'));
    boton.classList.add('activo');
    filtroActivo = boton.dataset.filtro;
    renderizarTarjetas();
  });
});

// Validar y guardar pedido real en Pantalla 2
formConfirmar.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const modalidad = campoModalidad.value.trim();
  const horario = campoHorario.value.trim();
  const nombre = campoNombre.value.trim();
  const celular = campoCelular.value.trim();

  if (carrito.length === 0) {
    mensajeError.textContent = 'Primero debes agregar al menos un producto en la pantalla Pedir.';
    return;
  }
  if (!modalidad) {
    mensajeError.textContent = 'Por favor, selecciona si prefieres Recojo o Delivery.';
    return;
  }
  if (!horario) {
    mensajeError.textContent = 'Por favor, elige un horario de entrega.';
    return;
  }
  if (!nombre) {
    mensajeError.textContent = 'Por favor, escribe tu nombre completo.';
    return;
  }
  if (!/^\d{9}$/.test(celular)) {
    mensajeError.textContent = 'El celular debe tener exactamente 9 dígitos numéricos (sin espacios ni letras).';
    return;
  }

  // Calculamos el total y guardamos el pedido REAL al inicio del historial
  const total = carrito.reduce((suma, item) => suma + item.precio, 0);
  const nuevoPedido = {
    id: 'pedido-' + Date.now(),
    horario: horario,
    modalidad: modalidad,
    nombre: nombre,
    total: total,
    productos: carrito.map((p) => ({ ...p }))
  };

  historialPedidos.unshift(nuevoPedido);
  localStorage.setItem('caserita_pedidos', JSON.stringify(historialPedidos));

  // Limpiamos carrito y errores para el próximo pedido
  carrito = [];
  contadorCarrito.textContent = '0';
  mensajeError.textContent = '';
  formConfirmar.reset();
  renderizarTarjetas();

  // Mostramos ventana emergente de confirmación
  textoModal.textContent =
    `Gracias, ${nombre}. Tu pedido (${modalidad}) ha sido registrado para el horario de las ${horario}.`;
  modalConfirmacion.classList.remove('oculto');
});

// Botón "Volver" del modal → lleva a Mis pedidos con el registro nuevo ya visible
btnVolverModal.addEventListener('click', () => {
  modalConfirmacion.classList.add('oculto');
  mostrarPantalla('mis-pedidos');
});

// =========================================================
// 9. ARRANQUE INICIAL
// =========================================================
renderizarTarjetas();
renderizarMisPedidos();