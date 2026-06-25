const blowBtn = document.getElementById("blowBtn");
const flame = document.getElementById("flame");
const wish = document.getElementById("wish");

blowBtn.addEventListener("click", () => {

    // Candle bujhao
    flame.style.display = "none";

    // Wish dikhao
    wish.style.display = "block";

    // 5 second wait karo
    setTimeout(() => {
        window.location.href = "gallery.html";
    }, 6000);

});
