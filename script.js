const API_KEY = "592b13b5a57f230e2a80ff3937327570";

const weatherBox = document.getElementById("weather");
const historyBox = document.getElementById("history");
const emptyState = document.getElementById("empty");

/* weather emoji logic */
function getEmoji(type) {
    if (type.includes("Cloud")) return "☁️";
    if (type.includes("Rain")) return "🌧️";
    if (type.includes("Clear")) return "☀️";
    if (type.includes("Snow")) return "❄️";
    return "🌈";
}

/* fetch */
async function getWeather(city) {
    weatherBox.innerHTML = `<div class="loading">Loading... ☁️</div>`;
    emptyState.style.display = "none";

    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    if (!res.ok) throw new Error("City not found");

    return await res.json();
}

/* render */
function renderWeather(d) {
    const emoji = getEmoji(d.weather[0].main);

    weatherBox.innerHTML = `
        <div class="weather-box">
            <div class="weather-icon">${emoji}</div>
            <h2>${d.name}, ${d.sys.country}</h2>

            <div class="weather-item">🌡️ ${d.main.temp} °C</div>
            <div class="weather-item">🌥️ ${d.weather[0].main}</div>

            <div class="weather-item">
                💧 Humidity: ${d.main.humidity}%
                <div class="progress">
                    <div class="progress-bar" style="width:${d.main.humidity}%"></div>
                </div>
            </div>

            <div class="weather-item">🌬️ Wind: ${d.wind.speed} m/s</div>
        </div>
    `;
}

/* history */
function saveHistory(city) {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    if (!history.includes(city)) {
        history.unshift(city);
    }

    history = history.slice(0, 5);

    localStorage.setItem("weatherHistory", JSON.stringify(history));
    showHistory();
}

function showHistory() {
    let history = JSON.parse(localStorage.getItem("weatherHistory")) || [];

    historyBox.innerHTML = "";

    history.forEach(city => {
        const btn = document.createElement("button");
        btn.innerText = city;
        btn.onclick = () => search(city);
        historyBox.appendChild(btn);
    });
}

/* search */
async function search(city) {
    try {
        const data = await getWeather(city);
        renderWeather(data);
        saveHistory(data.name);
    } catch (err) {
        weatherBox.innerHTML = `<p style="color:red">${err.message}</p>`;
    }
}

/* events */
searchBtn.onclick = () => {
    const city = cityInput.value.trim();
    if (city) search(city);
};

cityInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        const city = cityInput.value.trim();
        if (city) search(city);
    }
});

showHistory();