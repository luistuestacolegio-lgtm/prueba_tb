// Arreglo donde guardamos los productos agregados al carrito
let carrito = [];

// 1. SELECCIÓN DE ELEMENTOS DEL DOM
const btnMenu = document.getElementById("btn-menu");
const menuPrincipal = document.getElementById("menu-principal");
const enlacesMenu = document.querySelectorAll(".enlace-menu");
const logoInicio = document.querySelector(".logo");
const pantallas = document.querySelectorAll(".pantalla");

// Elementos de Inicio y navegación entre pantallas
const btnEmpezar = document.getElementById("btn-empezar");
const btnIrConfirmar = document.getElementById("btn-ir-confirmar");

// Elementos de Pantalla 1: Pedir
const inputBusqueda = document.getElementById("input-busqueda");
const btnLupa = document.getElementById("btn-lupa");
const btnMicrofono = document.getElementById("btn-microfono");
const estadoBusqueda = document.getElementById("estado-busqueda");
const botonesFiltro = document.querySelectorAll(".btn-filtro");
const contenedorTarjetas = document.getElementById("contenedor-tarjetas");
const botonesAgregar = document.querySelectorAll(".btn-agregar");
const botonesDescartar = document.querySelectorAll(".btn-descartar");
const cantidadCarrito = document.getElementById("cantidad-carrito");

// Elementos de Pantalla 2: Confirmar pedido
const listaCarrito = document.getElementById("lista-carrito");
const totalCarrito = document.getElementById("total-carrito");
const formConfirmar = document.getElementById("form-confirmar");
const campoHorario = document.getElementById("campo-horario");
const campoNombre = document.getElementById("campo-nombre");
const campoCelular = document.getElementById("campo-celular");
const mensajeValidacion = document.getElementById("mensaje-validacion");

// Elementos de Pantalla 3: Mis pedidos
const botonesRepetir = document.querySelectorAll(".btn-repetir");

// Elementos de la ventana emergente (Modal)
const modalConfirmacion = document.getElementById("modal-confirmacion");
const detalleHorarioModal = document.getElementById("detalle-horario-modal");
const btnVolverModal = document.getElementById("btn-volver-modal");

// 2. FUNCIÓN PARA CAMBIAR DE PANTALLA
function mostrarPantalla(idPantalla) {
  // Oculta todas las secciones y muestra solo la elegida
  pantallas.forEach((seccion) => {
    seccion.hidden = seccion.id !== idPantalla;
  });

  // Actualiza qué enlace del menú se ve activo
  enlacesMenu.forEach((enlace) => {
    if (enlace.dataset.pantalla === idPantalla) {
      enlace.classList.add("activo");
    } else {
      enlace.classList.remove("activo");
    }
  });

  // Cierra el menú móvil si estaba abierto
  menuPrincipal.classList.remove("abierto");
  btnMenu.setAttribute("aria-expanded", "false");
}

// 3. MENÚ HAMBURGUESA EN CELULAR
btnMenu.addEventListener("click", () => {
  const estaAbierto = menuPrincipal.classList.toggle("abierto");
  btnMenu.setAttribute("aria-expanded", String(estaAbierto));
});

// Navegación desde el menú superior y logo
enlacesMenu.forEach((enlace) => {
  enlace.addEventListener("click", (evento) => {
    evento.preventDefault();
    mostrarPantalla(enlace.dataset.pantalla);
  });
});

logoInicio.addEventListener("click", (evento) => {
  evento.preventDefault();
  mostrarPantalla("inicio");
});

// Botón en Inicio para ir a Pedir
btnEmpezar.addEventListener("click", () => {
  mostrarPantalla("pedir");
});

// Botón en Pedir para ir a Confirmar pedido
btnIrConfirmar.addEventListener("click", () => {
  mostrarPantalla("confirmar");
});

// 4. BUSCADOR Y FILTROS EN PANTALLA 1
function filtrarPorTexto() {
  const texto = inputBusqueda.value.toLowerCase().trim();
  const tarjetas = contenedorTarjetas.querySelectorAll(".tarjeta");

  tarjetas.forEach((tarjeta) => {
    const contenido = tarjeta.textContent.toLowerCase();
    tarjeta.hidden = !contenido.includes(texto);
  });

  estadoBusqueda.textContent = texto
    ? `Mostrando resultados para: "${inputBusqueda.value}"`
    : "";
}

