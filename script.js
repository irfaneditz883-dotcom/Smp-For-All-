// Server IP
const serverIP = "play.smpforall.xyz";

// Copy Server IP
function copyIP() {
    navigator.clipboard.writeText(serverIP).then(() => {
        alert("✅ Server IP Copied!\n" + serverIP);
    }).catch(() => {
        alert("Copy failed.");
    });
}

// Fake Live Player Count
const playerElement = document.getElementById("players");

function updatePlayers() {
    const players = Math.floor(Math.random() * 80) + 20; // 20-99
    playerElement.textContent = players;
}

updatePlayers();
setInterval(updatePlayers, 5000);

// Fade-in animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

sections.forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "all 0.8s ease";
    observer.observe(section);
});