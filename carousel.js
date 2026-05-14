let slideIndex = 1; // Começa no primeiro slide

// Mostra o slide inicial ao carregar a página
showSlides(slideIndex);

// Função para avançar ou retroceder os slides
function plusSlides(n) {
    showSlides(slideIndex += n);
}

// Função para ir para um slide específico usando os dots
function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carousel-slide");
    let dots = document.getElementsByClassName("dot");

    // Reinicia para o primeiro slide se passar do último
    if (n > slides.length) {
        slideIndex = 1
    }
    // Vai para o último slide se retroceder do primeiro
    if (n < 1) {
        slideIndex = slides.length
    }

    // Esconde todos os slides
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Remove a classe 'active' de todos os dots
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }

    // Mostra o slide atual e adiciona a classe 'active' ao dot correspondente
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
}

// (Opcional) Auto-avanço do carrossel
setInterval(function() {
    plusSlides(1);
}, 5000); // Avança para o próximo slide a cada 5 segundos (5000 milissegundos)