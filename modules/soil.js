export function initSoil(container, state) {
    container.innerHTML = `
        <h1 class="title">Soil Analysis</h1>
        <p class="subtitle">Upload or take a photo of your soil for instant health results.</p>
        
        <div class="card" id="soil-upload-container" style="border: 2px dashed var(--primary); padding: 40px; text-align: center; cursor: pointer;">
            <i data-lucide="camera" style="width: 64px; height: 64px; color: var(--primary); margin-bottom: 10px;"></i>
            <p>Tap to Take Photo</p>
            <input type="file" id="soil-input" accept="image/*" style="display: none;">
        </div>

        <div id="soil-result-container" style="display: none;"></div>
    `;

    const uploadArea = document.getElementById('soil-upload-container');
    const fileInput = document.getElementById('soil-input');

    uploadArea.onclick = () => fileInput.click();

    fileInput.onchange = (e) => {
        if (e.target.files && e.target.files[0]) {
            analyzeSoil(e.target.files[0], container, state);
        }
    };

    if (window.lucide) lucide.createIcons();
}

async function analyzeSoil(file, container, state) {
    const resultContainer = document.getElementById('soil-result-container');
    const uploadArea = document.getElementById('soil-upload-container');
    
    uploadArea.style.display = 'none';
    resultContainer.style.display = 'block';
    resultContainer.innerHTML = `
        <div class="loader" style="flex-direction:column; gap:10px;">
            <div class="spinner"></div>
            <p>AI is analyzing soil...</p>
        </div>
    `;

    // Simulate AI Processing Delay
    await new Promise(r => setTimeout(r, 2000));

    // Simulated Result
    const soilTypes = ['Sandy', 'Clay', 'Loamy'];
    const randomType = soilTypes[Math.floor(Math.random() * soilTypes.length)];
    const healthScore = 85 + Math.floor(Math.random() * 10);
    
    const resultData = {
        type: randomType,
        health: healthScore,
        moisture: 'High',
        nitrogen: 'Medium',
        timestamp: new Date().toLocaleString()
    };

    // Save to History
    state.history.unshift(resultData);
    localStorage.setItem('farmer_history', JSON.stringify(state.history.slice(0, 10)));

    renderResult(resultContainer, resultData, state);
}

function renderResult(container, data, state) {
    container.innerHTML = `
        <div class="card soil-result-card">
            <div class="soil-type-badge">${data.type} Soil</div>
            <h2 style="font-size:1.8rem; color:var(--primary); margin-bottom:var(--spacing-md)">Healthy Soil</h2>
            <p class="subtitle">Your soil is ready for the next season!</p>
            
            <div class="insight-list">
                <div class="insight-item">
                    <i data-lucide="droplets"></i>
                    <div>
                        <b>Moisture: ${data.moisture}</b>
                        <p style="font-size:0.8rem; color:var(--text-muted)">Perfect for planting.</p>
                    </div>
                </div>
                <div class="insight-item">
                    <i data-lucide="leaf"></i>
                    <div>
                        <b>Nitrogen: ${data.nitrogen}</b>
                        <p style="font-size:0.8rem; color:var(--text-muted)">Good for crop growth.</p>
                    </div>
                </div>
            </div>

            <button class="big-btn accent" style="width:100%; margin-top:var(--spacing-lg)" id="btn-see-crops">
                See Suggested Crops
            </button>
            
            <button class="icon-btn" style="width:100%; margin-top:var(--spacing-md); border-radius:var(--radius-md); background:none; box-shadow:none; color:var(--text-muted);" onclick="location.reload()">
                Scan Again
            </button>
        </div>
    `;

    document.getElementById('btn-see-crops').onclick = () => {
        // Find crops for this soil type
        import('./crops.js').then(m => m.initCrops(document.getElementById('router-outlet'), state, data.type));
    };

    if (window.lucide) lucide.createIcons();
}
