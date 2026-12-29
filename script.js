const portrait = document.getElementById("son");

if (portrait) {
    portrait.addEventListener("click", () => {
        portrait.classList.toggle("is-expanded");
    });
}