/* =============================================
   MSV CRM — Chart Components (Canvas-based)
   Volume 10: Analytics & Reports
   ============================================= */

const ChartColors = {
    amber: '#f59e0b', blue: '#3b82f6', green: '#10b981',
    purple: '#8b5cf6', pink: '#ec4899', cyan: '#06b6d4',
    orange: '#f97316', teal: '#14b8a6', red: '#ef4444'
};

function drawBarChart(canvasId, data, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = (options.height || 280) * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = (options.height || 280) + 'px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = options.height || 280;
    const padding = { top: 20, right: 20, bottom: 40, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    ctx.clearRect(0, 0, w, h);

    const maxVal = Math.max(...data.map(d => d.value)) * 1.15;
    const barWidth = Math.min(40, (chartW / data.length) * 0.6);
    const gap = (chartW - barWidth * data.length) / (data.length + 1);

    // Grid lines
    const gridLines = 5;
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 0.5;
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary').trim() || '#64748b';
    ctx.textAlign = 'right';

    for (let i = 0; i <= gridLines; i++) {
        const y = padding.top + (chartH / gridLines) * i;
        const val = Math.round(maxVal - (maxVal / gridLines) * i);
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();
        ctx.fillText(options.formatValue ? options.formatValue(val) : val.toLocaleString(), padding.left - 8, y + 4);
    }

    // Bars
    data.forEach((d, i) => {
        const x = padding.left + gap + (barWidth + gap) * i;
        const barH = (d.value / maxVal) * chartH;
        const y = padding.top + chartH - barH;

        const gradient = ctx.createLinearGradient(x, y, x, y + barH);
        const color = d.color || options.barColor || ChartColors.amber;
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, color + '80');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barH, [4, 4, 0, 0]);
        ctx.fill();

        // Label
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary').trim() || '#64748b';
        ctx.textAlign = 'center';
        ctx.font = '10px Inter, sans-serif';
        ctx.fillText(d.label, x + barWidth / 2, h - padding.bottom + 16);
    });
}

function drawLineChart(canvasId, datasets, labels, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = (options.height || 280) * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = (options.height || 280) + 'px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = options.height || 280;
    const padding = { top: 20, right: 20, bottom: 40, left: 55 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    ctx.clearRect(0, 0, w, h);

    const allValues = datasets.flatMap(ds => ds.data);
    const maxVal = Math.max(...allValues) * 1.15;
    const stepX = chartW / (labels.length - 1);

    // Grid
    const gridLines = 5;
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border-color').trim() || 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 0.5;
    ctx.font = '11px Inter, sans-serif';
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-tertiary').trim() || '#64748b';
    ctx.textAlign = 'right';

    for (let i = 0; i <= gridLines; i++) {
        const y = padding.top + (chartH / gridLines) * i;
        const val = Math.round(maxVal - (maxVal / gridLines) * i);
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();
        ctx.fillText(options.formatValue ? options.formatValue(val) : val.toLocaleString(), padding.left - 8, y + 4);
    }

    // X labels
    ctx.textAlign = 'center';
    labels.forEach((label, i) => {
        ctx.fillText(label, padding.left + stepX * i, h - padding.bottom + 16);
    });

    // Lines
    datasets.forEach(ds => {
        ctx.beginPath();
        ctx.strokeStyle = ds.color || ChartColors.amber;
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';

        ds.data.forEach((val, i) => {
            const x = padding.left + stepX * i;
            const y = padding.top + chartH - (val / maxVal) * chartH;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();

        // Area fill
        if (options.fill !== false) {
            const lastX = padding.left + stepX * (ds.data.length - 1);
            ctx.lineTo(lastX, padding.top + chartH);
            ctx.lineTo(padding.left, padding.top + chartH);
            ctx.closePath();
            const grad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
            grad.addColorStop(0, (ds.color || ChartColors.amber) + '30');
            grad.addColorStop(1, (ds.color || ChartColors.amber) + '00');
            ctx.fillStyle = grad;
            ctx.fill();
        }

        // Dots
        ds.data.forEach((val, i) => {
            const x = padding.left + stepX * i;
            const y = padding.top + chartH - (val / maxVal) * chartH;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = ds.color || ChartColors.amber;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(x, y, 2, 0, Math.PI * 2);
            ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--bg-card').trim() || '#151c2f';
            ctx.fill();
        });
    });
}

function drawDonutChart(containerId, data, options = {}) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const size = options.size || 160;
    const total = data.reduce((sum, d) => sum + d.value, 0);
    const radius = size / 2 - 10;
    const innerRadius = radius * 0.65;

    let cumulativePercent = 0;

    const paths = data.map(d => {
        const percent = d.value / total;
        const startAngle = cumulativePercent * 2 * Math.PI;
        cumulativePercent += percent;
        const endAngle = cumulativePercent * 2 * Math.PI;

        const x1 = size / 2 + radius * Math.cos(startAngle - Math.PI / 2);
        const y1 = size / 2 + radius * Math.sin(startAngle - Math.PI / 2);
        const x2 = size / 2 + radius * Math.cos(endAngle - Math.PI / 2);
        const y2 = size / 2 + radius * Math.sin(endAngle - Math.PI / 2);
        const ix1 = size / 2 + innerRadius * Math.cos(endAngle - Math.PI / 2);
        const iy1 = size / 2 + innerRadius * Math.sin(endAngle - Math.PI / 2);
        const ix2 = size / 2 + innerRadius * Math.cos(startAngle - Math.PI / 2);
        const iy2 = size / 2 + innerRadius * Math.sin(startAngle - Math.PI / 2);
        const largeArc = percent > 0.5 ? 1 : 0;

        return `<path d="M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} L ${ix1} ${iy1} A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${ix2} ${iy2} Z" fill="${d.color}" opacity="0.9"><title>${d.label}: ${d.value}</title></path>`;
    }).join('');

    container.innerHTML = `
        <div class="donut-chart" style="width:${size}px;height:${size}px">
            <svg viewBox="0 0 ${size} ${size}">${paths}</svg>
            <div class="donut-center">
                <div class="donut-value">${options.centerValue || total}</div>
                <div class="donut-label">${options.centerLabel || 'Total'}</div>
            </div>
        </div>
        <div class="chart-legend">
            ${data.map(d => `<div class="chart-legend-item"><div class="chart-legend-dot" style="background:${d.color}"></div>${d.label} (${d.value})</div>`).join('')}
        </div>`;
}

function drawMiniBarChart(containerId, values, color = ChartColors.amber) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const max = Math.max(...values);
    container.innerHTML = `<div class="mini-chart">${values.map(v =>
        `<div class="mini-bar" style="height:${(v / max) * 100}%;background:${color}"></div>`
    ).join('')}</div>`;
}
