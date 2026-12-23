const WHATSAPP_NUMBER = "213673055824";
const PAGE_SIZE = 12;

const I18N = {
  ar: {
    dir: "rtl",
    brandName: "ELHADJ AUTO 13",
    brandSub: "الرمشي - تلمسان | استيراد السيارات الصينية",
    navCatalog: "الكتالوج", navAI: "المستشار الذكي", navLoyal: "المتابع الوفي",
    heroPill: "أقل من 3 سنوات • مطابقة لمعايير الاستيراد",
    heroTitle: "+1000 سيارة صينية حديثة بين يديك",
    heroDesc: "تصفح الفئات التجارية، السياحية، والرياضية مع معاينة تحريكية للألوان الحقيقية، واستشر الذكاء الاصطناعي لاختيار سيارتك ثم اطلب السعر والتوفر فوراً عبر واتساب.",
    ctaCatalog: "تصفح السيارات", ctaAI: "اسأل الذكاء الاصطناعي",
    statModels: "موديل متاح", statYears: "سنوات الصنع", statCats: "فئات رئيسية",
    fbNote: "ملاحظة: معاينة تحريكية للألوان والصور قابلة للربط المباشر بصور منشورات صفحة فيسبوك الخاصة بالمعرض.",
    aiTitle: "المستشار الذكي لاختيار السيارة (AI)",
    aiDesc: "حدد الفئة ونوع المحرك ليقترح النظام أفضل 3 سيارات مطابقة.",
    aiBtn: "اقترح سيارتي",
    catalogTitle: "كتالوج السيارات الصينية",
    catAll: "كل الفئات", catTouring: "سياحي / عائلي", catCommercial: "تجاري / نفعي", catSports: "رياضي",
    yearAll: "كل السنوات", prev: "السابق", next: "التالي",
    loyalPill: "سحوبات وهدايا المتابع الوفي",
    loyalTitle: "تابع صفحاتنا واحصل على هدية خاصة سرية",
    loyalDesc: "اشترك في صفحاتنا على TikTok و Instagram و Facebook ثم أكد متابعتك لتفعيل رمز السحب والهدية الخاصة (تفاصيل الهدية سرية).",
    loyalBtn: "تفعيل مشاركة المتابع الوفي",
    waPrice: "اطلب السعر والتوفر عبر واتساب",
    footerCopy: "جميع الحقوق محفوظة © 2026"
  },
  fr: {
    dir: "ltr",
    brandName: "ELHADJ AUTO 13",
    brandSub: "Remchi - Tlemcen | Import Auto Chinoise",
    navCatalog: "Catalogue", navAI: "Conseiller IA", navLoyal: "Fan Fidèle",
    heroPill: "Moins de 3 ans • Critères d'importation",
    heroTitle: "+1000 Véhicules Chinois Récents",
    heroDesc: "Explorez utilitaires, familiales et sportives avec aperçu animé des couleurs, recommandation IA et demande de prix directe sur WhatsApp.",
    ctaCatalog: "Voir le catalogue", ctaAI: "Demander à l'IA",
    statModels: "Modèles", statYears: "Millésimes", statCats: "Catégories",
    fbNote: "Aperçu animé des couleurs prêt pour liaison directe avec les photos Facebook du showroom.",
    aiTitle: "Conseiller Intelligent (IA)",
    aiDesc: "Choisissez la catégorie et la motorisation pour obtenir 3 recommandations.",
    aiBtn: "Recommander",
    catalogTitle: "Catalogue Auto Chinoise",
    catAll: "Toutes catégories", catTouring: "Tourisme / Familial", catCommercial: "Utilitaire", catSports: "Sportif",
    yearAll: "Toutes années", prev: "Précédent", next: "Suivant",
    loyalPill: "Tirages & Cadeau Mystère",
    loyalTitle: "Suivez nos pages pour un cadeau exclusif secret",
    loyalDesc: "Suivez TikTok, Instagram et Facebook puis validez pour obtenir votre code de participation.",
    loyalBtn: "Activer Fan Fidèle",
    waPrice: "Demander prix & dispo WhatsApp",
    footerCopy: "Tous droits réservés © 2026"
  },
  en: {
    dir: "ltr",
    brandName: "ELHADJ AUTO 13",
    brandSub: "Remchi - Tlemcen | Chinese Auto Import",
    navCatalog: "Catalog", navAI: "AI Advisor", navLoyal: "Loyal Fan",
    heroPill: "Under 3 years old • Import ready",
    heroTitle: "1,000+ Modern Chinese Vehicles",
    heroDesc: "Browse commercial, touring, and sports models with animated color previews, AI matching, and instant WhatsApp price & availability requests.",
    ctaCatalog: "Browse Catalog", ctaAI: "Ask AI Advisor",
    statModels: "Models", statYears: "Model Years", statCats: "Categories",
    fbNote: "Animated color preview ready to sync with showroom Facebook post photos.",
    aiTitle: "Smart Vehicle Advisor (AI)",
    aiDesc: "Select category and powertrain to get top 3 tailored picks.",
    aiBtn: "Recommend Car",
    catalogTitle: "Chinese Vehicle Catalog",
    catAll: "All Categories", catTouring: "Touring / Family", catCommercial: "Commercial", catSports: "Sports",
    yearAll: "All Years", prev: "Prev", next: "Next",
    loyalPill: "Loyal Fan Giveaways",
    loyalTitle: "Follow our pages for a secret special gift",
    loyalDesc: "Follow TikTok, Instagram, and Facebook then confirm to unlock your loyalty raffle code.",
    loyalBtn: "Activate Loyal Fan",
    waPrice: "Request Price & Stock on WhatsApp",
    footerCopy: "All rights reserved © 2026"
  }
};

