// 1. Seleccionamos el formulario del DOM (Document Object Model)
const formulario = document.querySelector('form');

// 2. Añadimos un "Escuchador de Eventos" (Event Listener)
// Queremos detectar cuando se haga "submit" (enviar)
formulario.addEventListener('submit', function(event) {
    
    // 3. Evitamos que la página se recargue automáticamente
    // Esto es vital para manejar los datos con JS sin perder el estado de la web
    event.preventDefault();

    // 4. Capturamos los valores de los inputs para usarlos
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;

    // 5. Mostramos una alerta personalizada
    // Usamos "template literals" (las comillas invertidas ` `) para insertar variables
    alert(`¡Gracias ${nombre}! Hemos recibido tu mensaje desde el correo ${email}. Te responderemos pronto.`);

    // 6. Limpiamos el formulario para que quede vacío de nuevo
    formulario.reset();
    
    console.log("Formulario enviado con éxito"); // Esto se ve en la consola (F12)
});