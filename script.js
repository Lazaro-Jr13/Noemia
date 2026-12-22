
// ==========================================
// PARA NOÉMIA
// JavaScript — Lázaro Jr.
// ==========================================


// 1. MÚSICA DE FUNDO
// Sem botões, sem controlos e sem nome visível.

const music = document.getElementById("backgroundMusic");

if (music) {

    music.volume = 0.8;

    let musicStarted = false;

    async function startMusic() {

        if (musicStarted) return;

        try {

            await music.play();

            musicStarted = true;

            removeMusicListeners();

            console.log("Música iniciada com sucesso!");

        } catch (error) {

            console.log(
                "A reprodução automática foi bloqueada. Aguardando interação."
            );

        }
    }

    function removeMusicListeners() {

        document.removeEventListener("pointerdown", startMusic);
        document.removeEventListener("keydown", startMusic);

    }

    // Primeira tentativa automática
    window.addEventListener("load", startMusic);

    // Alternativa: primeiro toque ou clique em qualquer parte
    document.addEventListener("pointerdown", startMusic);
    document.addEventListener("keydown", startMusic);

}


// 2. CRIAR ESTRELAS

const stars = document.getElementById("stars");

if (stars) {

    for (let i = 0; i < 55; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        stars.appendChild(star);

    }

}


// 3. CORAÇÕES FLUTUANTES

const hearts = document.getElementById("hearts");

function createHeart() {

    if (!hearts) return;

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent =
        Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (9 + Math.random() * 9) + "s";

    heart.style.fontSize =
        (12 + Math.random() * 15) + "px";

    hearts.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 18000);

}

setInterval(createHeart, 1400);


// 4. ANIMAÇÕES DE ENTRADA

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    document.querySelectorAll(
        ".letter-card, .section-number, .moments h2, .moment, .final-section"
    ).forEach(element => {

        element.classList.add("reveal");

        observer.observe(element);

    });

}


// ==========================================
// FIM DO JAVASCRIPT
// ==========================================
