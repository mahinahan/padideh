/* ==========================================================
   شهر گوشت پدیده — اسکریپت پروپوزال
   تنظیمات قابل ویرایش در CONFIG
   ========================================================== */
const CONFIG = {
  producer: { fa: "نوید محمدی‌نوقی", en: "Navid Mohammadinoghi" },
  contact: {
    phone: "",        // مثال: "+989121234567"
    instagram: "",    // مثال: "padideh.meat" (بدون @)
    email: ""
  },
  // مبلغ کل پکیج به تومان و شرایط پرداخت (درصد)
  total: 120000000,
  payment: [70, 30],
  publishStart: "2026-12-22", // تاریخ شروع تقویم انتشار (۱ دی ۱۴۰۵)
  music: { file: "assets/music.mp3", volume: 0.32 } // اگر فایل موسیقی بگذارید، به‌جای موسیقی تولیدی پخش می‌شود
};

/* ---------------- ابزار ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
};
let LANG = store.get("pd-lang") === "en" ? "en" : "fa";
const faDigits = n => String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
const num = n => LANG === "fa" ? faDigits(n) : String(n);
const money = v => v == null ? (LANG === "fa" ? "توافقی" : "On request")
  : (LANG === "fa" ? faDigits(v.toLocaleString("en-US")).replace(/,/g, "٬") + " تومان" : v.toLocaleString("en-US") + " T");
const t = o => o[LANG];

/* ---------------- داده ریلز ---------------- */
const ICONS = {
  knife: "M8 40 L30 18 L40 8 L42 14 L34 24 L12 44 Z M30 18 L34 24",
  scale: "M24 6v36M10 14h28M10 14l-6 14h12zM38 14l-6 14h12zM16 42h16",
  farm: "M6 40V22l18-12 18 12v18zM18 40V28h12v12",
  hand: "M14 42V20a3 3 0 016 0v8V14a3 3 0 016 0v14V16a3 3 0 016 0v14l2-4a3 3 0 015 3l-5 13H14z",
  mic: "M24 6a6 6 0 016 6v10a6 6 0 01-12 0V12a6 6 0 016-6zM12 22a12 12 0 0024 0M24 34v8M16 42h16",
  fire: "M24 44c-9 0-14-7-14-14 0-9 9-11 9-24 7 5 19 12 19 24 0 7-5 14-14 14z",
  seal: "M24 4l5 5 7-1 1 7 5 5-5 5-1 7-7-1-5 5-5-5-7 1-1-7-5-5 5-5 1-7 7 1z M16 24l6 6 10-12",
  map: "M6 12l12-6 12 6 12-6v30l-12 6-12-6-12 6z M18 6v30M30 12v30",
  sun: "M24 14a10 10 0 100 20 10 10 0 000-20zM24 4v5M24 39v5M4 24h5M39 24h5M10 10l4 4M34 34l4 4M10 38l4-4M34 14l4-4",
  people: "M16 20a6 6 0 100-12 6 6 0 000 12zM32 20a6 6 0 100-12 6 6 0 000 12zM4 42c0-8 5-14 12-14s12 6 12 14M24 42c0-8 4-14 10-14s10 6 10 14"
};
const REELS = [
  { icon: "knife", c1: "#e0262f", dur: 45, fa: { t: "برش اول", g: "مانیفست برند", hook: "صفحه سیاه. فقط صدای تیز شدن چاقو… و اولین برش در نور طلایی.", shots: "ماکرو رگه‌های گوشت، اسلوموشن ۱۲۰ فریم، دست استاد قصاب، دود و نور پشت‌زمینه.", end: "لوگوی پدیده + «بهترین کیفیت، کمترین قیمت. تضمینی.»" },
    en: { t: "The First Cut", g: "Brand manifesto", hook: "Black screen. Only the sound of a knife being sharpened… then the first cut in golden light.", shots: "Macro marbling, 120fps slow motion, the master's hands, haze and backlight.", end: "Padideh logo + “Best quality, lowest price. Guaranteed.”" } },
  { icon: "scale", c1: "#d4a84b", dur: 30, fa: { t: "ترازو دروغ نمی‌گوید", g: "اثبات قیمت", hook: "«یک کیلو ران، دقیقاً یک کیلو.» ترازو صفر می‌شود و عدد روی صفحه حک می‌شود.", shots: "نمای بالا از ترازو، گرافیک قیمت سه‌بعدی، مقایسه قیمت پدیده با میانگین بازار.", end: "استیکر «قیمت تضمینی» + آدرس فروشگاه" },
    en: { t: "The Scale Never Lies", g: "Price proof", hook: "“One kilo of leg — exactly one kilo.” The scale zeroes and the number is stamped on screen.", shots: "Top shot of the scale, 3D price graphics, Padideh vs. market average.", end: "“Guaranteed price” sticker + store address" } },
  { icon: "farm", c1: "#ff6a2b", dur: 60, fa: { t: "از دامداری تا ویترین", g: "اصالت و زنجیره تأمین", hook: "سحر، مه روی دامداری… و همان گوشت، ظهر روی ویترین پدیده.", shots: "دامداری طرف قرارداد، کنترل بهداشتی، حمل سرد، چیدمان ویترین؛ بدون نمای آزاردهنده.", end: "«از مبدأ تا سفره شما، بدون واسطه اضافه.»" },
    en: { t: "From Farm to Counter", g: "Origin & supply chain", hook: "Dawn mist over the farm… and by noon the same meat is on Padideh's counter.", shots: "Partner farm, health inspection, cold-chain transport, counter display — nothing graphic.", end: "“From source to your table, no extra middlemen.”" } },
  { icon: "hand", c1: "#e0262f", dur: 30, fa: { t: "استاد", g: "هنر قصابی", hook: "دست‌های استاد پدیده؛ ۳۰ ثانیه برش بی‌نقص روی ریتم موسیقی.", shots: "ریتم تدوین هم‌زمان با ضرب موسیقی، نماهای ماکرو، چهره استاد در نور کنتراست.", end: "نام و سابقه استاد + «کیفیت در دست‌های درست»" },
    en: { t: "The Master", g: "The butcher's craft", hook: "Padideh's master's hands — 30 seconds of flawless cutting, cut to the beat.", shots: "Beat-synced edit, macro shots, the master's face in contrast light.", end: "Master's name & years + “Quality in the right hands”" } },
  { icon: "mic", c1: "#d4a84b", dur: 45, fa: { t: "چالش قیمت", g: "مصاحبه خیابانی کرج", hook: "«به نظرتون این یک کیلو گوشت چنده؟» حدس مردم… و واکنش به قیمت واقعی پدیده.", shots: "میکروفون برندشده، گفت‌وگو در خیابان‌های کرج، واکنش‌های واقعی، گرافیک قیمت.", end: "«حدس زدید؟ حالا خودتان بیایید و ببینید.»" },
    en: { t: "The Price Challenge", g: "Karaj street interviews", hook: "“How much do you think this kilo costs?” People guess… then react to Padideh's real price.", shots: "Branded mic, Karaj streets, genuine reactions, price graphics.", end: "“Guessed? Now come and see for yourself.”" } },
  { icon: "fire", c1: "#ff6a2b", dur: 40, fa: { t: "سفره ایرانی", g: "احساس و اشتها", hook: "جلز و ولز کباب روی آتش، بخار قورمه‌سبزی، و یک خانواده دور سفره.", shots: "فود استایلینگ حرفه‌ای، اسلوموشن آتش و بخار، نور گرم شام، خنده‌های واقعی.", end: "«سفره‌ات را با پدیده کامل کن.»" },
    en: { t: "The Persian Table", g: "Emotion & appetite", hook: "Kabab sizzling over fire, steam from ghormeh sabzi, and a family around the table.", shots: "Professional food styling, slow-mo fire and steam, warm dinner light, real laughter.", end: "“Complete your table with Padideh.”" } },
  { icon: "seal", c1: "#e0262f", dur: 30, fa: { t: "تضمین پدیده", g: "اعتمادسازی", hook: "«اگر راضی نبودید…» مُهر طلایی روی صفحه کوبیده می‌شود.", shots: "موشن‌گرافیک مُهر سه‌بعدی، توضیح ساده شرایط تضمین، چهره مدیر فروشگاه.", end: "شرایط تضمین + «ما پای قولمان هستیم.»" },
    en: { t: "The Padideh Guarantee", g: "Building trust", hook: "“If you're not satisfied…” a gold seal slams onto the screen.", shots: "3D seal motion graphic, guarantee terms in plain words, the store manager on camera.", end: "Guarantee terms + “We stand by our word.”" } },
  { icon: "map", c1: "#d4a84b", dur: 60, fa: { t: "نقشه برش‌ها", g: "آموزشی و ذخیره‌کردنی", hook: "«ران برای کباب، سردست برای خورش؟» نقشه سه‌بعدی برش‌های گوسفند و گوساله.", shots: "موشن‌گرافیک سه‌بعدی، برش واقعی هر قسمت، کاربرد در غذاهای ایرانی، قیمت هر برش.", end: "«ذخیره کن تا دفعه بعد درست بخری.»" },
    en: { t: "The Cuts Map", g: "Educational & saveable", hook: "“Leg for kabab, shoulder for stew?” A 3D map of lamb and veal cuts.", shots: "3D motion graphics, a real cut of each part, uses in Persian dishes, price per cut.", end: "“Save this so you buy right next time.”" } },
  { icon: "sun", c1: "#ff6a2b", dur: 45, fa: { t: "یک روز در شهر گوشت", g: "تایم‌لپس پشت صحنه", hook: "از باز شدن کرکره در تاریکی صبح تا آخرین مشتری شب.", shots: "تایم‌لپس، هایپرلپس داخل فروشگاه، شلوغی ساعت اوج، تمیزکاری پایان روز.", end: "ساعت کاری + لوکیشن" },
    en: { t: "A Day at Meat City", g: "Behind-the-scenes timelapse", hook: "From the shutter rising in the dark morning to the last customer at night.", shots: "Timelapse, in-store hyperlapse, rush hour, end-of-day cleaning.", end: "Opening hours + location" } },
  { icon: "people", c1: "#e0262f", dur: 40, fa: { t: "مشتری‌های ما", g: "روایت مشتریان واقعی", hook: "مشتری‌های واقعی پدیده، با کلمات خودشان، از تجربه خریدشان می‌گویند.", shots: "مصاحبه کوتاه با مشتریان واقعی (با رضایت کتبی)، پرتره سینمایی، زیرنویس.", end: "«به جمع مشتری‌های پدیده بپیوندید.»" },
    en: { t: "Our Customers", g: "Real customer stories", hook: "Real Padideh customers, in their own words, about their shopping experience.", shots: "Short interviews with real customers (written consent), cinematic portraits, subtitles.", end: "“Join the Padideh family.”" } }
];

