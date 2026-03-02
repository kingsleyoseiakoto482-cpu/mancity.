/* ==========================================
   CITY PULSE - MANCHESTER CITY FC WEBSITE
   JavaScript Functionality
   Owner: Rex | Admin: Marvin
   ========================================== */

// Data Objects
const newsData = [
    {
        id: 1,
        title: "Man City Defeat Fulham 3-0 at the Etihad",
        excerpt: "Erling Haaland scores a brace as City cruise to victory against Fulham, maintaining pressure at the top of the table.",
        category: "Match Report",
        date: "Feb 11, 2026",
        image: "https://kimi-web-img.moonshot.cn/img/www.aljazeera.com/f4aa08285997eaf18e7621faec6e0b0bd5ced417.jpg"
    },
    {
        id: 2,
        title: "Kevin De Bruyne Announces Departure",
        excerpt: "Club legend Kevin De Bruyne confirms he will leave Manchester City at the end of the 2025/26 season after 11 years of service.",
        category: "Transfer News",
        date: "Feb 8, 2026",
        image: "https://kimi-web-img.moonshot.cn/img/images2.minutemediacdn.com/0c8a5667714018f4065d7a05268392489d67419e.jpg"
    },
    {
        id: 3,
        title: "City Through to FA Cup Fifth Round",
        excerpt: "Manchester City advance to the fifth round of the FA Cup after a comfortable 2-0 victory over Salford City.",
        category: "FA Cup",
        date: "Feb 14, 2026",
        image: "https://kimi-web-img.moonshot.cn/img/www.mancity.com/652adf2a4712b0b26148f046b64f9bcaa0a84f01.jpg"
    },
    {
        id: 4,
        title: "Haaland Reaches 22 Goals in Premier League",
        excerpt: "Erling Haaland continues his scoring form, reaching 22 goals in the Premier League this season.",
        category: "Player Stats",
        date: "Feb 11, 2026",
        image: "https://kimi-web-img.moonshot.cn/img/img.uefa.com/3770fe90db8f0789c32359fe2fbbf715d5b36636.webp"
    },
    {
        id: 5,
        title: "Champions League Round of 16 Draw",
        excerpt: "Manchester City learn their fate in the Champions League knockout stages as the draw is announced.",
        category: "Champions League",
        date: "Feb 12, 2026",
        image: "https://kimi-web-img.moonshot.cn/img/www.mancity.com/4cb89b7566fb0cd0a4c1a9f5ea20c7cf17520051.jpg"
    },
    {
        id: 6,
        title: "Etihad Stadium Expansion Plans Approved",
        excerpt: "Manchester City's planning application for an entertainment destination at Etihad Stadium receives approval.",
        category: "Club News",
        date: "Feb 10, 2026",
        image: "https://kimi-web-img.moonshot.cn/img/www.mancity.com/4cb89b7566fb0cd0a4c1a9f5ea20c7cf17520051.jpg"
    }
];

const fixturesData = [
    { date: "Feb 11", opponent: "Fulham", venue: "H", score: "3-0", result: "W", comp: "premier" },
    { date: "Feb 8", opponent: "Liverpool", venue: "A", score: "2-1", result: "W", comp: "premier" },
    { date: "Feb 4", opponent: "Newcastle", venue: "H", score: "3-1", result: "W", comp: "cup" },
    { date: "Feb 1", opponent: "Tottenham", venue: "A", score: "2-2", result: "D", comp: "premier" },
    { date: "Jan 28", opponent: "Galatasaray", venue: "H", score: "2-0", result: "W", comp: "ucl" },
    { date: "Jan 24", opponent: "Wolves", venue: "H", score: "2-0", result: "W", comp: "premier" },
    { date: "Feb 21", opponent: "Newcastle", venue: "H", score: "-", result: "U", comp: "premier" },
    { date: "Feb 28", opponent: "Leeds", venue: "A", score: "-", result: "U", comp: "premier" }
];

const standingsData = [
    { pos: 1, team: "Arsenal", played: 27, won: 17, drawn: 7, lost: 3, gf: 52, ga: 20, gd: 32, points: 58 },
    { pos: 2, team: "Man City", played: 26, won: 16, drawn: 5, lost: 5, gf: 54, ga: 24, gd: 30, points: 53 },
    { pos: 3, team: "Aston Villa", played: 26, won: 15, drawn: 5, lost: 6, gf: 37, ga: 27, gd: 10, points: 50 },
    { pos: 4, team: "Man United", played: 26, won: 12, drawn: 9, lost: 5, gf: 47, ga: 37, gd: 10, points: 45 },
    { pos: 5, team: "Chelsea", played: 26, won: 12, drawn: 8, lost: 6, gf: 47, ga: 30, gd: 17, points: 44 },
    { pos: 6, team: "Liverpool", played: 26, won: 12, drawn: 6, lost: 8, gf: 41, ga: 35, gd: 6, points: 42 }
];

const playersData = [
    { name: "Erling Haaland", position: "Striker", number: 9, image: "https://kimi-web-img.moonshot.cn/img/img.uefa.com/3770fe90db8f0789c32359fe2fbbf715d5b36636.webp" },
    { name: "Kevin De Bruyne", position: "Midfielder", number: 17, image: "https://kimi-web-img.moonshot.cn/img/images2.minutemediacdn.com/0c8a5667714018f4065d7a05268392489d67419e.jpg" },
    { name: "Ederson", position: "Goalkeeper", number: 31, image: "https://kimi-web-img.moonshot.cn/img/www.mancity.com/65610f17fbab3438270d28bde646a6fb239c3102.png" },
    { name: "Phil Foden", position: "Midfielder", number: 47, image: "https://kimi-web-img.moonshot.cn/img/www.mancity.com/65610f17fbab3438270d28bde646a6fb239c3102.png" }
];

