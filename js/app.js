// 1. ESTADO DE LA APLICACIÓN (productos agregados al carrito)
let carrito = [];

// 2. SELECCIÓN DE ELEMENTOS DEL DOM
const pantallas = document.querySelectorAll('.pantalla');
const botonesNavegacion = document.querySelectorAll('[data-ir]');
const enlacesMenu = document.querySelectorAll('.enlace-menu');

const btnMenu = document.getElementById('btn-menu');
const menuPrincipal = document.getElementById('menu-principal');

const formBuscador = document.getElementById('form-buscador');
const inputBuscar = document.getElementById('input-buscar');
const btnMicrofono = document.getElementById('btn-microfono');
const mensajeBusqueda = document.getElementById('mensaje-busqueda');

const botonesFiltro = document.querySelectorAll('.btn-filtro');
const listaTarjetas = document.getElementById('lista-tarjetas');
const tarjetas = document.querySelectorAll('.tarjeta');
const contadorCarrito = document.getElementById('contador-carrito');

const listaCarrito = document.getElementById('lista-carrito');
const totalCarrito = document.getElementById('total-carrito');
const formConfirmar = document.getElementById('form-confirmar');
const campoModalidad = document.getElementById('modalidad');
const campoHorario = document.getElementById('horario');
const campoNombre = document.getElementById('nombre');
const campoCelular = document.getElementById('celular');
const mensajeError = document.getElementById('mensaje-error');

const modalConfirmacion = document.getElementById('modal-confirmacion');
const textoModal = document.getElementById('texto-modal');
const btnVolverModal = document.getElementById('btn-volver-modal');

const botonesRepetir = document.querySelectorAll('.btn-repetir');

// 3. FUNCIÓN PARA CAMBIAR DE PANTALLA
function mostrarPantalla(idDestino) {
  // Ocultamos todas las secciones y mostramos solo la elegida
  pantallas.forEach((pantalla) => {
    pantalla.classList.toggle('oculto', pantalla.id !== idDestino);
  });

  // Resaltamos el botón activo en el menú superior
  enlacesMenu.forEach((enlace) => {
    enlace.classList.toggle('activo', enlace.dataset.ir === idDestino);
  });

  // Cerramos el menú móvil después de elegir una opción
  menuPrincipal.classList.remove('abierto');
  btnMenu.setAttribute('aria-expanded', 'false');

  // Si entramos a Confirmar pedido, actualizamos el resumen
  if (idDestino === 'confirmar') {
    actualizarResumenCarrito();
  }
}

// 4. EVENTOS DE NAVEGACIÓN Y MENÚ MÓVIL
botonesNavegacion.forEach((boton) => {
  boton.addEventListener('click', (evento) => {
    evento.preventDefault();
    mostrarPantalla(boton.dataset.ir);
  });
});

btnMenu.addEventListener('click', () => {
  const estaAbierto = menuPrincipal.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', String(estaAbierto));
});

// 5. BUSCADOR (LUPA Y MICRÓFONO)
formBuscador.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = inputBuscar.value.trim().toLowerCase();

  tarjetas.forEach((tarjeta) => {
    if (tarjeta.dataset.descartada === 'true') return;
    const contenido = (tarjeta.dataset.puesto + ' ' + tarjeta.dataset.producto).toLowerCase();
    tarjeta.classList.toggle('oculto', !contenido.includes(texto));
  });

  mensajeBusqueda.textContent = texto
    ? `Mostrando resultados para "${texto}".`
    : 'Mostrando todos los productos disponibles.';
});

btnMicrofono.addEventListener('click', () => {
  // Simulación sencilla para principiantes sin APIs externas
  inputBuscar.value = 'pollo';
  mensajeBusqueda.textContent = 'Búsqueda por voz simulada: "pollo". Presiona la lupa para filtrar.';
});

