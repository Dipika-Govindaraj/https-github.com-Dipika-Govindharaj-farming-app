export function initHistory(container, state) {
    if (state.history.length === 0) {
        container.innerHTML = `
            <h1 class="title">History</h1>
            <div class="card" style="text-align:center; padding:60px 20px;">
                <i data-lucide="history" style="width:64px; height:64px; color:var(--text-muted); opacity:0.3; margin-bottom:20px;"></i>
                <p class="subtitle">No scans yet. Your soil analysis history will appear here.</p>
                <button class="big-btn accent" style="margin:20px auto;" onclick="document.querySelector('[data-view=soil]').click()">
                    Start First Scan
                </button>
            </div>
        `;
    } else {
        container.innerHTML = `
            <h1 class="title">History</h1>
            <p class="subtitle">Your previous 10 soil scans and results.</p>
            
            <div id="history-list">
                ${state.history.map(item => `
                    <div class="card" style="margin-bottom:var(--spacing-md)">
                        <div style="display:flex; justify-content:space-between; align-items:start;">
                            <div>
                                <div class="soil-type-badge" style="font-size:0.7rem; padding:4px 12px; margin-bottom:8px;">${item.type} Soil</div>
                                <h3 style="margin:0">Healthy Scan</h3>
                                <p style="font-size:0.7rem; color:var(--text-muted)">${item.timestamp}</p>
                            </div>
                            <div style="text-align:right">
                                <span style="font-weight:700; color:var(--primary)">${item.health}%</span>
                                <p style="font-size:0.6rem; color:var(--text-muted)">Health</p>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>

            <button class="icon-btn" style="width:100%; margin-top:var(--spacing-lg); color:var(--accent); background:none; box-shadow:none;" id="clear-history">
                <i data-lucide="trash-2"></i> Clear History
            </button>
        `;

        document.getElementById('clear-history').onclick = () => {
            if (confirm("Delete all history?")) {
                state.history = [];
                localStorage.removeItem('farmer_history');
                initHistory(container, state);
            }
        };
    }

    if (window.lucide) lucide.createIcons();
}