let allCars = [];
let filteredCars = [];
let currentPage = 1;
let currentLang = "ar";

function applyLang(lang) {
  currentLang = lang;
  const dict = I18N[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = dict.dir;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  renderCars();
}

function buildWhatsAppUrl(car, colorName) {
  const msg = encodeURIComponent(
    `مرحباً ELHADJ AUTO 13، أود طلب السعر والتوفر للسيارة: ${car.brand_en} ${car.model} (${car.year}) - اللون: ${colorName} - المرجع: ${car.id}`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
}

function createCarCard(car) {
  const card = document.createElement("article");
  card.className = "car-card";
  let selectedColor = car.colors[0];

  const catLabel =
    currentLang === "fr" ? car.category_fr : currentLang === "en" ? car.category_en : car.category_ar;
  const feats =
    currentLang === "fr" ? car.features_fr : currentLang === "en" ? car.features_en : car.features_ar;

  card.innerHTML = `
    <div class="car-stage" style="background: linear-gradient(135deg, ${selectedColor.hex}55, #12151b);">
      <div class="car-silhouette">🚗</div>
      <span class="badge">${car.year} • ${catLabel}</span>
      <span class="badge">${car.engine}</span>
    </div>
    <div class="car-body">
      <div class="car-title">${car.brand_en} ${car.model}</div>
      <div class="car-meta">${car.transmission} • ${car.hp} HP • ${car.fuel} L/100km</div>
      <div class="color-dots"></div>
      <div class="features">${feats.map((f) => `<span>${f}</span>`).join("")}</div>
      <a class="btn btn-wa" target="_blank" rel="noopener" href="${buildWhatsAppUrl(car, selectedColor.name_ar)}">
        ${I18N[currentLang].waPrice}
      </a>
    </div>
  `;

  const dotsContainer = card.querySelector(".color-dots");
  const stage = card.querySelector(".car-stage");
  const waBtn = card.querySelector(".btn-wa");

  car.colors.forEach((c, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `color-dot ${idx === 0 ? "active" : ""}`;
    dot.style.background = c.hex;
    dot.title = currentLang === "fr" ? c.name_fr : currentLang === "en" ? c.name_en : c.name_ar;
    dot.addEventListener("click", () => {
      selectedColor = c;
      dotsContainer.querySelectorAll(".color-dot").forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      stage.style.background = `linear-gradient(135deg, ${c.hex}66, #12151b)`;
      waBtn.href = buildWhatsAppUrl(car, c.name_ar);
    });
    dotsContainer.appendChild(dot);
  });

  return card;
}

function renderCars() {
  const grid = document.getElementById("carsGrid");
  const totalPages = Math.max(1, Math.ceil(filteredCars.length / PAGE_SIZE));
  currentPage = Math.min(currentPage, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const slice = filteredCars.slice(start, start + PAGE_SIZE);

  grid.innerHTML = "";
  slice.forEach((car) => grid.appendChild(createCarCard(car)));
  document.getElementById("pageInfo").textContent = `${currentPage} / ${totalPages}`;
}

function applyFilters() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  const cat = document.getElementById("categoryFilter").value;
  const yr = document.getElementById("yearFilter").value;

  filteredCars = allCars.filter((car) => {
    const matchQ = !q || `${car.brand_en} ${car.brand_ar} ${car.model} ${car.id}`.toLowerCase().includes(q);
    const matchCat = cat === "all" || car.category === cat;
    const matchYr = yr === "all" || String(car.year) === yr;
    return matchQ && matchCat && matchYr;
  });
  currentPage = 1;
  renderCars();
}

function runAIAdvisor() {
  const cat = document.getElementById("aiCategory").value;
  const eng = document.getElementById("aiEngine").value;
  const picks = allCars
    .filter((c) => (cat === "all" || c.category === cat) && (eng === "any" || c.engine.toLowerCase().includes(eng.toLowerCase())))
    .slice(0, 3);

  const container = document.getElementById("aiResults");
  container.innerHTML = "";
  (picks.length ? picks : allCars.slice(0, 3)).forEach((car) => container.appendChild(createCarCard(car)));
}

document.addEventListener("DOMContentLoaded", async () => {
  const res = await fetch("cars.json");
  allCars = await res.json();
  filteredCars = [...allCars];
  document.getElementById("totalCarsCount").textContent = String(allCars.length);
  renderCars();

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
  document.getElementById("searchInput").addEventListener("input", applyFilters);
  document.getElementById("categoryFilter").addEventListener("change", applyFilters);
  document.getElementById("yearFilter").addEventListener("change", applyFilters);
  document.getElementById("prevPage").addEventListener("click", () => {
    if (currentPage > 1) { currentPage--; renderCars(); }
  });
  document.getElementById("nextPage").addEventListener("click", () => {
    const totalPages = Math.ceil(filteredCars.length / PAGE_SIZE);
    if (currentPage < totalPages) { currentPage++; renderCars(); }
  });
  document.getElementById("aiRecommendBtn").addEventListener("click", runAIAdvisor);

  document.getElementById("loyalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const handle = document.getElementById("fanHandle").value.trim();
    const code = `EA13-VIP-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById("loyalResult").textContent =
      `تم التفعيل لـ ${handle} • رمز السحب: ${code} (الهدية مفاجأة عند التواصل).`;
  });
});
