/* Edit the placeholders below before publishing your portfolio. */
const portfolioConfig = {
  name: "Untung Aziburrrahman",
  email: "untungaziburrahman@gmail.com",
  city: "Kab. Banjar, Kalimantan Selatan, Indonesia",
  school: "SMKN 2 Banjarmasin",
  program: "Pengembangan Perangkat Lunak dan Gim (PPLG)",
  educationPeriod: "2026 – 2029",
  github: "https://github.com/NEWmemver",
  projects: {
    catchthefruits: { demo: "https://scratch.mit.edu/projects/1386863117/" },
    studyflow: { demo: "" },
    orchard: { demo: "" },
    bloom: { demo: "" },
    pantry: { demo: "" }
  }
};

const translations = {
  id: {
    skip: "Lewati ke konten", navAbout: "Tentang", navSkills: "Keahlian", navProjects: "Proyek", navJourney: "Perjalanan", navContact: "Kontak",
    heroStatus: "TERBUKA UNTUK BELAJAR & BERKOLABORASI", heroTitle: 'Membangun ide<br>menjadi <span class="accent-text">karya</span>', heroIntro: 'Halo, saya <strong>Untung Aziburrahman</strong> — siswa PPLG yang tertarik pada web development dan senang belajar dengan membuat sesuatu.',
    exploreWork: "Jelajahi karya", contactMe: "Hubungi saya", locationPlaceholder: "Kab. Banjar, Kalimantan Selatan, Indonesia", studentLabel: "Siswa PPLG · Portfolio belajar", currently: "SEDANG BELAJAR", learningEveryday: "belajar setiap hari", scrollToExplore: "GULIR UNTUK MENJELAJAH",
    aboutEyebrow: "SEDIKIT TENTANG SAYA", aboutTitle: 'Rasa ingin tahu, lalu<br><span class="muted-heading">baris demi baris.</span>', aboutLead: 'Saya sedang menempuh pendidikan <strong>PPLG</strong> dan mengeksplorasi cara teknologi bisa membuat hal sehari-hari terasa lebih baik.',
    aboutBody: "Saat ini saya membangun fondasi melalui latihan, proyek demo, dan eksperimen mandiri. Saya percaya proses belajar yang jujur, rasa ingin tahu, dan kebiasaan menyelesaikan hal kecil adalah awal yang baik untuk menjadi developer.",
    moreMyJourney: "Lihat perjalanan saya", factBased: "LOKASI", factEducation: "PENDIDIKAN", factFocus: "FOKUS SAAT INI", factFocusValue: "Web development", factGoal: "TUJUAN", factGoalValue: "Terus tumbuh sebagai developer",
    statProjects: "contoh proyek demo", statTech: "teknologi yang dipelajari", statLanguages: "bahasa portfolio",
    skillsEyebrow: "ALAT & KEMAMPUAN", skillsTitle: 'Sedang dibangun.<br><span class="muted-heading">Terus berkembang.</span>', skillsNote: "Level adalah estimasi belajar mandiri saat ini—bukan sertifikasi. Edit agar sesuai kemampuan sebenarnya.",
    technicalSkills: "Teknis", levelGrowing: "Berkembang", levelLearning: "Sedang belajar", database: "Database", softSkills: "Soft skills", softIntro: "Kebiasaan yang terus saya latih dalam belajar dan bekerja bersama orang lain.",
    communication: "Komunikasi", teamwork: "Kerja tim", problemSolving: "Pemecahan masalah", timeManagement: "Manajemen waktu", softNote: "Kemampuan nonteknis juga tumbuh lewat latihan dan pengalaman.",
    projectsEyebrow: "KARYA PILIHAN", projectsTitle: 'Konsep yang jadi<br><span class="muted-heading">ruang untuk mencoba.</span>',
    searchPlaceholder: "Cari proyek...", filterAll: "Semua", filterWeb: "Web", filterMobile: "Mobile", filterGame: "Game", filterUiux: "UI/UX",
    categoryWeb: "WEB DEVELOPMENT", categoryGame: "GAME DEVELOPMENT", categoryMobile: "MOBILE DEVELOPMENT", categoryUiux: "DESAIN UI/UX", catchthefruitsDesc: "Game tentang menangkap buah ke keranjang untuk mendapatkan poin sebanyak-banyaknya, tetapi berhati-hati agar tidak menangkap bola karena akan mengurangi jumlah hati.", studyflowDesc: "Konsep dashboard sederhana untuk membantu mengatur tugas dan rutinitas belajar.",
    orchardDesc: "Ide game 2D kasual dengan fokus pada kontrol sederhana dan visual yang hangat.", bloomDesc: "Eksplorasi konsep antarmuka untuk kebiasaan dan refleksi harian.", pantryDesc: "Konsep aplikasi mobile untuk melihat bahan makanan yang tersedia dan merencanakan penggunaannya.",
    liveDemo: "Main Game",  viewDetails: "Detail", noProjects: "Tidak ada proyek yang cocok dengan pencarian.", projectPlaceholderNote: "Game Scratch dapat dibuka melalui tautan proyek.",
    journeyEyebrow: "BELAJAR & BERTUMBUH", journeyTitle: 'Perjalanan masih<br><span class="muted-heading">terus ditulis.</span>', journeyIntro: "Ruang untuk pengalaman, aktivitas, dan hal-hal yang dipelajari sepanjang perjalanan.",
    now: "SAAT INI", schoolTitle: "Pendidikan PPLG", schoolBadge: "EDUCATION", placeholder: "PLACEHOLDER", schoolDesc: "[Nama Sekolah] · Pengembangan Perangkat Lunak dan Gim. Periode: [Tahun mulai – perkiraan lulus].",
    activitiesDate: "KEGIATAN", activitiesTitle: "Organisasi & aktivitas", activitiesBadge: "OSIS · ENGLISH CLUB", activitiesDesc: "Saya mengikuti OSIS untuk belajar berorganisasi dan bekerja sama. Saya juga mengikuti English Club untuk berlatih bahasa Inggris dan meningkatkan kepercayaan diri saat berkomunikasi.",
    certificates: "SERTIFIKAT & PENGHARGAAN", certTitlePlaceholder: "HTML Fundamentals", certIssuerPlaceholder: "Penerbit: Kevin Spektor · 2026", certificateImage: "LIHAT SERTIFIKAT", certificateLinkLabel: "Buka gambar sertifikat placeholder", certificateImageAlt: "Placeholder sertifikat — ganti dengan gambar sertifikat asli Anda",
    contactEyebrow: "MARI TERHUBUNG", contactTitle: 'Punya ide?<br><span class="accent-text">Mari bicara.</span>', contactIntro: "Terbuka untuk obrolan seputar belajar, kolaborasi proyek, atau sekadar bertukar ide.",
    sendMessage: "Kirim pesan", formPrivacy: "Terbuka di aplikasi email Anda", yourName: "Nama Anda", yourEmail: "Email Anda", yourMessage: "Pesan",
    namePlaceholder: "Nama", emailPlaceholder: "nama@email.com", messagePlaceholder: "Ceritakan apa yang ada di pikiran Anda...", sendEmail: "Buka aplikasi email",
    formNameRequired: "Silakan isi nama Anda.", formEmailInvalid: "Periksa kembali alamat email Anda.", formMessageRequired: "Silakan tulis pesan terlebih dahulu.", formEmailOpen: "Aplikasi email Anda akan dibuka untuk mengirim pesan.",
    closingLine: 'Dibuat dengan rasa ingin tahu <span>dan banyak kopi.</span>', footerLine: "Portfolio belajar · Dibuat dengan HTML, CSS & JavaScript", rights: "Hak cipta dilindungi.", downloadCv: "Unduh CV (PDF)",
    pdfTitle: "PORTFOLIO & CV", pdfSubtitle: "Siswa PPLG | Aspiring Web Developer", pdfAbout: "TENTANG SAYA", pdfAboutText: "Siswa PPLG yang tertarik pada web development. Terus membangun fondasi melalui latihan, proyek, dan eksperimen mandiri.", pdfEducation: "PENDIDIKAN", pdfSkills: "TEKNOLOGI YANG DIPELAJARI", pdfProjects: "GAME SCRATCH", pdfAvailability: "Dokumen ini dibuat langsung di browser."
  },
  en: {
    skip: "Skip to content", navAbout: "About", navSkills: "Skills", navProjects: "Projects", navJourney: "Journey", navContact: "Contact",
    heroStatus: "OPEN TO LEARNING & COLLABORATION", heroTitle: 'Turning ideas<br>into <span class="accent-text">creation.</span>', heroIntro: 'Hi, I’m <strong>[Your Name]</strong> — a PPLG student interested in web development and learning by making things.',
    exploreWork: "Explore my work", contactMe: "Contact me", locationPlaceholder: "Kab. Banjar, South Kalimantan, Indonesia", studentLabel: "PPLG student · Learning portfolio", currently: "CURRENTLY LEARNING", learningEveryday: "learning every day", scrollToExplore: "SCROLL TO EXPLORE",
    aboutEyebrow: "A LITTLE ABOUT ME", aboutTitle: 'Curiosity first,<br><span class="muted-heading">one line at a time.</span>', aboutLead: 'I’m studying <strong>PPLG</strong> and exploring how technology can make everyday things a little better.',
    aboutBody: "I’m building my foundations through practice, demo projects, and independent experiments. I believe honest learning, curiosity, and finishing small things are a good start to becoming a developer.",
    moreMyJourney: "Explore my journey", factBased: "LOCATION", factEducation: "EDUCATION", factFocus: "CURRENT FOCUS", factFocusValue: "Web development", factGoal: "GOAL", factGoalValue: "Keep growing as a developer",
    statProjects: "demo project examples", statTech: "technologies explored", statLanguages: "portfolio languages",
    skillsEyebrow: "TOOLS & SKILLS", skillsTitle: 'In progress.<br><span class="muted-heading">Always growing.</span>', skillsNote: "Levels are current self-assessments—not certifications. Edit them to reflect your actual skills.",
    technicalSkills: "Technical", levelGrowing: "Growing", levelLearning: "Learning", database: "Database", softSkills: "Soft skills", softIntro: "Habits I keep practicing while learning and working with others.",
    communication: "Communication", teamwork: "Teamwork", problemSolving: "Problem solving", timeManagement: "Time management", softNote: "Soft skills also grow through practice and experience.",
    projectsEyebrow: "SELECTED WORK", projectsTitle: 'Ideas made into<br><span class="muted-heading">space to experiment.</span>',
    searchPlaceholder: "Search projects...", filterAll: "All", filterWeb: "Web", filterMobile: "Mobile", filterGame: "Game", filterUiux: "UI/UX",
    categoryWeb: "WEB DEVELOPMENT", categoryGame: "GAME DEVELOPMENT", categoryMobile: "MOBILE DEVELOPMENT", categoryUiux: "UI/UX DESIGN", catchthefruitsDesc: "A game about catching fruit in a basket to earn as many points as possible, while avoiding balls that reduce your remaining hearts.", studyflowDesc: "A simple dashboard concept for organizing school tasks and study routines.",
    orchardDesc: "A casual 2D game concept focused on simple controls and a warm visual style.", bloomDesc: "An interface concept exploring habits and daily reflection.", pantryDesc: "A mobile app concept for seeing available ingredients and planning how to use them.",
    liveDemo: "Play Game",  viewDetails: "Details", noProjects: "No projects match your search.", projectPlaceholderNote: "The Scratch game can be opened through the project link.",
    journeyEyebrow: "LEARNING & GROWING", journeyTitle: 'The journey is<br><span class="muted-heading">still being written.</span>', journeyIntro: "Space for experiences, activities, and things learned along the way.",
    now: "CURRENT", schoolTitle: "PPLG education", schoolBadge: "EDUCATION", placeholder: "PLACEHOLDER", schoolDesc: "[School Name] · Software and Game Development. Period: [Start year – expected graduation].",
    activitiesDate: "ACTIVITIES", activitiesTitle: "Organizations & activities", activitiesBadge: "OSIS · ENGLISH CLUB", activitiesDesc: "I participate in the student council (OSIS) to learn organization and teamwork. I also attend English Club to practice English and build confidence in communication.",
    certificates: "CERTIFICATES & AWARDS", certTitlePlaceholder: "HTML Fundamentals", certIssuerPlaceholder: "Issued by: Kevin Spektor · 2026", certificateImage: "VIEW CERTIFICATE", certificateLinkLabel: "Open placeholder certificate image", certificateImageAlt: "Certificate placeholder — replace with your real certificate image",
    contactEyebrow: "LET’S CONNECT", contactTitle: 'Have an idea?<br><span class="accent-text">Let’s talk.</span>', contactIntro: "Open to conversations about learning, project collaborations, or simply exchanging ideas.",
    sendMessage: "Send a message", formPrivacy: "Opens in your email app", yourName: "Your name", yourEmail: "Your email", yourMessage: "Message",
    namePlaceholder: "Name", emailPlaceholder: "name@email.com", messagePlaceholder: "Tell me what’s on your mind...", sendEmail: "Open email app",
    formNameRequired: "Please enter your name.", formEmailInvalid: "Please check your email address.", formMessageRequired: "Please write a message first.", formEmailOpen: "Your email app will open with your message.",
    closingLine: 'Made with curiosity <span>and plenty of coffee.</span>', footerLine: "Learning portfolio · Built with HTML, CSS & JavaScript", rights: "All rights reserved.", downloadCv: "Download CV (PDF)",
    pdfTitle: "PORTFOLIO & CV", pdfSubtitle: "PPLG Student | Aspiring Web Developer", pdfAbout: "ABOUT ME", pdfAboutText: "PPLG student interested in web development. Building foundations through practice, projects, and independent experiments.", pdfEducation: "EDUCATION", pdfSkills: "TECHNOLOGIES IN PROGRESS", pdfProjects: "SCRATCH GAME", pdfAvailability: "This document was generated in your browser."
  }
};

