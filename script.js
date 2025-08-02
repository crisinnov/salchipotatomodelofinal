// Efecto de texto dinámico para el slider (fade-in/fade-out)
const dynamicText = () => {
    const textElement = document.querySelector('.text-slider-container h1');
    const texts = [
        "Entrega a todo Manizales y Villamaría 🛵",
        "Activos hasta las 02:00 de la mañana ⏰",
        "Platos callejeros y sabrosos 😋"
    ];
    let textIndex = 0;

    const updateText = () => {
        textElement.classList.remove('active');
        setTimeout(() => {
            textElement.textContent = texts[textIndex];
            textElement.classList.add('active');
            textIndex = (textIndex + 1) % texts.length;
        }, 1000); // Coincide con la duración de la transición CSS
    };

    // Iniciar el cambio de texto inmediatamente
    updateText();
    // Cambiar el texto cada 5 segundos (ajustable)
    setInterval(updateText, 5000); // 5 segundos para cada frase
};

// Slider de imágenes con efecto 3D/ruleta
const imageSlider = () => {
    const images = document.querySelectorAll('.image-slider img');
    let currentImageIndex = 0;

    const showImage = (index) => {
        images.forEach((img, i) => {
            img.style.transition = 'transform 1.5s ease-in-out, opacity 1.5s ease-in-out'; // Transición más lenta
            if (i === index) {
                img.classList.add('active');
                img.style.transform = 'rotateY(0deg) scale(1)';
                img.style.opacity = '1';
                img.style.zIndex = '2';
            } else {
                img.classList.remove('active');
                img.style.opacity = '0';
                img.style.zIndex = '1';
                // Efecto de rotación para las imágenes inactivas
                if (i === (index + 1) % images.length) { // Siguiente imagen
                    img.style.transform = 'rotateY(90deg) scale(0.8)';
                } else if (i === (index - 1 + images.length) % images.length) { // Imagen anterior
                    img.style.transform = 'rotateY(-90deg) scale(0.8)';
                }
            }
        });
    };

    const nextImage = () => {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        showImage(currentImageIndex);
    };

    // Mostrar la primera imagen al cargar
    showImage(currentImageIndex);
    // Cambiar de imagen cada 6 segundos (más lento)
    setInterval(nextImage, 6000);

    // Lógica para ampliar imagen al hacer clic
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('img-ampliada');
    const closeButton = document.querySelector('.close-button');

    images.forEach(img => {
        img.addEventListener('click', () => {
            modal.style.display = "block";
            modalImg.src = img.src;
        });
    });

    closeButton.addEventListener('click', () => {
        modal.style.display = "none";
    });

    // Cerrar modal al hacer clic fuera de la imagen
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });
};

// Inicializar al cargar la página
window.addEventListener('load', () => {
    dynamicText();
    imageSlider();
    socialMenu();
    backgroundWords();
    dishSlider();
});

// Slider de Platos (una imagen a la vez con fundido)
const dishSlider = () => {
    const slides = document.querySelectorAll('.dish-slide');
    let currentSlide = 0;

    const showSlide = (index) => {
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });
    };

    const nextSlide = () => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    };

    // Mostrar la primera imagen al cargar
    showSlide(currentSlide);
    // Cambiar de imagen cada 5 segundos
    setInterval(nextSlide, 5000);
};

// Lógica del Menú Social Lateral
const socialMenu = () => {
    const menuHandle = document.querySelector('.social-handle');
    const navLinks = document.querySelectorAll('.side-nav a');

    menuHandle.addEventListener('click', () => {
        document.body.classList.toggle('nav-open');
    });

    // Opcional: Cierra el menú si se hace clic fuera de él
    document.addEventListener('click', (e) => {
        if (document.body.classList.contains('nav-open') && !e.target.closest('.side-nav') && !e.target.closest('.social-handle')) {
            document.body.classList.remove('nav-open');
        }
    });
};

// Lógica de Palabras de Fondo
const backgroundWords = () => {
    const container = document.getElementById('background-words');
    const words = ["Salchipapa", "Perro Caliente", "Maicitos", "Delicioso", "Pide Ya", "Hamburguesa", "Costillitas"];

    const createWord = () => {
        const wordElement = document.createElement('span');
        wordElement.className = 'bg-word';
        wordElement.textContent = words[Math.floor(Math.random() * words.length)];

        // Estilos aleatorios
        wordElement.style.left = `${Math.random() * 80 + 10}vw`; /* Entre 10% y 90% del ancho */
        wordElement.style.top = `${Math.random() * 80 + 10}vh`; /* Entre 10% y 90% del alto */
        wordElement.style.fontSize = `${Math.random() * 2 + 1}rem`; /* Entre 1rem y 3rem */
        wordElement.style.transform = `rotate(${Math.random() * 60 - 30}deg)`; /* Menos rotación */

        container.appendChild(wordElement);

        // Eliminar la palabra después de la animación para no sobrecargar el DOM
        setTimeout(() => {
            wordElement.remove();
        }, 10000); // Coincide con la duración de la animación
    };

    // Crear una nueva palabra cada 3 segundos
    setInterval(createWord, 3000);
};