// ==========================================
// 1. ANIMAÇÃO DE REVELAÇÃO AO ROLAR (SCROLL REVEAL)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // Seleciona todos os cartões para animar
    const cards = document.querySelectorAll(".card");

    const observerOptions = {
        root: null, // Usa a viewport do navegador
        rootMargin: "0px",
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Adiciona estilos de transição e visibilidade
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, observerOptions);

    // Configuração inicial dos cartões e ativação do observador
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
        revealOnScroll.observe(card);
    });
});

// ==========================================
// 2. BOTÃO "VOLTAR AO TOPO"
// ==========================================
// Cria o elemento do botão via JS
const backToTopBtn = document.createElement("button");
backToTopBtn.innerHTML = "↑";
backToTopBtn.setAttribute("aria-label", "Voltar ao topo");

// Estilização rápida do botão via JS
Object.assign(backToTopBtn.style, {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    backgroundColor: "#6366f1",
    color: "#ffffff",
    border: "none",
    fontSize: "20px",
    cursor: "pointer",
    display: "none",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    transition: "all 0.3s ease",
    zIndex: "1000"
});

document.body.appendChild(backToTopBtn);

// Exibe o botão apenas ao rolar para baixo
window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

// Ação de clique para rolar suavemente ao topo
backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});