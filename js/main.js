/* ========================================================================= */
/* BÖLÜM: Uygulama Başlatma (DOMContentLoaded)                               */
/* Harici JS kütüphanesi kullanılmaz; konsol hatası olmadan çalışır.         */
/* ========================================================================= */
document.addEventListener("DOMContentLoaded", function () {
  initMobileNavigation();
  initLanguageSwitch();
  initModalityTabs();
  initMatrixFilter();
  initActiveNavTracking();
  initTermTooltips();
});

/* ========================================================================= */
/* BÖLÜM: Dil Tercihi (Language Preference)                                  */
/* Seçilen dil localStorage'da saklanır; dil bağlantıları iki sayfa arasında  */
/* geçiş yapar.                                                              */
/* ========================================================================= */
function initLanguageSwitch() {
  const links = Array.from(document.querySelectorAll("[data-lang-link]"));

  links.forEach(function (link) {
    link.addEventListener("click", function () {
      try {
        const lang = link.getAttribute("data-lang");
        if (lang) {
          localStorage.setItem("bio-bypass-lang", lang);
        }
      } catch (e) {}
    });
  });
}

/* ========================================================================= */
/* BÖLÜM: Mobil Üst Menü (Hamburger) Kontrolü                                */
/* ========================================================================= */
function initMobileNavigation() {
  const toggleBtn = document.querySelector(".navbar__toggle");
  const navMenu = document.getElementById("primary-nav");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Bağlantıya tıklandığında mobil menüyü kapat
  const navLinks = navMenu.querySelectorAll(".navbar__link");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  // ESC tuşu ile açık mobil menüyü kapat
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
      navMenu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.focus();
    }
  });
}

/* ========================================================================= */
/* BÖLÜM: 4 Biyometrik Modalite Sekmeleri                                    */
/* Tıklama ve klavye ok tuşları (ArrowLeft / ArrowRight / Home / End)        */
/* ile erişilebilir sekme geçişi sağlar.                                     */
/* ========================================================================= */
function initModalityTabs() {
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = Array.from(document.querySelectorAll(".modality-panel"));

  if (tabButtons.length === 0 || tabPanels.length === 0) return;

  function activateTab(targetBtn, moveFocus) {
    const targetKey = targetBtn.getAttribute("data-tab");

    tabButtons.forEach(function (btn) {
      const isSelected = btn === targetBtn;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
      btn.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    tabPanels.forEach(function (panel) {
      const matches = panel.getAttribute("data-panel") === targetKey;
      panel.classList.toggle("is-active", matches);
      if (matches) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "");
      }
    });

    if (moveFocus) {
      targetBtn.focus();
    }
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener("click", function () {
      activateTab(btn, false);
    });

    btn.addEventListener("keydown", function (event) {
      let nextIndex = index;

      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabButtons.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabButtons.length - 1;
      } else {
        return;
      }

      event.preventDefault();
      activateTab(tabButtons[nextIndex], true);
    });
  });
}

/* ========================================================================= */
/* BÖLÜM: Saldırı–Savunma Matrisi Filtreleme                                 */
/* Kategori sayaçlarını otomatik hesaplar; yeni satır eklendiğinde           */
/* sayılar kendiliğinden güncellenir.                                        */
/* ========================================================================= */
function initMatrixFilter() {
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const rows = Array.from(document.querySelectorAll(".matrix-row"));
  const pairs = Array.from(document.querySelectorAll(".matrix-pair"));
  const emptyNotice = document.getElementById("matrix-empty");

  if (filterButtons.length === 0 || rows.length === 0) return;

  // Kategori sayaçlarını DOM üzerinden dinamik olarak güncelle
  const counts = { all: rows.length, saldiri: 0, savunma: 0 };
  rows.forEach(function (row) {
    const category = row.getAttribute("data-category");
    if (category && Object.prototype.hasOwnProperty.call(counts, category)) {
      counts[category] += 1;
    }
  });

  Object.keys(counts).forEach(function (key) {
    const countEl = document.querySelector('[data-count="' + key + '"]');
    if (countEl) {
      countEl.textContent = String(counts[key]);
    }
  });

  function applyFilter(selectedFilter) {
    let visibleCount = 0;

    filterButtons.forEach(function (btn) {
      const isActive = btn.getAttribute("data-filter") === selectedFilter;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    rows.forEach(function (row) {
      const category = row.getAttribute("data-category");
      const shouldShow = selectedFilter === "all" || category === selectedFilter;

      if (shouldShow) {
        row.removeAttribute("hidden");
        visibleCount += 1;
      } else {
        row.setAttribute("hidden", "");
      }
    });

    // Eşleşmiş çift kartların bağlantı çubuğunu ve görünürlüğünü filtreye göre ayarla
    pairs.forEach(function (pair) {
      const visibleInPair = pair.querySelectorAll(".matrix-row:not([hidden])").length;
      const connector = pair.querySelector(".matrix-connector");

      if (visibleInPair === 0) {
        pair.setAttribute("hidden", "");
      } else {
        pair.removeAttribute("hidden");
      }

      if (connector) {
        if (visibleInPair >= 2 && selectedFilter === "all") {
          connector.removeAttribute("hidden");
        } else {
          connector.setAttribute("hidden", "");
        }
      }
    });

    if (emptyNotice) {
      if (visibleCount === 0) {
        emptyNotice.removeAttribute("hidden");
      } else {
        emptyNotice.setAttribute("hidden", "");
      }
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const filterValue = btn.getAttribute("data-filter") || "all";
      applyFilter(filterValue);
    });
  });
}

