/**
 * 🎄 Nosso Cantinho de Natal - Lógica Principal
 * 
 * Este arquivo controla toda a interatividade do site:
 * - Sistema de Neve Dinâmica
 * - Efeitos Sonoros (Web Audio API)
 * - Navegação e Transições
 * - Conteúdo Dinâmico (Presentes, Desejos, Família)
 * - Contagem Regressiva
 * - Experiência Cinematográfica
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // 1. DADOS E CONTEÚDO (Personalizável)
    // =========================================
    
    const DATA = {
        letter: `Chegou novamente aquela época especial do ano.\n\nUma época de luzes, abraços, sorrisos, lembranças e momentos que ficam guardados no coração.\n\nMas, entre todas as coisas bonitas que o Natal traz, existe algo que considero ainda mais especial: ter uma família para compartilhar a vida.\n\nTalvez nem todos os dias sejam perfeitos, talvez existam dificuldades, desafios e momentos complicados.\n\nMas cada pessoa que faz parte da nossa história tem um lugar especial nela.\n\nE hoje quero dedicar esse pequeno universo a vocês.\n\nFeliz Natal! ❤️`,
        
        gifts: [
            { emoji: '🎁', msg: 'Que nunca falte saúde em nossa família.' },
            { emoji: '🎀', msg: 'Que o amor esteja presente em todos os nossos dias.' },
            { emoji: '📦', msg: 'Que possamos compartilhar muitos outros Natais juntos.' },
            { emoji: '🎄', msg: 'Que a felicidade encontre sempre um caminho até nossa casa.' },
            { emoji: '🌟', msg: 'O maior presente é poder chamar vocês de família.' },
            { emoji: '🔔', msg: 'Que nossos sonhos se realizem neste novo ano.' },
            { emoji: '🧦', msg: 'Que o conforto e o aconchego nunca nos faltem.' },
            { emoji: '🍪', msg: 'Que nossas mesas sejam sempre cheias de partilha.' },
            { emoji: '🕯️', msg: 'Que a esperança ilumine nossos caminhos.' },
            { emoji: '📚', msg: 'Que a sabedoria e a paz guiem nossos passos.' }
        ],

        wishes: [
            { icon: '❤️', title: 'Saúde', text: 'Corpos fortes e mentes plenas.' },
            { icon: '🕊️', title: 'Paz', text: 'Tranquilidade em meio aos desafios.' },
            { icon: '🤝', title: 'União', text: 'Laços que se fortalecem a cada dia.' },
            { icon: '✨', title: 'Felicidade', text: 'Razões para sorrir todos os dias.' },
            { icon: '💰', title: 'Prosperidade', text: 'Abundância em todas as áreas.' },
            { icon: '🌅', title: 'Esperança', text: 'A certeza de que dias melhores virão.' },
            { icon: '🙏', title: 'Gratidão', text: 'Aprender a agradecer pelo presente.' },
            { icon: '🎵', title: 'Harmonia', text: 'Vivendo em sintonia com o universo.' },
            { icon: '🏆', title: 'Conquistas', text: 'Realizando sonhos adormecidos.' },
            { icon: '🌙', title: 'Amor', text: 'Sentido e sentimento em cada gesto.' }
        ],

        family: [
            { name: 'Nome do Membro 1', msg: 'Seu sorriso é a luz que ilumina nossos dias.' },
            { name: 'Nome do Membro 2', msg: 'Sua força e coragem inspiram todos nós.' },
            { name: 'Nome do Membro 3', msg: 'Sua bondade transforma qualquer momento em especial.' },
            { name: 'Nome do Membro 4', msg: 'Sua presença é o aconchego que nossa casa precisa.' },
            { name: 'Nome do Membro 5', msg: 'Você é a razão de nossos melhores momentos.' },
            { name: 'Nome do Membro 6', msg: 'Obrigado(a) por ser parte da nossa história.' }
        ]
    };

    // =========================================
    // 2. SISTEMA DE NEVE (Canvas)
    // =========================================
    
    const snowCanvas = document.getElementById('snow-container');
    let ctx;
    let snowflakes = [];
    let snowIntensity = 100; // Quantidade base
    let burstMode = false;

    function initSnow() {
        if (snowCanvas.getContext) {
            // O container é position: fixed, então usamos o tamanho da janela
            snowCanvas.style.width = '100%';
            snowCanvas.style.height = '100%';
            snowCanvas.width = window.innerWidth;
            snowCanvas.height = window.innerHeight;
            ctx = snowCanvas.getContext('2d');
            
            // Inicializa flocos
            for (let i = 0; i < snowIntensity; i++) {
                snowflakes.push(createSnowflake());
            }
            animateSnow();
        }
    }

    function createSnowflake() {
        return {
            x: Math.random() * snowCanvas.width,
            y: Math.random() * snowCanvas.height,
            radius: Math.random() * 3 + 1,
            speed: Math.random() * 1 + 0.5,
            drift: Math.random() - 0.5,
            opacity: Math.random() * 0.5 + 0.5
        };
    }

    function animateSnow() {
        ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
        
        // Ajusta a quantidade de flocos se estiver em modo "burst" ou normal
        const targetFlakes = burstMode ? 300 : snowIntensity;
        
        if (snowflakes.length < targetFlakes) {
            snowflakes.push(createSnowflake());
        } else if (snowflakes.length > targetFlakes) {
            snowflakes.splice(0, snowflakes.length - targetFlakes);
        }

        for (let i = 0; i < snowflakes.length; i++) {
            let flake = snowflakes[i];
            flake.y += flake.speed;
            flake.x += flake.drift;

            // Reseta floco se sair da tela
            if (flake.y > snowCanvas.height) {
                flake.y = -10;
                flake.x = Math.random() * snowCanvas.width;
            }
            if (flake.x > snowCanvas.width) flake.x = 0;
            if (flake.x < 0) flake.x = snowCanvas.width;

            ctx.beginPath();
            ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${flake.opacity})`;
            ctx.fill();
        }
        requestAnimationFrame(animateSnow);
    }

    // Redimensiona a neve quando a janela muda
    window.addEventListener('resize', () => {
        snowCanvas.width = window.innerWidth;
        snowCanvas.height = window.innerHeight;
    });

    // =========================================
    // 3. MOTOR DE SOM (Web Audio API)
    // =========================================
    
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    let audioCtx;

    function initAudio() {
        if (!audioCtx) {
            audioCtx = new AudioContext();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }

    // Gera um som de "sino" ou "brilho" usando osciladores
    function playTone(frequency, duration, type = 'sine', volume = 0.1) {
        if (!audioCtx) initAudio();
        
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.type = type;
        osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
        
        gain.gain.setValueAtTime(volume, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
        
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    }

    // Sino Natalino (Acordão de sinos)
    function playChristmasBells() {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, C
        notes.forEach((note, index) => {
            setTimeout(() => {
                playTone(note, 1.5, 'sine', 0.15);
                // Um harmônico mais suave
                playTone(note * 2, 1.0, 'triangle', 0.05);
            }, index * 150);
        });
    }

    // Efeito "Pop" para cliques
    function playClick() {
        playTone(800, 0.1, 'sine', 0.1);
    }

    // Chuva de Estrelas (Efeito sonoro de "whoosh" ou brilho)
    function playStarChime() {
        playTone(1200, 0.5, 'sine', 0.1);
        setTimeout(() => playTone(1600, 0.5, 'sine', 0.08), 100);
        setTimeout(() => playTone(2000, 0.5, 'sine', 0.06), 200);
    }

    // =========================================
    // 4. GERADORES DE CONTEÚDO DINÂMICO
    // =========================================

    function renderGifts() {
        const grid = document.getElementById('gifts-grid');
        if (!grid) return;
        
        DATA.gifts.forEach(gift => {
            const div = document.createElement('div');
            div.className = 'gift-item';
            div.innerHTML = `
                <div class="gift-box">${gift.emoji}</div>
                <div class="gift-message hidden">${gift.msg}</div>
            `;
            
            div.addEventListener('click', () => {
                if (div.classList.contains('opened')) return;
                div.classList.add('opened');
                playClick();
                // Pequena animação de brilho
                div.style.transform = 'scale(1.1)';
                setTimeout(() => div.style.transform = 'scale(1)', 200);
            });
            
            grid.appendChild(div);
        });
    }

    function renderWishes() {
        const board = document.getElementById('wishes-board');
        if (!board) return;

        DATA.wishes.forEach(wish => {
            const card = document.createElement('div');
            card.className = 'wish-card';
            card.innerHTML = `
                <div class="wish-icon">${wish.icon}</div>
                <h4>${wish.title}</h4>
                <p>${wish.text}</p>
            `;
            card.addEventListener('click', () => {
                card.classList.toggle('active');
                playClick();
            });
            board.appendChild(card);
        });
    }

    function renderFamily() {
        const grid = document.getElementById('family-grid');
        if (!grid) return;

        DATA.family.forEach(member => {
            const card = document.createElement('div');
            card.className = 'family-card';
            card.innerHTML = `
                <div class="family-avatar">👤</div>
                <h4>${member.name}</h4>
                <p class="family-msg hidden">${member.msg}</p>
            `;
            
            card.addEventListener('click', () => {
                const msg = card.querySelector('.family-msg');
                msg.classList.toggle('hidden');
                card.classList.toggle('revealed');
                playClick();
            });
            
            grid.appendChild(card);
        });
    }

    // =========================================
    // 5. EFEITOS ESPECIAIS (Estrelas, Confetes)
    // =========================================

    function createParticleContainer() {
        let container = document.getElementById('particle-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'particle-container';
            document.body.appendChild(container);
        }
        return container;
    }

    function spawnParticles(type = 'star', count = 20) {
        const container = createParticleContainer();
        const particles = ['⭐', '✨', '❄️', '🎄', '🎁', '🔔', '💖'];
        
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            p.textContent = particles[Math.floor(Math.random() * particles.length)];
            
            // Posição aleatória
            p.style.left = Math.random() * 100 + 'vw';
            p.style.top = Math.random() * 100 + 'vh';
            
            // Animação aleatória
            const duration = Math.random() * 2 + 2;
            const delay = Math.random() * 0.5;
            p.style.animation = `particleFloat ${duration}s ease-in-out ${delay}s forwards`;
            
            container.appendChild(p);
            
            // Remove após a animação
            setTimeout(() => {
                if (p.parentNode) p.remove();
            }, duration * 1000 + delay * 1000);
        }
    }

    // =========================================
    // 6. CONTAGEM REGRESSIVA
    // =========================================

    function startCountdown() {
        // Define a data do próximo Natal (25 de Dezembro)
        let now = new Date();
        let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
        
        // Se já passou, mira no próximo ano
        if (now > target) {
            target.setFullYear(target.getFullYear() + 1);
        }

        function updateCountdown() {
            const now = new Date();
            const diff = target - now;

            if (diff <= 0) {
                // É Natal!
                document.getElementById('days').textContent = "00";
                document.getElementById('hours').textContent = "00";
                document.getElementById('minutes').textContent = "00";
                document.getElementById('seconds').textContent = "00";
                // Pausa a contagem
                return;
            }

            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            document.getElementById('days').textContent = String(days).padStart(2, '0');
            document.getElementById('hours').textContent = String(hours).padStart(2, '0');
            document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
            document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        }

        updateCountdown();
        setInterval(updateCountdown, 1000);
    }

    // =========================================
    // 7. MÁQUINA DE DIGITAR (Typewriter)
    // =========================================

    function typeWriter(element, text, speed = 40) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                // Manter quebras de linha
                if (text.charAt(i) === '\n') {
                    element.innerHTML += '<br>';
                } else {
                    element.innerHTML += text.charAt(i);
                }
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // =========================================
    // 8. NAVEGAÇÃO E EVENTOS
    // =========================================

    function setupNavigation() {
        // Barra de Progresso
        window.addEventListener('scroll', () => {
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercentage = (scrollTop / scrollHeight) * 100;
            document.getElementById('progress-bar').style.width = scrollPercentage + '%';
        });

        // Botão de Entrada
        const enterBtn = document.getElementById('enter-btn');
        enterBtn.addEventListener('click', () => {
            playClick();
            document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
        });

        // Botão de Reiniciar
        const restartBtn = document.getElementById('btn-restart');
        restartBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // Botão Voltar ao Topo
        const topBtn =