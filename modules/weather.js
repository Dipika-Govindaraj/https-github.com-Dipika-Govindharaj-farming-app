export function initWeather(container, state, isSummary = false) {
    if (!state.location) {
        detectLocation(state).then(() => {
            renderWeather(container, state, isSummary);
        });
    } else {
        renderWeather(container, state, isSummary);
    }
}

async function detectLocation(state) {
    return new Promise((resolve) => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    state.location = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    resolve();
                },
                () => {
                    // Fallback to a default location (e.g., a farming hub)
                    state.location = { lat: 28.6139, lng: 77.2090 }; // Delhi
                    resolve();
                },
                { timeout: 5000 }
            );
        } else {
            state.location = { lat: 28.6139, lng: 77.2090 };
            resolve();
        }
    });
}

function renderWeather(container, state, isSummary) {
    // Mock Weather Data based on "location"
    const weatherData = {
        temp: 32,
        condition: 'Sunny',
        rainChance: '10%',
        humidity: '45%',
        wind: '12 km/h'
    };

    if (isSummary) {
        container.innerHTML = `
            <div class="card weather-card">
                <div class="weather-info">
                    <p>Current Weather</p>
                    <h2>${weatherData.temp}°C</h2>
                    <p>${weatherData.condition}</p>
                </div>
                <div class="weather-icon">
                    <i data-lucide="sun"></i>
                </div>
            </div>
        `;
    } else {
        container.innerHTML = `
            <h1 class="title">Weather Details</h1>
            <div class="card weather-card">
                <div class="weather-info">
                    <h2>${weatherData.temp}°C</h2>
                    <p>${weatherData.condition}</p>
                </div>
                <div class="weather-icon">
                    <i data-lucide="cloud-sun"></i>
                </div>
            </div>
            
            <div class="action-grid">
                <div class="card" style="margin:0; text-align:center;">
                    <i data-lucide="cloud-rain" style="color:var(--primary)"></i>
                    <p>Rain</p>
                    <h3>${weatherData.rainChance}</h3>
                </div>
                <div class="card" style="margin:0; text-align:center;">
                    <i data-lucide="wind" style="color:var(--primary)"></i>
                    <p>Wind</p>
                    <h3>${weatherData.wind}</h3>
                </div>
            </div>

            <div class="card" style="margin-top:var(--spacing-lg)">
                <h3 class="subtitle">Weekly Forecast</h3>
                <div style="display:flex; justify-content:space-between; margin-top:10px;">
                    <div>Mon<br><b>30°</b></div>
                    <div>Tue<br><b>31°</b></div>
                    <div>Wed<br><b>29°</b></div>
                    <div>Thu<br><b>33°</b></div>
                    <div>Fri<br><b>32°</b></div>
                </div>
            </div>
        `;
    }
    
    if (window.lucide) lucide.createIcons();
}
