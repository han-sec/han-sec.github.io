// =====================================================
// Auto-calculate stats from contest data
// =====================================================
function calculateStats(contests) {
    let totalH = 0, totalM = 0, totalL = 0;
    let totalEarnings = 0;

    contests.forEach(c => {
        c.findings.forEach(f => {
            if (f.severity === "H") totalH += f.count;
            if (f.severity === "M") totalM += f.count;
            if (f.severity === "L") totalL += f.count;
        });
        const match = c.earnings.match(/\$([\d,]+)/);
        if (match) totalEarnings += parseFloat(match[1].replace(",", ""));
    });

    const earningsDisplay = totalEarnings >= 1000
        ? `$${(totalEarnings / 1000).toFixed(1)}k+`
        : `$${totalEarnings}`;

    return [
        { value: contests.length, label: "Contests" },
        { value: totalH, label: "High Findings" },
        { value: totalM, label: "Medium Findings" },
        { value: earningsDisplay, label: "Total Earnings" },
    ];
}

// =====================================================
// Render stats cards
// =====================================================
function renderStats(contests) {
    const container = document.getElementById("stats-container");
    const stats = calculateStats(contests);
    container.innerHTML = stats.map(s => `
        <div class="stat-card">
            <div class="stat-value">${s.value}</div>
            <div class="stat-label">${s.label}</div>
        </div>
    `).join("");
}

// =====================================================
// Render contest table rows
// =====================================================
function renderTable(contests) {
    const tbody = document.getElementById("contests-table");
    tbody.innerHTML = contests.map(c => {
        const findingsHtml = c.findings.length === 0
            ? (c.earnings !== "$0" ? "\u2013" : "0")
            : c.findings.map(f => {
                const cls = f.severity === "H" ? "finding-high"
                          : f.severity === "M" ? "finding-medium"
                          : "finding-low";
                return `<span class="${cls}">${f.count}${f.severity}</span>`;
            }).join(", ");

        const tagHtml = c.tag ? `<span class="tag">${c.tag}</span>` : "\u2013";
        const earningsClass = c.earnings !== "$0" ? ' class="earnings"' : "";
        const rankClass = c.rank ? ' class="rank"' : "";

        return `<tr>
            <td>${c.date}</td>
            <td><a href="${c.url}" target="_blank">${c.name}</a></td>
            <td>${c.platform}</td>
            <td>${tagHtml}</td>
            <td>${findingsHtml}</td>
            <td${earningsClass}>${c.earnings}</td>
            <td${rankClass}>${c.rank || "\u2013"}</td>
        </tr>`;
    }).join("");
}

// =====================================================
// Theme toggle
// =====================================================
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
}

// Load saved theme
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
}

// =====================================================
// Sidebar toggle (mobile)
// =====================================================
function toggleSidebar() {
    document.querySelector(".sidebar").classList.toggle("open");
    document.querySelector(".overlay").classList.toggle("active");
}

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", () => {
        if (window.innerWidth <= 768) toggleSidebar();
    });
});

// =====================================================
// Initialize - fetch data and render
// =====================================================
fetch("data/contests.json")
    .then(res => res.json())
    .then(contests => {
        renderStats(contests);
        renderTable(contests);
    });
