/**
 * FUNÇÃO: Alternar Abas (Tab Navigation)
 * Altera a visibilidade dos pilares (Trilha, Laboratório, Parceria)
 */
function mudarAba(nomeAba) {
    // Esconde todos os conteúdos de abas
    const conteudos = document.querySelectorAll('.tab-content');
    conteudos.forEach(conteudo => conteudo.classList.remove('active'));

    // Desativa todos os botões
    const botoes = document.querySelectorAll('.tab-btn');
    botoes.forEach(btn => btn.classList.remove('active'));

    // Ativa o conteúdo da aba selecionada
    const abaAlvo = document.getElementById(`aba-${nomeAba}`);
    if (abaAlvo) {
        abaAlvo.classList.add('active');
    }

    // Destaca o botão clicado
    event.currentTarget.classList.add('active');
}

/**
 * FUNÇÃO: Interatividade da Trilha Pedagógica (Caminhos dos Quintais)
 * Atualiza o painel explicativo dinamicamente ao clicar nos passos da trilha
 */
const dadosTrilha = {
    1: {
        titulo: '<i class="fa-solid fa-leaf"></i> Estação 1: Quintais Produtivos',
        texto: 'Os quintais são espaços gerenciados historicamente por mulheres. Neles se cultivam alimentos sem veneno, promovendo segurança alimentar, conservação de sementes crioulas e troca direta de saberes entre gerações.'
    },
    2: {
        titulo: '<i class="fa-solid fa-mortar-pestle"></i> Estação 2: Saberes Medicinais',
        texto: 'Mapeamento e resgate das ervas e plantas medicinais tradicionais da região. Integra o conhecimento ancestral de curandeiras e erveiras com o estudo das propriedades botânicas das espécies localmente preservadas.'
    },
    3: {
        titulo: '<i class="fa-solid fa-arrows-spin"></i> Estação 3: Práticas Agroecológicas',
        texto: 'Demonstração prática de técnicas sustentáveis adaptadas ao território, tais como compostagem, biofertilizantes, sistemas agroflorestais simplificados e estratégias de captação e reuso de água.'
    }
};

function mostrarDetalheTrilha(passoId, elemento) {
    // Remove a classe ativo de todos os passos
    const passos = document.querySelectorAll('.trilha-passo');
    passos.forEach(p => p.classList.remove('ativo'));

    // Adiciona classe ativo ao elemento clicado
    elemento.classList.add('ativo');

    // Atualiza título e texto no painel detalhado
    const painelTitulo = document.getElementById('detalhe-titulo');
    const painelTexto = document.getElementById('detalhe-texto');

    if (dadosTrilha[passoId]) {
        painelTitulo.innerHTML = dadosTrilha[passoId].titulo;
        painelTexto.innerText = dadosTrilha[passoId].texto;
    }
}

/**
 * FUNÇÃO: Accordion (Sanfona de Fundamentos Conceituais)
 * Expande e recolhe as seções teóricas ao clicar
 */
function toggleAccordion(headerElement) {
    const content = headerElement.nextElementSibling;
    const icon = headerElement.querySelector('i.fa-chevron-down, i.fa-chevron-up');

    // Fecha outros accordions abertos para manter a página limpa
    const allContents = document.querySelectorAll('.accordion-content');
    allContents.forEach(item => {
        if (item !== content) {
            item.style.maxHeight = null;
            const itemHeader = item.previousElementSibling;
            const itemIcon = itemHeader.querySelector('.fa-solid');
            if (itemIcon && itemIcon.classList.contains('fa-chevron-up')) {
                itemIcon.classList.replace('fa-chevron-up', 'fa-chevron-down');
            }
        }
    });

    // Alterna o estado do item clicado
    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        if (icon) icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
    } else {
        content.style.maxHeight = content.scrollHeight + "px";
        if (icon) icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
    }
}
