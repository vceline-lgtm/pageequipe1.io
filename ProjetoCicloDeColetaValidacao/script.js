// Inicializa os ícones do Lucide
lucide.createIcons();

// Toggle do Menu Mobile
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-nav-link');

if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (mobileMenu) {
            mobileMenu.classList.add('hidden');
        }
    });
});

// Script do Simulador Interativo
function runSimulation() {
    const output = document.getElementById('sim-output');
    const status = document.getElementById('sim-status');
    const btn = document.getElementById('btn-run-sim');

    if (!output || !status || !btn) return;

    btn.disabled = true;
    btn.classList.add('opacity-50', 'cursor-not-allowed');
    status.textContent = 'AUDITANDO...';
    status.className = 'text-neon-blue font-bold animate-pulse';

    output.innerHTML = `
        <p class="text-neon-blue flex items-center gap-2">
            <i data-lucide="loader-2" class="w-4 h-4 animate-spin"></i>
            <span>[0.00s] Conectando com a base de dados do IFRN Campus Canguaretama...</span>
        </p>
    `;
    lucide.createIcons();

    setTimeout(() => {
        output.innerHTML += `
            <p class="text-slate-300 flex items-center gap-2">
                <i data-lucide="search" class="w-4 h-4 text-neon-lime"></i>
                <span>[0.45s] Analisando 14.390 matrículas ativas e vínculos educacionais...</span>
            </p>
        `;
        lucide.createIcons();
    }, 600);

    setTimeout(() => {
        output.innerHTML += `
            <p class="text-neon-lime flex items-center gap-2">
                <i data-lucide="check-circle" class="w-4 h-4 text-neon-lime"></i>
                <span>[1.10s] 14.382 registros homologados sem divergências.</span>
            </p>
            <p class="text-neon-blue flex items-center gap-2">
                <i data-lucide="alert-triangle" class="w-4 h-4 text-neon-blue"></i>
                <span>[1.40s] 8 registros encaminhados para revisão de vínculo institucional.</span>
            </p>
        `;
        status.textContent = 'CONCLUÍDO';
        status.className = 'text-neon-lime font-bold';
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
        lucide.createIcons();
    }, 1300);
}
