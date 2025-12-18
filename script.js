// Datos de los cuadros disponibles
const cuadros = [
    {
        id: 1,
        nombre: "Majin Vegeta",
        categoria: "anime",
        imagen: "Vegeta.png",
        tamaño: "30x40 cm",
        precioRD: 1000,
        precioUSD: 15.96,
        disponible: true,
        descripcion: "Representación artística de Majin Vegeta en su momento más icónico, capturando su poder y determinación."
    },
    {
        id: 2,
        nombre: "Itachi Uchiha",
        categoria: "anime",
        imagen: "Hitachi.png",
        tamaño: "30x40 cm",
        precioRD: 1000,
        precioUSD: 15.96,
        disponible: true,
        descripcion: "Retrato del legendario Itachi Uchiha, capturando su mirada penetrante y aura misteriosa."
    },
    {
        id: 3,
        nombre: "V1 - ULTRAKILL",
        categoria: "videojuegos",
        imagen: "V1.png",
        tamaño: "30x40 cm",
        precioRD: 800,
        precioUSD: 12.77,
        disponible: true,
        descripcion: "Representación dinámica de V1 de ULTRAKILL en acción, con colores vibrantes y energía cinética."
    }
];

// Elementos del DOM
const cuadrosGrid = document.getElementById('cuadrosGrid');
const filtroBtns = document.querySelectorAll('.filtro-btn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalInfo = document.getElementById('modalInfo');
const closeModal = document.getElementById('closeModal');

// Función para renderizar los cuadros
function renderCuadros(filtro = 'todos') {
    cuadrosGrid.innerHTML = '';
    
    const cuadrosFiltrados = filtro === 'todos' 
        ? cuadros 
        : cuadros.filter(cuadro => cuadro.categoria === filtro);
    
    cuadrosFiltrados.forEach(cuadro => {
        const cuadroCard = document.createElement('div');
        cuadroCard.className = 'cuadro-card reveal';
        cuadroCard.setAttribute('data-categoria', cuadro.categoria);
        
        cuadroCard.innerHTML = `
            <div class="cuadro-img-container" data-id="${cuadro.id}">
                <img src="${cuadro.imagen}" alt="${cuadro.nombre}" class="cuadro-img">
            </div>
            <div class="cuadro-info">
                <h3>${cuadro.nombre}</h3>
                <span class="cuadro-categoria">
                    <i class="fas fa-${cuadro.categoria === 'anime' ? 'ghost' : 'gamepad'}"></i>
                    ${cuadro.categoria === 'anime' ? 'Anime' : 'Videojuegos'}
                </span>
                <div class="cuadro-desc">
                    <span class="cuadro-tamano"><i class="fas fa-ruler-combined"></i> ${cuadro.tamaño}</span>
                </div>
                <div class="cuadro-precios">
                    <div class="precio-rd">RD$ ${cuadro.precioRD.toLocaleString()}</div>
                    <div class="precio-usd">USD $${cuadro.precioUSD}</div>
                </div>
                <p class="disponible">Disponible</p>
                <a href="https://wa.me/18497011308?text=Hola%20Wascar,%20me%20interesa%20el%20cuadro%20${encodeURIComponent(cuadro.nombre)}%20(${cuadro.tamaño})" class="btn" target="_blank">
                    <i class="fab fa-whatsapp"></i> Consultar Disponibilidad
                </a>
            </div>
        `;
        
        cuadrosGrid.appendChild(cuadroCard);
    });
    
    // Agregar evento a las imágenes para abrir el modal
    document.querySelectorAll('.cuadro-img-container').forEach(container => {
        container.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            openModal(id);
        });
    });
    
    // Inicializar efecto reveal
    initReveal();
}

// Función para abrir el modal con la imagen en grande
function openModal(id) {
    const cuadro = cuadros.find(c => c.id === id);
    if (!cuadro) return;
    
    modalImage.src = cuadro.imagen;
    modalImage.alt = cuadro.nombre;
    
    modalInfo.innerHTML = `
        <h3>${cuadro.nombre}</h3>
        <p><strong>Tamaño:</strong> ${cuadro.tamaño} | <strong>Categoría:</strong> ${cuadro.categoria === 'anime' ? 'Anime' : 'Videojuegos'}</p>
        <p><strong>Precio:</strong> RD$ ${cuadro.precioRD.toLocaleString()} / USD $${cuadro.precioUSD}</p>
        <p>${cuadro.descripcion}</p>
        <a href="https://wa.me/18497011308?text=Hola%20Wascar,%20me%20interesa%20el%20cuadro%20${encodeURIComponent(cuadro.nombre)}%20(${cuadro.tamaño})" class="whatsapp-btn" target="_blank" style="margin-top: 20px;">
            <i class="fab fa-whatsapp"></i> Consultar por WhatsApp
        </a>
    `;
    
    imageModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Función para cerrar el modal
function closeImageModal() {
    imageModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Función para inicializar los filtros
function inicializarFiltros() {
    filtroBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filtroBtns.forEach(b => b.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Obtener el filtro y renderizar los cuadros
            const filtro = this.getAttribute('data-filter');
            renderCuadros(filtro);
        });
    });
}

// Función para el menú móvil
function inicializarMenuMobile() {
    mobileMenuBtn.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        this.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Cerrar menú al hacer click en un enlace
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// Función para inicializar el scroll suave
function inicializarScrollSuave() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Función para el efecto reveal al hacer scroll
function initReveal() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// Inicializar la aplicación cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', function() {
    // Renderizar los cuadros iniciales
    renderCuadros();
    
    // Inicializar funcionalidades
    inicializarFiltros();
    inicializarMenuMobile();
    inicializarScrollSuave();
    initReveal();
    
    // Cerrar modal con la X
    closeModal.addEventListener('click', closeImageModal);
    
    // Cerrar modal haciendo click fuera de la imagen
    imageModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeImageModal();
        }
    });
    
    // Cerrar modal con la tecla Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && imageModal.classList.contains('active')) {
            closeImageModal();
        }
    });
    
    // Añadir clase activa a la navegación según scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
        
        // Mostrar/ocultar botón de volver arriba
        const backToTop = document.getElementById('backToTop');
        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('active');
            } else {
                backToTop.classList.remove('active');
            }
        }
    });
});