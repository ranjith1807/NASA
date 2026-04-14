const apiKey = "LCc8yC3V8qH2zpKDNlqx2G9jEKIw2kwPOhuNCX2a";
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const container = document.getElementById("current-image-container");
const historyList = document.getElementById("search-history");

document.addEventListener("DOMContentLoaded", () => {
    getCurrentImageOfTheDay();
    addSearchToHistory();
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const date = input.value;
    if (date) {
        getImageOfTheDay(date);
    }
});

async function getCurrentImageOfTheDay() {
    const currentDate = new Date().toISOString().split("T")[0];
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${currentDate}`);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        displayData(data, "NASA Picture of the Day");
    } catch (error) {
        container.innerHTML = `<p>Error fetching data: ${error.message}</p>`;
    }
}

async function getImageOfTheDay(date) {
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`);
        if (!response.ok) throw new Error("Network response was not ok");
        const data = await response.json();
        displayData(data, `Picture on ${date}`);
        saveSearch(date);
        addSearchToHistory();
    } catch (error) {
        container.innerHTML = `<p>Error fetching data for ${date}: ${error.message}</p>`;
    }
}

function saveSearch(date) {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    if (!searches.includes(date)) {
        searches.push(date);
        localStorage.setItem("searches", JSON.stringify(searches));
    }
}

function addSearchToHistory() {
    let searches = JSON.parse(localStorage.getItem("searches")) || [];
    historyList.innerHTML = "";
    searches.forEach(date => {
        const li = document.createElement("li");
        li.textContent = date;
        li.addEventListener("click", () => {
            getImageOfTheDay(date);
        });
        historyList.appendChild(li);
    });
}

function displayData(data, titlePrefix) {
    container.innerHTML = "";
    
    const title = document.createElement("h2");
    title.textContent = `${titlePrefix}: ${data.title || 'No Title Available'}`;
    container.appendChild(title);

    if (data.media_type === "image") {
        const img = document.createElement("img");
        img.src = data.url;
        img.alt = data.title;
        container.appendChild(img);
    } else if (data.media_type === "video") {
        const iframe = document.createElement("iframe");
        iframe.src = data.url;
        iframe.width = "100%";
        iframe.height = "500px";
        iframe.frameBorder = "0";
        iframe.allowFullscreen = true;
        container.appendChild(iframe);
    }

    const explanation = document.createElement("p");
    explanation.textContent = data.explanation || 'No explanation available.';
    container.appendChild(explanation);
}