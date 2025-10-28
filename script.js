class QuizGames {
    constructor() {
        this.perguntas = [
            {
                categoria: "🎯 Clássicos",
                pergunta: "Qual é considerado o primeiro videogame comercial da história?",
                opcoes: ["Magnavox Odyssey", "Atari 2600", "Nintendo Entertainment System", "PlayStation"],
                resposta: 0,
                explicacao: "O Magnavox Odyssey, lançado em 1972, é considerado o primeiro videogame comercial.",
                dica: "Foi lançado em 1972 e usava cartuchos removíveis."
            },
            {
                categoria: "👾 Personagens",
                pergunta: "Qual personagem é conhecido como 'Encouraçado Azul'?",
                opcoes: ["Sonic", "Mega Man", "Mario", "Link"],
                resposta: 1,
                explicacao: "Mega Man é conhecido como o 'Encouraçado Azul' (Blue Bomber).",
                dica: "Este personagem da Capcom luta contra o Dr. Wily."
            },
            {
                categoria: "🕹️ Consoles",
                pergunta: "Qual console popularizou os jogos em 3D nos anos 90?",
                opcoes: ["Sega Saturn", "Nintendo 64", "PlayStation", "Atari Jaguar"],
                resposta: 2,
                explicacao: "O PlayStation da Sony popularizou os jogos em 3D com títulos como Tomb Raider e Final Fantasy VII.",
                dica: "Foi o primeiro console da Sony e usava CDs em vez de cartuchos."
            },
            {
                categoria: "🏆 História",
                pergunta: "Em que ano foi lançado o Super Mario Bros.?",
                opcoes: ["1983", "1985", "1987", "1990"],
                resposta: 1,
                explicacao: "Super Mario Bros. foi lançado no Japão em 1985 e revolucionou os jogos de plataforma.",
                dica: "Foi lançado para o Nintendo Entertainment System (NES)."
            },
            {
                categoria: "🎯 Clássicos",
                pergunta: "Qual jogo é creditado por popularizar o gênero battle royale?",
                opcoes: ["Fortnite", "PlayerUnknown's Battlegrounds", "Apex Legends", "Call of Duty: Warzone"],
                resposta: 1,
                explicacao: "PlayerUnknown's Battlegrounds (PUBG) popularizou o gênero battle royale moderno.",
                dica: "Este jogo foi inicialmente um mod de ARMA 2."
            },
            {
                categoria: "👾 Personagens",
                pergunta: "Qual destes NÃO é um Pokémon inicial da primeira geração?",
                opcoes: ["Charmander", "Bulbasaur", "Squirtle", "Pikachu"],
                resposta: 3,
                explicacao: "Pikachu não é um Pokémon inicial da primeira geração, apesar de ser o mascote.",
                dica: "Os iniciais da primeira geração são do tipo Fogo, Grama e Água."
            },
            {
                categoria: "🕹️ Consoles",
                pergunta: "Qual console introduziu o controle analógico duplo?",
                opcoes: ["Nintendo 64", "PlayStation", "Sega Dreamcast", "PlayStation 2"],
                resposta: 2,
                explicacao: "O Sega Dreamcast foi o primeiro console a ter um controle com analógico duplo padrão.",
                dica: "Este console da Sega tinha uma tela pequena no controle."
            },
            {
                categoria: "🏆 História",
                pergunta: "Qual empresa desenvolveu o jogo 'The Legend of Zelda'?",
                opcoes: ["Sega", "Square Enix", "Nintendo", "Capcom"],
                resposta: 2,
                explicacao: "The Legend of Zelda foi desenvolvido e publicado pela Nintendo.",
                dica: "A mesma empresa que criou Mario e Pokémon."
            }
        ];

        this.perguntaAtual = 0;
        this.pontuacao = 0;
        this.respostaSelecionada = null;
        this.quizFinalizado = false;
        this.dicaUsada = false;

        this.inicializarElementos();
        this.adicionarEventListeners();
    }

    inicializarElementos() {
        this.telaInicio = document.getElementById('tela-inicio');
        this.telaQuiz = document.getElementById('tela-quiz');
        this.telaResultado = document.getElementById('tela-resultado');
        this.modalJogo = document.getElementById('modal-jogo');

        this.btnIniciar = document.getElementById('btn-iniciar');
        this.btnProxima = document.getElementById('btn-proxima');
        this.btnReiniciar = document.getElementById('btn-reiniciar');
        this.btnSimular = document.getElementById('btn-simular');
        this.btnDica = document.getElementById('btn-dica');

        this.textoPergunta = document.getElementById('texto-pergunta');
        this.categoriaPergunta = document.getElementById('categoria-pergunta');
        this.opcoesContainer = document.getElementById('opcoes-container');
        this.contadorPergunta = document.getElementById('contador-pergunta');
        this.pontuacaoAtual = document.getElementById('pontuacao-atual');
        this.progressoBarra = document.getElementById('progresso-barra');
        this.textoDica = document.getElementById('texto-dica');

        this.pontuacaoFinal = document.getElementById('pontuacao-final');
        this.totalPerguntas = document.getElementById('total-perguntas');
        this.mensagemResultado = document.getElementById('mensagem-resultado');
        this.tabelaEstatisticas = document.getElementById('tabela-estatisticas');
        this.resultadoJogo = document.getElementById('resultado-jogo');
    }

    adicionarEventListeners() {
        this.btnIniciar.addEventListener('click', () => this.iniciarQuiz());
        this.btnProxima.addEventListener('click', () => this.proximaPergunta());
        this.btnReiniciar.addEventListener('click', () => this.reiniciarQuiz());
        this.btnSimular.addEventListener('click', () => this.gerarJogoAleatorio());
        this.btnDica.addEventListener('click', () => this.mostrarDica());

        // Fechar modal
        document.querySelector('.fechar').addEventListener('click', () => {
            this.modalJogo.style.display = 'none';
        });

        // Fechar modal clicando fora
        window.addEventListener('click', (event) => {
            if (event.target === this.modalJogo) {
                this.modalJogo.style.display = 'none';
            }
        });
    }

    iniciarQuiz() {
        this.perguntaAtual = 0;
        this.pontuacao = 0;
        this.quizFinalizado = false;
        this.dicaUsada = false;
        
        this.telaInicio.classList.remove('ativa');
        this.telaQuiz.classList.add('ativa');
        this.telaResultado.classList.remove('ativa');
        
        this.atualizarPontuacao();
        this.mostrarPergunta();
    }

    mostrarPergunta() {
        const pergunta = this.perguntas[this.perguntaAtual];
        
        this.textoPergunta.textContent = pergunta.pergunta;
        this.categoriaPergunta.textContent = pergunta.categoria;
        this.contadorPergunta.textContent = `Pergunta ${this.perguntaAtual + 1}/${this.perguntas.length}`;
        
        // Atualizar barra de progresso
        const progresso = ((this.perguntaAtual) / this.perguntas.length) * 100;
        this.progressoBarra.style.width = `${progresso}%`;
        
        // Limpar opções anteriores e dica
        this.opcoesContainer.innerHTML = '';
        this.textoDica.textContent = '';
        this.textoDica.classList.remove('mostrar');
        this.dicaUsada = false;
        this.btnDica.disabled = false;
        
        // Adicionar novas opções
        pergunta.opcoes.forEach((opcao, index) => {
            const botaoOpcao = document.createElement('button');
            botaoOpcao.className = 'opcao-btn';
            botaoOpcao.textContent = opcao;
            botaoOpcao.addEventListener('click', () => this.selecionarResposta(index));
            this.opcoesContainer.appendChild(botaoOpcao);
        });
        
        this.btnProxima.disabled = true;
        this.respostaSelecionada = null;
    }

    selecionarResposta(indice) {
        // Remover seleção anterior
        const opcoes = this.opcoesContainer.querySelectorAll('.opcao-btn');
        opcoes.forEach(opcao => opcao.classList.remove('selecionada'));
        
        // Marcar opção selecionada
        opcoes[indice].classList.add('selecionada');
        
        this.respostaSelecionada = indice;
        this.btnProxima.disabled = false;
    }

    mostrarDica() {
        if (this.dicaUsada) return;
        
        const pergunta = this.perguntas[this.perguntaAtual];
        this.textoDica.textContent = pergunta.dica;
        this.textoDica.classList.add('mostrar');
        this.dicaUsada = true;
        this.btnDica.disabled = true;
    }

    proximaPergunta() {
        if (this.respostaSelecionada === null) return;

        const pergunta = this.perguntas[this.perguntaAtual];
        const opcoes = this.opcoesContainer.querySelectorAll('.opcao-btn');
        
        // Mostrar resposta correta/incorreta
        opcoes.forEach((opcao, index) => {
            opcao.disabled = true;
            if (index === pergunta.resposta) {
                opcao.classList.add('correta');
            } else if (index === this.respostaSelecionada && index !== pergunta.resposta) {
                opcao.classList.add('incorreta');
            }
        });

        // Verificar resposta
        if (this.respostaSelecionada === pergunta.resposta) {
            this.pontuacao++;
            this.atualizarPontuacao();
        }

        // Aguardar um pouco antes de próxima pergunta
        setTimeout(() => {
            this.perguntaAtual++;
            
            if (this.perguntaAtual < this.perguntas.length) {
                this.mostrarPergunta();
            } else {
                this.finalizarQuiz();
            }
        }, 1500);
    }

    atualizarPontuacao() {
        this.pontuacaoAtual.textContent = this.pontuacao;
    }

    finalizarQuiz() {
        this.quizFinalizado = true;
        
        this.telaQuiz.classList.remove('ativa');
        this.telaResultado.classList.add('ativa');
        
        this.pontuacaoFinal.textContent = this.pontuacao;
        this.totalPerguntas.textContent = this.perguntas.length;
        
        const percentual = (this.pontuacao / this.perguntas.length) * 100;
        let mensagem = '';
        
        if (percentual === 100) {
            mensagem = '🎮 Excelente! Você é um verdadeiro mestre dos games!';
        } else if (percentual >= 75) {
            mensagem = '👾 Muito bom! Você conhece bastante sobre games!';
        } else if (percentual >= 50) {
            mensagem = '🎯 Bom conhecimento! Continue jogando e aprendendo!';
        } else {
            mensagem = '📚 Hora de jogar mais e aprender sobre games!';
        }
        
        this.mensagemResultado.textContent = mensagem;
        this.mostrarEstatisticas();
    }

    mostrarEstatisticas() {
        const jogosPopulares = [
            { nome: "Minecraft", vendas: "238M", ano: 2011, plataforma: "Multi" },
            { nome: "GTA V", vendas: "185M", ano: 2013, plataforma: "Multi" },
            { nome: "Tetris", vendas: "100M", ano: 1984, plataforma: "Multi" },
            { nome: "Wii Sports", vendas: "83M", ano: 2006, plataforma: "Wii" },
            { nome: "PUBG", vendas: "75M", ano: 2017, plataforma: "Multi" }
        ];

        let html = `
            <table class="tabela-estatisticas">
                <thead>
                    <tr>
                        <th>Jogo</th>
                        <th>Vendas (aprox.)</th>
                        <th>Ano</th>
                        <th>Plataforma</th>
                    </tr>
                </thead>
                <tbody>
        `;

        jogosPopulares.forEach(jogo => {
            html += `
                <tr>
                    <td><strong>${jogo.nome}</strong></td>
                    <td>${jogo.vendas}</td>
                    <td>${jogo.ano}</td>
                    <td>${jogo.plataforma}</td>
                </tr>
            `;
        });

        html += `
                </tbody>
            </table>
        `;

        this.tabelaEstatisticas.innerHTML = html;
    }

    gerarJogoAleatorio() {
        const jogos = [
            {
                nome: "The Legend of Zelda: Breath of the Wild",
                genero: "Ação-Aventura",
                ano: 2017,
                plataforma: "Nintendo Switch/Wii U",
                descricao: "Explore Hyrule em um mundo aberto épico."
            },
            {
                nome: "Red Dead Redemption 2",
                genero: "Ação-Aventura",
                ano: 2018,
                plataforma: "Multiplataforma",
                descricao: "Viva no Velho Oeste como Arthur Morgan."
            },
            {
                nome: "God of War (2018)",
                genero: "Ação-Aventura",
                ano: 2018,
                plataforma: "PlayStation/PC",
                descricao: "Kratos e Atreus em uma jornada nórdica."
            },
            {
                nome: "Celeste",
                genero: "Plataforma",
                ano: 2018,
                plataforma: "Multiplataforma",
                descricao: "Desafio de plataforma com história emocionante."
            },
            {
                nome: "Hades",
                genero: "Roguelike",
                ano: 2020,
                plataforma: "Multiplataforma",
                descricao: "Fuja do submundo na mitologia grega."
            },
            {
                nome: "Stardew Valley",
                genero: "Simulação",
                ano: 2016,
                plataforma: "Multiplataforma",
                descricao: "Cuide da sua fazenda e faça amigos."
            }
        ];

        const jogo = jogos[Math.floor(Math.random() * jogos.length)];
        
        const jogoHTML = `
            <div class="jogo-info">
                <div class="jogo-titulo">${jogo.nome}</div>
                <div class="jogo-detalhes"><strong>Gênero:</strong> ${jogo.genero}</div>
                <div class="jogo-detalhes"><strong>Ano:</strong> ${jogo.ano}</div>
                <div class="jogo-detalhes"><strong>Plataforma:</strong> ${jogo.plataforma}</div>
                <div class="jogo-detalhes"><strong>Sobre:</strong> ${jogo.descricao}</div>
            </div>
            <div style="margin-top: 20px; font-style: italic; color: #666;">
                🎲 Jogo escolhido aleatoriamente para você experimentar!
            </div>
        `;
        
        this.resultadoJogo.innerHTML = jogoHTML;
        this.modalJogo.style.display = 'block';
    }

    reiniciarQuiz() {
        this.iniciarQuiz();
    }
}

// Inicializar o quiz quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
    new QuizGames();
});