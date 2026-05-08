const games = [
    {
        name: "Factorio",
        category: "analitik",
        description: "Karma k lojistik ağlar kurma ve otomasyon mhendisli i simlasyonu.",
        tags: ["Lojistik", "Optimizasyon", "Sistem Dncesi"]
    },
    {
        name: "Disco Elysium",
        category: "naratif",
        description: "Felsefi derinli i olan bir dedektiflik hikayesinde retorik ve psikoloji analizi.",
        tags: ["Retorik", "Psikoloji", "Sosyoloji"]
    },
    {
        name: "Civilization VII",
        category: "strateji",
        description: "Medeniyet ynetimi arac lıyla uzun vadeli jeopolitik ve ekonomik planlama.",
        tags: ["Diplomasi", "Ekonomi", "Makro Planlama"]
    },
    {
        name: "CS 2 / Valorant",
        category: "refleks",
        description: "Yksek stres altında anlık karar verme ve takm ileti imi disiplini.",
        tags: ["Stres Ynetimi", "Refleks", "leti im"]
    },
    {
        name: "Kerbal Space Program 2",
        category: "analitik",
        description: "Uygulamalı fizik ve roket bilimi ile mhendislik becerilerini test et.",
        tags: ["Fizik", "Hesaplama", "Mhendislik"]
    },
    {
        name: "Baldur's Gate 3",
        category: "naratif",
        description: "Derin diyalog se imleri ve ekip ynetimi ile empati ve dil yetkinli i.",
        tags: ["Dil Edinimi", "Ekip Ynetimi", "Etik"]
    },
    {
        name: "Hearts of Iron IV",
        category: "strateji",
        description: "Askeri lojistik ve kuresel siyaset ile operasyonel liderlik ynetimi.",
        tags: ["Askeri Strateji", "Lojistik", "Siyaset"]
    },
    {
        name: "Rainbow Six Siege",
        category: "refleks",
        description: "Stratejik yıkım ve istihbarat analizi ile taktiksel derinlik.",
        tags: ["stihbarat", "Taktik", "Farkındalık"]
    },
    {
        name: "TIS-100",
        category: "analitik",
        description: "Dk seviyeli assembly programlama ile algoritmik d nce yapsı.",
        tags: ["Programlama", "Algoritma", "Mantık"]
    },
    {
        name: "Minecraft",
        category: "yaraticilik",
        description: "Sonsuz bir d nyada mimari vizyon ve mant k devreleri in a et.",
        tags: ["Mimari", "Yaraticilik", "Redstone"]
    },
    {
        name: "Cities: Skylines II",
        category: "yaraticilik",
        description: "Modern ehir planlama ve karmak altyap sistemleri ynetimi.",
        tags: ["ehircilik", "Altyap ", "Ekonomi"]
    },
    {
        name: "Elden Ring",
        category: "refleks",
        description: "Sab r, patern tan ma ve y ksek direnç ile zorluklar n stesinden gel.",
        tags: ["Sab r", "Direnç", "Adaptasyon"]
    },
    {
        name: "Frostpunk 2",
        category: "strateji",
        description: "Ekstrem ko ullarda toplumsal ynetim ve etik karar verme sim lasyonu.",
        tags: ["Kriz Ynetimi", "Etik", "Sosyoloji"]
    }
];

const grid = document.getElementById('game-grid');
const filterBtns = document.querySelectorAll('.filter-btn');

function displayGames(filteredGames) {
    grid.innerHTML = filteredGames.map(game => `
        <div class="game-card fade-in" data-category="${game.category}">
            <div>
                <span class="card-category">${game.category}</span>
                <h3>${game.name}</h3>
                <p>${game.description}</p>
            </div>
            <div class="card-tags">
                ${game.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter;
        if (filter === 'all') {
            displayGames(games);
        } else {
            const filtered = games.filter(g => g.category === filter);
            displayGames(filtered);
        }
    });
});

// Initial load
displayGames(games);

// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.vaka-card').forEach(card => {
    observer.observe(card);
});