// DOM Elements
const loader = document.getElementById('loader');
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const backToTop = document.getElementById('backToTop');
const newsGrid = document.getElementById('newsGrid');
const fixturesList = document.getElementById('fixturesList');
const standingsBody = document.getElementById('standingsBody');
const playerGrid = document.getElementById('playerGrid');

// Initialize Website
document.addEventListener('DOMContentLoaded', () => {
    // Remove loader after page loads
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2000);

    // Initialize all components
    initNavigation();
    initSearch();
    initScrollEffects();
    initCountdown();
    renderNews();
    renderFixtures('all');
    renderStandings();
    renderPlayers();
    initFilters();
    initNewsletter();
});

// Navigation Functionality
function initNavigation() {
    // Mobile menu toggle
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        mobileToggle.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileToggle.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Back to top button
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Back to top functionality
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

// Search Functionality
function initSearch() {
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        searchInput.focus();
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            searchOverlay.classList.remove('active');
        }
    });

    // Live search
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const results = [];

        // Search in news
        newsData.forEach(news => {
            if (news.title.toLowerCase().includes(query) || news.excerpt.toLowerCase().includes(query)) {
                results.push({ type: 'News', title: news.title, link: '#news' });
            }
        });

        // Search in players
        playersData.forEach(player => {
            if (player.name.toLowerCase().includes(query)) {
                results.push({ type: 'Player', title: player.name, link: '#squad' });
            }
        });

        displaySearchResults(results);
    });
}

function displaySearchResults(results) {
    const searchResults = document.getElementById('searchResults');
    searchResults.innerHTML = '';

    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No results found</p>';
        return;
    }

    results.forEach(result => {
        const div = document.createElement('div');
        div.className = 'search-result-item';
        div.innerHTML = `
            <span class="result-type">${result.type}</span>
            <span class="result-title">${result.title}</span>
        `;
        div.addEventListener('click', () => {
            window.location.href = result.link;
            searchOverlay.classList.remove('active');
        });
        searchResults.appendChild(div);
    });
}

// Countdown Timer
function initCountdown() {
    // Next match: Feb 21, 2026 20:00 GMT
    const matchDate = new Date('2026-02-21T20:00:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = matchDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');

        if (distance < 0) {
            document.getElementById('countdown').innerHTML = '<div class="match-live">MATCH LIVE</div>';
        }
    }

    setInterval(updateCountdown, 1000);
    updateCountdown();
}

// Render News
function renderNews() {
    newsGrid.innerHTML = newsData.map(news => `
        <article class="news-card" data-aos="fade-up">
            <div class="news-image">
                <img src="${news.image}" alt="${news.title}" loading="lazy">
                <span class="news-category">${news.category}</span>
            </div>
            <div class="news-content">
                <div class="news-date">
                    <i class="far fa-calendar"></i> ${news.date}
                </div>
                <h3 class="news-title">${news.title}</h3>
                <p class="news-excerpt">${news.excerpt}</p>
            </div>
        </article>
    `).join('');
}

// Render Fixtures
function renderFixtures(filter) {
    const filtered = filter === 'all' ? fixturesData : fixturesData.filter(f => f.comp === filter);
    
    fixturesList.innerHTML = filtered.map(fixture => {
        const statusClass = fixture.result === 'W' ? 'status-won' : 
                           fixture.result === 'L' ? 'status-lost' : 
                           fixture.result === 'D' ? 'status-draw' : 'status-upcoming';
        const statusText = fixture.result === 'W' ? 'Won' : 
                          fixture.result === 'L' ? 'Lost' : 
                          fixture.result === 'D' ? 'Draw' : 'Upcoming';
        
        return `
            <div class="fixture-item" data-comp="${fixture.comp}">
                <div class="fixture-date">
                    <span class="day">${fixture.date.split(' ')[1] || fixture.date}</span>
                    <span class="month">${fixture.date.split(' ')[0]}</span>
                </div>
                <div class="fixture-teams">
                    <div class="fixture-team">
                        ${fixture.venue === 'H' ? '<img src="https://kimi-web-img.moonshot.cn/img/cdn.freebiesupply.com/5580449fa55e887865477cb541c05efae45f1583.png " alt="Man City">' : ''}
                        <span>${fixture.venue === 'H' ? 'Man City' : fixture.opponent}</span>
                    </div>
                    <div class="fixture-score">${fixture.score}</div>
                    <div class="fixture-team">
                        ${fixture.venue === 'A' ? '<img src="https://kimi-web-img.moonshot.cn/img/cdn.freebiesupply.com/5580449fa55e887865477cb541c05efae45f1583.png " alt="Man City">' : ''}
                        <span>${fixture.venue === 'A' ? 'Man City' : fixture.opponent}</span>
                    </div>
                </div>
                <div class="fixture-status">
                    <span class="status-badge ${statusClass}">${statusText}</span>
                </div>
            </div>
        `;
    }).join('');
}