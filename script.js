/* ================================================================
   📦 占卜結果資料區 — 方便日後統一修改
   ================================================================
   每筆資料物件格式：
   {
     name:    結果名稱（運勢類型）,
     emoji:   代表 Emoji,
     desc:    簡短結果說明,
     work:    工作運分析,
     study:   學業運分析,
     love:    愛情運分析,
     money:   金錢運分析,
     closing: 一句有趣或鼓勵性的結語
   }
   ================================================================ */

const fortunes = [
  {
    name: "大吉",
    emoji: "🌟",
    desc: "萬事如意，福星高照！今天的你簡直是被幸運女神環抱！",
    work: "工作上靈感源源不絕，提出的方案容易被採納，有望獲得上級讚賞。",
    study: "讀書效率超高，複雜概念一點就通，是衝刺學業的好時機。",
    love: "魅力大爆發！單身者可能會有怦然心動的邂逅，有伴侶者甜蜜加倍。",
    money: "財運旺盛，可能會有意外收入或好消息。理財決策清醒精準。",
    closing: "今天就是你的主場，放膽去做任何想做的事吧！"
  },
  {
    name: "中吉",
    emoji: "☀️",
    desc: "運勢穩步上升，付出的努力即將開花結果。",
    work: "工作進展順利，合作關係融洽。適合推進重要項目。",
    study: "學習狀態不錯，專注力比平常好。適合深入研究較難的主題。",
    love: "感情運平順而溫暖，小小的貼心舉動能帶來大大的幸福。",
    money: "收支平衡，有小額進帳的可能。是規劃預算的好日子。",
    closing: "穩穩地走，好運正在路上向你靠近 ☀️"
  },
  {
    name: "小吉",
    emoji: "🌈",
    desc: "生活中會有小確幸降臨，留心身邊的美好。",
    work: "日常工作雖然平凡，但某個小環節可能帶來驚喜。",
    study: "上課或閱讀時靈光一閃，能發現以前忽略的重點。",
    love: "與喜歡的人多聊幾句，可能會發現彼此的新共通點。",
    money: "可能會在意想不到的地方省下一筆錢，或撿到小便宜。",
    closing: "幸福就藏在日常的小事裡，別忘了微笑 🌈"
  },
  {
    name: "吉",
    emoji: "🍀",
    desc: "平穩安順的一天，適合按部就班地前進。",
    work: "沒有大波大浪，正適合把手上的事務整理清楚。",
    study: "基礎功紮實很重要，今天適合複習和鞏固已學知識。",
    love: "平淡中的陪伴就是最好的浪漫，真心相待即可。",
    money: "財務狀況穩定，不宜做太大風險的投資。",
    closing: "踏實過好每一天，就是最大的幸運 🍀"
  },
  {
    name: "末吉",
    emoji: "🌤️",
    desc: "運勢稍有起伏，但整體仍是往好的方向發展。",
    work: "可能遇到小小的阻礙，但只要保持冷靜就能順利解決。",
    study: "學習時可能會分心，試著用番茄鐘法保持專注。",
    love: "感情上要多傾聽對方的想法，避免因小事產生誤會。",
    money: "有些計畫外的小支出，但不影響整體財務。",
    closing: "雲後面永遠是太陽，保持正面心態就對了 🌤️"
  },
  {
    name: "半吉半凶",
    emoji: "⚖️",
    desc: "今天是個需要做選擇的日子，好壞參半。",
    work: "可能面臨一個重要決策，謹慎思考後再行動會比較好。",
    study: "有些科目順利、有些卡關，試著調整學習順序看看。",
    love: "感情上可能有甜蜜也有小摩擦，溝通是解決一切的關鍵。",
    money: "有進有出，記得記帳才能掌握全局。",
    closing: "人生就像天秤，學會平衡才能走得穩 ⚖️"
  },
  {
    name: "小凶",
    emoji: "🌧️",
    desc: "今天可能有些小插曲，但別擔心，一切都會過去的。",
    work: "工作中可能有小差錯，交出去的東西記得再檢查一遍。",
    study: "注意力不太集中，可以試著換個環境或休息一下。",
    love: "跟在乎的人說話時，語氣輕柔一點，避免無心傷人。",
    money: "小心衝動消費！想買東西之前先等 24 小時看看。",
    closing: "即使下小雨，也別忘了你口袋裡有傘 🌂"
  },
  {
    name: "凶",
    emoji: "🌊",
    desc: "今天挑戰較多，但每一個挑戰都是讓你更強的機會。",
    work: "工作壓力較大，記得適時尋求同事或主管的幫助。",
    study: "學習上可能遭遇瓶頸，不妨換個方向突破。",
    love: "感情上需要更多耐心，別把壞情緒帶給另一半。",
    money: "財務方面要特別小心，今天不適合大額支出。",
    closing: "大浪來了怎麼辦？學會衝浪就好啦 🏄"
  },
  {
    name: "大凶",
    emoji: "🌑",
    desc: "今天運勢低迷，但黎明前的黑暗最深，好運馬上要來了！",
    work: "工作上可能會遇到意想不到的狀況，深呼吸，穩住陣腳。",
    study: "怎麼讀都讀不進去？沒關係，休息也是學習的一部分。",
    love: "獨處也是一種修煉，好好愛自己，好運自然來。",
    money: "今天最好看緊錢包，能省則省。",
    closing: "最暗的夜，才看得到最亮的星 ✨ 撐過去就是你的！"
  },
  {
    name: "超級幸運",
    emoji: "🦄",
    desc: "恭喜你！抽到隱藏版籤王！今天的你自帶金光！",
    work: "職場上你就是MVP！重要任務交給你準沒錯。",
    study: "學霸模式全開，考試、報告、作業一次全搞定。",
    love: "你身上散發著致命吸引力，走到哪都是焦點。",
    money: "財神爺特別眷顧你！可以考慮買張彩券試試手氣。",
    closing: "一整條蛋黃鍋貼都給你！今天你就是最幸運的人 🎉"
  },
  {
    name: "佛系吉",
    emoji: "🧘",
    desc: "一切隨緣，順其自然就好。",
    work: "不強求、不焦慮，該來的任務自然會做完。",
    study: "不刻意趕進度，用自己的節奏學習反而更有效率。",
    love: "緣份天註定，放輕鬆反而更容易遇到對的人。",
    money: "不貪心就不會虧，簡單生活反而最富足。",
    closing: "佛系一點，世界都會對你溫柔 🧘"
  },
  {
    name: "驚喜運",
    emoji: "🎁",
    desc: "今天會有意想不到的驚喜！期待一下吧！",
    work: "可能會接到一個有趣的新專案，或收到正面回饋。",
    study: "也許會在書裡或課堂上得到令你興奮的新靈感。",
    love: "有人可能會給你一個甜甜的驚喜，注意身邊的訊號。",
    money: "有機會獲得意外之財，不過別因此而亂花喔。",
    closing: "人生最美的風景，往往在意料之外 🎁"
  }
];

