document.addEventListener('DOMContentLoaded', () => {
    
    // --- Menu Mobile ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // --- Efeito de Digitação na Home ---
    const textElement = document.querySelector('.typed-text');
    const texts = ['Segurança.', 'Defesa.', 'Redes.', 'SIEM.'];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';

    (function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];
        letter = currentText.slice(0, ++index);

        textElement.textContent = letter;

        if (letter.length === currentText.length) {
            count++;
            index = 0;
            setTimeout(type, 2000); // Espera 2s antes de digitar a próxima palavra
        } else {
            setTimeout(type, 150); // Velocidade da digitação
        }
    })();

    // --- Scroll Reveal (Animação ao rolar) ---
    // Adiciona classe .show quando elementos entram na tela
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    // Vamos adicionar uma classe oculta no CSS via JS para garantir acessibilidade caso JS falhe
    const hiddenElements = document.querySelectorAll('.service-card, .project-card, .section-title');
    hiddenElements.forEach((el) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Modificar o CSS inline via JS quando visível
    const handleScrollAnimation = () => {
        hiddenElements.forEach((el) => {
            if (el.classList.contains('show')) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Observador para disparar a função
    setInterval(handleScrollAnimation, 100);
});