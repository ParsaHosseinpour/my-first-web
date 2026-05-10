console.log("JavaScript file is connected!");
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

async function getQuote() {
    try {
        const response = await fetch("https://api.allorigins.win/get?url=" + encodeURIComponent("https://zenquotes.io/api/random"));
        const data = await response.json();
        const quoteData = JSON.parse(data.contents)[0];

        document.getElementById("quote").innerText = `"${quoteData.q}"`;
        document.getElementById("author").innerText = `- ${quoteData.a}`;
    } catch (error) {
        document.getElementById("quote").innerText = "Could not fetch quote at the moment.";
    }
}

getQuote();