/* ---------------- داده استوری ---------------- */
const SCAT = {
  price:  { c: "#1f9d55", bg: "linear-gradient(170deg,#0c4a28,#03140a)", fa: "قیمت روز", en: "Daily price" },
  poll:   { c: "#d4a84b", bg: "linear-gradient(170deg,#3d2c0b,#100903)", fa: "نظرسنجی و کوییز", en: "Polls & quiz" },
  bts:    { c: "#6b6b6b", bg: "linear-gradient(170deg,#2a2422,#0b0807)", fa: "پشت صحنه", en: "Behind the scenes" },
  guide:  { c: "#f4e8d6", bg: "linear-gradient(170deg,#3a302a,#0e0a08)", fa: "راهنمای برش", en: "Cut guide" },
  recipe: { c: "#ff6a2b", bg: "linear-gradient(170deg,#5a2108,#140603)", fa: "دستور پخت", en: "Recipes" },
  trust:  { c: "#8fa3b8", bg: "linear-gradient(170deg,#1d2630,#07090c)", fa: "تضمین و اعتماد", en: "Guarantee & trust" },
  offer:  { c: "#e0262f", bg: "linear-gradient(170deg,#7a0a10,#1a0304)", fa: "پیشنهاد ویژه", en: "Special offer" }
};
const STORIES = [
  ["price", "قیمت امروز ران گوسفندی", "Today's lamb leg price", "tag"],
  ["price", "قیمت امروز گوساله", "Today's veal price", "tag"],
  ["price", "جدول قیمت هفته", "Weekly price board", "tag"],
  ["price", "مقایسه با میانگین بازار", "vs. market average", "tag"],
  ["poll", "کباب یا خورش؟", "Kabab or stew?", "poll"],
  ["poll", "کوییز: این کدام برش است؟", "Quiz: which cut is this?", "poll"],
  ["poll", "سفارش جمعه‌تان چیست؟", "What's your Friday order?", "poll"],
  ["bts", "ساعت ۶ صبح در پدیده", "6 a.m. at Padideh", "rec"],
  ["bts", "رسیدن بار تازه", "Fresh delivery arrives", "rec"],
  ["bts", "پشت صحنه فیلمبرداری", "Behind our shoot", "rec"],
  ["guide", "ران: بهترین برای کباب", "Leg: best for kabab", "line"],
  ["guide", "سردست: بهترین برای خورش", "Shoulder: best for stew", "line"],
  ["guide", "گوشت خوب را چطور بشناسیم؟", "How to spot good meat", "line"],
  ["recipe", "کوبیده خانگی در ۳ قدم", "Home koobideh in 3 steps", "line"],
  ["recipe", "راز قورمه‌سبزی جاافتاده", "Secret of a rich ghormeh", "line"],
  ["recipe", "استیک ایرانی با سس انار", "Persian steak, pomegranate glaze", "line"],
  ["trust", "مجوزها و گواهی بهداشت", "Licences & health certificate", "check"],
  ["trust", "تضمین بازگشت وجه", "Money-back guarantee", "check"],
  ["offer", "پیشنهاد آخر هفته", "Weekend offer", "tag"],
  ["offer", "بسته اقتصادی خانواده", "Family value pack", "tag"]
];