btnLupa.addEventListener("click", filtrarPorTexto);
inputBusqueda.addEventListener("input", filtrarPorTexto);

btnMicrofono.addEventListener("click", () => {
  estadoBusqueda.textContent = "Micrófono listo: dicta el producto que buscas.";
  inputBusqueda.focus();
});

// Ordenar tarjetas según el filtro seleccionado
botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesFiltro.forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");

    const criterio = boton.dataset.filtro;
    const tarjetas = Array.from(contenedorTarjetas.querySelectorAll(".tarjeta"));

    tarjetas.sort((a, b) => {
      if (criterio === "precio") {
        return Number(a.dataset.precio) - Number(b.dataset.precio);
      }
      if (criterio === "calificacion") {
        return Number(b.dataset.calificacion) - Number(a.dataset.calificacion);
      }
      return Number(a.dataset.cercania) - Number(b.dataset.cercania);
    });

    tarjetas.forEach((tarjeta) => contenedorTarjetas.appendChild(tarjeta));
  });
});

// 5. BOTONES "AGREGAR" Y "DESCARTAR"
function actualizarResumenCarrito() {
  cantidadCarrito.textContent = carrito.length;
  listaCarrito.innerHTML = "";

  if (carrito.length === 0) {
    listaCarrito.innerHTML = "<li>No has agregado productos todavía.</li>";
    totalCarrito.textContent = "0.00";
    return;
  }

  let suma = 0;
  carrito.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.producto} — S/ ${item.precio.toFixed(2)}`;
    listaCarrito.appendChild(li);
    suma += item.precio;
  });

  totalCarrito.textContent = suma.toFixed(2);
}

botonesAgregar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.id;
    const producto = boton.dataset.producto;
    const precio = Number(boton.dataset.precio);

    // Agrega al carrito si aún no estaba agregado
    const yaExiste = carrito.some((item) => item.id === id);
    if (!yaExiste) {
      carrito.push({ id, producto, precio });
    }

    // Cambia el texto del botón según el criterio de aceptación
    boton.textContent = "✓ Agregado";
    boton.disabled = true;

    actualizarResumenCarrito();
  });
});

botonesDescartar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const tarjeta = boton.closest(".tarjeta");
    tarjeta.remove();
  });
});

// 6. VALIDACIÓN Y CONFIRMACIÓN DE PEDIDO (PANTALLA 2)
formConfirmar.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const horario = campoHorario.value.trim();
  const nombre = campoNombre.value.trim();
  const celular = campoCelular.value.trim();

  // Validaciones paso a paso
  if (carrito.length === 0) {
    mensajeValidacion.textContent = "Agrega al menos un producto en la pantalla Pedir antes de confirmar.";
    return;
  }

  if (horario === "") {
    mensajeValidacion.textContent = "Selecciona un horario para tu pedido.";
    return;
  }

  if (nombre === "") {
    mensajeValidacion.textContent = "Escribe tu nombre para continuar.";
    return;
  }

  // Verifica que el celular tenga exactamente 9 números
  const celularValido = /^\d{9}$/.test(celular);
  if (!celularValido) {
    mensajeValidacion.textContent = "El celular debe tener exactamente 9 dígitos numéricos.";
    return;
  }

  // Si todo es correcto, limpia errores y muestra la ventana emergente
  mensajeValidacion.textContent = "";
  detalleHorarioModal.textContent = `Horario elegido: ${horario}.`;
  modalConfirmacion.hidden = false;
});

// Botón "Volver" dentro de la ventana emergente
btnVolverModal.addEventListener("click", () => {
  modalConfirmacion.hidden = true;
});

// 7. BOTÓN "REPETIR" EN MIS PEDIDOS (PANTALLA 3)
botonesRepetir.forEach((boton) => {
  boton.addEventListener("click", () => {
    const id = boton.dataset.id;
    const producto = boton.dataset.producto;
    const precio = Number(boton.dataset.precio);

    carrito = [{ id, producto, precio }];
    actualizarResumenCarrito();
    mostrarPantalla("confirmar");
  });
});