// 6. FILTROS (POR CERCANÍA, PRECIO Y CALIFICACIÓN)
botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => {
    botonesFiltro.forEach((b) => b.classList.remove('activo'));
    boton.classList.add('activo');

    const tipo = boton.dataset.filtro;
    const arregloTarjetas = Array.from(listaTarjetas.children);

    arregloTarjetas.sort((a, b) => {
      if (tipo === 'precio') {
        return Number(a.dataset.precio) - Number(b.dataset.precio);
      }
      if (tipo === 'calificacion') {
        return Number(b.dataset.calificacion) - Number(a.dataset.calificacion);
      }
      // Por cercanía (1 es más cercano)
      return Number(a.dataset.cercania) - Number(b.dataset.cercania);
    });

    arregloTarjetas.forEach((tarjeta) => listaTarjetas.appendChild(tarjeta));
  });
});

// 7. BOTONES "AGREGAR" Y "DESCARTAR" DE CADA TARJETA
tarjetas.forEach((tarjeta) => {
  const btnAgregar = tarjeta.querySelector('.btn-agregar');
  const btnDescartar = tarjeta.querySelector('.btn-descartar');

  btnAgregar.addEventListener('click', () => {
    const id = tarjeta.dataset.id;
    const yaExiste = carrito.some((item) => item.id === id);

    if (!yaExiste) {
      carrito.push({
        id: id,
        puesto: tarjeta.dataset.puesto,
        producto: tarjeta.dataset.producto,
        precio: Number(tarjeta.dataset.precio)
      });
      // Criterio de aceptación: cambiar el texto del botón a "✓ Agregado"
      btnAgregar.textContent = '✓ Agregado';
    } else {
      carrito = carrito.filter((item) => item.id !== id);
      btnAgregar.textContent = 'Agregar';
    }

    contadorCarrito.textContent = String(carrito.length);
  });

  btnDescartar.addEventListener('click', () => {
    tarjeta.dataset.descartada = 'true';
    tarjeta.classList.add('oculto');
  });
});

// 8. ACTUALIZAR RESUMEN DEL CARRITO (PANTALLA 2)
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

// 9. VALIDACIÓN Y CONFIRMACIÓN DEL PEDIDO (PANTALLA 2)
formConfirmar.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const modalidad = campoModalidad.value.trim();
  const horario = campoHorario.value.trim();
  const nombre = campoNombre.value.trim();
  const celular = campoCelular.value.trim();

  // Verificamos que haya productos en el carrito
  if (carrito.length === 0) {
    mensajeError.textContent = 'Primero debes agregar al menos un producto en la pantalla Pedir.';
    return;
  }

  // Verificamos campos vacíos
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

  // Verificamos que el celular tenga exactamente 9 dígitos numéricos
  if (!/^\d{9}$/.test(celular)) {
    mensajeError.textContent = 'El celular debe tener exactamente 9 dígitos numéricos (sin espacios ni letras).';
    return;
  }

  // Si todo es correcto, limpiamos el error y mostramos la ventana emergente
  mensajeError.textContent = '';
  textoModal.textContent =
    `Gracias, ${nombre}. Tu pedido (${modalidad}) ha sido registrado para el horario de las ${horario}.`;
  modalConfirmacion.classList.remove('oculto');
});

// Botón "Volver" de la ventana emergente
btnVolverModal.addEventListener('click', () => {
  modalConfirmacion.classList.add('oculto');
  mostrarPantalla('mis-pedidos');
});

// 10. BOTÓN "REPETIR" EN MIS PEDIDOS (PANTALLA 3)
botonesRepetir.forEach((boton) => {
  boton.addEventListener('click', () => {
    carrito = [{
      id: 'repetido-' + Date.now(),
      puesto: boton.dataset.puesto,
      producto: boton.dataset.producto,
      precio: Number(boton.dataset.precio)
    }];
    contadorCarrito.textContent = String(carrito.length);
    mostrarPantalla('confirmar');
  });
});