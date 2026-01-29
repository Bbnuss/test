const monthSelect = document.getElementById('monthSelect');
const yearSelect = document.getElementById('yearSelect');
const grid = document.getElementById('calendarGrid');
let moodChart;

const months = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
const colors = { 0:'#f0f0f0', 1:'#ff4d4f', 2:'#ffa940', 3:'#ffec3d', 4:'#73d13d', 5:'#36cfc9' };

// 1. ตั้งค่าเริ่มต้น
function init() {
    months.forEach((m, i) => monthSelect.add(new Option(m, i)));
    for (let y = 2024; y <= 2026; y++) yearSelect.add(new Option(y, y));
    
    const now = new Date();
    monthSelect.value = now.getMonth();
    yearSelect.value = now.getFullYear();
    
    updateDisplay();
}

// 2. ฟังก์ชันอัปเดตหน้าจอทั้งหมด
function updateDisplay() {
    const m = parseInt(monthSelect.value);
    const y = parseInt(yearSelect.value);
    renderGrid(m, y);
    renderChart(m, y);
}

// 3. วาดปฏิทิน
function renderGrid(month, year) {
    grid.innerHTML = '';
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const storage = JSON.parse(localStorage.getItem('pixy-data')) || {};

    for (let d = 1; d <= daysInMonth; d++) {
        const key = `${year}-${month}-${d}`;
        const dayBox = document.createElement('div');
        dayBox.className = 'day-box';
        dayBox.innerText = d;
        dayBox.style.backgroundColor = colors[storage[key] || 0];
        grid.appendChild(dayBox);
    }
}

// 4. วาดกราฟเส้น
function renderChart(month, year) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const storage = JSON.parse(localStorage.getItem('pixy-data')) || {};
    const labels = Array.from({length: daysInMonth}, (_, i) => i + 1);
    const data = labels.map(d => storage[`${year}-${month}-${d}`] || null);

    if (moodChart) moodChart.destroy(); // ลบกราฟเก่าก่อนวาดใหม่

    const ctx = document.getElementById('moodChart').getContext('2d');
    moodChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'ระดับความสุข',
                data: data,
                borderColor: '#36cfc9',
                tension: 0.3,
                spanGaps: true
            }]
        },
        options: { scales: { y: { min: 1, max: 5 } } }
    });
}

// 5. บันทึกข้อมูล
function saveMood(level) {
    const now = new Date();
    const key = `${yearSelect.value}-${monthSelect.value}-${now.getDate()}`;
    const storage = JSON.parse(localStorage.getItem('pixy-data')) || {};
    storage[key] = level;
    localStorage.setItem('pixy-data', JSON.stringify(storage));
    updateDisplay();
}

monthSelect.onchange = updateDisplay;
yearSelect.onchange = updateDisplay;
init();