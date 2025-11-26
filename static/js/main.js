// Main JS file
document.addEventListener('DOMContentLoaded', function () {
    console.log('B3 Stock Visualizer loaded');

    // Auto-refresh logic (optional, can be enabled)
    // setInterval(updatePrices, 60000); 
});

function updatePrices() {
    // Fetch updated data from API and update DOM
    fetch('/api/update')
        .then(response => response.json())
        .then(data => {
            console.log('Prices updated', data);
            // Logic to update DOM elements would go here
        })
        .catch(error => console.error('Error updating prices:', error));
}

function filterStocks() {
    const statusAll = document.getElementById('statusAll').checked;
    const statusUp = document.getElementById('statusUp').checked;
    const statusDown = document.getElementById('statusDown').checked;

    const items = document.querySelectorAll('.stock-item');

    items.forEach(item => {
        const change = parseFloat(item.getAttribute('data-change'));
        let show = false;

        if (statusAll) show = true;
        else if (statusUp && change >= 0) show = true;
        else if (statusDown && change < 0) show = true;

        item.style.display = show ? '' : 'none';
    });
}

function sortStocks(criteria) {
    const grid = document.getElementById('stock-grid');
    const items = Array.from(grid.querySelectorAll('.stock-item'));

    items.sort((a, b) => {
        const nameA = a.getAttribute('data-name');
        const nameB = b.getAttribute('data-name');
        const priceA = parseFloat(a.getAttribute('data-price'));
        const priceB = parseFloat(b.getAttribute('data-price'));
        const changeA = parseFloat(a.getAttribute('data-change'));
        const changeB = parseFloat(b.getAttribute('data-change'));

        if (criteria === 'name') return nameA.localeCompare(nameB);
        if (criteria === 'priceDesc') return priceB - priceA;
        if (criteria === 'priceAsc') return priceA - priceB;
        if (criteria === 'changeDesc') return changeB - changeA;
        if (criteria === 'changeAsc') return changeA - changeB;
        return 0;
    });

    items.forEach(item => grid.appendChild(item));
}

// Market Comparison Chart Logic
let marketChart;
const chartColors = [
    '#198754', '#0d6efd', '#ffc107', '#dc3545', '#6610f2', '#fd7e14', '#20c997', '#e83e8c'
];

document.addEventListener('DOMContentLoaded', function () {
    const ctx = document.getElementById('marketChart');
    if (ctx) {
        marketChart = new Chart(ctx.getContext('2d'), {
            type: 'line',
            data: {
                labels: [],
                datasets: []
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    tooltip: {
                        callbacks: {
                            label: function (context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed.y !== null) {
                                    label += context.parsed.y.toFixed(2) + '%';
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#adb5bd' }
                    },
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#adb5bd' },
                        title: {
                            display: true,
                            text: 'Variação (%)',
                            color: '#adb5bd'
                        }
                    }
                }
            }
        });
    }
});

function addStockToChart() {
    const tickerInput = document.getElementById('tickerInput');
    const ticker = tickerInput.value.toUpperCase().trim();

    if (!ticker) return;

    // Check if already added
    if (marketChart.data.datasets.some(ds => ds.label === ticker)) {
        alert('Ação já adicionada!');
        return;
    }

    fetch(`/api/history/${ticker}`)
        .then(response => {
            if (!response.ok) throw new Error('Ação não encontrada');
            return response.json();
        })
        .then(data => {
            const history = data.history;
            if (!history || history.length === 0) {
                alert('Sem dados históricos para esta ação.');
                return;
            }

            // Normalize data to percentage change from first point
            const startPrice = history[0].price;
            const prices = history.map(item => ((item.price - startPrice) / startPrice) * 100);
            const labels = history.map(item => new Date(item.date * 1000).toLocaleDateString('pt-BR'));

            // Update labels if empty (first dataset)
            if (marketChart.data.labels.length === 0) {
                marketChart.data.labels = labels;
            }

            const color = chartColors[marketChart.data.datasets.length % chartColors.length];

            marketChart.data.datasets.push({
                label: ticker,
                data: prices,
                borderColor: color,
                backgroundColor: color,
                borderWidth: 2,
                tension: 0.4,
                pointRadius: 0
            });

            marketChart.update();
            tickerInput.value = '';
        })
        .catch(error => {
            console.error(error);
            alert('Erro ao buscar dados da ação. Verifique o ticker.');
        });
}

function clearChart() {
    marketChart.data.datasets = [];
    marketChart.data.labels = [];
    marketChart.update();
}
