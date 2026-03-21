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
// Render stats as cards in audits section
// =====================================================
function renderStats(contests) {
    const container = document.getElementById("stats-container");
    if (!container) return;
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
    if (!tbody) return;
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
// Mobile menu toggle
// =====================================================
function toggleMenu() {
    document.getElementById("nav-links").classList.toggle("open");
}

// Close mobile menu on link click
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("nav-links").classList.remove("open");
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll("section[id], header[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// =====================================================
// Table expand/collapse
// =====================================================
function toggleTable() {
    const container = document.getElementById("table-container");
    const wrapper = document.getElementById("table-wrapper");
    const btn = container.querySelector(".table-expand button");
    const isExpanded = container.classList.toggle("expanded");
    wrapper.classList.toggle("expanded");
    btn.textContent = isExpanded ? "Show less" : "Show all contests";
}

// =====================================================
// Contest data
// =====================================================
const contests = [
    { date: "2026 Jan", name: "Rujira", url: "https://code4rena.com/audits/2025-12-rujira", platform: "Code4rena", tag: "Cosmos", findings: [{ count: 2, severity: "H" }, { count: 1, severity: "M" }], earnings: "$154", rank: "55" },
    { date: "2025 Oct", name: "Citrea", url: "https://cantina.xyz/code/49b9e08d-4f8f-4103-b6e5-f5f43cf9faa1/overview", platform: "Cantina", tag: "L2", findings: [{ count: 1, severity: "M" }], earnings: "$1,390", rank: "8th" },
    { date: "2025 May", name: "Telcoin", url: "https://cantina.xyz/code/26d5255b-6f68-46cf-be55-81dd565d9d16/README.md", platform: "Cantina", tag: "L1", findings: [{ count: 1, severity: "H" }], earnings: "$1", rank: "" },
    { date: "2025 May", name: "Aquarius", url: "https://cantina.xyz/code/990ce947-05da-443e-b397-be38a65f0bff/overview", platform: "Cantina", tag: "DeFi", findings: [{ count: 2, severity: "L" }], earnings: "$0", rank: "" },
    { date: "2025 Apr", name: "Velvet V4", url: "https://cantina.xyz/competitions/8cf9c7a0-a7a6-446a-8577-1e2c254eb5a8", platform: "Cantina", tag: "DeFi", findings: [{ count: 2, severity: "M" }, { count: 3, severity: "L" }], earnings: "$238", rank: "23 / 624" },
    { date: "2025 Jan", name: "QuantAMM", url: "https://codehawks.cyfrin.io/c/2024-12-quantamm", platform: "CodeHawks", tag: "DeFi", findings: [{ count: 2, severity: "H" }], earnings: "143 OP", rank: "45 / 97" },
    { date: "2025 Jan", name: "Napier V2", url: "https://cantina.xyz/competitions/58cd719b-9004-4eca-a113-41d1691c0711", platform: "Cantina", tag: "", findings: [], earnings: "$0", rank: "" },
    { date: "2024 Nov", name: "Collar", url: "https://cantina.xyz/competitions/050711ca-a6d1-4fdd-9f94-3816233c1bd5", platform: "Cantina", tag: "", findings: [{ count: 1, severity: "L" }], earnings: "$0", rank: "" },
    { date: "2024 Nov", name: "Debita V3", url: "https://audits.sherlock.xyz/contests/627", platform: "Sherlock", tag: "", findings: [{ count: 1, severity: "H" }], earnings: "$7", rank: "" },
    { date: "2024 Nov", name: "One-world", url: "https://codehawks.cyfrin.io/c/2024-10-one-world", platform: "Codehawks", tag: "", findings: [], earnings: "$0", rank: "" },
    { date: "2024 Nov", name: "Sablier Flow", url: "https://codehawks.cyfrin.io/c/2024-10-sablier", platform: "Codehawks", tag: "", findings: [], earnings: "$0", rank: "" },
    { date: "2024 Oct", name: "Stakelink", url: "https://codehawks.cyfrin.io/c/2024-09-stakelink", platform: "Codehawks", tag: "", findings: [], earnings: "$0", rank: "" },
    { date: "2024 Aug", name: "Uniswap V4", url: "https://cantina.xyz/competitions/e2cf6906-ec8b-4c78-a585-74ac90615659", platform: "Cantina", tag: "", findings: [], earnings: "$0", rank: "" },
    { date: "2024 Aug", name: "Tadle Project", url: "https://codehawks.cyfrin.io/c/2024-08-tadle", platform: "Codehawks", tag: "", findings: [{ count: 3, severity: "H" }, { count: 2, severity: "L" }], earnings: "$18", rank: "85" }
];

// =====================================================
// Payout Carousel
// =====================================================
function renderCarousel(contests) {
    const track = document.getElementById("carousel-track");
    if (!track) return;

    const paid = contests.filter(c => {
        if (c.earnings === "$0") return false;
        const match = c.earnings.match(/\$([\d,]+)/);
        if (match) return parseFloat(match[1].replace(",", "")) > 0;
        return c.earnings !== "$0" && c.earnings !== "";
    });

    track.innerHTML = paid.map(c => {
        const findingsHtml = c.findings.length === 0
            ? ""
            : c.findings.map(f => {
                const cls = f.severity === "H" ? "finding-high"
                          : f.severity === "M" ? "finding-medium"
                          : "finding-low";
                return `<span class="${cls}">${f.count}${f.severity}</span>`;
            }).join(" ");

        const rankHtml = c.rank
            ? `<span class="carousel-card-rank">${c.rank}</span>`
            : "";

        return `<a href="${c.url}" target="_blank" class="carousel-card">
            <div class="carousel-card-top">
                <span class="carousel-card-name">${c.name}</span>
                <span class="carousel-card-platform">${c.platform}</span>
            </div>
            <div class="carousel-card-details">
                <span class="carousel-card-earnings">${c.earnings}</span>
                <span class="carousel-card-findings">${findingsHtml}</span>
            </div>
            <div class="carousel-card-bottom">
                <span class="carousel-card-date">${c.date}</span>
                ${rankHtml}
            </div>
        </a>`;
    }).join("");
}

function scrollCarousel(direction) {
    const track = document.getElementById("carousel-track");
    if (!track) return;
    track.scrollBy({ left: direction * 280, behavior: "smooth" });
}

// =====================================================
// Initialize
// =====================================================
renderStats(contests);
renderTable(contests);
renderCarousel(contests);
