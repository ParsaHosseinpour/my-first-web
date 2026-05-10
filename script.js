
const button = document.getElementById("theme-btn");
const body = document.body;

button.addEventListener("click", function() {
    

    body.classList.toggle("dark-theme");
    

    if (body.classList.contains("dark-theme")) {
        button.innerText = "Light Mode ☀️";
    } else {
        button.innerText = "Dark Mode 🌙";
    }
    
});