/* ---------------- رندر بخش‌های پویا ---------------- */
function renderReels() {
  const g = $("#reelGrid");
  g.innerHTML = REELS.map((r, i) => {
    const d = t(r);
    const art = `radial-gradient(circle at ${30 + (i * 17) % 50}% ${20 + (i * 23) % 40}%, ${r.c1}66, transparent 55%), radial-gradient(circle at 80% 90%, #ff6a2b22, transparent 50%), linear-gradient(${150 + i * 9}deg, #2b0707, #070303)`;
    return `<div class="reel reveal ${i % 5 ? "d" + (i % 5) : ""}" aria-label="${d.t}">
      <div class="side front" style="--art:${art}">
        <svg viewBox="0 0 48 48" style="position:absolute;inset:18% 15% auto;width:70%;opacity:.22;fill:none;stroke:${r.c1};stroke-width:1.2;stroke-linejoin:round;z-index:-1"><path d="${ICONS[r.icon]}"/></svg>
        <div class="scan"></div>
        <div class="idx">${num(String(i + 1).padStart(2, "0"))}</div>
        <div class="badges"><span class="badge k">4K</span><span class="badge">9:16</span><span class="badge">${r.dur}s</span></div>
        <div class="play"></div>
        <h4>${d.t}</h4>
        <div class="meta">${d.g}</div>
      </div>
    </div>`;
  }).join("");
}

function storyWidget(type, cat) {
  if (type === "poll") return `<div class="wid poll"><span>${LANG === "fa" ? "گزینه الف" : "Option A"}</span><span>${LANG === "fa" ? "گزینه ب" : "Option B"}</span></div>`;
  if (type === "tag") return `<div class="wid"><span class="ptag">${LANG === "fa" ? "۰۰۰٬۰۰۰ ت" : "000,000 T"}</span></div>`;
  if (type === "rec") return `<div class="wid" style="font-size:9px;color:#fff"><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#e0262f;margin-inline-end:4px"></span>REC</div>`;
  if (type === "check") return `<div class="wid"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M7 12l3 3 7-7"/></svg></div>`;
  return `<div class="wid" style="height:2px;width:60%;background:${SCAT[cat].c};border-radius:2px"></div>`;
}
function renderStories() {
  $("#storyGrid").innerHTML = STORIES.map(([cat, fa, en, w], i) => `
    <div class="story reveal" style="--sbg:${SCAT[cat].bg};transition-delay:${(i % 10) * 0.05}s">
      <div><div class="prog"><i></i><i></i><i></i></div><div class="cat">${t(SCAT[cat])}</div></div>
      <div><div class="st">${LANG === "fa" ? fa : en}</div>${storyWidget(w, cat)}</div>
      <span class="sn">${String(i + 1).padStart(2, "0")}</span>
    </div>`).join("");
  const counts = {};
  STORIES.forEach(s => counts[s[0]] = (counts[s[0]] || 0) + 1);
  $("#storyLegend").innerHTML = Object.keys(SCAT).map(k =>
    `<span><i style="background:${SCAT[k].c}"></i>${t(SCAT[k])} (${num(counts[k])})</span>`).join("");
}

