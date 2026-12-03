// Dados dos Parceiros para o Modal Interativo
const PARTNER_DATA = {
  ifrn: {
    title: "IFRN • Campus Canguaretama",
    badge: "Instituição Pública Federal de Ensino",
    desc: "O Campus Canguaretama do IFRN atende a Região Imediata de Canguaretama (composta por Canguaretama, Tibau do Sul, Baía Formosa, Goianinha, Vila Flor, Espírito Santo, Arês, Pedro Velho e Montanhas). Oferta formação pública de excelência, com destaque para o Curso Superior de Tecnologia em Gestão de Turismo (Gestur) e o Curso Técnico Integrado em Eventos, preparando profissionais éticos, analíticos e comprometidos com o desenvolvimento sustentável.",
    domain: "portal.ifrn.edu.br/campus/canguaretama"
  },
  preservepipa: {
    title: "Preserve Pipa",
    badge: "Movimento Sustentável e Destino Turístico",
    desc: "O movimento Preserve Pipa é uma união voluntária de empresários dos ramos hoteleiro, gastronômico e de lazer da Praia da Pipa e de Tibau do Sul. Seu foco primordial é aliar a atividade turística pujante à preservação dos ecossistemas costeiros, promovendo boas práticas ambientais, responsabilidade social e valorização da formação dos trabalhadores residentes na localidade.",
    domain: "preservepipa.com.br"
  },
  pipacvb: {
    title: "Pipa Convention & Visitors Bureau",
    badge: "Fundação de Fomento a Negócios e Eventos",
    desc: "O Pipa CVB atua estrategicamente na promoção de Tibau do Sul e da Praia da Pipa como polo receptor para eventos corporativos, feiras, congressos técnico-científicos e celebrações culturais. Constitui canal fundamental de inserção para os discentes do Curso Técnico em Eventos do IFRN nas etapas de captação, logística e coordenação de cerimonial.",
    domain: "pipacvb.com.br"
  },
  ashtep: {
    title: "ASHTEP • Associação dos Hoteleiros de Tibau do Sul e Pipa",
    badge: "Entidade de Classe Hoteleira",
    desc: "Fundada para congregar os meios de hospedagem da região, a ASHTEP representa hotéis, pousadas e resorts parceiros do IFRN. É elemento-chave na recepção de estagiários e contratação de jovens aprendizes, promovendo o combate à rotatividade e à precarização laboral através de vínculos formais supervisionados e qualificação contínua.",
    domain: "ashtep.com.br"
  },
  ods8: {
    title: "ODS 8 • Trabalho Decente e Crescimento Econômico",
    badge: "Agenda 2030 das Nações Unidas",
    desc: "O Objetivo de Desenvolvimento Sustentável 8 busca promover o trabalho digno e o crescimento inclusivo. No contexto de Tibau do Sul, a atuação extensionista coaduna especialmente com as metas 8.3 (apoio a PMEs e formalização), 8.5 (trabalho digno para jovens), 8.6 (redução de jovens sem estudo ou ocupação) e 8.9 (turismo sustentável que distribui renda e valoriza a cultura local).",
    domain: "odsbrasil.gov.br"
  }
};

// Estado da Aplicação (Persistido via notebookAppApi)
let appState = {
  activeFilter: 'todos',
  simTab: 'estudante',
  checkedItems: {},
  expandedCards: {}
};

// Inicialização da Aplicação
async function initApp() {
  try {
    if (window.notebookAppApi && window.notebookAppApi.getAppState) {
      const savedState = await window.notebookAppApi.getAppState();
      if (savedState) {
        if (savedState.expandedCards) {
          appState.expandedCards = savedState.expandedCards;
          Object.keys(savedState.expandedCards).forEach(function(cardId) {
            setCardExpandedUI(cardId, Boolean(savedState.expandedCards[cardId]));
          });
        }
        if (savedState.activeFilter) {
          filterComparison(savedState.activeFilter);
        }
        if (savedState.simTab) {
          selectSimulatorTab(savedState.simTab);
        }
        if (savedState.checkedItems) {
          appState.checkedItems = savedState.checkedItems;
        }
      }
    }
  } catch (err) {
    console.warn('Persistência inicial não carregada:', err);
  }

  runSimulation();

  if (window.notebookAppApi && window.notebookAppApi.notifyAppReady) {
    window.notebookAppApi.notifyAppReady();
  }
}

