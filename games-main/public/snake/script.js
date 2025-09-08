let blockSize = 25;
let total_row = 15;
let total_col = 15;
let board;
let context;

let snakeX = 175;
let snakeY = 175;

let speedX = 0;  
let speedY = 0;  

let snakeBody = [];

let foodX;
let foodY;

let gameOver = false;
let earlyMove = false;
let score = -1; 
window.snakeScore = 0;

function startSnakeGame() {
    snakeX = 175;
    snakeY = 175;
    gameOver = false;
    earlyMove = false;
    score = -1;
    placeFood();
    speedX = 0;
    speedY = 0;
    snakeBody = [];
    window.snakeScore = 0;
}

window.startSnakeGame = startSnakeGame;

function resizeCanvas() {
    const canvas = document.getElementById('board');
    let w = window.innerWidth * 0.95;
    let h = window.innerHeight * 0.5;
    if (window.innerHeight > window.innerWidth) {
        w = Math.min(window.innerWidth * 0.95, 400);
        h = w;
    } else {
        w = Math.min(w, 400);
    }
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
}

function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function setupTouchControls() {
    if (isMobile()) {
        document.getElementById('touch-controls').style.display = 'block';
    }
    document.querySelectorAll('.touch-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const dir = btn.getAttribute('data-dir');
            let key;
            if (dir === 'up') key = 'ArrowUp';
            if (dir === 'down') key = 'ArrowDown';
            if (dir === 'left') key = 'ArrowLeft';
            if (dir === 'right') key = 'ArrowRight';
            const keyEvent = new KeyboardEvent('keydown', { 
                key: key,
                code: key,
                bubbles: true
            });
            document.dispatchEvent(keyEvent);
        });
    });
}

function setupModalLogic() {
    const modal = document.getElementById('snake-modal');
    const playBtn = document.getElementById('play-button');
    const modalTitle = document.getElementById('modal-title');
    const modalContent = document.getElementById('modal-content');
    const modalScore = document.getElementById('modal-score');
    const shareBtns = document.getElementById('share-buttons');

    window.showModal = function(title, content, score) {
        modal.style.display = 'flex';
        modalTitle.textContent = title;
        modalContent.innerHTML = content;
        if (score !== undefined) {
            modalScore.style.display = 'block';
            modalScore.innerHTML = `<h3>Your score: ${score}</h3>`;
            shareBtns.style.display = 'flex';
        } else {
            modalScore.style.display = 'none';
            shareBtns.style.display = 'none';
        }
    };
    window.hideModal = function() {
        modal.style.display = 'none';
    };
    playBtn.onclick = function() {
        window.hideModal();
        window.startSnakeGame && window.startSnakeGame();
    };
    document.getElementById('share-twitter').onclick = function() {
        const score = window.snakeScore || 0;
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`I scored ${score} in Snake! Play now: ${url}`);
        window.open(`https://twitter.com/intent/tweet?text=${text}`,'_blank');
    };
    document.getElementById('share-facebook').onclick = function() {
        const score = window.snakeScore || 0;
        const url = encodeURIComponent(window.location.href);
        const text = encodeURIComponent(`I scored ${score} in Snake! Play now:`);
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${text}`,'_blank');
    };
}

document.addEventListener('DOMContentLoaded', function() {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('orientationchange', resizeCanvas);
    setupTouchControls();
    setupModalLogic();
    board = document.getElementById("board");
    board.height = total_row * blockSize;
    board.width = total_col * blockSize;
    context = board.getContext("2d");
    placeFood();
    document.addEventListener("keydown", changeDirection);
    setInterval(update, 100);
    window.showModal('Welcome to Snake!',
        'Use arrow keys or touch controls to move the snake.<br>Eat the red squares to grow. Don\'t hit the walls or yourself!');
});

function update() {
    if (gameOver) {
        return;
    }
    if (earlyMove){
        earlyMove = false;
        return;
    }
    context.fillStyle = "#000";
    context.fillRect(0, 0, board.width, board.height);

    context.fillStyle = "red";
    context.fillRect(foodX, foodY, blockSize, blockSize);

    if (snakeX == foodX && snakeY == foodY) {
        snakeBody.push([foodX, foodY]);
        placeFood();
    }

    for (let i = snakeBody.length - 1; i > 0; i--) {
        snakeBody[i] = snakeBody[i - 1];
    }
    if (snakeBody.length) {
        snakeBody[0] = [snakeX, snakeY];
    }

    context.fillStyle = "#0f0";
    snakeX += speedX * blockSize;
    snakeY += speedY * blockSize;
    context.fillRect(snakeX, snakeY, blockSize, blockSize);
    for (let i = 0; i < snakeBody.length; i++) {
        context.fillRect(snakeBody[i][0], snakeBody[i][1], blockSize, blockSize);
    }

    // Game over logic
    if (snakeX < 0 || snakeX > (total_col - 1) * blockSize || snakeY < 0 || snakeY > (total_row-1) * blockSize) { 
        gameOver = true;
        window.snakeScore = score;
        window.showModal('Game Over!', 'You crashed!<br>Try again?', score);
        return;
    }
    for (let i = 0; i < snakeBody.length; i++) {
        if (snakeX == snakeBody[i][0] && snakeY == snakeBody[i][1]) { 
            gameOver = true;
            window.snakeScore = score;
            window.showModal('Game Over!', 'You ran into yourself!<br>Try again?', score);
            return;
        }
    }
}

function changeDirection(e) {
    if (gameOver) return;
    if (e.code == "ArrowUp" && speedY != 1) { 
        speedX = 0;
        speedY = -1;
        update();
        earlyMove = true;
    }
    else if (e.code == "ArrowDown" && speedY != -1) {
        speedX = 0;
        speedY = 1;
        update();
        earlyMove = true;
    }
    else if (e.code == "ArrowLeft" && speedX != 1) {
        speedX = -1;
        speedY = 0;
        update();
        earlyMove = true;
    }
    else if (e.code == "ArrowRight" && speedX != -1) { 
        speedX = 1;
        speedY = 0;
        update();
        earlyMove = true;
    }
}

function placeFood() {
    foodX = Math.floor(Math.random() * total_col) * blockSize;     
    foodY = Math.floor(Math.random() * total_row) * blockSize; 
    score += 1; 
    window.snakeScore = score;
}