function renderCal() {
  const daysFa = ["شنبه", "یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه"];
  const daysEn = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  const plan = { 0: ["s"], 1: ["r"], 2: ["s"], 4: ["r", "s"], 5: ["s"], 7: ["s"], 8: ["r"], 9: ["s"], 11: ["r", "s"], 12: ["s"] };
  const [y, m, d] = CONFIG.publishStart.split("-").map(Number);
  const start = new Date(Date.UTC(y, m - 1, d, 12));
  const lead = (start.getUTCDay() + 1) % 7; // شنبه = ۰
  const fmt = new Intl.DateTimeFormat(LANG === "fa" ? "fa-IR-u-ca-persian" : "en-US-u-ca-persian", { day: "numeric", month: LANG === "fa" ? "long" : "short", timeZone: "UTC" });
  let rc = 0, sc = 0, html = (LANG === "fa" ? daysFa : daysEn).map(x => `<div class="h">${x}</div>`).join("");
  for (let i = 0; i < lead; i++) html += `<div class="x"></div>`;
  for (let i = 0; i < 14; i++) {
    const day = new Date(start.getTime() + i * 864e5);
    const items = (plan[i] || []).map(x => x === "r"
      ? `<span class="r">${LANG === "fa" ? "ریلز " : "Reel "}${num(++rc)}</span>`
      : `<span class="s">${LANG === "fa" ? "استوری " : "Story "}${num(++sc)}</span>`).join("");
    html += `<div><span class="d">${fmt.format(day)}</span>${items}</div>`;
  }
  const tail = (7 - (lead + 14) % 7) % 7;
  for (let i = 0; i < tail; i++) html += `<div class="x"></div>`;
  $("#cal").innerHTML = html;
}

function renderPrices() {
  const L = LANG === "fa", inc = `<span class="inc">${L ? "✓ شامل" : "✓ Included"}</span>`;
  const rows = [
    [{ fa: "طراحی هویت بصری کامل + برندبوک", en: "Full visual identity + brand book" }, 1],
    [{ fa: "ریلز سینمایی 4K (فیلمبرداری، تدوین، رنگ، صدا)", en: "4K cinematic Reels (shoot, edit, grade, sound)" }, 10],
    [{ fa: "استوری طراحی‌شده", en: "Designed Stories" }, 20],
    [{ fa: "تقویم انتشار، کپشن و گزارش عملکرد", en: "Publishing calendar, captions & report" }, 1]
  ];
  $("#priceRows").innerHTML = rows.map(([n, q]) => `<tr><td>${t(n)}</td><td>${num(q)}</td><td>${inc}</td></tr>`).join("");
  $("#total").textContent = money(CONFIG.total);
  CONFIG.payment.forEach((pc, i) => {
    $("#pay" + (i + 1) + "p").textContent = (L ? faDigits(pc) : pc) + "٪".replace("٪", L ? "٪" : "%");
    $("#pay" + (i + 1)).textContent = money(Math.round(CONFIG.total * pc / 100));
  });
}

function renderContact() {
  const c = CONFIG.contact, L = LANG === "fa";
  let h = "";
  if (c.phone) h += `<a class="btn" href="tel:${c.phone}">${L ? "تماس" : "Call"}</a>`;
  if (c.instagram) h += `<a class="btn ghost" href="https://instagram.com/${c.instagram}" target="_blank" rel="noopener">Instagram</a>`;
  if (c.email) h += `<a class="btn ghost" href="mailto:${c.email}">${L ? "ایمیل" : "Email"}</a>`;
  h += `<a class="btn ${h ? "ghost" : ""}" href="#" id="printBtn">${L ? "ذخیره به‌صورت PDF" : "Save as PDF"}</a>`;
  $("#contactBtns").innerHTML = h;
  $("#printBtn").addEventListener("click", e => { e.preventDefault(); window.print(); });
  $("#footerText").innerHTML = L
    ? `پروپوزال اختصاصی برای <b>شهر گوشت پدیده</b> · کرج · آذر ۱۴۰۵<br>تهیه‌شده توسط ${CONFIG.producer.fa}`
    : `A bespoke proposal for <b>Padideh Meat City</b> · Karaj · December 2026<br>Prepared by ${CONFIG.producer.en}`;
  const words = L ? ["کیفیت ممتاز", "کمترین قیمت", "تضمینی", "کرج", "۱۰ ریلز <bdi>4K</bdi>", "۲۰ استوری", "هویت بصری", "ترازو دروغ نمی‌گوید"]
                  : ["Premium quality", "Lowest price", "Guaranteed", "Karaj", "10 Reels in 4K", "20 Stories", "Visual identity", "The scale never lies"];
  const line = words.map(w => `<span>${w}</span>`).join("");
  $("#marq").innerHTML = line + line;
}

