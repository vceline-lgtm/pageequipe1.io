// Dados dos Modais
const modalData = {
    'sobre-projeto': {
        title: 'Estratégias de Acesso ao Mundo do Trabalho no Setor de Turismo e Eventos',
        badge: 'Projeto de Extensão • ODS 8',
        icon: 'fa-solid fa-briefcase',
        color: 'text-indigo-400',
        description: 'As transformações ocorridas nas relações de produção capitalistas, a partir da reestruturação produtiva iniciada em meados da década de 1970, impuseram novos desafios à classe trabalhadora, entre os quais se destaca um intenso e significativo processo de precarização laboral. Nos setores de Turismo e Eventos no Brasil, reproduzem-se dinâmicas de vínculos instáveis e informais. Voltado aos estudantes, aprendizes e empresas da Região Imediata de Canguaretama e do município de Tibau do Sul, o projeto busca desenvolver estratégias de incentivo à captação de estudantes de Turismo e Eventos por meio do estágio (Lei 11.788/2008) e do Programa Jovem Aprendiz (Lei 10.097/2000), alinhado ao ODS 8 da ONU (Trabalho Decente e Crescimento Econômico).',
        links: [
            { label: 'Abrir página completa do projeto', url: '../projeto1/index.html', external: false },
            { label: 'Página do projeto no Portal do IFRN', url: 'https://portal.ifrn.edu.br/projetos-de-extensao/8473/', external: true }
        ]
    },
    'projeto-ccv': {
        title: 'PNP: CCV – Ciclos de Coleta e Validação',
        badge: 'Plataforma Nilo Peçanha • Rede Federal',
        icon: 'fa-solid fa-database',
        color: 'text-cyan-400',
        description: 'Projeto coordenado pelo Prof. Neilson Ferreira de Lima no IFRN Campus Canguaretama voltado ao fortalecimento da confiabilidade, integridade e consistência dos dados educacionais e institucionais da Rede Federal de Educação Profissional, Científica e Tecnológica durante os ciclos da Plataforma Nilo Peçanha (PNP).',
        links: [
            { label: 'Abrir página completa do projeto', url: '../ProjetoCicloDeColetaValidacao/index.html', external: false }
        ]
    },
    'projeto-terra': {
        title: 'Viver da Terra: Cultivando Saberes, Fortalecendo Territórios',
        badge: 'Agroecologia & Educação Popular',
        icon: 'fa-solid fa-seedling',
        color: 'text-emerald-400',
        description: 'Projeto coordenado pela Profª. Monik de Oliveira Lopes Neves que articula saber popular, agroecologia, epistemologias contracoloniais e autonomia comunitária em rede, dando continuidade às ações de empoderamento e organização produtiva junto a famílias agricultoras da região.',
        links: [
            { label: 'Abrir página completa do projeto', url: '../ProjetoViverDaTerra/index.html', external: false }
        ]
    },
    'cnpq': {
        title: 'CNPq - Conselho Nacional de Pesquisa',
        badge: 'Fomento Federal',
        icon: 'fa-solid fa-building-columns',
        color: 'text-blue-400',
        description: 'O CNPq é uma agência do Ministério da Ciência, Tecnologia e Inovação (MCTI) destinada ao fomento da pesquisa científica e tecnológica e à formação de recursos humanos para a pesquisa no país.',
        links: [
            { label: 'Portal Oficial do CNPq', url: 'https://www.gov.br/cnpq', external: true },
            { label: 'Plataforma Lattes', url: 'https://lattes.cnpq.br/', external: true },
            { label: 'Chamadas Públicas & Editais', url: 'https://www.gov.br/cnpq/pt-br/chamadas-publicas', external: true }
        ]
    },
    'fapern': {
        title: 'FAPERN - Apoio à Pesquisa no RN',
        badge: 'Fomento Estadual',
        icon: 'fa-solid fa-location-dot',
        color: 'text-emerald-400',
        description: 'A FAPERN promove o desenvolvimento científico e tecnológico do Estado do Rio Grande do Norte por meio do financiamento de projetos de pesquisa, concessão de bolsas e apoio a eventos científicos.',
        links: [
            { label: 'Portal FAPERN', url: 'https://fapern.rn.gov.br/', external: true },
            { label: 'Editais Vigentes', url: 'https://fapern.rn.gov.br/editais/', external: true }
        ]
    },
    'ieee': {
        title: 'IEEE - Institute of Electrical and Electronics Engineers',
        badge: 'Publicação Internacional',
        icon: 'fa-solid fa-network-wired',
        color: 'text-indigo-400',
        description: 'Maior organização profissional técnica do mundo dedicada ao avanço da tecnologia. O IEEE Xplore fornece acesso a pesquisas publicadas em periódicos e conferências de alto impacto.',
        links: [
            { label: 'IEEE Xplore Digital Library', url: 'https://ieeexplore.ieee.org/', external: true },
            { label: 'IEEE AI & Autonomous Systems', url: 'https://www.ieee.org/', external: true }
        ]
    },
    'ai': {
        title: 'Avanços e Tendências em IA',
        badge: 'Fronteira Tecnológica',
        icon: 'fa-solid fa-brain',
        color: 'text-purple-400',
        description: 'Mapeamento constante de artigos pré-publicados no arXiv (Computer Science/AI), repositórios de modelos abertos no Hugging Face e diretrizes éticas em inteligência artificial.',
        links: [
            { label: 'arXiv AI Papers Recent', url: 'https://arxiv.org/list/cs.AI/recent', external: true },
            { label: 'Hugging Face Open Models', url: 'https://huggingface.co/', external: true }
        ]
    }
};