/* ========================================================================= */
/* BÖLÜM: Kaydırmaya Göre Aktif Üst Menü Bağlantısı                          */
/* IntersectionObserver desteklemeyen ortamlarda sessizce atlanır.           */
/* ========================================================================= */
function initActiveNavTracking() {
  if (!("IntersectionObserver" in window)) return;

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".navbar__link"));

  if (sections.length === 0 || navLinks.length === 0) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const id = entry.target.getAttribute("id");
        navLinks.forEach(function (link) {
          const isMatch = link.getAttribute("href") === "#" + id;
          link.classList.toggle("is-active", isMatch);
        });
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

/* ========================================================================= */
/* BÖLÜM: Tıklanabilir Kavram Bilgi Kutucuğu (Glossary Popover)              */
/* Yeni terim eklemek için aşağıdaki GLOSSARY nesnesine anahtar/değer ekleyin*/
/* ve HTML'de <button class="term" data-term="anahtar"> kullanın.            */
/* ========================================================================= */
function initTermTooltips() {
  const GLOSSARY_TR = {
    pad: {
      title: "PAD (Sunum Saldırısı Tespiti)",
      body: "Kameraya veya mikrofona fiziksel bir sahte nesne (baskı fotoğraf, ekran tekrarı, silikon maske) sunularak yapılan kandırma girişimlerini yakalayan güvenlik kontrolüdür. ISO/IEC 30107-3 standardı bu testlerin kurallarını tanımlar."
    },
    apcer: {
      title: "APCER ve BPCER",
      body: "Biyometrik güvenlik testlerinin iki temel hata ölçüsüdür: APCER sahte bir saldırının yanlışlıkla 'gerçek' kabul edilme oranını, BPCER ise gerçek bir kullanıcının yanlışlıkla reddedilme oranını gösterir."
    },
    deepfake: {
      title: "Deepfake (Sentetik Video)",
      body: "Yapay zekanın bir kişinin yüzünü başka bir videoya gerçekçi biçimde yerleştirmesi ya da tek bir fotoğraftan konuşabilen, mimik yapabilen sahte video üretmesidir."
    },
    "sanal-kamera": {
      title: "Sanal Kamera Enjeksiyonu (IAD)",
      body: "Gerçek kamera sensörü yerine yazılımla oluşturulan sahte bir video akışının doğrudan uygulamaya verilmesidir. Bu saldırıyı yakalamaya Enjeksiyon Saldırısı Tespiti (IAD) denir; CEN/TS 18099 bu alanı standartlaştırır."
    },
    asv: {
      title: "ASV (Otomatik Konuşmacı Doğrulama)",
      body: "Sesin tonu, tınısı ve frekans özelliklerini analiz ederek konuşan kişinin kayıtlı kullanıcıyla aynı kişi olup olmadığını doğrulayan sistemdir."
    },
    "cm-sasv": {
      title: "CM ve SASV",
      body: "CM (Karşı Önlem), gelen sesin gerçek insan mı yoksa yapay zeka üretimi mi olduğunu ayırır. SASV ise kimlik eşleştirme ile sahte ses tespitini tek bir doğrulama katmanında birleştirir."
    },
    "tts-vc": {
      title: "TTS / VC (Ses Klonlama)",
      body: "TTS (Metinden Sese), yazılan bir cümleyi hedef kişinin sesiyle okutur. VC (Ses Dönüştürme) ise saldırganın kendi sesini hedef kişinin ses tonuna çevirir."
    },
    asvspoof: {
      title: "ASVspoof 5",
      body: "Yaklaşık 2.000 konuşmacı ve 32 farklı yapay ses üretme algoritması kullanarak sahte ses dedektörlerini gerçek dünya gürültü ve sıkıştırma koşullarında sınayan uluslararası kıyaslama çalışmasıdır."
    },
    rppg: {
      title: "rPPG (Uzaktan Nabız Ölçümü)",
      body: "Kalp her attığında cilt altındaki kan akışı çok hafif değişir. Kameralar insan gözünün göremediği bu mikro renk değişimini ölçerek karşısındaki yüzün canlı olup olmadığını kontrol eder."
    },
    reenactment: {
      title: "Yüz Animasyonu (Reenactment)",
      body: "Bir kişinin canlı mimiklerini, göz kırpmasını ve baş hareketlerini başka bir kişinin fotoğrafına veya yüzüne gerçek zamanlı olarak aktaran yapay zeka tekniğidir."
    },
    reppg: {
      title: "rePPG (Sentetik Nabız Ekleme)",
      body: "2026 tarihli bu araştırma, bir videonun yüz görünümünü bozmadan cilt bölgesine sonradan yapay bir nabız sinyali yazarak salt rPPG tabanlı canlılık kontrollerinin yanıltılabileceğini göstermiştir."
    },
    davranissal: {
      title: "Tuş ve İmleç Dinamiği",
      body: "Tuşa basılı kalma süresi, iki tuş arası bekleme aralığı, fare hızı, ivmesi ve kıvrımı gibi oturum boyunca oluşan kişisel kullanım alışkanlıklarının bütünüdür."
    },
    cgan: {
      title: "cGAN / LSTM-cGAN",
      body: "Gerçek kullanıcıların yazım verilerini öğrenerek insan ritmine benzeyen yeni ve sahte tuş zamanlama dizileri üretebilen koşullu üretken yapay zeka ağlarıdır."
    },
    dmtg: {
      title: "Difüzyon Ağı (DMTG)",
      body: "Rastgele gürültüyü adım adım gerçekçi veriye dönüştüren modern yapay zeka modelidir. DMTG, bunu insan gibi hızlanıp yavaşlayan ve kıvrılan fare hareketleri sentezlemek için kullanır."
    },
    attestation: {
      title: "Cihaz Doğrulama (Attestation)",
      body: "Apple App Attest veya Google Play Integrity gibi sistemlerin, uygulamanın değiştirilmemiş olduğunu ve gerçek, güvenli bir cihazda çalıştığını donanım düzeyinde kriptografik olarak doğrulamasıdır."
    },
    rasp: {
      title: "RASP (Çalışma Zamanı Koruması)",
      body: "Uygulama çalışırken bellekte hata ayıklayıcı veya kamera/API akışına araya giren kancalama araçlarını (örn. Frida) tespit edip engelleyen güvenlik katmanıdır."
    },
    fido2: {
      title: "FIDO2 / Passkey",
      body: "Biyometrik doğrulamayı cihazın güvenli donanımında (Secure Enclave / TEE) tutan ve sunucuya ham yüz/ses verisi yerine alan adına bağlı kriptografik imza gönderen modern kimlik doğrulama standardıdır."
    }
  };

  const GLOSSARY_EN = {
    pad: {
      title: "PAD (Presentation Attack Detection)",
      body: "A security control that catches spoofing attempts where a physical fake object (printed photo, screen replay, silicone mask) is presented to the camera or microphone. The ISO/IEC 30107-3 standard defines the rules for these tests."
    },
    apcer: {
      title: "APCER & BPCER",
      body: "The two core error metrics of biometric security testing: APCER shows the rate at which a fake attack is falsely accepted as 'real', while BPCER shows the rate at which a genuine user is falsely rejected."
    },
    deepfake: {
      title: "Deepfake (Synthetic Video)",
      body: "AI realistically superimposes a person's face onto another video, or generates a fake video that can talk and emote from a single photo."
    },
    "sanal-kamera": {
      title: "Virtual Camera Injection (IAD)",
      body: "Feeding a software-generated fake video stream directly into the application instead of the real camera sensor. Detecting this attack is called Injection Attack Detection (IAD); CEN/TS 18099 standardises this field."
    },
    asv: {
      title: "ASV (Automatic Speaker Verification)",
      body: "A system that analyses the tone, timbre and frequency features of a voice to verify whether the speaker matches the enrolled user."
    },
    "cm-sasv": {
      title: "CM & SASV",
      body: "CM (Countermeasure) separates whether incoming audio comes from a real human or is AI-generated. SASV combines identity matching and spoof detection in a single verification layer."
    },
    "tts-vc": {
      title: "TTS / VC (Voice Cloning)",
      body: "TTS (Text-to-Speech) reads a written sentence in the target person's voice. VC (Voice Conversion) transforms the attacker's own voice into the target person's voice."
    },
    asvspoof: {
      title: "ASVspoof 5",
      body: "An international benchmark that tests synthetic voice detectors under real-world noise and compression using about 2,000 speakers and 32 different voice synthesis algorithms."
    },
    rppg: {
      title: "rPPG (Remote Pulse Measurement)",
      body: "With every heartbeat, blood flow beneath the skin changes very slightly. Cameras measure this micro colour change, invisible to the human eye, to check whether the face in front of them is live."
    },
    reenactment: {
      title: "Face Reenactment",
      body: "An AI technique that transfers a person's live facial expressions, blinks and head movements onto another person's photo or face in real time."
    },
    reppg: {
      title: "rePPG (Synthetic Pulse Injection)",
      body: "This 2026 study showed that pulse-only liveness checks can be fooled by writing an artificial pulse signal onto the skin area of a video afterwards without distorting its appearance."
    },
    davranissal: {
      title: "Keystroke & Cursor Dynamics",
      body: "The full set of personal usage habits formed during a session, such as key dwell time, inter-key latency, mouse speed, acceleration and curvature."
    },
    cgan: {
      title: "cGAN / LSTM-cGAN",
      body: "Conditional generative AI networks that learn from real users' typing data and can produce new, fake keystroke timing sequences resembling human rhythm."
    },
    dmtg: {
      title: "Diffusion Network (DMTG)",
      body: "A modern AI model that turns random noise into realistic data step by step. DMTG uses this to synthesise mouse movements that speed up, slow down and curve like a human's."
    },
    attestation: {
      title: "Device Attestation",
      body: "Systems such as Apple App Attest or Google Play Integrity cryptographically verify at the hardware level that the app is unmodified and running on a genuine, secure device."
    },
    rasp: {
      title: "RASP (Runtime Application Self-Protection)",
      body: "A security layer that detects and blocks debuggers or hooking tools (e.g. Frida) that intercept camera/API streams or memory while the app is running."
    },
    fido2: {
      title: "FIDO2 / Passkey",
      body: "A modern authentication standard that keeps biometric verification inside the device's secure hardware (Secure Enclave / TEE) and sends a domain-bound cryptographic signature to the server instead of raw face/voice data."
    }
  };

  const isEnglish = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  const GLOSSARY = isEnglish ? GLOSSARY_EN : GLOSSARY_TR;

  const popover = document.getElementById("term-popover");
  const titleEl = document.getElementById("term-popover-title");
  const bodyEl = document.getElementById("term-popover-body");
  const closeBtn = popover ? popover.querySelector(".term-popover__close") : null;
  const termButtons = Array.from(document.querySelectorAll(".term[data-term]"));

  if (!popover || !titleEl || !bodyEl || termButtons.length === 0) return;

  let activeButton = null;

  function closePopover(restoreFocus) {
    if (popover.hasAttribute("hidden")) return;
    popover.setAttribute("hidden", "");
    if (activeButton) {
      activeButton.setAttribute("aria-expanded", "false");
      if (restoreFocus) activeButton.focus();
      activeButton = null;
    }
  }

  function positionPopover(triggerBtn) {
    const rect = triggerBtn.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const margin = 12;

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));

    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 10);
    }

    popover.style.left = left + "px";
    popover.style.top = top + "px";
  }

  function openPopover(triggerBtn) {
    const key = triggerBtn.getAttribute("data-term");
    const entry = GLOSSARY[key];
    if (!entry) return;

    if (activeButton && activeButton !== triggerBtn) {
      activeButton.setAttribute("aria-expanded", "false");
    }

    activeButton = triggerBtn;
    activeButton.setAttribute("aria-expanded", "true");
    titleEl.textContent = entry.title;
    bodyEl.textContent = entry.body;

    popover.removeAttribute("hidden");
    positionPopover(triggerBtn);
  }

  termButtons.forEach(function (btn) {
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", "term-popover");

    btn.addEventListener("click", function (event) {
      event.stopPropagation();
      if (activeButton === btn && !popover.hasAttribute("hidden")) {
        closePopover(false);
      } else {
        openPopover(btn);
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      closePopover(true);
    });
  }

  // Dışarı tıklandığında kutucuğu kapat
  document.addEventListener("click", function (event) {
    if (popover.hasAttribute("hidden")) return;
    if (!popover.contains(event.target) && !event.target.closest(".term")) {
      closePopover(false);
    }
  });

  // Escape ile kutucuğu kapat
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closePopover(true);
    }
  });

  // Sekme değişiminde veya pencere boyutlandırma/kaydırmada konumu koru ya da kapat
  document.querySelectorAll(".tab-btn").forEach(function (tabBtn) {
    tabBtn.addEventListener("click", function () {
      closePopover(false);
    });
  });

  window.addEventListener("resize", function () {
    if (activeButton && !popover.hasAttribute("hidden")) {
      positionPopover(activeButton);
    }
  });

  window.addEventListener(
    "scroll",
    function () {
      if (activeButton && !popover.hasAttribute("hidden")) {
        closePopover(false);
      }
    },
    { passive: true }
  );
}