// Salvar Estado na API
async function persistState() {
  try {
    if (window.notebookAppApi && window.notebookAppApi.setAppState) {
      await window.notebookAppApi.setAppState(appState);
    }
  } catch (err) {
    console.warn('Erro ao salvar estado:', err);
  }
}

// Expandir / Recolher Detalhes dos Cards Comparativos
function setCardExpandedUI(cardId, expanded) {
  const card = document.getElementById(cardId);
  if (!card) return;

  card.classList.toggle('is-expanded', expanded);

  const btn = card.querySelector('.card-details-btn');
  const label = card.querySelector('.card-details-label');
  if (btn) {
    btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
  }
  if (label) {
    label.textContent = expanded ? 'Ocultar detalhes' : 'Detalhes';
  }
}

function toggleCardDetails(cardId) {
  const card = document.getElementById(cardId);
  if (!card) return;

  const nextExpanded = !card.classList.contains('is-expanded');
  appState.expandedCards[cardId] = nextExpanded;
  setCardExpandedUI(cardId, nextExpanded);
  persistState();
}

// Filtro do Comparativo
function filterComparison(topic) {
  appState.activeFilter = topic;

  const buttons = [
    'btn-filter-todos',
    'btn-filter-publico',
    'btn-filter-direitos',
    'btn-filter-deveres',
    'btn-filter-empresas',
    'btn-filter-vantagens'
  ];

  buttons.forEach(function(btnId) {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.classList.remove('active');
    }
  });

  const currentBtn = document.getElementById('btn-filter-' + topic);
  if (currentBtn) {
    currentBtn.classList.add('active');
  }

  const grid = document.querySelector('.comparison-grid');
  if (grid) {
    grid.classList.toggle('is-filtered', topic !== 'todos');
  }

  const allGroups = document.querySelectorAll('.topic-group');
  allGroups.forEach(function(group) {
    const groupTopic = group.getAttribute('data-topic');
    if (topic === 'todos' || groupTopic === topic) {
      group.style.display = '';
    } else {
      group.style.display = 'none';
    }
  });

  persistState();
}

// Seleção de Aba do Simulador
function selectSimulatorTab(tab) {
  appState.simTab = tab;
  const tabEst = document.getElementById('tab-estudante');
  const tabEmp = document.getElementById('tab-empresa');
  const formEst = document.getElementById('sim-form-estudante');
  const formEmp = document.getElementById('sim-form-empresa');

  if (tab === 'estudante') {
    if (tabEst) tabEst.classList.add('active');
    if (tabEmp) tabEmp.classList.remove('active');
    if (formEst) formEst.style.display = 'block';
    if (formEmp) formEmp.style.display = 'none';
  } else {
    if (tabEmp) tabEmp.classList.add('active');
    if (tabEst) tabEst.classList.remove('active');
    if (formEmp) formEmp.style.display = 'block';
    if (formEst) formEst.style.display = 'none';
  }

  runSimulation();
  persistState();
}

