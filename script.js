const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');

let score = 0;
let timeLeft = 10;
let gameActive = false;
let spawnTimer; 

const animals = [
    { emoji: '🐶', points: 1 },
    { emoji: '🐱', points: 1 },
    { emoji: '🦒', points: 1 },
    { emoji: '🦁', points: 1 },
    { emoji: '🐯', points: 10 } // 호랑이 보너스!
];

function startGame() {
    // 초기화
    score = 0;
    timeLeft = 10;
    gameActive = true;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    startBtn.style.visibility = 'hidden'; // 게임 중 버튼 숨김

    // 1초마다 시간 감소
    const countdown = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(countdown);
            endGame();
        }
    }, 1000);

    createAnimal();
}

function createAnimal() {
    if (!gameActive) return;

    // 기존 동물 삭제
    gameArea.innerHTML = '';

    // 랜덤 동물 선택
    const randomAnimal = animals[Math.floor(Math.random() * animals.length)];
    
    const animalEl = document.createElement('div');
    animalEl.className = 'target';
    animalEl.textContent = randomAnimal.emoji;

    // 랜덤 위치 계산 (박스 안쪽)
    const x = Math.random() * (gameArea.clientWidth - 80);
    const y = Math.random() * (gameArea.clientHeight - 80);
    
    animalEl.style.left = `${x}px`;
    animalEl.style.top = `${y}px`;

    // 클릭 이벤트
    animalEl.onclick = (e) => {
        score += randomAnimal.points;
        scoreDisplay.textContent = score;

        if (randomAnimal.emoji === '🐯') {
            showBonusText(e.clientX, e.clientY);
        }

        clearTimeout(spawnTimer); // 기존 타이머 취소하고
        createAnimal(); // 즉시 새로 생성
    };

    gameArea.appendChild(animalEl);

    // 0.5초마다 자동으로 위치 변경
    spawnTimer = setTimeout(() => {
        if (gameActive) createAnimal();
    }, 500); 
}

function showBonusText(x, y) {
    const bonus = document.createElement('div');
    bonus.className = 'bonus-popup';
    bonus.textContent = '+10';
    
    // 클릭한 위치에 팝업 노출
    const rect = gameArea.getBoundingClientRect();
    bonus.style.left = `${x - rect.left}px`;
    bonus.style.top = `${y - rect.top}px`;
    
    gameArea.appendChild(bonus);
    setTimeout(() => bonus.remove(), 600);
}

function endGame() {
    gameActive = false;
    clearTimeout(spawnTimer);
    gameArea.innerHTML = '';
    startBtn.style.visibility = 'visible';
    alert(`시간 종료! 당신의 점수는 ${score}점입니다!`);
}

startBtn.addEventListener('click', startGame);