// Abertura do Modal
function openModal(key) {
    const data = modalData[key];
    if (!data) return;

    const modalContent = document.getElementById('modalContent');
    const linksHtml = data.links.map(link => {
        const targetAttrs = link.external ? 'target="_blank" rel="noopener"' : '';
        const iconClass = link.external ? 'fa-arrow-up-right-from-square' : 'fa-arrow-right';
        return `
            <a href="${link.url}" ${targetAttrs} class="flex items-center justify-between p-3.5 rounded-xl bg-brand-dark/85 border border-slate-800 hover:border-brand-accent text-sm text-slate-200 hover:text-white transition-all group">
                <span class="font-medium">${link.label}</span>
                <i class="fa-solid ${iconClass} text-xs text-slate-400 group-hover:text-brand-accent"></i>
            </a>
        `;
    }).join('');

    modalContent.innerHTML = `
        <div class="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider ${data.color}">
            <i class="${data.icon}"></i>
            <span>${data.badge}</span>
        </div>
        <h3 class="font-display text-2xl font-bold text-white mt-2 mb-4">${data.title}</h3>
        <p class="text-slate-300 text-base leading-relaxed mb-6 text-justify hyphens-auto">${data.description}</p>
        <div class="space-y-2.5 mb-2">
            <h4 class="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Acessos Diretos</h4>
            ${linksHtml}
        </div>
    `;

    const modal = document.getElementById('detailModal');
    const container = document.getElementById('modalContainer');

    modal.classList.remove('opacity-0', 'pointer-events-none');
    container.classList.remove('scale-95');
    container.classList.add('scale-100');
}

// Fechamento do Modal
function closeModal() {
    const modal = document.getElementById('detailModal');
    const container = document.getElementById('modalContainer');

    container.classList.remove('scale-100');
    container.classList.add('scale-95');
    modal.classList.add('opacity-0', 'pointer-events-none');
}

// Fechar ao clicar no backdrop ou pressionar Escape
document.getElementById('detailModal').addEventListener('click', (e) => {
    if (e.target.id === 'detailModal') closeModal();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Contadores Animados nas Métricas
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 900;
        const increment = Math.max(target / (duration / 16), 0.1);

        let current = 0;
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
}

window.addEventListener('load', animateCounters);

// Filtro por Categoria
const filterButtons = document.querySelectorAll('.filter-btn');
const cardItems = document.querySelectorAll('.card-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => {
            btn.classList.remove('bg-brand-accent', 'border-brand-accent', 'text-white');
            btn.classList.add('bg-brand-card', 'border-slate-800', 'text-slate-400');
        });

        button.classList.remove('bg-brand-card', 'border-slate-800', 'text-slate-400');
        button.classList.add('bg-brand-accent', 'border-brand-accent', 'text-white');

        const filterValue = button.getAttribute('data-filter');
        filterCards(filterValue, document.getElementById('searchInput').value);
    });
});

// Pesquisa Rápida de Cards
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', (e) => {
    const activeFilter = document.querySelector('.filter-btn.bg-brand-accent').getAttribute('data-filter');
    filterCards(activeFilter, e.target.value);
});

function filterCards(filterCategory, searchTerm) {
    const term = searchTerm.toLowerCase().trim();
    let visibleCount = 0;

    cardItems.forEach(card => {
        const category = card.getAttribute('data-category');
        const keywords = card.getAttribute('data-keywords').toLowerCase();
        const text = card.innerText.toLowerCase();

        const matchesCategory = filterCategory === 'all' || category === filterCategory;
        const matchesSearch = term === '' || keywords.includes(term) || text.includes(term);

        if (matchesCategory && matchesSearch) {
            card.style.display = 'flex';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });

    const noResults = document.getElementById('noResults');
    if (visibleCount === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
    }
}
