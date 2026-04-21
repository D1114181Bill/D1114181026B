const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('score');

canvas.width = 400;
canvas.height = 600;

let score = 0;
let player = { x: 180, y: 530, width: 40, height: 40, speed: 5 };
let bullets = [];
let enemies = [];

// 監聽鍵盤
let keys = {};
window.addEventListener('keydown', e => keys[e.code] = true);
window.addEventListener('keyup', e => keys[e.code] = false);

function spawnEnemy() {
    if (Math.random() < 0.02) {
        enemies.push({ x: Math.random() * (canvas.width - 30), y: -30, width: 30, height: 30, speed: 2 });
    }
}

function update() {
    // 玩家移動
    if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
    if (keys['ArrowRight'] && player.x < canvas.width - player.width) player.x += player.speed;
    if (keys['Space']) {
        if (bullets.length === 0 || bullets[bullets.length - 1].y < player.y - 20) {
            bullets.push({ x: player.x + player.width / 2 - 2, y: player.y, width: 4, height: 10 });
        }
    }

    // 子彈邏輯
    bullets.forEach((b, i) => {
        b.y -= 7;
        if (b.y < 0) bullets.splice(i, 1);
    });

    // 敵人邏輯
    enemies.forEach((en, i) => {
        en.y += en.speed;
        if (en.y > canvas.height) enemies.splice(i, 1);

        // 碰撞偵測 (子彈與敵人)
        bullets.forEach((b, bi) => {
            if (b.x < en.x + en.width && b.x + b.width > en.x && b.y < en.y + en.height && b.y + b.height > en.y) {
                enemies.splice(i, 1);
                bullets.splice(bi, 1);
                score += 10;
                scoreElement.innerText = score;
            }
        });
    });

    spawnEnemy();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 畫玩家
    ctx.fillStyle = '#00f';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // 畫子彈
    ctx.fillStyle = '#ff0';
    bullets.forEach(b => ctx.fillRect(b.x, b.y, b.width, b.height));

    // 畫敵人
    ctx.fillStyle = '#f00';
    enemies.forEach(en => ctx.fillRect(en.x, en.y, en.width, en.height));

    requestAnimationFrame(() => {
        update();
        draw();
    });
}

draw();