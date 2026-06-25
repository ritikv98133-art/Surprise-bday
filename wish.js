const gift = document.getElementById("giftBox");
const lid = document.querySelector(".lid");
const message = document.getElementById("giftMessage");

gift.addEventListener("click", () => {
    lid.classList.add("open");
    message.classList.add("show");

    setTimeout(() => {
        window.location.href = "cake.html";
    }, 5000);
});

