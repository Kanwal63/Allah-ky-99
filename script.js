// اللہ کے 99 نام
const allahNames = [
  "الرحمن","الرحيم","الملك","القدوس","السلام","المؤمن",
  "المهيمن","العزيز","الجبار","المتكبر","الخالق","البارئ",
  "المصور","الغفار","القهار","الوهاب","الرزاق","الفتاح",
  "العليم","القابض","الباسط","الخافض","الرافع","المعز",
  "المذل","السميع","البصير","الحكم","العدل","اللطيف",
  "الخبير","الحليم","العظيم","الغفور","الشكور","العلي",
  "الكبير","الحفيظ","المقيت","الحسيب","الجليل","الكريم",
  "الرقيب","المجيب","الواسع","الحكيم","الودود","المجيد",
  "الباعث","الشهيد","الحق","الوكيل","القوي","المتين",
  "الولي","الحميد","المحصي","المبدئ","المعيد","المحيي",
  "المميت","الحي","القيوم","الواجد","الماجد","الواحد",
  "الصمد","القادر","المقتدر","المقدم","المؤخر","الأول",
  "الآخر","الظاهر","الباطن","الوالي","المتعالي","البر",
  "التواب","المنتقم","العفو","الرؤوف","مالك الملك","ذو الجلال والاكرام",
  "المقسط","الجامع","الغني","المغني","المانع","الضار",
  "النافع","النور","الهادي","البديع","الباقي","الوارث",
  "الرشيد","الصبور"
];

let targetWord = "";
const wordsContainer = document.getElementById("words-container");
const targetBox = document.getElementById("target-word");
const resultBox = document.getElementById("result");
const nextBtn = document.getElementById("next-btn");
const playAudioBtn = document.getElementById("play-audio");

// 🔊 عربی آواز (Text-to-Speech)
function speakArabic(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = "ar-SA"; // عربی لہجہ
  window.speechSynthesis.speak(msg);
}

// نیا سوال لوڈ کرنا
function loadNewWord() {
  resultBox.textContent = "";
  wordsContainer.innerHTML = "";

  // Random لفظ
  targetWord = allahNames[Math.floor(Math.random() * allahNames.length)];
  targetBox.textContent = targetWord;

  // Random Options
  let options = [targetWord];
  while (options.length < 6) {
    let randomName = allahNames[Math.floor(Math.random() * allahNames.length)];
    if (!options.includes(randomName)) {
      options.push(randomName);
    }
  }

  options.sort(() => Math.random() - 0.5);

  options.forEach(word => {
    const btn = document.createElement("button");
    btn.classList.add("word-btn");
    btn.textContent = word;
    btn.addEventListener("click", () => checkAnswer(word));
    wordsContainer.appendChild(btn);
  });

  // Random رنگ
  const colors = ["#222", "#004d40", "#3e2723", "#1a237e", "#311b92"];
  document.querySelector(".target-box").style.background =
    colors[Math.floor(Math.random() * colors.length)];
}

// جواب چیک کریں
function checkAnswer(selected) {
  if (selected === targetWord) {
    resultBox.textContent = "✅ درست جواب!";
    resultBox.style.color = "lightgreen";
  } else {
    resultBox.textContent = "❌ غلط، دوبارہ کوشش کریں۔";
    resultBox.style.color = "red";
  }
}

// 🎵 Speaker پر کلک
playAudioBtn.addEventListener("click", () => {
  speakArabic(targetWord);
});

// اگلا سوال
nextBtn.addEventListener("click", loadNewWord);

// Start
loadNewWord();
