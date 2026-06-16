let xp = 0;
let nivel = 1;
let monedas = 0;
let felicidad = 50;
let tareasCompletadas = 0;

const mensajes = [
    "📚 ¡Haz una tarea!",
    "⭐ Vamos por otro nivel",
    "❤️ Gracias por cuidarme",
    "🏆 Tú puedes",
    "🍖 Necesito energía",
    "🎉 Excelente trabajo"
];

if ("Notification" in window) {
    Notification.requestPermission();
}

function notificar(texto) {
    if (Notification.permission === "granted") {
        new Notification("🐾 PetTask", { body: texto });
    }
}

function guardarDatos() {
    localStorage.setItem("pettask_xp", xp);
    localStorage.setItem("pettask_nivel", nivel);
    localStorage.setItem("pettask_monedas", monedas);
    localStorage.setItem("pettask_felicidad", felicidad);
    localStorage.setItem("pettask_tareas", document.getElementById("lista").innerHTML);
}

function cargarDatos() {
    xp = parseInt(localStorage.getItem("pettask_xp")) || 0;
    nivel = parseInt(localStorage.getItem("pettask_nivel")) || 1;
    monedas = parseInt(localStorage.getItem("pettask_monedas")) || 0;
    felicidad = parseInt(localStorage.getItem("pettask_felicidad")) || 50;
    document.getElementById("lista").innerHTML = localStorage.getItem("pettask_tareas") || "";
    
    const botones = document.querySelectorAll(".check");
    botones.forEach(btn => {
        btn.onclick = function() { completar(this); };
    });

    actualizar();
    actualizarMascota();
}

function agregarTarea() {
    const tarea = document.getElementById("task").value;
    const fecha = document.getElementById("fecha").value;

    if (tarea === "" || fecha === "") {
        alert("Completa todos los campos");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <div class="titulo">${tarea}</div>
        <div class="fecha">📅 ${new Date(fecha).toLocaleString()}</div>
        <button class="check">✔ Completar</button>
    `;
    
    li.querySelector(".check").onclick = function() { completar(this); };

    document.getElementById("lista").appendChild(li);
    notificar("📚 Nueva tarea agregada");

    const tiempoRestante = new Date(fecha) - new Date();
    const unaHoraAntes = tiempoRestante - 3600000;
    if (unaHoraAntes > 0) {
        setTimeout(() => {
            notificar("⏰ Tu tarea '" + tarea + "' vence en 1 hora.");
        }, unaHoraAntes);
    }

    document.getElementById("task").value = "";
    document.getElementById("fecha").value = "";
    guardarDatos();
}

function completar(btn) {
    btn.parentElement.remove();
    xp += 25;
    monedas += 15;
    felicidad += 5;
    tareasCompletadas++;

    if (felicidad > 100) felicidad = 100;

    if (xp >= nivel * 100) {
        nivel++;
        document.getElementById("logro").innerHTML = "🎉 ¡Subiste al nivel " + nivel + "!";
        notificar("🏆 ¡Subiste al nivel " + nivel + "!");
        actualizarMascota();
    }

    if (tareasCompletadas === 5) {
        document.getElementById("logro").innerHTML = "🥇 Logro desbloqueado: 5 tareas completadas";
    }

    notificar("🎉 Tarea completada");
    actualizar();
    guardarDatos();
}

function actualizar() {
    document.getElementById("xp").innerText = xp;
    document.getElementById("coins").innerText = monedas;
    document.getElementById("happy").innerText = felicidad;
    document.getElementById("nivel").innerText = nivel;
    
    const porcentajeProgreso = xp % 100;
    document.getElementById("xpBar").style.width = porcentajeProgreso + "%";
}

function actualizarMascota() {
    const pet = document.getElementById("pet");
    if (nivel >= 10) {
        pet.textContent = "🐺";
    } else if (nivel >= 5) {
        pet.textContent = "🦮";
    } else if (nivel >= 3) {
        pet.textContent = "🐕";
    } else {
        pet.textContent = "🐶";
    }
}

setInterval(() => {
    const mensaje = mensajes[Math.floor(Math.random() * mensajes.length)];
    document.getElementById("dialogo").innerText = mensaje;
}, 5000);

setInterval(() => {
    felicidad--;
    if (felicidad < 0) felicidad = 0;
    if (felicidad <= 20) {
        notificar("❤️ Tu mascota está triste. Completa una tarea.");
    }
    actualizar();
    guardarDatos();
}, 60000);