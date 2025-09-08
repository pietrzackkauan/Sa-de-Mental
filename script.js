// Estado do jogo
let gameState = {
    coins: 0,
    wellbeing: 50,
    mood: 'neutro',
    completedTasks: [],
    purchasedItems: []
};

// Tarefas de autocuidado
const tasks = [
    {
        id: 'breathing',
        title: '🫁 Exercício de Respiração',
        description: 'Pratique 5 minutos de respiração profunda',
        reward: 5,
        wellbeingBoost: 10,
        cooldown: 30000 // 30 segundos
    },
    {
        id: 'journaling',
        title: '📝 Escrever no Diário',
        description: 'Reflita sobre seu dia e escreva seus sentimentos',
        reward: 8,
        wellbeingBoost: 15,
        cooldown: 60000 // 1 minuto
    },
    {
        id: 'exercise',
        title: '🏃‍♀️ Atividade Física',
        description: 'Faça alguns exercícios ou alongamentos',
        reward: 10,
        wellbeingBoost: 20,
        cooldown: 120000 // 2 minutos
    },
    {
        id: 'meditation',
        title: '🧘‍♀️ Meditação',
        description: 'Dedique alguns minutos para meditar',
        reward: 7,
        wellbeingBoost: 18,
        cooldown: 90000 // 1.5 minutos
    },
    {
        id: 'social',
        title: '👥 Conversar com Amigos',
        description: 'Entre em contato com alguém querido',
        reward: 6,
        wellbeingBoost: 12,
        cooldown: 180000 // 3 minutos
    },
    {
        id: 'hobby',
        title: '🎨 Praticar Hobby',
        description: 'Dedique tempo a algo que você gosta',
        reward: 9,
        wellbeingBoost: 16,
        cooldown: 150000 // 2.5 minutos
    }
];

// Itens da loja
const shopItems = [
    {
        id: 'happy',
        name: '😄 Humor Feliz',
        cost: 10,
        effect: { mood: 'feliz', wellbeingBoost: 5 }
    },
    {
        id: 'energetic',
        name: '⚡ Energia Extra',
        cost: 15,
        effect: { mood: 'energético', wellbeingBoost: 8 }
    },
    {
        id: 'calm',
        name: '🧘‍♀️ Tranquilidade',
        cost: 12,
        effect: { mood: 'calmo', wellbeingBoost: 6 }
    },
    {
        id: 'confident',
        name: '💪 Confiança',
        cost: 20,
        effect: { mood: 'confiante', wellbeingBoost: 10 }
    }
];

// Mapeamento de humor para emoji
const moodEmojis = {
    'neutro': '😊',
    'feliz': '😄',
    'energético': '⚡',
    'calmo': '🧘‍♀️',
    'confiante': '💪'
};

// Inicialização do jogo
document.addEventListener('DOMContentLoaded', function() {
    loadGameState();
    initializeGame();
    setupEventListeners();
});

// Carregar estado do jogo do localStorage
function loadGameState() {
    const saved = localStorage.getItem('mentalHealthGameState');
    if (saved) {
        gameState = { ...gameState, ...JSON.parse(saved) };
    }
}

// Salvar estado do jogo no localStorage
function saveGameState() {
    localStorage.setItem('mentalHealthGameState', JSON.stringify(gameState));
}

// Inicializar o jogo
function initializeGame() {
    updateUI();
    generateTasks();
    setupShop();
}

// Configurar event listeners
function setupEventListeners() {
    // Navegação suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Menu mobile
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Modal de respiração
    const breathingModal = document.getElementById('breathing-modal');
    const closeModal = document.querySelector('.close-modal');
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            breathingModal.classList.add('hidden');
        });
    }

    // Fechar modal clicando fora
    if (breathingModal) {
        breathingModal.addEventListener('click', (e) => {
            if (e.target === breathingModal) {
                breathingModal.classList.add('hidden');
                const startBtn = document.getElementById('start-breathing');
                if (startBtn) startBtn.style.display = 'block';
            }
        });
    }

    // Fechar modal com ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && breathingModal && !breathingModal.classList.contains('hidden')) {
            breathingModal.classList.add('hidden');
            const startBtn = document.getElementById('start-breathing');
            if (startBtn) startBtn.style.display = 'block';
        }
    });
}

// Atualizar interface do usuário
function updateUI() {
    // Atualizar estatísticas do avatar
    document.getElementById('wellbeing-value').textContent = gameState.wellbeing;
    document.getElementById('wellbeing-progress').style.width = `${gameState.wellbeing}%`;
    document.getElementById('coins-count').textContent = gameState.coins;
    
    // Atualizar humor
    document.getElementById('mood-indicator').textContent = moodEmojis[gameState.mood];
    document.getElementById('mood-text').textContent = gameState.mood.charAt(0).toUpperCase() + gameState.mood.slice(1);
    
    // Atualizar cor da barra de bem-estar
    const progressBar = document.getElementById('wellbeing-progress');
    if (gameState.wellbeing < 30) {
        progressBar.style.background = '#e74c3c';
    } else if (gameState.wellbeing < 70) {
        progressBar.style.background = '#f39c12';
    } else {
        progressBar.style.background = '#27ae60';
    }
}

// Gerar tarefas
function generateTasks() {
    const tasksList = document.getElementById('tasks-list');
    tasksList.innerHTML = '';
    
    tasks.forEach(task => {
        const taskElement = createTaskElement(task);
        tasksList.appendChild(taskElement);
    });
}

