document.getElementById("openBtn").addEventListener("click", () => {
    window.location.href = "SURPRISE.HTML";
});

const music = document.getElementById("bgMusic");

document.addEventListener("click", () => {
    music.play();
}, { once: true });

