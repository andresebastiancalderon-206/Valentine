// =======================
// BOTÓN NO (solo index.html)
// =======================
const noBtn = document.getElementById("noBtn");

if (noBtn) {
    const frasesNo = [
        "¿Segura? 🤨",
        "Piénsalo bien 😏",
        "Última oportunidad 👀",
        "Error 404: No no encontrado",
        "Eso no era un no 🙃",
        "No aceptado ❌",
        "Intenta de nuevo 😌"
    ];

    let intentos = 0;

    noBtn.addEventListener("mouseenter", () => {
        const container = document.querySelector(".buttons");

        const maxX = container.clientWidth - noBtn.offsetWidth;
        const maxY = container.clientHeight - noBtn.offsetHeight;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;

        intentos++;
        noBtn.textContent = frasesNo[intentos % frasesNo.length];
    });

    // Plot twist
    noBtn.addEventListener("click", () => {
        window.location.href = "message.html";
    });
}

// Botón SÍ
function goToMessage() {
    window.location.href = "message.html";
}

// =======================
// BOTÓN FOTO (solo message.html)
// =======================
const photoBtn = document.getElementById("photoBtn");
const overlay = document.getElementById("overlay");

if (photoBtn && overlay) {
    photoBtn.addEventListener("click", () => {
        overlay.style.display = "flex";
    });
}

function closePhoto() {
    if (overlay) {
        overlay.style.display = "none";
    }
}