// Criar elemento de tarefa
function createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = 'task-item';
    taskDiv.innerHTML = `
        <h4>${task.title}</h4>
        <p>${task.description}</p>
        <p><strong>Recompensa:</strong> ${task.reward} moedas, +${task.wellbeingBoost} bem-estar</p>
        <button class="complete-task-btn" onclick="completeTask('${task.id}')" 
                ${isTaskOnCooldown(task.id) ? 'disabled' : ''}>
            ${isTaskOnCooldown(task.id) ? 'Aguarde...' : 'Completar Tarefa'}
        </button>
    `;
    return taskDiv;
}

// Verificar se tarefa está em cooldown
function isTaskOnCooldown(taskId) {
    const lastCompleted = gameState.completedTasks.find(t => t.id === taskId);
    if (!lastCompleted) return false;
    
    const task = tasks.find(t => t.id === taskId);
    const timeSinceCompleted = Date.now() - lastCompleted.timestamp;
    return timeSinceCompleted < task.cooldown;
}

// Completar tarefa
function completeTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (!task || isTaskOnCooldown(taskId)) return;
    
    // Adicionar recompensas
    gameState.coins += task.reward;
    gameState.wellbeing = Math.min(100, gameState.wellbeing + task.wellbeingBoost);
    
    // Registrar conclusão da tarefa
    const existingTask = gameState.completedTasks.find(t => t.id === taskId);
    if (existingTask) {
        existingTask.timestamp = Date.now();
    } else {
        gameState.completedTasks.push({
            id: taskId,
            timestamp: Date.now()
        });
    }
    
    // Mostrar feedback
    showTaskFeedback(task);
    
    // Atualizar UI
    updateUI();
    generateTasks();
    saveGameState();
}

// Mostrar feedback da tarefa
function showTaskFeedback(task) {
    const feedback = document.createElement('div');
    feedback.className = 'task-feedback';
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #27ae60;
        color: white;
        padding: 20px;
        border-radius: 10px;
        z-index: 3000;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    feedback.innerHTML = `
        <h3>Parabéns! 🎉</h3>
        <p>Você completou: ${task.title}</p>
        <p>+${task.reward} moedas | +${task.wellbeingBoost} bem-estar</p>
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// Configurar loja
function setupShop() {
    const shopItems = document.querySelectorAll('.shop-item');
    shopItems.forEach(item => {
        const buyBtn = item.querySelector('.buy-btn');
        const itemId = item.dataset.item;
        const cost = parseInt(item.dataset.cost);
        
        buyBtn.addEventListener('click', () => buyItem(itemId, cost));
        
        // Atualizar estado do botão
        if (gameState.coins < cost) {
            buyBtn.disabled = true;
        } else {
            buyBtn.disabled = false;
        }
    });
}

// Comprar item
function buyItem(itemId, cost) {
    if (gameState.coins < cost) return;
    
    const item = shopItems.find(i => i.id === itemId);
    if (!item) return;
    
    // Deduzir moedas
    gameState.coins -= cost;
    
    // Aplicar efeito
    if (item.effect.mood) {
        gameState.mood = item.effect.mood;
    }
    if (item.effect.wellbeingBoost) {
        gameState.wellbeing = Math.min(100, gameState.wellbeing + item.effect.wellbeingBoost);
    }
    
    // Registrar compra
    gameState.purchasedItems.push({
        id: itemId,
        timestamp: Date.now()
    });
    
    // Mostrar feedback
    showPurchaseFeedback(item);
    
    // Atualizar UI
    updateUI();
    setupShop();
    saveGameState();
}

// Mostrar feedback da compra
function showPurchaseFeedback(item) {
    const feedback = document.createElement('div');
    feedback.className = 'purchase-feedback';
    feedback.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: #f39c12;
        color: white;
        padding: 20px;
        border-radius: 10px;
        z-index: 3000;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
    `;
    feedback.innerHTML = `
        <h3>Compra realizada! 🛍️</h3>
        <p>Você adquiriu: ${item.name}</p>
        <p>Seu humor agora é: ${gameState.mood}</p>
    `;
    
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, 3000);
}

// Funções utilitárias

// Scroll suave para seção
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Mostrar dica
function showTip(tipId) {
    const tipContent = document.getElementById(`tip-${tipId}`);
    if (tipContent) {
        tipContent.classList.toggle('hidden');
    }
}

// Iniciar exercício de respiração
function startBreathingExercise() {
    const modal = document.getElementById('breathing-modal');
    modal.classList.remove('hidden');
    
    const breathingGuide = document.getElementById('breathing-guide');
    const breathingText = document.getElementById('breathing-text');
    const startBtn = document.getElementById('start-breathing');
    
    startBtn.addEventListener('click', function() {
        startBtn.style.display = 'none';
        runBreathingCycle();
    });
}

// Executar ciclo de respiração
function runBreathingCycle() {
    const breathingGuide = document.getElementById('breathing-guide');
    const breathingText = document.getElementById('breathing-text');
    let cycles = 0;
    const maxCycles = 5;
    
    function cycle() {
        if (cycles >= maxCycles) {
            breathingText.textContent = 'Concluído!';
            breathingGuide.className = 'breathing-guide';
            
            // Recompensar o usuário
            setTimeout(() => {
                const modal = document.getElementById('breathing-modal');
                modal.classList.add('hidden');
                
                // Simular conclusão da tarefa de respiração
                completeTask('breathing');
            }, 2000);
            return;
        }
        
        // Inspirar
        breathingText.textContent = 'Inspire...';
        breathingGuide.className = 'breathing-guide inhale';
        
        setTimeout(() => {
            // Expirar
            breathingText.textContent = 'Expire...';
            breathingGuide.className = 'breathing-guide exhale';
            
            setTimeout(() => {
                cycles++;
                cycle();
            }, 4000);
        }, 4000);
    }
    
    cycle();
}

// Atualizar loja periodicamente
setInterval(() => {
    setupShop();
}, 1000);

// Atualizar tarefas periodicamente
setInterval(() => {
    generateTasks();
}, 5000);

