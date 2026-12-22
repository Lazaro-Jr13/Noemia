
// ====================================
// PARA NOÉMIA — SISTEMA DE MÚSICA
// ====================================

const music = document.getElementById("backgroundMusic");

if (music) {

    music.volume = 1;
    music.loop = true;
    music.preload = "auto";

    function playMusic() {

        if (!music.paused) return;

        const attempt = music.play();

        if (attempt !== undefined) {
            attempt
                .then(() => {
                    console.log("Música a tocar!");
                })
                .catch(error => {
                    console.error("Erro na música:", error);
                });
        }
    }

    // Tentativa automática
    window.addEventListener("load", playMusic);

    // Tentar novamente em qualquer interação
    document.addEventListener("click", playMusic);
    document.addEventListener("touchend", playMusic);
    document.addEventListener("pointerup", playMusic);
    document.addEventListener("keydown", playMusic);

    // Carregar o áudio
    music.load();
}


// ====================================
// ESTRELAS
// ====================================

const stars = document.getElementById("stars");

if (stars) {

    for (let i = 0; i < 55; i++) {

        const star = document.createElement("span");

        star.className = "star";
        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";
        star.style.animationDelay = Math.random() * 5 + "s";

        stars.appendChild(star);
    }
}


// ====================================
// CORAÇÕES FLUTUANTES
// ====================================

const hearts = document.getElementById("hearts");

function createHeart() {

    if (!hearts) return;

    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (9 + Math.random() * 9) + "s";
    heart.style.fontSize = (12 + Math.random() * 15) + "px";

    hearts.appendChild(heart);

    setTimeout(() => heart.remove(), 18000);
}

setInterval(createHeart, 1400);


// ====================================
// ANIMAÇÕES DE ENTRADA
// ====================================

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    document.querySelectorAll(
        ".letter-card, .section-number, .moments h2, .moment, .final-section"
    ).forEach(element => {

        element.classList.add("reveal");
        observer.observe(element);

    });

}
