// Seleciona o botão e a tela
const botao = document.querySelector('.botao-ligar');
const tela = document.querySelector('.tela-cinza');

const pokemons = [
    { num: '001', name: 'Bulbasaur' },
    { num: '002', name: 'Ivysaur' },
    { num: '003', name: 'Venusaur' },
    { num: '004', name: 'Charmander' },
    { num: '005', name: 'Charmeleon' },
    { num: '006', name: 'Charizard' },
    { num: '007', name: 'Squirtle' },
    { num: '008', name: 'Wartortle' },
    { num: '009', name: 'Blastoise' },
    { num: '010', name: 'Caterpie' },
    { num: '025', name: 'Pikachu' },
    { num: '026', name: 'Raichu' },
    { num: '150', name: 'Mewtwo' },
    { num: '151', name: 'Mew' },
    { num: '133', name: 'Eevee' },
    { num: '134', name: 'Vaporeon' },
    { num: '135', name: 'Jolteon' },
    { num: '136', name: 'Flareon' }
];

const listaEl = document.querySelector('.lista-pokemons');
const searchInput = document.getElementById('search');
const detailView = document.querySelector('.detail-view');
const backBtn = document.querySelector('.back-btn');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const detailNum = document.querySelector('.detail-num');
const detailName = document.querySelector('.detail-name');
const detailImg = document.querySelector('.detail-img');
const detailExtra = document.querySelector('.detail-extra');
let currentIndex = -1;

function renderList(filter = '') {
    const f = String(filter).trim().toLowerCase();
    const results = pokemons.filter(p => {
        return p.name.toLowerCase().includes(f) || p.num.includes(f);
    });

    listaEl.innerHTML = '';

    if (results.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Nenhum Pokémon encontrado.';
        li.style.padding = '8px';
        listaEl.appendChild(li);
        return;
    }

    results.forEach(p => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="poke-num">#${p.num}</span><span class="poke-name">${p.name}</span>`;
        li.tabIndex = 0;
        li.setAttribute('role','button');
        li.addEventListener('click', () => openDetail(p));
        li.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') openDetail(p); });
        listaEl.appendChild(li);
    });
}

function openDetail(pokemon) {
    // populate detail view
    detailNum.textContent = `#${pokemon.num}`;
    detailName.textContent = pokemon.name;
    detailExtra.textContent = '';
    // try multiple image paths: by name, by number, and a small fallback map
    detailImg.innerHTML = '';
    const img = document.createElement('img');
    img.alt = pokemon.name;
    let attempts = 0;
    const trySrc = (src) => { img.src = src; };

    img.onerror = function () {
        attempts += 1;
        if (attempts === 1) {
            // first fallback: try by number at root imagens folder (e.g. imagens/001.png)
            trySrc(`imagens/${pokemon.num}.png`);
        } else if (attempts === 2) {
            // second fallback: try name with different known variant (Portuguese Bulbasaur)
            if (pokemon.name.toLowerCase() === 'bulbasaur') {
                trySrc('imagens/Bulbassauro.png');
            } else {
                img.style.display = 'none';
            }
        } else {
            img.style.display = 'none';
        }
    };

    // primary try: imagem by name in root images folder (e.g. imagens/Charmander.png)
    trySrc(`imagens/${pokemon.name}.png`);
    detailImg.appendChild(img);

    // set current index (find in full pokemons array)
    const idx = pokemons.findIndex(p => p.num === pokemon.num && p.name === pokemon.name);
    currentIndex = idx >= 0 ? idx : -1;

    // show detail view, hide list and input
    document.querySelector('.lista-wrapper').style.display = 'none';
    if (searchInput) searchInput.style.display = 'none';
    detailView.style.display = 'block';
    detailView.setAttribute('aria-hidden','false');
}

function showAtIndex(i) {
    if (!Array.isArray(pokemons) || pokemons.length === 0) return;
    // wrap around
    let idx = i;
    if (idx < 0) idx = pokemons.length - 1;
    if (idx >= pokemons.length) idx = 0;
    const p = pokemons[idx];
    if (p) openDetail(p);
}

function nextDetail() {
    if (currentIndex === -1) return;
    showAtIndex(currentIndex + 1);
}

function prevDetail() {
    if (currentIndex === -1) return;
    showAtIndex(currentIndex - 1);
}

function closeDetail() {
    detailView.style.display = 'none';
    detailView.setAttribute('aria-hidden','true');
    document.querySelector('.lista-wrapper').style.display = '';
    if (searchInput) searchInput.style.display = '';
    if (searchInput) searchInput.focus();
}

if (botao && tela) {
    botao.addEventListener('click', () => {
        tela.classList.toggle('ligada');
        // quando ligar, renderiza a lista e foca o input
        if (tela.classList.contains('ligada')) {
            renderList('');
            if (searchInput) searchInput.focus();
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        renderList(e.target.value);
    });
}

if (backBtn) {
    backBtn.addEventListener('click', closeDetail);
}

if (nextBtn) nextBtn.addEventListener('click', nextDetail);
if (prevBtn) prevBtn.addEventListener('click', prevDetail);

// keyboard shortcuts: Escape to close, ArrowRight/Left to navigate when detail open
document.addEventListener('keydown', (ev) => {
    if (!detailView || detailView.style.display !== 'block') return;
    if (ev.key === 'Escape') {
        closeDetail();
        return;
    }
    if (ev.key === 'ArrowRight') {
        nextDetail();
        return;
    }
    if (ev.key === 'ArrowLeft') {
        prevDetail();
        return;
    }
});