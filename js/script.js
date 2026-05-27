/*
=========================================
CASTLEVANIA RUNNER
script.js
=========================================
*/

/*
=========================================
ELEMENTOS HTML
=========================================
*/

const player = document.querySelector('.player');
const enemy = document.querySelector('.enemy');
const gameOver = document.querySelector('.game-over');
const startScreen = document.querySelector('.start-screen');

const scoreText = document.getElementById('score');
const recordText = document.getElementById('record');

/*
=========================================
CONFIGURAÇÕES DO JOGO
=========================================
*/

let score = 0;

let record = localStorage.getItem('record') || 0;

let gameStarted = false;

let gameLoop;

/*
VELOCIDADE DO LOOP

Menor = mais rápido
*/
const loopSpeed = 10;

/*
TEMPO DO PULO
*/
const jumpTime = 700;

/*
=========================================
ATUALIZA RECORD
=========================================
*/

recordText.innerHTML = record;

/*
=========================================
INICIAR JOGO
=========================================
*/

const startGame = () => {

    if(gameStarted) return;

    gameStarted = true;

    startScreen.style.display = 'none';

    startLoop();
};

/*
=========================================
PULO
=========================================
*/

const jump = () => {

    if(player.classList.contains('jump')) return;

    /*
    NÃO TROCA A IMAGEM
    */
    player.classList.add('jump');

    setTimeout(() => {

        player.classList.remove('jump');

    }, jumpTime);
};

/*
=========================================
LOOP PRINCIPAL
=========================================

Executa continuamente:

- colisão
- score
- lógica do jogo
*/

const startLoop = () => {

    gameLoop = setInterval(() => {

        /*
        POSIÇÃO DO INIMIGO
        */
        const enemyPosition = enemy.offsetLeft;

        /*
        POSIÇÃO VERTICAL DO PLAYER

        getComputedStyle lê
        o CSS atual
        */
        const playerPosition = +window
            .getComputedStyle(player)
            .bottom.replace('px', '');

        /*
        =====================================
        COLISÃO
        =====================================

        enemyPosition <= 100
        inimigo chegou perto

        playerPosition < 80
        jogador não pulou
        */

        if (
            enemyPosition <= 100 &&
            enemyPosition > 0 &&
            playerPosition < 80
        ) {

            gameOverFunction();
        }

        /*
        SCORE
        */
        score++;

        scoreText.innerHTML = score;

        /*
        RECORD
        */
        if(score > record){

            record = score;

            localStorage.setItem('record', record);

            recordText.innerHTML = record;
        }

    }, loopSpeed);
};

/*
=========================================
GAME OVER
=========================================
*/

const gameOverFunction = () => {

    /*
    PARA LOOP
    */
    clearInterval(gameLoop);

    /*
    PARA ANIMAÇÃO
    */
    enemy.style.animation = 'none';

    /*
    CONGELA POSIÇÃO
    */
    enemy.style.left = `${enemy.offsetLeft}px`;

    /*
    SPRITE DE DERROTA
    */
    player.src = "./assets/images/game-over.png";

    /*
    AJUSTE VISUAL
    */
    player.style.width = '80px';

    /*
    REMOVE ANIMAÇÃO
    */
    player.classList.remove('jump');

    /*
    MOSTRA GAME OVER
    */
    gameOver.classList.add('show-game-over');
};

/*
=========================================
RESTART
=========================================
*/

const restartGame = () => {

    location.reload();
};

/*
=========================================
CONTROLES
=========================================
*/

document.addEventListener('keydown', (event) => {

    /*
    INICIA O JOGO
    */
    if(!gameStarted){

        startGame();
    }

    /*
    PULO
    */
    if(event.code === 'Space'){

        jump();
    }

    /*
    RESTART
    */
    if(event.code === 'Enter'){

        restartGame();
    }

});

/*
=========================================
ESTRUTURA FUTURA
=========================================

Aqui futuramente você pode:

- adicionar chicote
- criar ataque
- adicionar inimigos
- criar fases
- adicionar sons
- adicionar boss

=========================================
*/