function comprarCurso(){
    const telefono = "527442596032";

    const mensaje = encodeURIComponent(
        "Hola, quiero información del curso de Declaración Anual y Anticipa"
    );

    window.open(`https://wa.me/${telefono}?text=${mensaje}`, "_blank");
}

/* Animación al hacer scroll */
const cards = document.querySelectorAll('.card');

window.addEventListener('scroll', () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if(top < window.innerHeight - 50){
            card.classList.add('visible');
        }
    });
});
