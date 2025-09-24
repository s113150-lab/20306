  1 const gameContainer = document.querySelector('.memory-game');
     2 const winMessage = document.getElementById('win-message');
     3
     4 // 準備 8 對不同的圖案
     5 const emojis = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];
     6 const cardEmojis = [...emojis, ...emojis]; // 將圖案陣列複製一份，組成 16 個元素的陣列
     7
     8 let hasFlippedCard = false;
     9 let lockBoard = false; // 鎖定遊戲面板，防止在比較時翻開其他卡片
    10 let firstCard, secondCard;
    11 let matchedPairs = 0;
    12
    13 // 洗牌函式 (Fisher-Yates Shuffle)
    14 function shuffle(array) {
    15   for (let i = array.length - 1; i > 0; i--) {
    16     const j = Math.floor(Math.random() * (i + 1));
    17     [array[i], array[j]] = [array[j], array[i]];
    18   }
    19 }
    20
    21 // 建立遊戲面板函式
    22 function createBoard() {
    23   shuffle(cardEmojis); // 開局先洗牌
    24
    25   cardEmojis.forEach(emoji => {
    26     const card = document.createElement('div');
    27     card.classList.add('memory-card');
    28     card.dataset.emoji = emoji; // 將圖案存在 data-* 屬性中
    29
    30     card.innerHTML = `
    31       <div class="front-face">${emoji}</div>
    32       <div class="back-face"></div>
    33     `;
    34
    35     card.addEventListener('click', flipCard);
    36     gameContainer.appendChild(card);
    37   });
    38 }
    39
    40 // 翻牌函式
    41 function flipCard() {
    42   if (lockBoard) return; // 如果面板被鎖定，則不執行任何操作
    43   if (this === firstCard) return; // 防止雙擊同一張卡片
    44
    45   this.classList.add('flip');
    46
    47   if (!hasFlippedCard) {
    48     // 第一次翻牌
    49     hasFlippedCard = true;
    50     firstCard = this;
    51     return;
    52   }
    53
    54   // 第二次翻牌
    55   secondCard = this;
    56   checkForMatch();
    57 }
    58
    59 // 檢查是否配對函式
    60 function checkForMatch() {
    61   let isMatch = firstCard.dataset.emoji === secondCard.dataset.emoji;
    62
    63   isMatch ? disableCards() : unflipCards();
    64 }
    65
    66 // 配對成功，禁用卡片
    67 function disableCards() {
    68   firstCard.removeEventListener('click', flipCard);
    69   secondCard.removeEventListener('click', flipCard);
    70
    71   matchedPairs++;
    72   // 檢查是否所有配對都已找到
    73   if (matchedPairs === emojis.length) {
    74     setTimeout(() => {
    75         winMessage.classList.remove('hidden'); // 顯示勝利訊息
    76     }, 500);
    77   }
    78
    79   resetBoard();
    80 }
    81
    82 // 配對失敗，將卡片翻回去
    83 function unflipCards() {
    84   lockBoard = true; // 鎖定面板
    85
    86   setTimeout(() => {
    87     firstCard.classList.remove('flip');
    88     secondCard.classList.remove('flip');
    89
    90     resetBoard(); // 翻回去之後再解鎖
    91   }, 1200);
    92 }
    93
    94 // 重設遊戲變數
    95 function resetBoard() {
    96   [hasFlippedCard, lockBoard] = [false, false];
    97   [firstCard, secondCard] = [null, null];
    98 }
    99
   100 // --- 遊戲開始 ---
   101 createBoard();