// Lógica do Simulador
function runSimulation() {
  const resBadge = document.getElementById('sim-res-badge');
  const resTitle = document.getElementById('sim-res-title');
  const resHours = document.getElementById('sim-res-hours');
  const resDesc = document.getElementById('sim-res-description');
  const checklistContainer = document.getElementById('sim-checklist-items');

  if (!resBadge || !resTitle || !resHours || !resDesc || !checklistContainer) return;

  let items = [];

  if (appState.simTab === 'estudante') {
    const idadeEl = document.getElementById('sim-est-idade');
    const cursoEl = document.getElementById('sim-est-curso');
    const objEl = document.getElementById('sim-est-objetivo');

    const idade = idadeEl ? idadeEl.value : '18-24';
    const curso = cursoEl ? cursoEl.value : 'superior';
    const obj = objEl ? objEl.value : 'pratica_curso';

    const isJovemAprendiz =
      (obj === 'primeiro_emprego' && (idade === '14-17' || idade === '18-24' || idade === 'pcd')) ||
      (idade === '14-17' && curso === 'tecnico' && obj === 'pratica_curso');

    if (isJovemAprendiz) {
      resBadge.textContent = 'Modalidade Recomendada: Jovem Aprendiz';
      resBadge.className = 'tag tag-purple';
      resTitle.textContent = 'Programa Jovem Aprendiz (Lei nº 10.097/2000)';
      resHours.textContent = 'Jornada: 4h a 6h diárias';
      resDesc.textContent = 'Ideal para quem busca sua primeira oportunidade com carteira profissional assinada em um empreendimento turístico, alternando jornadas práticas na empresa e capacitação teórica gratuita.';

      items = [
        { id: 'ap_1', text: 'Estar matriculado e com frequência regular na escola ou IFRN' },
        { id: 'ap_2', text: 'Inscrever-se no banco de talentos de uma entidade formadora credenciada' },
        { id: 'ap_3', text: 'Obter a Carteira de Trabalho e Previdência Social (CTPS digital)' },
        { id: 'ap_4', text: 'Firmar contrato de aprendizagem de até 2 anos com o empregador' }
      ];
    } else {
      resBadge.textContent = 'Modalidade Recomendada: Estágio Supervisionado';
      resBadge.className = 'tag tag-green';
      resTitle.textContent = curso === 'superior' ? 'Estágio em Gestão de Turismo (Lei nº 11.788/2008)' : 'Estágio Técnico em Eventos (Lei nº 11.788/2008)';
      resHours.textContent = 'Jornada: Máximo de 6h diárias (30h semanais)';
      resDesc.textContent = 'Como estudante regularmente matriculado no IFRN, o estágio é a modalidade indicada para colocar em prática os conhecimentos curriculares em hospitalidade, recepção e coordenação.';

      items = [
        { id: 'est_1', text: 'Solicitar declaração de matrícula ativa e histórico escolar no IFRN' },
        { id: 'est_2', text: 'Formalizar o Termo de Compromisso de Estágio (TCE) assinado pelas 3 partes' },
        { id: 'est_3', text: 'Certificar a inclusão de apólice de seguro contra acidentes pela empresa' },
        { id: 'est_4', text: 'Alinhar o plano de atividades ao Projeto Pedagógico do Curso' }
      ];
    }
  } else {
    const segEl = document.getElementById('sim-emp-segmento');
    const metaEl = document.getElementById('sim-emp-meta');
    const porteEl = document.getElementById('sim-emp-porte');

    const seg = segEl ? segEl.value : 'hotelaria';
    const meta = metaEl ? metaEl.value : 'estagio_gestur';
    const porte = porteEl ? porteEl.value : 'com_supervisor';

    if (seg === 'eventos' && meta === 'estagio_eventos' && porte === 'com_supervisor') {
      resBadge.textContent = 'Modalidade Recomendada: Jovem Aprendiz';
      resBadge.className = 'tag tag-purple';
      resTitle.textContent = 'Programa Jovem Aprendiz (Lei nº 10.097/2000)';
      resHours.textContent = 'Jornada: 4h a 6h diárias';
      resDesc.textContent = 'A contratação de Jovem Aprendiz integra o suporte operacional e a coordenação de eventos com formação teórico-prática supervisionada no setor, fortalecendo a equipe com respaldo da Lei nº 10.097/2000.';

      items = [
        { id: 'emp_ap_1', text: 'Calcular a cota obrigatória com base nas funções da CBO da empresa' },
        { id: 'emp_ap_2', text: 'Articular parceria com instituição formadora local credenciada' },
        { id: 'emp_ap_3', text: 'Celebrar Contrato Especial de Aprendizagem e anotar a CTPS' },
        { id: 'emp_ap_4', text: 'Garantir escala de trabalho compatível com as aulas teóricas' }
      ];
    } else if (meta === 'cota_aprendiz') {
      resBadge.textContent = 'Diretriz Patronal: Contratação de Aprendiz';
      resBadge.className = 'tag tag-purple';
      resTitle.textContent = 'Cumprimento de Cota Legal de Aprendizagem';
      resHours.textContent = 'Cota Legal: 5% a 15% das funções formativas';
      resDesc.textContent = 'A contratação de aprendizes fortalece a responsabilidade social do seu estabelecimento de turismo, assegurando formação teórico-prática sem incidência de aviso prévio ou multa rescisória rescisória padrão.';

      items = [
        { id: 'emp_ap_1', text: 'Calcular a cota obrigatória com base nas funções da CBO da empresa' },
        { id: 'emp_ap_2', text: 'Articular parceria com instituição formadora local credenciada' },
        { id: 'emp_ap_3', text: 'Celebrar Contrato Especial de Aprendizagem e anotar a CTPS' },
        { id: 'emp_ap_4', text: 'Garantir escala de trabalho compatível com as aulas teóricas' }
      ];
    } else {
      resBadge.textContent = 'Diretriz Patronal: Concessão de Estágio';
      resBadge.className = 'tag tag-green';
      resTitle.textContent = 'Concessão de Estágio Supervisionado (Técnico / Superior)';
      resHours.textContent = 'Supervisão: Máximo 10 estagiários por supervisor';
      resDesc.textContent = 'Oportunidade ideal para recepcionar estudantes com base técnica sólida de hospitalidade e cerimonial, oxigenando as equipes de operações e atendimento com respaldo pedagógico do IFRN.';

      items = [
        { id: 'emp_est_1', text: 'Designar colaborador com formação ou experiência para supervisionar' },
        { id: 'emp_est_2', text: 'Celebrar Termo de Compromisso de Estágio tripartite com o IFRN' },
        { id: 'emp_est_3', text: 'Contratar apólice de seguro contra acidentes pessoais para o estagiário' },
        { id: 'emp_est_4', text: 'Respeitar a redução da carga horária pela metade em semanas de prova' }
      ];
    }
  }

  // Render Checklist
  checklistContainer.innerHTML = '';
  items.forEach(function(item) {
    const li = document.createElement('li');
    const isChecked = Boolean(appState.checkedItems[item.id]);
    li.className = 'sim-check-item' + (isChecked ? ' checked' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'sim-checkbox';
    checkbox.checked = isChecked;

    const span = document.createElement('span');
    span.textContent = item.text;

    li.appendChild(checkbox);
    li.appendChild(span);

    li.addEventListener('click', function(e) {
      if (e.target !== checkbox) {
        checkbox.checked = !checkbox.checked;
      }
      toggleCheckItem(item.id, checkbox.checked, li);
    });

    checkbox.addEventListener('change', function() {
      toggleCheckItem(item.id, checkbox.checked, li);
    });

    checklistContainer.appendChild(li);
  });
}

function toggleCheckItem(id, checked, element) {
  appState.checkedItems[id] = checked;
  if (checked) {
    element.classList.add('checked');
  } else {
    element.classList.remove('checked');
  }
  persistState();
}

// Modal de Parceiros
function openPartnerModal(key) {
  const data = PARTNER_DATA[key];
  if (!data) return;

  const modalBadge = document.getElementById('modal-partner-badge');
  const modalTitle = document.getElementById('modal-partner-title');
  const modalDesc = document.getElementById('modal-partner-desc');
  const modalDomain = document.getElementById('modal-partner-domain');
  const overlay = document.getElementById('partner-modal-overlay');

  if (modalBadge) modalBadge.textContent = data.badge;
  if (modalTitle) modalTitle.textContent = data.title;
  if (modalDesc) modalDesc.textContent = data.desc;
  if (modalDomain) modalDomain.textContent = data.domain;

  if (overlay) {
    overlay.classList.add('open');
  }
}

function closePartnerModal() {
  const overlay = document.getElementById('partner-modal-overlay');
  if (overlay) {
    overlay.classList.remove('open');
  }
}

function handleModalOverlayClick(e) {
  if (e.target.id === 'partner-modal-overlay') {
    closePartnerModal();
  }
}

function copyDomainFromModal() {
  const modalDomain = document.getElementById('modal-partner-domain');
  if (modalDomain) {
    copyDomain(modalDomain.textContent.trim());
  }
}

// Filtro e Busca de Referências
let currentRefCategory = 'todas';

function filterRefCategory(cat) {
  currentRefCategory = cat;
  const cats = ['todas', 'legislacao', 'trabalho', 'turismo', 'institucional'];
  cats.forEach(function(c) {
    const btn = document.getElementById('btn-cat-' + c);
    if (btn) {
      btn.classList.remove('active');
    }
  });
  const currentBtn = document.getElementById('btn-cat-' + cat);
  if (currentBtn) {
    currentBtn.classList.add('active');
  }
  filterReferences();
}

function filterReferences() {
  const searchBox = document.getElementById('ref-search-box');
  const query = searchBox ? searchBox.value.toLowerCase().trim() : '';
  const items = document.querySelectorAll('.ref-item');

  items.forEach(function(item) {
    const category = item.getAttribute('data-category');
    const keywords = (item.getAttribute('data-keywords') || '').toLowerCase();
    const text = item.textContent.toLowerCase();

    const matchesCat = (currentRefCategory === 'todas' || category === currentRefCategory);
    const matchesQuery = query === '' || keywords.includes(query) || text.includes(query);

    if (matchesCat && matchesQuery) {
      item.style.display = 'flex';
    } else {
      item.style.display = 'none';
    }
  });
}

// Utilitários de Cópia e Notificação Toast
function showToast(message) {
  const toast = document.getElementById('toast-message');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(function() {
    toast.classList.remove('show');
  }, 2500);
}

function copyDomain(domain) {
  copyTextToClipboard(domain, 'Endereço web copiado: ' + domain);
}

function copyEmail(email) {
  copyTextToClipboard(email, 'E-mail oficial copiado: ' + email);
}

function copyCitation(button, citationText) {
  copyTextToClipboard(citationText, 'Referência ABNT copiada com sucesso!');
  const oldText = button.textContent;
  button.textContent = 'Copiado!';
  button.style.backgroundColor = 'var(--surface-purple-subtle)';
  setTimeout(function() {
    button.textContent = oldText;
    button.style.backgroundColor = '';
  }, 2000);
}

function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(function() {
      showToast(successMsg);
    }).catch(function() {
      fallbackCopyText(text, successMsg);
    });
  } else {
    fallbackCopyText(text, successMsg);
  }
}

