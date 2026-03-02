// 1. 擴充後的資料庫：包含語錄 (Quotes)
const i18n = {
    "zh-TW": {
        hello: "你好，世界",
        subtitle: "願世間所有的美好，都與你環環相扣。",
        placeholder: "你的名字是？",
        btn: "傳遞心意",
        time: { morning: "早安", afternoon: "午安", evening: "晚安" },
        resultPattern: "{time}，親愛的 {name}。",
        // 浪漫語錄庫
        quotes: [
            "你的微笑，是我眼中最美的風景。",
            "斯人若彩虹，遇上方知有。",
            "想把夏天的風和冬天的雪，都寄給你。",
            "遇見你是所有故事的開始。",
            "宇宙山河浪漫，生活點滴溫暖，都值得我前進。"
        ]
    },
    "en": {
        hello: "Hello World",
        subtitle: "May you be treated gently by the world.",
        placeholder: "Your Name?",
        btn: "Send Love",
        time: { morning: "Good Morning", afternoon: "Good Afternoon", evening: "Good Evening" },
        resultPattern: "{time}, my dear {name}.",
        quotes: [
            "You are my favorite notification.",
            "Every love story is beautiful, but ours is my favorite.",
            "I look at you and see the rest of my life in front of me.",
            "You make my heart smile.",
            "To the world you may be one person, but to one person you are the world."
        ]
    },
    "ja": {
        hello: "こんにちは、世界",
        subtitle: "あなたの日々が愛で満たされますように。",
        placeholder: "お名前は？",
        btn: "想いを送る",
        time: { morning: "おはよう", afternoon: "こんにちは", evening: "こんばんは" },
        resultPattern: "{time}、愛しい {name}さん。",
        quotes: [
            "あなたがいるだけで、世界は輝く。",
            "愛とは、お互いを見つめ合うことではなく、共に同じ方向を見つめること。",
            "月が綺麗ですね。", 
            "一期一会を大切に。",
            "あなたの笑顔が私の幸せです。"
        ]
    },
    "fr": {
        hello: "Bonjour le monde",
        subtitle: "Que la douceur soit avec vous.",
        placeholder: "Votre nom ?",
        btn: "Envoyer l'amour",
        time: { morning: "Bonjour", afternoon: "Bon après-midi", evening: "Bonsoir" },
        resultPattern: "{time}, mon cher {name}.",
        quotes: [
            "La vie est une fleur dont l'amour est le miel.",
            "Il n'y a qu'un bonheur dans la vie, c'est d'aimer et d'être aimé.",
            "Tu es le soleil de ma vie.",
            "Mon cœur est à toi.",
            "Aimer, c'est savoir dire je t'aime sans parler."
        ]
    }
};

// 元素選取
const langSelector = document.getElementById('language-selector');
const titleEl = document.getElementById('main-title');
const subTitleEl = document.getElementById('sub-title');
const inputEl = document.getElementById('name-input');
const btnEl = document.getElementById('say-hello-btn');
const resultArea = document.getElementById('result-area');
const messageEl = document.getElementById('dynamic-message');
const quoteEl = document.getElementById('romantic-quote');
const musicBtn = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
const clickSound = document.getElementById('click-sound');

let currentLang = 'zh-TW';
let isMusicPlaying = false;

// UI 更新邏輯
function updateUI(lang) {
    currentLang = lang;
    const data = i18n[lang];
    
    // 簡單的淡入淡出
    document.querySelector('.content').style.opacity = 0;
    setTimeout(() => {
        titleEl.textContent = data.hello;
        subTitleEl.textContent = data.subtitle;
        inputEl.placeholder = data.placeholder;
        btnEl.textContent = data.btn;
        document.querySelector('.content').style.opacity = 1;
    }, 300);
}

// 隨機獲取語錄
function getRandomQuote(lang) {
    const quotes = i18n[lang].quotes;
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex];
}

// 音樂控制
musicBtn.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicBtn.textContent = '🎵';
    } else {
        // 設定較小音量，避免嚇到使用者
        bgMusic.volume = 0.3; 
        bgMusic.play().catch(e => console.log("瀏覽器阻擋自動播放，需互動", e));
        musicBtn.classList.add('playing');
        musicBtn.textContent = '⏸';
    }
    isMusicPlaying = !isMusicPlaying;
});

// 主要互動邏輯
btnEl.addEventListener('click', () => {
    // 1. 播放點擊音效
    clickSound.currentTime = 0;
    clickSound.volume = 0.5;
    clickSound.play();

    const name = inputEl.value.trim() || (currentLang === 'en' ? 'Stranger' : '旅人');
    const data = i18n[currentLang];
    
    // 獲取時間問候
    const hour = new Date().getHours();
    let timeGreeting = hour < 12 ? data.time.morning : (hour < 18 ? data.time.afternoon : data.time.evening);

    // 2. 準備文字
    const mainMsg = data.resultPattern.replace('{time}', timeGreeting).replace('{name}', name);
    const romanticMsg = getRandomQuote(currentLang);

    // 3. 顯示結果區
    resultArea.classList.remove('hidden');
    
    // 4. 打字機效果 - 第一行
    messageEl.textContent = '';
    quoteEl.textContent = '';
    quoteEl.style.opacity = 0;

    let i = 0;
    function typeMain() {
        if (i < mainMsg.length) {
            messageEl.textContent += mainMsg.charAt(i);
            i++;
            setTimeout(typeMain, 50);
        } else {
            // 第一行打完後，淡入顯示浪漫語錄
            quoteEl.textContent = romanticMsg;
            quoteEl.style.opacity = 1; 
        }
    }
    typeMain();
});

langSelector.addEventListener('change', (e) => {
    updateUI(e.target.value);
    resultArea.classList.add('hidden');
});

// 初始化
updateUI(currentLang);