const projectDetails = {
  catchthefruits: {
    title: "Catch The Fruits",
    description: { id: "Game Scratch tentang menangkap buah ke keranjang, mengumpulkan poin sebanyak-banyaknya, dan menghindari bola agar jumlah hati tidak berkurang.", en: "A Scratch game about catching fruit in a basket, collecting as many points as possible, and avoiding balls that reduce the player's remaining hearts." },
    fields: {
      id: [["Latar belakang", "Game ini dibuat sebagai latihan membuat permainan sederhana dengan mekanik menangkap objek dan menghindari rintangan."], ["Tujuan", "Melatih koordinasi pemain sambil mengumpulkan poin sebanyak-banyaknya sebelum permainan berakhir."], ["Permasalahan", "Pemain harus membedakan buah dan bola yang jatuh secara cepat agar tidak kehilangan hati."], ["Cara bermain", "Gerakkan keranjang ke kiri atau kanan untuk menangkap buah. Setiap buah memberi poin, sedangkan bola mengurangi jumlah hati."], ["Teknologi", "Dibuat menggunakan Scratch dengan blok logika, pergerakan, kondisi, variabel, dan deteksi tabrakan."], ["Tantangan", "Mengatur kecepatan objek, posisi jatuh secara acak, skor, dan pengurangan hati agar permainan tetap seimbang."], ["Solusi", "Menggunakan variabel untuk menyimpan skor dan hati serta aturan tabrakan untuk menentukan setiap hasil permainan."], ["Hasil & pembelajaran", "Berhasil membuat game interaktif yang melatih logika permainan. Saya belajar mengatur variabel, event, kondisi, dan pengujian jalannya game."]],
      en: [["Background", "This game was created as a practice project for building a simple game with object-catching and obstacle-avoidance mechanics."], ["Goal", "Train player coordination while collecting as many points as possible before the game ends."], ["Problem", "Players must quickly distinguish falling fruit from balls so they do not lose hearts."], ["How to play", "Move the basket left or right to catch fruit. Each fruit adds points, while a ball reduces the remaining hearts."], ["Technology", "Built with Scratch using movement, logic, condition, variable, and collision-detection blocks."], ["Challenge", "Balance object speed, random falling positions, scoring, and heart deduction."], ["Solution", "Use variables to store score and hearts, along with collision rules to determine each game result."], ["Outcome & learning", "Created an interactive game that demonstrates game logic. I learned to manage variables, events, conditions, and game testing."]]
    }
  },
  orchard: {
    title: "Tiny Orchard",
    description: { id: "Brief konsep game 2D kasual untuk mengeksplorasi kontrol, state permainan, dan umpan balik visual. Ini bukan klaim game yang telah selesai.", en: "A casual 2D game concept brief for exploring controls, game state, and visual feedback. This is not a claim of a completed game." },
    fields: {
      id: [["Latar belakang", "Game sederhana menjadi latihan yang menarik untuk logika interaktif."], ["Tujuan", "Merancang loop permainan singkat yang mudah dipahami."], ["Permasalahan", "Pemain baru perlu memahami tujuan dan kontrol tanpa instruksi panjang."], ["Proses", "Tentukan mekanik inti, sketsa arena, dan rencanakan input serta skor."], ["Teknologi", "JavaScript Canvas (rencana demonstrasi)."], ["Tantangan", "Membuat umpan balik terasa jelas dan input tetap sederhana."], ["Solusi", "Gunakan satu aksi inti, skor visual, dan ronde singkat."], ["Hasil & pembelajaran", "Brief konsep; implementasi dan pengujian masih perlu dilakukan. Belajar memecah mekanik menjadi state kecil."]],
      en: [["Background", "A small game can be an engaging exercise in interactive logic."], ["Goal", "Plan a short, easy-to-understand gameplay loop."], ["Problem", "New players should understand the goal and controls without lengthy instructions."], ["Process", "Define the core mechanic, sketch an arena, and plan input and scoring."], ["Technology", "JavaScript Canvas (demo concept plan)."], ["Challenge", "Make feedback clear while keeping input simple."], ["Solution", "Use one core action, visual scoring, and short rounds."], ["Outcome & learning", "Concept brief; implementation and testing are still needed. Learn to break mechanics into small states."]]
    }
  },
  pantry: {
    title: "Pocket Pantry",
    description: { id: "Konsep aplikasi mobile untuk melihat bahan makanan yang tersedia dan merencanakan penggunaannya. Ini brief demonstrasi, bukan aplikasi yang diklaim sudah dibuat.", en: "A mobile app concept for viewing available ingredients and planning how to use them. This is a demonstration brief, not a claim of a completed app." },
    fields: {
      id: [["Latar belakang", "Bahan makanan yang tersedia di rumah tidak selalu mudah diingat."], ["Tujuan", "Mengeksplorasi cara sederhana mencatat isi pantry dan menemukan kegunaannya."], ["Permasalahan", "Bahan dapat terlupakan sebelum digunakan dan daftar belanja sulit diperbarui."], ["Proses", "Susun kebutuhan pencatatan, sketsa alur mobile, dan rencanakan interaksi daftar."], ["Teknologi", "Konsep UI mobile dan prototype (rencana demonstrasi)."], ["Tantangan", "Membuat penambahan bahan tetap cepat untuk penggunaan sehari-hari."], ["Solusi", "Tampilkan daftar ringkas, pencarian, dan kategori bahan yang mudah dipindai."], ["Hasil & pembelajaran", "Brief konsep; validasi dan prototype masih perlu dibuat. Belajar menjaga alur mobile tetap sederhana."]],
      en: [["Background", "It can be hard to remember which ingredients are already at home."], ["Goal", "Explore a simple way to track pantry items and how to use them."], ["Problem", "Ingredients may be forgotten before use, and shopping lists are hard to keep updated."], ["Process", "Outline tracking needs, sketch a mobile flow, and plan list interactions."], ["Technology", "Mobile UI concept and prototype (demo plan)."], ["Challenge", "Make adding ingredients quick for everyday use."], ["Solution", "Show a concise list, search, and easy-to-scan ingredient categories."], ["Outcome & learning", "Concept brief; validation and prototype still need to be created. Learn to keep mobile flows simple."]]
    }
  },
  bloom: {
    title: "Bloom",
    description: { id: "Eksplorasi konsep antarmuka mobile untuk mencatat kebiasaan dan refleksi harian. Kartu ini placeholder desain, bukan studi kasus klien.", en: "A mobile interface concept for tracking habits and daily reflection. This is a design placeholder, not a client case study." },
    fields: {
      id: [["Latar belakang", "Aplikasi kebiasaan dapat terasa membebani jika dipenuhi target dan notifikasi."], ["Tujuan", "Mengeksplorasi pengalaman refleksi harian yang lebih tenang."], ["Permasalahan", "Mencatat progres perlu cepat dan terasa tidak menghakimi."], ["Proses", "Pikirkan alur harian, hierarki konten, dan rancangan layar mobile."], ["Teknologi", "UI/UX dan prototype (rencana konsep)."], ["Tantangan", "Menyeimbangkan fungsi dengan suasana visual yang ringan."], ["Solusi", "Gunakan satu prompt refleksi, ruang kosong, dan navigasi sederhana."], ["Hasil & pembelajaran", "Brief konsep; prototype interaktif masih perlu dibuat. Belajar bahwa konteks penggunaan membentuk desain."]],
      en: [["Background", "Habit apps can feel demanding when filled with targets and notifications."], ["Goal", "Explore a calmer daily reflection experience."], ["Problem", "Logging progress should be quick and non-judgmental."], ["Process", "Consider a daily flow, content hierarchy, and mobile screen plan."], ["Technology", "UI/UX and prototype (concept plan)."], ["Challenge", "Balance useful features with a light visual tone."], ["Solution", "Use one reflection prompt, breathing room, and simple navigation."], ["Outcome & learning", "Concept brief; an interactive prototype still needs to be built. Learn how context shapes design."]]
    }
  },
};

