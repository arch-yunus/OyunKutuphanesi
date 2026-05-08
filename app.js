const games = [
    {
        name: "Factorio",
        category: "analitik",
        description: "Karmaşık lojistik ağlar kurma ve otomasyon mühendisliği simülasyonu.",
        tags: ["Lojistik", "Optimizasyon", "Sistem Düşüncesi"]
    },
    {
        name: "Disco Elysium",
        category: "naratif",
        description: "Felsefi derinliği olan bir dedektiflik hikayesinde retorik ve psikoloji analizi.",
        tags: ["Retorik", "Psikoloji", "Sosyoloji"]
    },
    {
        name: "Civilization VII",
        category: "strateji",
        description: "Medeniyet yönetimi aracılığıyla uzun vadeli jeopolitik ve ekonomik planlama.",
        tags: ["Diplomasi", "Ekonomi", "Makro Planlama"]
    },
    {
        name: "CS 2 / Valorant",
        category: "refleks",
        description: "Yüksek stres altında anlık karar verme ve takım iletişimi disiplini.",
        tags: ["Stres Yönetimi", "Refleks", "İletişim"]
    },
    {
        name: "Kerbal Space Program 2",
        category: "analitik",
        description: "Uygulamalı fizik ve roket bilimi ile mühendislik becerilerini test et.",
        tags: ["Fizik", "Hesaplama", "Mühendislik"]
    },
    {
        name: "Baldur's Gate 3",
        category: "naratif",
        description: "Derin diyalog seçimleri ve ekip yönetimi ile empati ve dil yetkinliği.",
        tags: ["Dil Edinimi", "Ekip Yönetimi", "Etik"]
    },
    {
        name: "Hearts of Iron IV",
        category: "strateji",
        description: "Askeri lojistik ve küresel siyaset ile operasyonel liderlik yönetimi.",
        tags: ["Askeri Strateji", "Lojistik", "Siyaset"]
    },
    {
        name: "Rainbow Six Siege",
        category: "refleks",
        description: "Stratejik yıkım ve istihbarat analizi ile taktiksel derinlik.",
        tags: ["İstihbarat", "Taktik", "Farkındalık"]
    },
    {
        name: "TIS-100",
        category: "analitik",
        description: "Düşük seviyeli assembly programlama ile algoritmik düşünce yapısı.",
        tags: ["Programlama", "Algoritma", "Mantık"]
    },
    {
        name: "Minecraft",
        category: "yaraticilik",
        description: "Sonsuz bir dünyada mimari vizyon ve mantık devreleri inşa et.",
        tags: ["Mimari", "Yaratıcılık", "Redstone"]
    },
    {
        name: "Cities: Skylines II",
        category: "yaraticilik",
        description: "Modern şehir planlama ve karmaşık altyapı sistemleri yönetimi.",
        tags: ["Şehircilik", "Altyapı", "Ekonomi"]
    },
    {
        name: "Elden Ring",
        category: "refleks",
        description: "Sabır, patern tanıma ve yüksek direnç ile zorlukların üstesinden gel.",
        tags: ["Sabır", "Direnç", "Adaptasyon"]
    },
    {
        name: "Frostpunk 2",
        category: "strateji",
        description: "Ekstrem koşullarda toplumsal yönetim ve etik karar verme simülasyonu.",
        tags: ["Kriz Yönetimi", "Etik", "Sosyoloji"]
    },
    {
        name: "GTA VI",
        category: "yaraticilik",
        description: "Modern toplumun hiper-gerçekçi bir yansımasında sosyal simülasyon ve hiciv.",
        tags: ["Sosyal Zeka", "Strateji", "Gözlem"]
    },
    {
        name: "Hades II",
        category: "refleks",
        description: "İteratif öğrenme ve başarısızlıktan ders çıkarma üzerine kurulu mitolojik döngü.",
        tags: ["Adaptasyon", "Direnç", "Öğrenme"]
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
