const button = document.getElementById("button");
let temperature = 72;
let isRaining = false;

button.addEventListener("click", function() {
    const message = document.getElementById("message");
    if (isRaining) {
        message.textContent = "Stay inside.";
    } else if (temperature > 65) {
        message.textContent = "Go for a walk.";
    } else {
        message.textContent = "Bring a jacket.";
    }
});