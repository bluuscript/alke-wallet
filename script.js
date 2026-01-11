// JQuery Wallet.html
$(document).ready(function () {

    // Obtener saldo desde LocalStorage
    let saldo = localStorage.getItem("saldo");
    saldo = saldo ? parseFloat(saldo) : 0;

    // Mostrar saldo inicial
    actualizarSaldo();

    function actualizarSaldo() {
        $("#balance").text("$" + saldo.toFixed(2));
        localStorage.setItem("saldo", saldo);
    }

    // Depositar
    $("#depositBtn").click(function () {
        let amount = parseFloat($("#amount").val());

        if (!isNaN(amount) && amount > 0) {
            saldo += amount;
            actualizarSaldo();
            $("#amount").val("");
            alert("Depósito realizado correctamente 💰");
        } else {
            alert("Monto inválido. Ingrese un número positivo.");
        }
    });

    // Retirar
    $("#withdrawBtn").click(function () {
        let amount = parseFloat($("#amount").val());

        if (isNaN(amount) || amount <= 0) {
            alert("Ingrese un monto válido.");
            return;
        }

        if (amount > saldo) {
            alert("Saldo insuficiente.");
            return;
        }

        saldo -= amount;
        actualizarSaldo();
        $("#amount").val("");
        alert("Retiro realizado correctamente 💸");
    });

});

//  JQuery Deposit.html
$(document).ready(function () {

    // Obtener saldo desde Local Storage
    let saldo = localStorage.getItem("saldo");
    saldo = saldo ? parseFloat(saldo) : 0;

    // Mostrar saldo actual
    $("#saldoActual").text(saldo);

    // Evento submit
    $("#depositForm").submit(function (e) {
        e.preventDefault();

        let monto = parseFloat($("#depositAmount").val());

        // Validación
        if (isNaN(monto) || monto <= 0) {
            $("#alert-container").html(`
            <div class="alert alert-danger" role="alert">
              Ingrese un monto válido.
            </div>
          `);
            return;
        }

        // Actualizar saldo
        saldo += monto;
        localStorage.setItem("saldo", saldo);
        $("#saldoActual").text(saldo);

        // Leyenda monto depositado
        $("#leyendaDeposito").html(`
          <p class="text-success">
            Monto depositado: $${monto}
          </p>
        `);

        // Alerta de éxito
        $("#alert-container").html(`
          <div class="alert alert-success" role="alert">
            Depósito realizado con éxito. Redirigiendo al menú...
          </div>
        `);

        // Limpiar input
        $("#depositAmount").val("");

        // Redirección
        setTimeout(function () {
            window.location.href = "menu.html";
        }, 2000);
    });

});

//  JQuery Sendmoney.html
// Inicializar saldo si no existe
if (localStorage.getItem("saldo") === null) {
    localStorage.setItem("saldo", 60000);
}

// Inicializar movimientos si no existen
if (localStorage.getItem("movimientos") === null) {
    localStorage.setItem("movimientos", JSON.stringify([]));
}

const btnNuevoContacto = document.getElementById("btnNuevoContacto");
const formContacto = document.getElementById("formContacto");
const btnGuardarContacto = document.getElementById("guardarContacto");
const listaContactos = document.getElementById("contactList");
const btnEnviarDinero = document.getElementById("btnEnviarDinero");

let contactoSeleccionado = null;

// Mostrar formulario emergente
btnNuevoContacto.addEventListener("click", () => {
    formContacto.style.display = "block";
}); 

// Guardar nuevo contacto
btnGuardarContacto.addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value;
    const cbu = document.getElementById("cbu").value;
    const alias = document.getElementById("alias").value;
    const banco = document.getElementById("banco").value;

    if (nombre && cbu && alias && banco) {
        const li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${nombre} | CBU: ${cbu} | Alias: ${alias} | Banco: ${banco}`;

        li.addEventListener("click", () => {
            document.querySelectorAll(".list-group-item").forEach(item => {
                item.classList.remove("seleccionado");
            });
            li.classList.add("seleccionado");
            contactoSeleccionado = nombre;
        });

        listaContactos.appendChild(li);
        formContacto.style.display = "none";

        // Limpiar inputs
        document.getElementById("nombre").value = "";
        document.getElementById("cbu").value = "";
        document.getElementById("alias").value = "";
        document.getElementById("banco").value = "";
    } else {
        alert("Complete todos los campos");
    }
});

// Enviar dinero
btnEnviarDinero.addEventListener("click", () => {
    if (!contactoSeleccionado) {
        alert("Seleccione un contacto");
        return;
    }

    let saldo = Number(localStorage.getItem("saldo"));
    const montoEnvio = 5000; // monto fijo para el ejercicio

    if (saldo >= montoEnvio) {
        saldo -= montoEnvio;
        localStorage.setItem("saldo", saldo);

        // Registrar movimiento
        const movimientos = JSON.parse(localStorage.getItem("movimientos"));
        movimientos.unshift(`Envío a ${contactoSeleccionado} -$${montoEnvio}`);
        localStorage.setItem("movimientos", JSON.stringify(movimientos));

        alert(`Dinero enviado correctamente a ${contactoSeleccionado}`);
        window.location.href = "menu.html";
    } else {
        alert("Saldo insuficiente");
    }
});





