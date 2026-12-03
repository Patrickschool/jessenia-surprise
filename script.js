
const openButton = document.getElementById("openButton");
const readButton = document.getElementById("readButton");
const continueButton = document.getElementById("continueButton");

const welcomeScreen = document.getElementById("welcomeScreen");
const letterScreen = document.getElementById("letterScreen");
const letterContent = document.getElementById("letterContent");
const proposalScreen = document.getElementById("proposalScreen");
const finalScreen = document.getElementById("finalScreen");

const envelope = document.querySelector(".envelope");

// Opening screen
openButton.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");
});

// Open the animated envelope
readButton.addEventListener("click", () => {
    envelope.classList.add("open");
    readButton.disabled = true;
    readButton.textContent = "Opening your letter... ❤️";

    setTimeout(() => {
        letterScreen.classList.add("hidden");
        letterContent.classList.remove("hidden");
    }, 1100);
});

// Continue to the proposal
continueButton.addEventListener("click", () => {
    letterContent.classList.add("hidden");
    proposalScreen.classList.remove("hidden");
});

// Floating hearts and rose petals
const romanticSymbols = ["❤️", "💕", "🌹", "💗", "🌸"];

function createRomanticParticle() {
    const particle = document.createElement("span");
    particle.className = "romantic-particle";
    particle.textContent =
        romanticSymbols[Math.floor(Math.random() * romanticSymbols.length)];

    particle.style.left = Math.random() * 100 + "vw";
    particle.style.fontSize = (15 + Math.random() * 22) + "px";
    particle.style.animationDuration = (7 + Math.random() * 8) + "s";

    document.body.appendChild(particle);

    setTimeout(() => particle.remove(), 16000);
}

setInterval(createRomanticParticle, 700);

// YES celebration
function createCelebration() {
    const colors = ["#ff4f9a", "#ffd700", "#ffffff", "#ff8fba", "#c77dff"];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("span");
        confetti.className = "confetti";

        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (2 + Math.random() * 4) + "s";
        confetti.style.animationDelay = Math.random() * 2 + "s";
        confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";

        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 7000);
    }
}

function sheSaidYes() {
    proposalScreen.classList.add("hidden");
    finalScreen.classList.remove("hidden");
    document.body.classList.add("celebration");

    createCelebration();
}

document.getElementById("yesButton")
    .addEventListener("click", sheSaidYes);

document.getElementById("absolutelyButton")
    .addEventListener("click", sheSaidYes);
