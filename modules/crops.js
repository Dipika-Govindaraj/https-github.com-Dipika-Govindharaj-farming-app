const cropDatabase = [
    { name: 'Wheat', type: 'Loamy', season: 'Winter', water: 'Medium', instructions: 'Sow in October-November. Water every 15 days.' },
    { name: 'Rice', type: 'Clay', season: 'Monsoon', water: 'High', instructions: 'Sow in June-July. Needs standing water.' },
    { name: 'Cotton', type: 'Sandy', season: 'Summer', water: 'Low', instructions: 'Sow in April-May. Needs well-drained soil.' },
    { name: 'Maize', type: 'Loamy', season: 'Summer', water: 'Medium', instructions: 'Sow in June. Prefers warm weather.' },
    { name: 'Tomato', type: 'Loamy', season: 'Year-round', water: 'Medium', instructions: 'Transplant seedlings. Provide support as they grow.' },
    { name: 'Mustard', type: 'Sandy', season: 'Winter', water: 'Low', instructions: 'Sow in October. Needs cool climate.' },
    { name: 'Sugarcane', type: 'Clay', season: 'Year-round', water: 'High', instructions: 'Plant setts in February-March. Needs constant moisture.' },
    { name: 'Green Gram', type: 'Sandy', season: 'Summer', water: 'Low', instructions: 'Sow in March-April. Highly drought resistant.' },
    { name: 'Black Gram', type: 'Loamy', season: 'Monsoon', water: 'Medium', instructions: 'Sow in June-July. Good for soil fertility.' },
    { name: 'Vegetables', type: 'Loamy', season: 'Year-round', water: 'Medium', instructions: 'Best grown in raised beds with organic manure.' }
];

export function initCrops(container, state, filterSoilType = null) {
    const suggestedCrops = filterSoilType 
        ? cropDatabase.filter(c => c.type === filterSoilType)
        : cropDatabase;

    container.innerHTML = `
        <h1 class="title">${filterSoilType ? `Crops for ${filterSoilType}` : 'Recommended Crops'}</h1>
        <p class="subtitle">Based on your current soil and season.</p>

        <div id="crop-list">
            ${suggestedCrops.map(crop => `
                <div class="card" style="display:flex; align-items:center; gap:20px; cursor:pointer;" class="crop-item">
                    <div style="background:var(--bg-light); padding:15px; border-radius:50%; color:var(--primary)">
                        <i data-lucide="sprout"></i>
                    </div>
                    <div style="flex:1">
                        <h3 style="margin:0">${crop.name}</h3>
                        <p style="font-size:0.8rem; color:var(--text-muted)">${crop.season} • ${crop.water} Water</p>
                    </div>
                    <i data-lucide="chevron-right" style="color:var(--text-muted)"></i>
                </div>
            `).join('')}
        </div>

        <div id="crop-detail-modal" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:white; z-index:2000; padding:var(--spacing-lg);">
            <!-- Content dynamic -->
        </div>
    `;

    // Add click events for details
    const cards = container.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.onclick = () => showCropDetail(suggestedCrops[index]);
    });

    if (window.lucide) lucide.createIcons();
}

function showCropDetail(crop) {
    const modal = document.getElementById('crop-detail-modal');
    modal.style.display = 'block';
    
    // Determine image (using generated ones or placeholders)
    let imageUrl = 'https://images.unsplash.com/photo-1592982537447-6f2a6a0c3c8b?auto=format&fit=crop&w=400&h=200'; // Default
    if (crop.name === 'Sugarcane') imageUrl = 'assets/sugarcane.png';
    if (crop.name === 'Green Gram') imageUrl = 'assets/greengram.png';
    if (crop.name === 'Black Gram') imageUrl = 'assets/blackgram.png';

    modal.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--spacing-md)">
            <button class="icon-btn" onclick="document.getElementById('crop-detail-modal').style.display='none'">
                <i data-lucide="arrow-left"></i>
            </button>
            <h2 class="title" style="margin:0">${crop.name} Guide</h2>
            <div style="width:40px"></div>
        </div>

        <div style="width:100%; height:180px; border-radius:var(--radius-lg); overflow:hidden; margin-bottom:var(--spacing-lg); box-shadow:var(--shadow);">
            <img src="${imageUrl}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=400&h=200'">
        </div>

        <div class="card weather-card" style="background:var(--primary); margin-bottom:var(--spacing-lg); padding:15px;">
            <div class="weather-info">
                <p style="font-size:0.8rem">Yield Potential</p>
                <h2 style="font-size:1.8rem">High</h2>
            </div>
            <div class="weather-icon"><i data-lucide="trending-up"></i></div>
        </div>

        <div class="insight-list">
            <div class="insight-item">
                <i data-lucide="calendar"></i>
                <div>
                    <b>Season: ${crop.season}</b>
                    <p style="font-size:0.8rem; color:var(--text-muted)">Best time to start.</p>
                </div>
            </div>
            <div class="insight-item">
                <i data-lucide="droplet"></i>
                <div>
                    <b>Water: ${crop.water}</b>
                    <p style="font-size:0.8rem; color:var(--text-muted)">Irrigation requirement.</p>
                </div>
            </div>
            <div class="insight-item">
                <i data-lucide="info"></i>
                <div>
                    <b>How to grow:</b>
                    <p style="font-size:0.9rem; margin-top:5px; line-height:1.4">${crop.instructions}</p>
                </div>
            </div>
        </div>

        <button class="big-btn accent" style="width:100%; margin-top:var(--spacing-lg)" onclick="alert('Added to your plan!'); document.getElementById('crop-detail-modal').style.display='none'">
            Add to My Plan
        </button>
    `;
    
    if (window.lucide) lucide.createIcons();
}
