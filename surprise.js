// Elements
const heart = document.getElementById("heart");
const score = document.getElementById("score");
const playArea = document.getElementById("playArea");

let caught = 0;

// Heart ko random jagah move karne ka function
function moveHeart() {
    const maxX = playArea.clientWidth - heart.offsetWidth;
    const maxY = playArea.clientHeight - heart.offsetHeight;

    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);

    heart.style.left = x + "px";
    heart.style.top = y + "px";
}

// Page load hote hi heart ko position de
window.addEventListener("load", () => {
    moveHeart();
});

// Heart click event
heart.addEventListener("click", () => {
    caught++;
    score.textContent = caught;

    // Bounce animation
    heart.style.transform = "scale(1.3)";
    setTimeout(() => {
        heart.style.transform = "scale(1)";
    }, 150);

    if (caught < 5) {
        moveHeart();
    } else {
        alert("🎉 Congratulations! You unlocked the Birthday Surprise ❤️");

        // Agar next page pe bhejna ho to ye uncomment kar:
        if (caught >= 5) {
    window.location.href = "wish.html";
        }
    }
});