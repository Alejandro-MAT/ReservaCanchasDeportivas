let canchaSeleccionada = "";

let rol = localStorage.getItem("rol");
let rolElemento = document.getElementById("rolUsuario");

if (rolElemento && rol) {
  rolElemento.textContent = "(" + rol + ")";
}

function logout() {
  localStorage.removeItem("usuario");
  window.location.href = "login.html";
}

//admin 
function verificarAdmin() {
  let rol = localStorage.getItem("rol");

  if (rol !== "admin") {
    alert("Acceso denegado");
    window.location.href = "index.html";
  }
}

function mostrarReservasAdmin() {
  let lista = document.getElementById("listaAdmin");
  if (!lista) return;

  lista.innerHTML = "";

  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

  reservas.forEach((r) => {
    let item = document.createElement("li");

    item.innerHTML = `
      <div class="reserva-card">
        <span>⚽ ${r.cancha}</span>
        <span>📅 ${r.fecha}</span>
        <span>⏰ ${r.hora}</span>
        <span>👤 ${r.usuario}</span>
        <button onclick="eliminarReserva('${r.cancha}','${r.fecha}','${r.hora}')">❌</button>
      </div>
    `;

    lista.appendChild(item);
  });
}

if (window.location.pathname.includes("admin.html")) {
  verificarAdmin();
  mostrarReservasAdmin();
  cargarDashboard();
}

function irInicio() {
  window.location.href = "index.html";
}

function irAdmin() {
  let rol = localStorage.getItem("rol");

  if (rol === "admin") {
    window.location.href = "admin.html";
  } else {
    alert("Solo administradores");
  }
}


// Abrir modal
function abrirModal(nombreCancha) {
  canchaSeleccionada = nombreCancha;
  document.getElementById("modal").style.display = "block";
}

// Cerrar modal
function cerrarModal() {
  document.getElementById("modal").style.display = "none";
}

// Guardar reserva
function guardarReserva() {
  let fecha = document.getElementById("fecha").value;
  let hora = document.getElementById("hora").value;

  if (!fecha || !hora) {
    alert("Selecciona fecha y hora");
    return;
  }

  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

  // Validar duplicado
  let existe = reservas.some(r =>
    r.cancha === canchaSeleccionada &&
    r.fecha === fecha &&
    r.hora === hora
  );

  if (existe) {
    alert("❌ Ya existe una reserva en ese horario");
    return;
  }

let nuevaReserva = {
  cancha: canchaSeleccionada,
  fecha: fecha,
  hora: hora,
  usuario: localStorage.getItem("usuario")
};

  reservas.push(nuevaReserva);
  localStorage.setItem("reservas", JSON.stringify(reservas));

  alert("✅ Reserva guardada");

  cerrarModal();
  mostrarReservas();
}

// Mostrar reservas
function mostrarReservas() {
  let lista = document.getElementById("listaReservas");

  if (!lista) return;

  lista.innerHTML = "";

  let usuario = localStorage.getItem("usuario");
  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

  let filtradas = reservas.filter(r => r.usuario === usuario);

  if (filtradas.length === 0) {
    lista.innerHTML = "<p>No tienes reservas aún</p>";
    return;
  }

  filtradas.forEach((r) => {
    let item = document.createElement("li");

    item.innerHTML = `
      <div class="reserva-card">
        <span>⚽ ${r.cancha}</span>
        <span>📅 ${r.fecha}</span>
        <span>⏰ ${r.hora}</span>
        <button onclick="eliminarReserva('${r.cancha}','${r.fecha}','${r.hora}')">❌</button>
      </div>
    `;

    lista.appendChild(item);
  });
}
function eliminarReserva(cancha, fecha, hora) {
  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

  let nuevas = reservas.filter(r =>
    !(r.cancha === cancha && r.fecha === fecha && r.hora === hora)
  );

  localStorage.setItem("reservas", JSON.stringify(nuevas));

  mostrarReservas();
}

// LOGIN
function login() {
  let usuario = document.getElementById("usuario").value;
  let password = document.getElementById("password").value;
  let error = document.getElementById("error");

  // Usuarios simulados
  const usuarios = [
    { user: "admin", pass: "1234", rol: "admin" },
    { user: "cliente", pass: "1234", rol: "usuario" }
  ];

  let encontrado = usuarios.find(u => u.user === usuario && u.pass === password);

  if (!encontrado) {
    error.textContent = "❌ Usuario o contraseña incorrectos";
    return;
  }

  // Guardar sesión
  localStorage.setItem("usuario", encontrado.user);
  localStorage.setItem("rol", encontrado.rol);

  window.location.href = "index.html";
}



// Ejecutar al cargar

// Verificar sesión
window.onload = function () {

    let rol = localStorage.getItem("rol");
let botonAdmin = document.querySelector(".user button");

if (rol !== "admin" && botonAdmin) {
  botonAdmin.style.display = "none";
}

  let usuario = localStorage.getItem("usuario");

  let paginaActual = window.location.pathname;

  // Si NO hay usuario y NO estás en login → redirige
  if (!usuario && !paginaActual.includes("login.html")) {
    window.location.href = "login.html";
  }

  // Si SÍ hay usuario y estás en login → manda al index
  if (usuario && paginaActual.includes("login.html")) {
    window.location.href = "index.html";
  }

  // Mostrar nombre si existe
  let nombre = document.getElementById("nombreUsuario");
  if (nombre && usuario) {
    nombre.textContent = usuario;
  }

  mostrarReservas();
};


function cargarDashboard() {
  let reservas = JSON.parse(localStorage.getItem("reservas")) || [];

  // Total
  document.getElementById("totalReservas").textContent = reservas.length;

  // Hoy
  let hoy = new Date().toISOString().split("T")[0];
  let hoyCount = reservas.filter(r => r.fecha === hoy).length;
  document.getElementById("reservasHoy").textContent = hoyCount;

  // Cancha más usada
  let conteo = {};

  reservas.forEach(r => {
    conteo[r.cancha] = (conteo[r.cancha] || 0) + 1;
  });

  let top = Object.keys(conteo).reduce((a, b) =>
    conteo[a] > conteo[b] ? a : b, "-"
  );

  document.getElementById("canchaTop").textContent = top;
}


function irInicio() {
  window.location.href = "index.html";
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
// window.onload = mostrarReservas;