/* ---------------- دوزبانه ---------------- */
function applyLang() {
  const html = document.documentElement;
  html.lang = LANG; html.dir = LANG === "fa" ? "rtl" : "ltr";
  $$("[data-en]").forEach(el => {
    if (el.dataset.fa == null) el.dataset.fa = el.innerHTML;
    el.innerHTML = LANG === "en" ? el.dataset.en : el.dataset.fa;
  });
  $("#btnFa").classList.toggle("on", LANG === "fa"); $("#btnFa").setAttribute("aria-pressed", LANG === "fa");
  $("#btnEn").classList.toggle("on", LANG === "en"); $("#btnEn").setAttribute("aria-pressed", LANG === "en");
  document.title = LANG === "fa" ? "پروپوزال تبلیغاتی | شهر گوشت پدیده — کرج" : "Advertising Proposal | Padideh Meat City — Karaj";
  renderReels(); renderStories(); renderCal(); renderPrices(); renderContact();
  $$(".stat .big").forEach(el => { if (el.dataset.done) el.textContent = num(el.dataset.count); });
  observeReveals(); bindTilt();
  store.set("pd-lang", LANG);
}
$("#btnFa").addEventListener("click", () => { if (LANG !== "fa") { LANG = "fa"; applyLang(); } });
$("#btnEn").addEventListener("click", () => { if (LANG !== "en") { LANG = "en"; applyLang(); } });

