// 1. LÓGICA DEL MENÚ RESPONSIVO
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// 2. LÓGICA DEL SLIDER (CARRUSEL)
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function moveSlide(n) {
    if (slides.length === 0) return; // Si no hay slider en la página, no hacer nada
    
    slideIndex += n;
    if (slideIndex >= slides.length) { slideIndex = 0; }
    if (slideIndex < 0) { slideIndex = slides.length - 1; }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slides[slideIndex].style.display = "block";
}

// Iniciar slider automático si existe
if (slides.length > 0) {
    moveSlide(0); // Mostrar el primero
    setInterval(() => moveSlide(1), 5000); // Cambiar cada 5 seg
}

// 3. LÓGICA DE FAVORITOS (CRUD SIMULADO CON LOCALSTORAGE)
function addToFavorites(name, price, image) {
    // Obtener favoritos existentes o crear array vacío
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    
    // Crear objeto producto
    const product = { name, price, image };
    
    // Verificar si ya existe para no duplicar
    const exists = favorites.some(fav => fav.name === name);
    
    if (!exists) {
        favorites.push(product);
        localStorage.setItem('myFavorites', JSON.stringify(favorites));
        alert('¡Producto agregado a tus favoritos!');
    } else {
        alert('Este producto ya está en tus favoritos.');
    }
}

function displayFavorites() {
    const container = document.getElementById('favorites-container');
    if (!container) return; // Si no estamos en la página de favoritos, salir
    
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    container.innerHTML = ''; // Limpiar contenedor

    if (favorites.length === 0) {
        container.innerHTML = '<p>No tienes favoritos guardados aún.</p>';
        return;
    }

    favorites.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <button class="btn-fav" style="background-color: #ffcccc;" onclick="removeFavorite('${product.name}')">
                Eliminar <i class="fas fa-trash"></i>
            </button>
        `;
        container.appendChild(card);
    });
}

function removeFavorite(name) {
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    // Filtrar para quitar el producto
    favorites = favorites.filter(fav => fav.name !== name);
    // Guardar actualización
    localStorage.setItem('myFavorites', JSON.stringify(favorites));
    // Recargar vista
    displayFavorites();
}

function clearFavorites() {
    if(confirm('¿Estás seguro de borrar toda tu lista?')) {
        localStorage.removeItem('myFavorites');
        displayFavorites();
    }
}
// --- AGREGAR AL FINAL DE SCRIPT.JS ---

// 4. SIMULACIÓN DE ENVÍO DE FORMULARIO
function simularEnvio(event) {
    event.preventDefault(); // Evita que la página se recargue realmente
    
    // Obtener valores (solo visualmente)
    const btn = event.target.querySelector('button');
    const originalText = btn.innerText;
    
    // Simular estado de carga
    btn.innerText = "Enviando...";
    btn.style.opacity = "0.7";
    
    setTimeout(() => {
        alert("¡Mensaje enviado con éxito! Gracias por contactarnos.");
        event.target.reset(); // Limpia el formulario
        btn.innerText = originalText;
        btn.style.opacity = "1";
    }, 1500); // Espera 1.5 segundos para parecer real
}