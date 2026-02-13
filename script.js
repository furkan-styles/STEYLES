// =========================================
// TASK 4.2: NEXUSHOST KURUMSAL SINAV SİSTEMİ (FINAL)
// =========================================

// 1. SORU HAVUZU
const questions = [
    {
        text: "Bir web sayfasının iskeletini oluşturan işaretleme dili hangisidir?",
        options: ["Python", "HTML", "CSS", "JavaScript"],
        answer: "HTML"
    },
    {
        text: "NexusHost'un öne çıkan en önemli özelliği nedir?",
        options: ["Yavaş olması", "Sadece mobilde çalışması", "Işık hızında performans", "Pahalı olması"],
        answer: "Işık hızında performans"
    },
    {
        text: "Web sitelerine stil, renk ve düzen vermek için hangi dosya kullanılır?",
        options: ["script.js", "style.css", "index.html", "database.sql"],
        answer: "style.css"
    },
    {
        text: "Aşağıdakilerden hangisi bir web tarayıcısı (Browser) değildir?",
        options: ["Google Chrome", "Mozilla Firefox", "Windows 11", "Opera"],
        answer: "Windows 11"
    },
    {
        text: "NexusHost'un kurumsal renkleri aşağıdakilerden hangisidir?",
        options: ["Pembe & Yeşil", "Siyah & Beyaz", "Lacivert & Turuncu", "Kırmızı & Sarı"],
        answer: "Lacivert & Turuncu"
    },
    {
        text: "Web sitelerinde verilerin güvenli (şifreli) taşınmasını sağlayan protokol hangisidir?",
        options: ["HTTP", "FTP", "HTTPS", "SMTP"],
        answer: "HTTPS"
    },
    {
        text: "Bir web sayfasında '404 Not Found' hatası ne anlama gelir?",
        options: ["Sunucu hatası", "Sayfa bulunamadı", "İnternet yok", "Yetkisiz giriş"],
        answer: "Sayfa bulunamadı"
    },
    {
        text: "Veritabanı sorgulama ve yönetimi için kullanılan standart dil hangisidir?",
        options: ["Java", "HTML", "SQL", "C#"],
        answer: "SQL"
    },
    {
        text: "Mobil uyumlu (Responsive) tasarım yapmak için CSS'te hangi özellik kullanılır?",
        options: ["Media Queries", "Functions", "Variables", "Arrays"],
        answer: "Media Queries"
    },
    {
        text: "Yazılımda 'Bug' kelimesi ne anlama gelir?",
        options: ["Yeni özellik", "Hızlı kod", "Yazılım hatası / Böcek", "Güvenlik duvarı"],
        answer: "Yazılım hatası / Böcek"
    }
];

// 2. HTML ELEMANLARINI SEÇME
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const finalScore = document.getElementById('final-score');
const progressBar = document.getElementById('progress-bar');
const resultMessage = document.getElementById('result-message');

// Değişkenler
let currentQuestionIndex = 0;
let score = 0;

// 3. FONKSİYONLAR

function startQuiz() {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    let question = questions[currentQuestionIndex];
    
    // Soru Metnini Yaz
    questionText.textContent = question.text;

    // Başlığı Güncelle (Soru 1 / 10)
    // HTML'de ID aramadan direkt h2 etiketini buluyoruz (Hata riskini kaldırır)
    const baslik = quizScreen.querySelector('h2');
    if(baslik) {
        baslik.textContent = `Soru ${currentQuestionIndex + 1} / ${questions.length}`;
    }

    // İlerleme Çubuğunu Güncelle
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    if(progressBar) {
        progressBar.style.width = `${progressPercent}%`;
    }
    
    // Eski şıkları temizle
    optionsContainer.innerHTML = '';
    
    // Yeni şıkları oluştur
    question.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('btn'); // CSS'teki butona benzesin
        
        // Tıklama Olayı
        button.addEventListener('click', () => selectOption(option));
        optionsContainer.appendChild(button);
    });
}

function selectOption(selectedOption) {
    let question = questions[currentQuestionIndex];
    
    // Puanlama (Her soru 10 puan)
    if (selectedOption === question.answer) {
        score += 10;
    }

    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    
    finalScore.textContent = `${score} Puan`;
    
    // Mesaj Kontrolü
    if (score >= 70) {
        resultMessage.textContent = "Tebrikler! Mülakat aşamasına geçmeye hak kazandınız. 🚀";
        resultMessage.style.color = "#27ae60"; // Yeşil
    } else {
        resultMessage.textContent = "Üzgünüz, yeterli puanı sağlayamadınız.";
        resultMessage.style.color = "#c0392b"; // Kırmızı
    }
}

// Olay Dinleyicisi
if(startBtn) {
    startBtn.addEventListener('click', startQuiz);
}