/* ---------------- نمایش تدریجی و شمارنده ---------------- */
let io;
function observeReveals() {
  if (!io) io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    if (e.target.matches("[data-count]")) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal:not(.in)").forEach(el => io.observe(el));
}
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const to = +el.dataset.count, t0 = performance.now(), D = 1600;
  const step = now => {
    const p = Math.min(1, (now - t0) / D), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
    el.textContent = num(v); if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------------- افکت سه‌بعدی کارت‌ها ---------------- */
function bindTilt() {
  if (matchMedia("(hover:none)").matches) return;
  $$(".tilt:not([data-tb])").forEach(el => {
    el.dataset.tb = 1;
    el.addEventListener("mousemove", e => {
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(6px)`;
    });
    el.addEventListener("mouseleave", () => el.style.transform = "");
  });
}

/* ---------------- پارالاکس هیرو ---------------- */
(() => {
  const stage = $("#scene"), title = $("#heroTitle");
  addEventListener("mousemove", e => {
    if (scrollY > innerHeight) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    stage.style.transform = `rotateY(${x * 22}deg) rotateX(${-y * 12}deg)`;
    title.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  }, { passive: true });
})();


/* ---------------- صحنه سه‌بعدی گوشت و المان‌های قصابی لوکس ---------------- */
(() => {
  const OUT = "M22 80 C18 38 66 10 118 12 C170 14 204 44 198 88 C192 130 146 152 100 148 C52 144 26 118 22 80Z";
  const INN = "M31 81 C28 44 70 21 117 23 C163 25 191 51 187 89 C182 125 143 142 101 139 C59 136 34 114 31 81Z";
  const side = (k, n) => {
    const l = 20 + k / n * 14;
    return `<svg viewBox="0 0 220 160"><path d="${OUT}" fill="hsl(${k > n - 3 ? 30 : 4},${k > n - 3 ? 45 : 38}%,${k > n - 3 ? 70 : 34 + k * 1.6}%)"/><path d="${INN}" fill="hsl(355,72%,${l}%)"/></svg>`;
  };
  const top = `<svg viewBox="0 0 220 160">
    <defs>
      <radialGradient id="mt" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="#d33a42"/><stop offset=".55" stop-color="#a01c24"/><stop offset="1" stop-color="#6a0c12"/></radialGradient>
      <linearGradient id="ft" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf0dc"/><stop offset="1" stop-color="#d9bf98"/></linearGradient>
      <radialGradient id="gl" cx="35%" cy="25%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    </defs>
    <path d="${OUT}" fill="url(#ft)"/>
    <path d="${INN}" fill="url(#mt)"/>
    <g fill="none" stroke="#f7e6d2" stroke-linecap="round" opacity=".6">
      <path stroke-width="1.6" d="M58 72 C78 62 94 76 114 66 S150 70 166 60"/>
      <path stroke-width="1.2" d="M54 102 C74 94 90 110 120 100 S152 106 168 96"/>
      <path stroke-width="1" d="M90 46 C100 60 92 80 104 96"/>
      <path stroke-width="1.4" d="M142 46 C132 66 148 82 140 112"/>
      <path stroke-width="1" d="M70 120 C90 112 110 124 132 116"/>
      <path stroke-width=".8" d="M64 86 C72 90 80 84 88 90M150 84 C158 80 164 88 172 84M120 116 C128 110 136 118 146 112"/>
    </g>
    <ellipse cx="110" cy="83" rx="15" ry="9" fill="#f6e7cf" opacity=".9"/>
    <path d="${INN}" fill="url(#gl)"/>
    <g fill="#fff" opacity=".9">${Array.from({ length: 34 }, () => `<rect x="${50 + Math.random() * 120}" y="${40 + Math.random() * 85}" width="${1 + Math.random() * 1.8}" height="${1 + Math.random() * 1.8}" transform="rotate(${Math.random() * 90})" />`).join("")}</g>
    <g fill="#e8c36a">${Array.from({ length: 8 }, () => `<circle cx="${60 + Math.random() * 110}" cy="${45 + Math.random() * 80}" r="${.8 + Math.random()}"/>`).join("")}</g>
  </svg>`;
  const rosemary = `<svg viewBox="0 0 90 60" width="90" height="60"><path d="M6 50 Q45 30 86 10" stroke="#5a4a26" stroke-width="2" fill="none"/>
    ${Array.from({ length: 11 }, (_, i) => { const x = 10 + i * 7, y = 48 - i * 3.6; return `<ellipse cx="${x}" cy="${y - 5}" rx="2" ry="6" fill="#55783f" transform="rotate(${-40} ${x} ${y - 5})"/><ellipse cx="${x + 2}" cy="${y + 4}" rx="2" ry="6" fill="#3f6230" transform="rotate(${50} ${x + 2} ${y + 4})"/>`; }).join("")}</svg>`;
  const pepper = `<svg viewBox="0 0 60 40" width="60" height="40">${[[10, 20], [22, 12], [30, 26], [42, 16], [50, 28], [18, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#2a1a12"/><circle cx="${x - 1}" cy="${y - 1.5}" r="1.3" fill="#7a5a44"/>`).join("")}</svg>`;

  let h = "";
  const NB = 9; // ضخامت تخته
  for (let k = 0; k < NB; k++) h += `<div class="lay board${k === NB - 1 ? " top" : ""}" style="transform:translateZ(${k * 2.4}px)">${k === NB - 1 ? "<i>PADIDEH · PRIME CUT</i>" : ""}</div>`;
  const z0 = NB * 2.4, NS = 14;
  for (let k = 0; k < NS; k++) h += `<div class="lay steakL" style="transform:translateZ(${z0 + 2 + k * 1.7}px)">${k === NS - 1 ? top : side(k, NS)}</div>`;
  const zt = z0 + 2 + NS * 1.7;
  h += `<div class="lay garnish" style="transform:translate(-10px,-62px) translateZ(${zt + 3}px) rotate(18deg)">${rosemary}</div>`;
  h += `<div class="lay garnish" style="transform:translate(150px,80px) translateZ(${z0 + 1}px)">${pepper}</div>`;
  h += `<div class="lay garnish" style="transform:translate(-200px,60px) translateZ(${z0 + 1}px) rotate(-30deg)">${rosemary}</div>`;
  $("#plate").innerHTML = h;

  // المان‌های قصابی لوکس که دور گوشت می‌چرخند
  const steel = `<linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f7f9"/><stop offset=".5" stop-color="#aeb8bf"/><stop offset="1" stop-color="#6e7a82"/></linearGradient>`;
  const gold = `<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe3a0"/><stop offset=".5" stop-color="#d4a84b"/><stop offset="1" stop-color="#7d5a1c"/></linearGradient>`;
  const ITEMS = [
    `<svg viewBox="0 0 170 80" width="170" height="80"><defs>${steel}${gold}</defs>
      <path d="M8 6 H108 Q114 6 114 12 V58 Q60 74 8 66 Z" fill="url(#st)" stroke="#59646b" stroke-width="1"/>
      <path d="M8 60 Q60 68 114 54" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/>
      <circle cx="96" cy="20" r="6" fill="#120707"/>
      <rect x="112" y="22" width="54" height="16" rx="7" fill="url(#gd)"/>
      <circle cx="126" cy="30" r="2.4" fill="#3b2a10"/><circle cx="142" cy="30" r="2.4" fill="#3b2a10"/><circle cx="156" cy="30" r="2.4" fill="#3b2a10"/></svg>`,
    `<svg viewBox="0 0 200 40" width="200" height="40"><defs>${steel}${gold}</defs>
      <path d="M4 22 Q40 4 120 10 L120 28 Q60 30 4 22Z" fill="url(#st)" stroke="#59646b" stroke-width=".8"/>
      <rect x="118" y="8" width="8" height="22" rx="2" fill="url(#gd)"/>
      <rect x="126" y="11" width="68" height="16" rx="7" fill="#151010"/>
      <circle cx="146" cy="19" r="2" fill="#d4a84b"/><circle cx="166" cy="19" r="2" fill="#d4a84b"/><circle cx="184" cy="19" r="2" fill="#d4a84b"/></svg>`,
    `<svg viewBox="0 0 70 130" width="70" height="130"><defs>${gold}</defs>
      <path d="M35 6 V20 M35 20 C10 22 10 52 35 54 C58 56 58 86 35 92 C20 96 18 116 32 124" stroke="url(#gd)" stroke-width="6" fill="none" stroke-linecap="round"/>
      <circle cx="35" cy="6" r="5" fill="url(#gd)"/></svg>`,
    `<svg viewBox="0 0 100 100" width="96" height="96"><defs>${gold}</defs>
      <circle cx="50" cy="50" r="46" fill="url(#gd)"/><circle cx="50" cy="50" r="38" fill="none" stroke="#7d5a1c" stroke-width="1.5" stroke-dasharray="2 3"/>
      <text x="50" y="47" text-anchor="middle" font-size="17" font-weight="900" fill="#3a0306" font-family="Vazirmatn,Tahoma,sans-serif">تضمینی</text>
      <text x="50" y="66" text-anchor="middle" font-size="9" font-weight="800" fill="#3a0306" font-family="Arial,sans-serif" letter-spacing="1.5">PADIDEH</text></svg>`,
    `<svg viewBox="0 0 120 70" width="120" height="70"><defs>${steel}</defs>
      <path d="M6 40 H100" stroke="url(#st)" stroke-width="10" stroke-linecap="round"/>
      <path d="M6 40 H100" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>
      <rect x="96" y="28" width="22" height="24" rx="5" fill="#151010" stroke="#d4a84b"/></svg>`,
    rosemary
  ];
  const R = 300, n = ITEMS.length;
  $("#ring3d").innerHTML = ITEMS.map((svg, i) => `<div class="it" style="transform:rotateY(${i * 360 / n}deg) translateZ(${R}px) translateY(${(i % 2 ? -1 : 1) * 70 - 40}px)"><div style="transform:translate(-50%,-50%)"><div class="bob" style="animation-delay:${-i * .7}s">${svg}</div></div></div>`).join("");

  const fit = () => { const w = $("#stage").clientWidth; $("#scaler").style.setProperty("--k", Math.min(1.05, w / 620).toFixed(3)); };
  fit(); addEventListener("resize", fit);
})();

/* ---------------- ذرات اخگر (عمق سه‌بعدی) ---------------- */
(() => {
  const cv = $("#embers"), cx = cv.getContext("2d");
  let W, H, P = [], DPR = Math.min(2, devicePixelRatio || 1);
  const N = innerWidth < 700 ? 55 : 120;
  const resize = () => { W = cv.width = innerWidth * DPR; H = cv.height = innerHeight * DPR; cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px"; };
  const spawn = (init) => ({ x: Math.random() * W, y: init ? Math.random() * H : H + 20, z: Math.random() * .9 + .1, s: Math.random() * 1.5 + .5, w: Math.random() * Math.PI * 2, hue: Math.random() < .75 ? 14 + Math.random() * 20 : 42 });
  resize(); addEventListener("resize", resize);
  for (let i = 0; i < N; i++) P.push(spawn(true));
  let last = performance.now();
  const loop = now => {
    const dt = Math.min(50, now - last) / 16.7; last = now;
    cx.clearRect(0, 0, W, H); cx.globalCompositeOperation = "lighter";
    const par = scrollY * .15;
    for (const p of P) {
      p.y -= (0.6 + p.z * 1.8) * p.s * dt * DPR; p.w += .02 * dt; p.x += Math.sin(p.w) * .6 * p.z * DPR;
      if (p.y < -20) Object.assign(p, spawn(false));
      const r = (p.z * 2.6 + .4) * DPR, yy = (p.y - par * p.z * DPR + H * 4) % (H + 40) - 20;
      const g = cx.createRadialGradient(p.x, yy, 0, p.x, yy, r * 5);
      g.addColorStop(0, `hsla(${p.hue},100%,65%,${.55 * p.z + .15})`); g.addColorStop(1, "hsla(10,100%,50%,0)");
      cx.fillStyle = g; cx.beginPath(); cx.arc(p.x, yy, r * 5, 0, 7); cx.fill();
    }
    cx.globalCompositeOperation = "source-over";
    requestAnimationFrame(loop);
  };
  if (!matchMedia("(prefers-reduced-motion:reduce)").matches) requestAnimationFrame(loop);
})();

/* ---------------- اسکرول: نوار پیشرفت و لترباکس ---------------- */
addEventListener("scroll", () => {
  const p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
  $("#ring").style.strokeDashoffset = 106.8 * (1 - p);
  document.body.classList.toggle("cine", scrollY < innerHeight * .6 && document.body.classList.contains("ready"));
}, { passive: true });

/* ==========================================================
   موتور موسیقی سینمایی (Web Audio) — بدون نیاز به فایل
   اگر assets/music.mp3 وجود داشته باشد، همان پخش می‌شود
   ========================================================== */
const Music = (() => {
  let ctx, master, verb, playing = false, timer, nextBar = 0, bar = 0, fileAudio = null, mode = "synth";
  const BPM = 72, BEAT = 60 / BPM, BAR = BEAT * 4;
  // Am – F – C – G  |  Am – F – Dm – E
  const PROG = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62], [57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  // بررسی فایل موسیقی اختیاری
  const probe = new Audio(); probe.preload = "auto"; probe.loop = true; probe.src = CONFIG.music.file;
  probe.addEventListener("canplaythrough", () => { fileAudio = probe; mode = "file"; if (playing && ctx) { stopSynth(); fileAudio.volume = CONFIG.music.volume; fileAudio.play().catch(() => {}); } }, { once: true });

  function init() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4;
    verb = ctx.createConvolver();
    const len = ctx.sampleRate * 4, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    verb.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = .55;
    verb.connect(wet).connect(comp); master.connect(comp); comp.connect(ctx.destination);
  }
  const out = (node, send = .5) => { node.connect(master); const s = ctx.createGain(); s.gain.value = send; node.connect(s).connect(verb); };

  function pad(t, notes) {
    const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.setValueAtTime(500, t); f.frequency.linearRampToValueAtTime(1500, t + BAR * .5); f.frequency.linearRampToValueAtTime(600, t + BAR); f.Q.value = 2;
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.09, t + 1.2); g.gain.setValueAtTime(.09, t + BAR - .6); g.gain.linearRampToValueAtTime(0, t + BAR + .4);
    notes.forEach(n => [-7, 7].forEach(dt => { const o = ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = hz(n); o.detune.value = dt; o.connect(f); o.start(t); o.stop(t + BAR + .5); }));
    f.connect(g); out(g, .8);
  }
  function bass(t, n) {
    const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.28, t + .05); g.gain.exponentialRampToValueAtTime(.001, t + BAR);
    const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = hz(n - 24);
    const s = ctx.createOscillator(); s.type = "sine"; s.frequency.value = hz(n - 36);
    o.connect(g); s.connect(g); o.start(t); s.start(t); o.stop(t + BAR); s.stop(t + BAR); out(g, .15);
  }
  function drum(t, big) {
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine";
    o.frequency.setValueAtTime(big ? 110 : 160, t); o.frequency.exponentialRampToValueAtTime(38, t + .45);
    g.gain.setValueAtTime(big ? .9 : .45, t); g.gain.exponentialRampToValueAtTime(.001, t + (big ? 1.1 : .5));
    o.connect(g); o.start(t); o.stop(t + 1.2); out(g, .45);
    const nb = ctx.createBuffer(1, ctx.sampleRate * .3, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 4);
    const ns = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = ctx.createGain();
    ns.buffer = nb; nf.type = "bandpass"; nf.frequency.value = big ? 900 : 1800; ng.gain.value = big ? .25 : .12;
    ns.connect(nf).connect(ng); ns.start(t); out(ng, .6);
  }
  function pluck(t, n, v = .07) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = "triangle"; o.frequency.value = hz(n); f.type = "lowpass"; f.frequency.value = 2600;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + .9);
    o.connect(f).connect(g); o.start(t); o.stop(t + 1); out(g, .9);
  }
  function riser(t) {
    const nb = ctx.createBuffer(1, ctx.sampleRate * BAR, ctx.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = nb; f.type = "bandpass"; f.Q.value = 6; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(5000, t + BAR);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.06, t + BAR * .95); g.gain.linearRampToValueAtTime(0, t + BAR);
    s.connect(f).connect(g); s.start(t); out(g, .7);
  }
  function scheduleBar(t, i) {
    const ch = PROG[i % 8], sect = Math.floor(i / 8) % 4; // 0 intro, 1 build, 2 full, 3 breath
    pad(t, ch);
    if (sect > 0) bass(t, ch[0]);
    if (sect === 1 || sect === 2) { drum(t, true); drum(t + BEAT * 2, true); if (sect === 2) { drum(t + BEAT * 1.5, false); drum(t + BEAT * 3.5, false); drum(t + BEAT * 3.75, false); } }
    if (sect === 0 && i % 2 === 0) drum(t, true);
    if (sect >= 1) { const arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 12]; for (let k = 0; k < 8; k++) pluck(t + k * BEAT / 2, arp[k % 4], sect === 2 ? .07 : .045); }
    if (sect === 3) pluck(t, ch[2] + 24, .05);
    if (i % 8 === 7 && sect !== 3) riser(t);
  }
  function tick() {
    while (nextBar < ctx.currentTime + 1.2) { scheduleBar(nextBar, bar++); nextBar += BAR; }
  }
  function startSynth() {
    init();
    if (!timer) { nextBar = ctx.currentTime + .15; timer = setInterval(tick, 250); tick(); }
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(CONFIG.music.volume, ctx.currentTime, 1.2);
  }
  function stopSynth() {
    if (!ctx) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0, ctx.currentTime, .4);
    setTimeout(() => { if (!playing || mode === "file") { clearInterval(timer); timer = null; } }, 1500);
  }
  async function play() {
    playing = true;
    if (mode === "file" && fileAudio) {
      fileAudio.volume = CONFIG.music.volume;
      try { await fileAudio.play(); } catch (e) { playing = false; }
    } else {
      init();
      try { await ctx.resume(); } catch (e) {}
      if (ctx.state !== "running") playing = false; else startSynth();
    }
    ui(); return playing;
  }
  function pause() {
    playing = false;
    if (fileAudio) fileAudio.pause();
    stopSynth(); ui();
  }
  function ui() { $("#btnMusic").classList.toggle("playing", playing); $("#musicTip").classList.remove("show"); }
  return { play, pause, get playing() { return playing; } };
})();

// پخش خودکار: تلاش فوری؛ در صورت مسدود بودن توسط مرورگر، با اولین تعامل کاربر شروع می‌شود
function armAutoplay() {
  if (store.get("pd-muted") === "1") return;
  Music.play().then(ok => {
    if (ok) return;
    $("#musicTip").classList.add("show");
    const go = () => { Music.play(); ["pointerdown", "keydown", "touchend", "click"].forEach(ev => removeEventListener(ev, go, true)); };
    ["pointerdown", "keydown", "touchend", "click"].forEach(ev => addEventListener(ev, go, { capture: true, once: true }));
  });
}
$("#btnMusic").addEventListener("click", e => {
  e.stopPropagation();
  if (Music.playing) { Music.pause(); store.set("pd-muted", "1"); }
  else { Music.play(); store.set("pd-muted", "0"); }
});


/* ---------------- اینترو ---------------- */
(() => {
  const intro = $("#intro"), cnt = $("#count");
  let n = 3, done = false;
  const finish = () => {
    if (done) return; done = true;
    intro.classList.add("gone");
    document.body.classList.add("ready", "cine");
    setTimeout(() => $$(".hero .reveal").forEach(el => el.classList.add("in")), 300);
  };
  const iv = setInterval(() => {
    n--; if (n > 0) { cnt.textContent = num(n); cnt.style.animation = "none"; cnt.offsetHeight; cnt.style.animation = ""; }
    else { clearInterval(iv); finish(); }
  }, 1000);
  $("#enter").addEventListener("click", e => { e.stopPropagation(); clearInterval(iv); store.set("pd-muted", "0"); Music.play(); finish(); });
  cnt.textContent = num(3);
})();

/* ---------------- شروع ---------------- */
applyLang();
armAutoplay();