/* ================================================================
   🎨 Canvas 星空背景
   ================================================================ */
function initStarfield() {
  const canvas = document.getElementById('starCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let stars = [];
  const STAR_COUNT = 80;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random(),
        dAlpha: (Math.random() * 0.015) + 0.003,
        growing: Math.random() > 0.5
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      // Twinkle
      if (s.growing) {
        s.alpha += s.dAlpha;
        if (s.alpha >= 1) { s.alpha = 1; s.growing = false; }
      } else {
        s.alpha -= s.dAlpha;
        if (s.alpha <= 0.1) { s.alpha = 0.1; s.growing = true; }
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(220, 200, 255, ${s.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createStars();
  });
}

/* ================================================================
   🎯 主程式邏輯
   ================================================================ */
let lastFortuneIndex = -1;

function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('visible'));
  const target = document.getElementById(id);
  if (target) {
    // Force re-trigger animation
    target.style.animation = 'none';
    target.offsetHeight; // reflow
    target.style.animation = '';
    target.classList.add('visible');
  }
}

function getRandomFortune() {
  let index;
  do {
    index = Math.floor(Math.random() * fortunes.length);
  } while (index === lastFortuneIndex && fortunes.length > 1);
  lastFortuneIndex = index;
  return fortunes[index];
}

function displayFortune(fortune) {
  document.getElementById('resultEmoji').textContent   = fortune.emoji;
  document.getElementById('resultName').textContent    = fortune.name;
  document.getElementById('resultDesc').textContent    = fortune.desc;
  document.getElementById('resultWork').textContent    = fortune.work;
  document.getElementById('resultStudy').textContent   = fortune.study;
  document.getElementById('resultLove').textContent    = fortune.love;
  document.getElementById('resultMoney').textContent   = fortune.money;
  document.getElementById('resultClosing').textContent = fortune.closing;
}

function startDivination() {
  showSection('loadingSection');
  // Show loading for 1.8 seconds then reveal result
  setTimeout(() => {
    const fortune = getRandomFortune();
    displayFortune(fortune);
    showSection('resultSection');
  }, 1800);
}

function init() {
  initStarfield();

  document.getElementById('startBtn').addEventListener('click', startDivination);
  document.getElementById('retryBtn').addEventListener('click', startDivination);

  // Clicking the crystal ball also starts divination
  document.getElementById('crystalBall').addEventListener('click', startDivination);
}

document.addEventListener('DOMContentLoaded', init);
