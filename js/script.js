/* --- Carrusel de Imágenes --- */
document.addEventListener('DOMContentLoaded', function() {
    
    const track = document.getElementById('track');
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');

    if (!track || !nextButton || !prevButton) {
        console.error("Error: No se encontraron los elementos del carrusel.");
        return; 
    }

    const slides = Array.from(track.children);
    let currentIndex = 0;

    const moveToSlide = (index) => {
        if (index < 0) {
            index = slides.length - 1;
        } else if (index >= slides.length) {
            index = 0;
        }

        currentIndex = index;
        
        const displacement = currentIndex * -100; 
        track.style.transform = `translateX(${displacement}%)`;
    };

    nextButton.addEventListener('click', () => {
        moveToSlide(currentIndex + 1);
    });

    prevButton.addEventListener('click', () => {
        moveToSlide(currentIndex - 1);
    });

    setInterval(() => {
    moveToSlide(currentIndex + 1);
    }, 5000);

});

/* --- Carga de Regiones --- */
const regionesChile = [
    { id: "AP", nombre: "Arica y Parinacota" },
    { id: "TA", nombre: "Tarapacá" },
    { id: "AN", nombre: "Antofagasta" },
    { id: "AT", nombre: "Atacama" },
    { id: "CO", nombre: "Coquimbo" },
    { id: "VA", nombre: "Valparaíso" },
    { id: "RM", nombre: "Metropolitana de Santiago" },
    { id: "LI", nombre: "Libertador Gral. Bernardo O'Higgins" },
    { id: "ML", nombre: "Maule" },
    { id: "NB", nombre: "Ñuble" },
    { id: "BI", nombre: "Biobío" },
    { id: "AR", nombre: "Araucanía" },
    { id: "LR", nombre: "Los Ríos" },
    { id: "LL", nombre: "Los Lagos" },
    { id: "AI", nombre: "Aysén del Gral. Carlos Ibáñez del Campo" },
    { id: "MA", nombre: "Magallanes y de la Antártica Chilena" }
];

const selectRegion = document.getElementById('select-region');

if (selectRegion) {
    
    regionesChile.forEach(region => {
        const option = document.createElement('option');
        
        option.value = region.id;
        
        option.textContent = region.nombre;
        
        selectRegion.appendChild(option);
    });
}

/* --- Lógica de Login --- */
    const loginForm = document.querySelector('.login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (email === 'admin' && password === 'admin') {
                window.location.href = 'admin-panel.html';
            } else {
                alert('Usuario o contraseña incorrectos.');
            }
        });
    }