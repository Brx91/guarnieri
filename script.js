document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // Evita que el formulario se envíe de forma predeterminada
            
            // Aquí puedes agregar la lógica para enviar los datos del formulario,
            // por ejemplo, usando una API o un servicio de backend.
            
            // Ejemplo de validación simple
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                alert('Mensaje enviado con éxito. ¡Gracias por contactarnos!');
                contactForm.reset(); // Limpia el formulario
            } else {
                alert('Por favor, completa todos los campos.');
            }
        });
    }
});