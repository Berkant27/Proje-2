// GÜNLÜK YORUMLAR
const yorumlar = {
  "Koç": "Enerjin yüksek. Cesur adımlar başarı getiriyor.",
  "Boğa": "Sabit duruşun bugün avantaj. Maddi fırsatlar görünüyor.",
  "İkizler": "Zihnin hızlı çalışıyor. Yeni bir haber keyfini değiştirebilir.",
  "Yengeç": "Duyguların hassas fakat sezgilerin güçte.",
  "Aslan": "Işık saçıyorsun. Kendine güvenin kapı açacak.",
  "Başak": "Analiz gücün zirvede. Planlı davranman fayda sağlayacak.",
  "Terazi": "Denge ihtiyacın artıyor. Sosyal ilişkiler güç kazanıyor.",
  "Akrep": "Derin düşünceler netleşiyor. Güç sende.",
  "Yay": "Özgürlük isteğin artıyor. Küçük bir yolculuk iyi gelir.",
  "Oğlak": "Ciddiyetin işe yarıyor. Kararlı duruşun takdir görecek.",
  "Kova": "Yeni fikir enerjin yüksek. Beklenmedik bir ilham geliyor.",
  "Balık": "Sezgilerin rehberlik ediyor. Sanatsal yaratıcılık artıyor."
};

// UYUM PUANLARI (gerçekçi element bazlı sistem)
const elements = {
  "Koç": "Ateş", "Aslan": "Ateş", "Yay": "Ateş",
  "Boğa": "Toprak", "Başak": "Toprak", "Oğlak": "Toprak",
  "İkizler": "Hava", "Terazi": "Hava", "Kova": "Hava",
  "Yengeç": "Su", "Akrep": "Su", "Balık": "Su"
};

const elementUyum = {
  "Ateş": { "Ateş": 90, "Hava": 85, "Toprak": 60, "Su": 40 },
  "Hava": { "Hava": 90, "Ateş": 85, "Su": 55, "Toprak": 50 },
  "Toprak": { "Toprak": 90, "Su": 80, "Ateş": 55, "Hava": 50 },
  "Su": { "Su": 90, "Toprak": 80, "Ateş": 40, "Hava": 55 }
};

// GÜNLÜK YORUM
document.getElementById("show").onclick = () => {
  const secim = document.getElementById("sign").value;
  document.getElementById("output").textContent = yorumlar[secim];
};

// UYUM HESABI
document.getElementById("calc").onclick = () => {
  const a = document.getElementById("s1").value;
  const b = document.getElementById("s2").value;

  const ea = elements[a];
  const eb = elements[b];

  const uyum = elementUyum[ea][eb];

  document.getElementById("compat").textContent =
    `${a} & ${b} uyum oranı: %${uyum}`;

  document.getElementById("bar").style.width = uyum + "%";
};
