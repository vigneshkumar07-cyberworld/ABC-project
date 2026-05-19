function randomColor() {
    let colors = ["green", "blue", "red"];
    return colors[Math.floor(Math.random() * colors.length)];
}

document.querySelectorAll("h5").forEach(function(tag) {
    tag.addEventListener("click", function () {
        tag.style.color = randomColor();
    });
});