let currentLanguage = localStorage.getItem("portfolio-language") === "en" ? "en" : "id";
const root = document.documentElement;
const body = document.body;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function renderIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function applyLanguage(language) {
  currentLanguage = language;
  root.lang = language;
  document.title = language === "id" ? "Portfolio — Developer in Progress" : "Portfolio — Developer in Progress";
  $$("[data-i18n]").forEach((element) => {
    const text = translations[language][element.dataset.i18n];
    if (text) element.textContent = text;
  });
  $$("[data-i18n-html]").forEach((element) => {
    const text = translations[language][element.dataset.i18nHtml];
    if (text) element.innerHTML = text;
  });
  $$("[data-i18n-placeholder]").forEach((element) => {
    const text = translations[language][element.dataset.i18nPlaceholder];
    if (text) element.placeholder = text;
  });
  $$("[data-i18n-aria-label]").forEach((element) => {
    const text = translations[language][element.dataset.i18nAriaLabel];
    if (text) element.setAttribute("aria-label", text);
  });
  $$("[data-i18n-alt]").forEach((element) => {
    const text = translations[language][element.dataset.i18nAlt];
    if (text) element.alt = text;
  });
  $(".language-toggle").textContent = language === "id" ? "EN" : "ID";
  $(".language-toggle").setAttribute("aria-label", language === "id" ? "Switch to English" : "Ganti ke bahasa Indonesia");
  $(".contact-email").href = `mailto:${portfolioConfig.email}`;
  $(".contact-email").firstChild.textContent = portfolioConfig.email;
  $$(".hero-meta > span:first-child").forEach((element) => { element.lastChild.textContent = portfolioConfig.city; });
  $$(".fact-row").forEach((element) => {
    const label = $("span", element);
    const value = $("strong", element);
    if (label?.dataset.i18n === "factBased") value.textContent = portfolioConfig.city;
    if (label?.dataset.i18n === "factEducation") value.textContent = `${portfolioConfig.school} · PPLG`;
  });
  $$(".timeline-content p").forEach((element) => {
    if (element.dataset.i18n === "schoolDesc") {
      element.textContent = language === "id"
        ? `${portfolioConfig.school} · ${portfolioConfig.program}. Periode: ${portfolioConfig.educationPeriod}.`
        : `${portfolioConfig.school} · ${portfolioConfig.program}. Period: ${portfolioConfig.educationPeriod}.`;
    }
  });
  $$(".social-links a").forEach((link) => {
    if (link.textContent.includes("GitHub")) link.href = portfolioConfig.github;
  });
  $$(".footer-bottom > a").forEach((link) => { link.href = portfolioConfig.github; });
  $$("[data-project-link]").forEach((link) => {
    const project = portfolioConfig.projects[link.dataset.projectLink];
    const url = project && project.demo;
    link.href = url || "#contact";
    if (url) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.removeAttribute("target");
      link.removeAttribute("rel");
    }
  });
  const name = language === "id" ? portfolioConfig.name : portfolioConfig.name === "[Nama Anda]" ? "[Your Name]" : portfolioConfig.name;
  $("#footer-name").textContent = name;
  const intro = $(".hero-intro");
  intro.innerHTML = language === "id"
    ? `Halo, saya <strong>${name}</strong> — siswa PPLG yang tertarik pada web development dan senang belajar dengan membuat sesuatu.`
    : `Hi, I’m <strong>${name}</strong> — a PPLG student interested in web development and learning by making things.`;
  $("#current-year").textContent = new Date().getFullYear();
  localStorage.setItem("portfolio-language", language);
  renderIcons();
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  const button = $(".theme-toggle");
  button.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon"}"></i>`;
  button.setAttribute("aria-label", theme === "dark"
    ? (currentLanguage === "id" ? "Aktifkan tema terang" : "Switch to light theme")
    : (currentLanguage === "id" ? "Aktifkan tema gelap" : "Switch to dark theme"));
  renderIcons();
}

function filterProjects() {
  const query = $("#project-search").value.trim().toLocaleLowerCase();
  const activeCategory = $(".filter-chip.is-active").dataset.filter;
  let visibleCount = 0;
  $$(".project-card").forEach((card) => {
    const matchesCategory = activeCategory === "all" || card.dataset.category === activeCategory;
    const matchesSearch = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase().includes(query);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });
  $(".empty-state").hidden = visibleCount > 0;
}

function openProjectDetails(projectId) {
  const project = projectDetails[projectId];
  if (!project) return;
  const dialog = $(".project-dialog");
  $("#dialog-title").textContent = project.title;
  $(".dialog-description").textContent = project.description[currentLanguage];
  $(".dialog-grid").replaceChildren(...project.fields[currentLanguage].map(([heading, detail]) => {
    const field = document.createElement("section");
    field.className = "detail-field";
    const title = document.createElement("h3");
    title.textContent = heading;
    const text = document.createElement("p");
    text.textContent = detail;
    field.append(title, text);
    return field;
  }));
  const demoLink = $(".dialog-demo");
  const demoUrl = portfolioConfig.projects[projectId]?.demo;
  demoLink.href = demoUrl || "#contact";
  if (demoUrl) {
    demoLink.target = "_blank";
    demoLink.rel = "noopener noreferrer";
    demoLink.onclick = null;
  } else {
    demoLink.removeAttribute("target");
    demoLink.removeAttribute("rel");
    demoLink.onclick = (event) => {
      event.preventDefault();
      dialog.close();
      $("#contact").scrollIntoView({ behavior: "smooth" });
    };
  }
  dialog.showModal();
}

function escapePdfText(text) {
  return text.normalize("NFKD").replace(/[^\x20-\x7E]/g, "").replace(/([\\()])/g, "\\$1");
}

function buildPdf() {
  const t = translations[currentLanguage];
  const lines = [
    portfolioConfig.name,
    t.pdfSubtitle,
    portfolioConfig.email,
    portfolioConfig.city,
    "",
    t.pdfAbout,
    t.pdfAboutText,
    "",
    t.pdfEducation,
    `${portfolioConfig.school} | ${portfolioConfig.program}`,
    portfolioConfig.educationPeriod,
    "",
    t.pdfSkills,
    "HTML | CSS | JavaScript | Python | PHP | Git & GitHub | Database",
    "",
    t.pdfProjects,
    "Studyflow — Web development concept",
    "Tiny Orchard — Game development concept",
    "Pocket Pantry — Mobile development concept",
    "Bloom — UI/UX design concept",
    "",
    t.pdfAvailability
  ];
  const wrapped = lines.flatMap((line) => {
    if (line.length <= 88) return [line];
    const words = line.split(/\s+/);
    const output = [];
    let current = "";
    words.forEach((word) => {
      if (`${current} ${word}`.trim().length > 88) {
        output.push(current);
        current = word;
      } else current = `${current} ${word}`.trim();
    });
    if (current) output.push(current);
    return output;
  }).slice(0, 44);
  const stream = ["BT", "/F1 10 Tf", "50 790 Td", "14 TL", ...wrapped.flatMap((line, index) => {
    const commands = [];
    if (index) commands.push("T*");
    const heading = [t.pdfAbout, t.pdfEducation, t.pdfSkills, t.pdfProjects].includes(line);
    if (line === portfolioConfig.name) commands.push("/F1 19 Tf");
    else if (heading) commands.push("/F1 11 Tf");
    else if (index === 1) commands.push("/F1 10 Tf");
    commands.push(`(${escapePdfText(line)}) Tj`);
    if (line === portfolioConfig.name || heading) commands.push("/F1 10 Tf");
    return commands;
  }), "ET"].join("\n");
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}\nendstream`
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => { pdf += `${String(offset).padStart(10, "0")} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function downloadCv() {
  const url = URL.createObjectURL(buildPdf());
  const link = document.createElement("a");
  link.href = url;
  link.download = `${portfolioConfig.name.replace(/[\[\]]/g, "").replace(/\s+/g, "-") || "portfolio"}-cv.pdf`;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function initReveal() {
  const items = $$(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-revealed"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((item) => observer.observe(item));
}

function initStats() {
  const items = $$(".stat-number");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => { item.textContent = item.dataset.count; });
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = Number(entry.target.dataset.count);
      const start = performance.now();
      const animate = (time) => {
        const progress = Math.min((time - start) / 700, 1);
        entry.target.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.7 });
  items.forEach((item) => observer.observe(item));
}

$("#project-search").addEventListener("input", filterProjects);
$$(".filter-chip").forEach((button) => button.addEventListener("click", () => {
  $$(".filter-chip").forEach((chip) => {
    const active = chip === button;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  filterProjects();
}));
$$(".details-link[data-project]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    openProjectDetails(button.dataset.project);
  });
});
$(".dialog-close").addEventListener("click", () => $(".project-dialog").close());
$(".project-dialog").addEventListener("click", (event) => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
$(".language-toggle").addEventListener("click", () => applyLanguage(currentLanguage === "id" ? "en" : "id"));
$(".theme-toggle").addEventListener("click", () => applyTheme(root.dataset.theme === "dark" ? "light" : "dark"));

const menuToggle = $(".menu-toggle");
const navLinks = $(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? (currentLanguage === "id" ? "Tutup navigasi" : "Close navigation") : (currentLanguage === "id" ? "Buka navigasi" : "Open navigation"));
  menuToggle.innerHTML = `<i data-lucide="${isOpen ? "x" : "menu"}"></i>`;
  renderIcons();
});
$$(".nav-links > a").forEach((link) => link.addEventListener("click", () => {
  navLinks.classList.remove("is-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  renderIcons();
}));

$("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const status = $("#form-status");
  if (!name || !email || !message) {
    status.textContent = !name ? translations[currentLanguage].formNameRequired : !email ? translations[currentLanguage].formEmailInvalid : translations[currentLanguage].formMessageRequired;
    return;
  }
  const subject = encodeURIComponent(`Portfolio contact — ${name}`);
  const bodyText = encodeURIComponent(`${message}\n\n${currentLanguage === "id" ? "Dari" : "From"}: ${name}\nEmail: ${email}`);
  status.textContent = translations[currentLanguage].formEmailOpen;
  window.location.href = `mailto:${portfolioConfig.email}?subject=${subject}&body=${bodyText}`;
});

$("#download-cv").addEventListener("click", downloadCv);
$(".back-to-top").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => $(".back-to-top").classList.toggle("is-visible", window.scrollY > 560), { passive: true });

root.dataset.theme = localStorage.getItem("portfolio-theme") || "dark";
applyTheme(root.dataset.theme);
applyLanguage(currentLanguage);
initReveal();
initStats();
renderIcons();
window.addEventListener("load", () => {
  window.setTimeout(() => {
    $(".page-loader").classList.add("is-hidden");
    body.classList.remove("is-loading");
  }, 250);
});