function fallbackCopyText(text, successMsg) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(successMsg);
  } catch (err) {
    showToast('Não foi possível copiar automaticamente.');
  }
  document.body.removeChild(textArea);
}

// Inicialização ao carregar o DOM
document.addEventListener('DOMContentLoaded', function() {
  initApp();
  initCarousels();
});

/**
 * Carrossel acessível com CSS Scroll Snap, looping via `order` e fallback de `scrollend`
 */
function initCarousels() {
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(setupCarousel);
}

function setupCarousel(carousel) {
  const track = carousel.querySelector('.carousel-track');
  const markersNav = carousel.querySelector('.carousel-markers');
  const autoplayBtn = carousel.querySelector('.carousel-autoplay-btn');
  const statusEl = carousel.querySelector('[role="status"]');
  if (!track || !markersNav) return;

  const slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) return;

  if (!CSS.supports('order: sibling-count()')) {
    track.style.setProperty('--children-count', String(total));
  }

  const markers = slides.map(function(slide, index) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('aria-label', slide.getAttribute('data-marker-name') || ('Ir para o slide ' + (index + 1)));
    btn.addEventListener('click', function() {
      goToSlideByMarker(index);
      restartAutoplay();
    });
    markersNav.appendChild(btn);
    return btn;
  });

  let pendingTarget = null;
  let scrollStartPos = null;
  let lastSettledIndex = null;
  let rafId = null;
  let settleTimer = null;
  let autoplayTimer = null;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isUserPaused = reducedMotionQuery.matches;
  let isHoverOrFocus = false;

  function getVisualSlides() {
    return slides.slice().sort(function(a, b) {
      const orderA = parseInt(getComputedStyle(a).order, 10) || 0;
      const orderB = parseInt(getComputedStyle(b).order, 10) || 0;
      if (orderA !== orderB) return orderA - orderB;
      return slides.indexOf(a) - slides.indexOf(b);
    });
  }

  function getNearestSlideIndex() {
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let bestIndex = 0;
    let bestDist = Infinity;
    slides.forEach(function(slide, index) {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < bestDist) {
        bestDist = dist;
        bestIndex = index;
      }
    });
    return bestIndex;
  }

  function setActiveMarker(index) {
    markers.forEach(function(btn, i) {
      if (i === index) {
        if (btn.getAttribute('aria-current') !== 'true') {
          btn.setAttribute('aria-current', 'true');
        }
      } else if (btn.hasAttribute('aria-current')) {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function scrollToSlideElement(slide) {
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const delta = slideCenter - trackCenter;
    if (Math.abs(delta) > 1) {
      track.scrollBy({ left: delta });
    }
  }

  function compensateOrderChange(anchorSlide, mutator, lockOverflow) {
    const beforeLeft = anchorSlide.offsetLeft;
    const prevSnap = track.style.scrollSnapType;
    const prevBehavior = track.style.scrollBehavior;
    track.style.scrollSnapType = 'none';
    track.style.scrollBehavior = 'auto';
    if (lockOverflow) {
      track.style.overflowX = 'hidden';
    }

    mutator();

    const afterLeft = anchorSlide.offsetLeft;
    const diff = afterLeft - beforeLeft;
    if (diff !== 0) {
      track.scrollLeft += diff;
    }

    track.style.scrollSnapType = prevSnap;
    track.style.scrollBehavior = prevBehavior;

    if (lockOverflow) {
      requestAnimationFrame(function() {
        requestAnimationFrame(function() {
          track.style.overflowX = '';
        });
      });
    }
  }

  function advanceNext() {
    if (total >= 3 && track.style.getPropertyValue('--current') === 'initial') return;
    const visual = getVisualSlides();
    const baseIndex = pendingTarget !== null ? pendingTarget : getNearestSlideIndex();
    const visualPos = visual.indexOf(slides[baseIndex]);
    const targetVisualPos = visualPos + 1;
    if (targetVisualPos >= visual.length) return;

    const targetSlide = visual[targetVisualPos];
    pendingTarget = slides.indexOf(targetSlide);
    scrollStartPos = track.scrollLeft;
    setActiveMarker(pendingTarget);
    scrollToSlideElement(targetSlide);
  }

  function goToSlideByMarker(index) {
    const currentIndex = getNearestSlideIndex();
    if (index === currentIndex && pendingTarget === null) return;

    if (total >= 3) {
      const anchor = slides[currentIndex];
      compensateOrderChange(anchor, function() {
        track.style.setProperty('--current', 'initial');
      }, false);
    }

    pendingTarget = index;
    scrollStartPos = track.scrollLeft;
    setActiveMarker(index);
    scrollToSlideElement(slides[index]);
  }

  function handleSettle(announce) {
    if (scrollStartPos !== null && Math.abs(track.scrollLeft - scrollStartPos) < 1 && pendingTarget !== null) {
      return;
    }

    const settledIndex = getNearestSlideIndex();
    pendingTarget = null;
    scrollStartPos = null;
    setActiveMarker(settledIndex);

    if (total >= 3) {
      const currentProp = track.style.getPropertyValue('--current');
      if (currentProp !== String(settledIndex)) {
        const anchor = slides[settledIndex];
        compensateOrderChange(anchor, function() {
          track.style.setProperty('--current', String(settledIndex));
        }, true);
      }
    }

    if (announce && statusEl && lastSettledIndex !== settledIndex) {
      statusEl.textContent = 'Slide ' + (settledIndex + 1) + ' de ' + total;
    }
    lastSettledIndex = settledIndex;
  }

  function stopAutoplay() {
    if (autoplayTimer !== null) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function startAutoplay() {
    stopAutoplay();
    if (isUserPaused || isHoverOrFocus || reducedMotionQuery.matches || total < 2) return;
    autoplayTimer = setInterval(function() {
      advanceNext();
    }, 5000);
  }

  function restartAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  function updateAutoplayButton() {
    if (!autoplayBtn) return;
    const icon = autoplayBtn.querySelector('span');
    if (isUserPaused) {
      autoplayBtn.setAttribute('aria-label', 'Retomar apresentação automática');
      autoplayBtn.setAttribute('title', 'Retomar apresentação automática');
      if (icon) icon.innerHTML = '&#9654;';
    } else {
      autoplayBtn.setAttribute('aria-label', 'Pausar apresentação automática');
      autoplayBtn.setAttribute('title', 'Pausar apresentação automática');
      if (icon) icon.innerHTML = '&#10074;&#10074;';
    }
  }

  if (autoplayBtn) {
    autoplayBtn.addEventListener('click', function() {
      isUserPaused = !isUserPaused;
      updateAutoplayButton();
      if (isUserPaused) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  carousel.addEventListener('pointerenter', function() {
    isHoverOrFocus = true;
    stopAutoplay();
  });

  carousel.addEventListener('pointerleave', function() {
    isHoverOrFocus = false;
    startAutoplay();
  });

  carousel.addEventListener('focusin', function() {
    isHoverOrFocus = true;
    stopAutoplay();
  });

  carousel.addEventListener('focusout', function(event) {
    if (!carousel.contains(event.relatedTarget)) {
      isHoverOrFocus = false;
      startAutoplay();
    }
  });

  track.addEventListener('scroll', function() {
    if (pendingTarget === null && rafId === null) {
      rafId = requestAnimationFrame(function() {
        rafId = null;
        if (pendingTarget === null) {
          setActiveMarker(getNearestSlideIndex());
        }
      });
    }

    if (!('onscrollend' in window)) {
      clearTimeout(settleTimer);
      settleTimer = setTimeout(function() {
        handleSettle(true);
      }, 120);
    }
  }, { passive: true });

  if ('onscrollend' in window) {
    track.addEventListener('scrollend', function() {
      handleSettle(true);
    });
  }

  // Sincronização inicial silenciosa e início da troca automática
  handleSettle(false);
  updateAutoplayButton();
  startAutoplay();
}
