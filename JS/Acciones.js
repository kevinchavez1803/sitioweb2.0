// Tarjetas de exámenes
const tarjetas = document.querySelectorAll(".card");

tarjetas.forEach((tarjeta) => {

    tarjeta.addEventListener("mouseenter", () => {
        tarjeta.style.cursor = "pointer";
    });

});


// Planes de suscripción
const planes = document.querySelectorAll(".plan");

planes.forEach((plan) => {

    plan.addEventListener("click", function () {

        // Quitar la selección anterior
        planes.forEach((p) => {
            p.classList.remove("destacado");
        });

        // Agregar la selección al plan pulsado
        this.classList.add("destacado");

    });

});