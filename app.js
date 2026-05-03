// Import modules (to be created)
import { initWeather } from './modules/weather.js';
import { initSoil } from './modules/soil.js';
import { initCrops } from './modules/crops.js';
import { initHistory } from './modules/history.js';

// App State
let initialHistory = [];
try {
    initialHistory = JSON.parse(localStorage.getItem('farmer_history') || '[]');
} catch (e) {
    console.warn("LocalStorage access failed. History will not be saved.", e);
}

const state = {
    currentView: 'dashboard',
    language: 'en', // 'en' or 'hi'
    isVoiceEnabled: false,
    history: initialHistory,
    location: null,
    weather: null
};

// Translations
const translations = {
    en: {
        home: "Home",
        soil: "Soil Scan",
        weather: "Weather",
        history: "History",
        welcome: "Hello, Farmer!",
        today_msg: "Check your soil health today.",
        scan_soil: "Scan Soil",
        get_crops: "Crop Suggestions",
        rainfall: "Rainfall",
        temp: "Temp",
        voice_on: "Voice guidance is ON",
        voice_off: "Voice guidance is OFF"
    },
    hi: {
        home: "मुख्य पृष्ठ",
        soil: "मिट्टी की जांच",
        weather: "मौसम",
        history: "इतिहास",
        welcome: "नमस्ते, किसान भाई!",
        today_msg: "आज अपनी मिट्टी की सेहत जांचें।",
        scan_soil: "मिट्टी जांचें",
        get_crops: "फसल सुझाव",
        rainfall: "बारिश",
        temp: "तापमान",
        voice_on: "आवाज सहायता चालू है",
        voice_off: "आवाज सहायता बंद है"
    }
};

// DOM Elements
const routerOutlet = document.getElementById('router-outlet');
const navItems = document.querySelectorAll('.nav-item');
const langBtn = document.getElementById('lang-switch');
const voiceBtn = document.getElementById('voice-toggle');

// Voice Guidance Helper
export function speak(textKey) {
    if (!state.isVoiceEnabled) return;
    const text = translations[state.language][textKey] || textKey;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = state.language === 'en' ? 'en-US' : 'hi-IN';
    speechSynthesis.speak(utterance);
}

// Router
function navigate(viewId) {
    state.currentView = viewId;
    
    // Update Nav UI
    navItems.forEach(item => {
        item.classList.toggle('active', item.dataset.view === viewId);
    });

    // Render View
    renderView(viewId);
    
    // Trigger icons re-creation
    if (window.lucide) lucide.createIcons();
}

function renderView(viewId) {
    routerOutlet.innerHTML = ''; // Clear current
    
    switch(viewId) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'soil':
            initSoil(routerOutlet, state);
            break;
        case 'weather':
            initWeather(routerOutlet, state);
            break;
        case 'history':
            initHistory(routerOutlet, state);
            break;
        default:
            routerOutlet.innerHTML = '<h1>404</h1>';
    }
}

function renderDashboard() {
    const t = translations[state.language];
    routerOutlet.innerHTML = `
        <div class="dashboard-view">
            <h1 class="title">${t.welcome}</h1>
            <p class="subtitle">${t.today_msg}</p>

            <div id="weather-summary-card">
                <!-- Loaded by weather module -->
                <div class="loader"><div class="spinner"></div></div>
            </div>

            <div class="action-grid">
                <button class="big-btn accent" id="btn-scan-soil">
                    <i data-lucide="camera"></i>
                    <span>${t.scan_soil}</span>
                </button>
                <button class="big-btn" id="btn-crop-suggestions">
                    <i data-lucide="sprout"></i>
                    <span>${t.get_crops}</span>
                </button>
            </div>
        </div>
    `;

    document.getElementById('btn-scan-soil').onclick = () => navigate('soil');
    document.getElementById('btn-crop-suggestions').onclick = () => {
        // Navigate to crop view or show directly
        initCrops(routerOutlet, state);
    };

    // Auto-load weather summary
    initWeather(document.getElementById('weather-summary-card'), state, true);
}

// Event Listeners
navItems.forEach(item => {
    item.onclick = () => navigate(item.dataset.view);
});

langBtn.onclick = () => {
    state.language = state.language === 'en' ? 'hi' : 'en';
    speak(state.language === 'en' ? "English" : "हिंदी");
    navigate(state.currentView); // Rerender
};

voiceBtn.onclick = () => {
    state.isVoiceEnabled = !state.isVoiceEnabled;
    const icon = state.isVoiceEnabled ? 'volume-2' : 'volume-x';
    voiceBtn.innerHTML = `<i data-lucide="${icon}"></i>`;
    lucide.createIcons();
    speak(state.isVoiceEnabled ? 'voice_on' : 'voice_off');
};

// Initialize App
function init() {
    console.log("Initializing Smart Farmer App...");
    try {
        navigate('dashboard');
    } catch (e) {
        console.error("Failed to initialize dashboard:", e);
        routerOutlet.innerHTML = `<div class="card" style="margin-top:20px; color:red;">
            <h3>App Error</h3>
            <p>Something went wrong during initialization. Please check the console.</p>
        </div>`;
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
