(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const chapterPills = Array.from(document.querySelectorAll('.chapter-pill'));
  const gotoButtons = Array.from(document.querySelectorAll('[data-goto]'));
  const dockDotsContainer = document.getElementById('dock-dots');
  const slideFraction = document.getElementById('slide-fraction');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  // Slayt 3: İnteraktif Kaynak Alıntısı Verileri
  const citeData = {
    1: {
      source: 'Kaynak [1] • Arastirma_Raporu.pdf (Sayfa 14)',
      text: '"Otomatik kaynak özetleme kullanan ekipler, literatür ve belge inceleme süresini ortalama %60 kısalttı."',
    },
    2: {
      source: 'Kaynak [2] • Ekip_Verimlilik_Notu.docx (Bölüm 3)',
      text: '"Tüm toplantı ve dokümanların tek defterde toplanması, ekipler arası bilgi tutarsızlığını belirgin şekilde azalttı."',
    },
  };

  // Slayt 6: İnteraktif Studio Önizleme Verileri
  const studioData = {
    guide: {
      kicker: 'OTOMATİK ÇIKTI ÖNİZLEMESİ',
      title: 'Çalışma Rehberi (Study Guide)',
      desc: 'Yüklediğiniz tüm ders notlarından tek tıklamayla kısa cevaplı sınav soruları, deneme soruları ve temel kavramlar sözlüğü üretir.',
      tags: ['10 Örnek Sınav Sorusu', 'Anahtar Kavramlar', 'Cevap Anahtarı'],
    },
    brief: {
      kicker: 'HIZLI YÖNETİCİ ÖZETİ',
      title: 'Brifing Dokümanı',
      desc: 'Yüzlerce sayfalık rapor veya makalenin en kritik çıkarımlarını, temel argümanlarını ve sonuçlarını düzenli başlıklar halinde sunar.',
      tags: ['Ana Temalar', 'Kritik Bulgular', 'Özet Sonuçlar'],
    },
    faq: {
      kicker: 'SORU & CEVAP SETİ',
      title: 'Sık Sorulan Sorular (SSS)',
      desc: 'Konuya dair akla gelebilecek en önemli soruları belirler ve yalnızca kaynaklarınıza dayanan net yanıtlar oluşturur.',
      tags: ['Otomatik Soru Listesi', 'Doğrulanmış Yanıtlar', 'Hızlı Tekrar'],
    },
    timeline: {
      kicker: 'GÖRSEL VE KRONOLOJİK AKIŞ',
      title: 'Zaman Çizelgesi & Zihin Haritası',
      desc: 'Belgelerdeki olayları tarih sırasına dizer ve kavramlar arasındaki ilişkileri tek bakışta kavranacak görsel haritalara dönüştürür.',
      tags: ['Kronolojik Sıra', 'Kavram İlişkileri', 'Görsel Hafıza'],
    },
  };

  let currentIndex = 0;

  // Alt Dock Noktalarını Oluştur
  const dockDots = slides.map((_, idx) => {
    const dot = document.createElement('button');
    dot.className = 'dock-dot';
    dot.setAttribute('aria-label', `Slayt ${idx + 1}`);
    dot.addEventListener('click', () => goToSlide(idx));
    dockDotsContainer.appendChild(dot);
    return dot;
  });

  function formatNumber(n) {
    return String(n).padStart(2, '0');
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;

    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'is-prev');
      if (i === currentIndex) {
        slide.classList.add('active');
      } else if (i < currentIndex) {
        slide.classList.add('is-prev');
      }
    });

    const activeSlide = slides[currentIndex];
    const speakerKey = activeSlide.dataset.speaker || 'nurettin';
    document.body.dataset.theme = speakerKey;

    slideFraction.textContent = `${formatNumber(currentIndex + 1)} / ${formatNumber(slides.length)}`;

    chapterPills.forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.speaker === speakerKey);
    });

    dockDots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === slides.length - 1;
  }

  // Navigasyon Olayları
  btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
  btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));

  gotoButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.goto);
      if (!Number.isNaN(target)) goToSlide(target);
    });
  });

  // Tam Ekran
  btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  // Klavye Kısayolları
  document.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
      event.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (event.key === 'f' || event.key === 'F') {
      btnFullscreen.click();
    } else if (event.key === 'Home') {
      goToSlide(0);
    } else if (event.key === 'End') {
      goToSlide(slides.length - 1);
    }
  });

  // Dokunmatik Kaydırma
  let touchStartX = 0;
  const deck = document.getElementById('deck');
  deck.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  deck.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(delta) > 50) {
      if (delta < 0) goToSlide(currentIndex + 1);
      else goToSlide(currentIndex - 1);
    }
  }, { passive: true });

  // Slayt 3: Alıntı Butonları Etkileşimi
  const citeBtns = Array.from(document.querySelectorAll('.cite-btn'));
  const citeSourceName = document.getElementById('cite-source-name');
  const citeSourceText = document.getElementById('cite-source-text');

  citeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.cite;
      const item = citeData[key];
      if (!item) return;
      citeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      citeSourceName.textContent = item.source;
      citeSourceText.textContent = item.text;
    });
  });

  // Slayt 6: Studio Sekmeleri Etkileşimi
  const studioTabs = Array.from(document.querySelectorAll('.studio-tab'));
  const studioKicker = document.getElementById('studio-kicker');
  const studioTitle = document.getElementById('studio-title');
  const studioDesc = document.getElementById('studio-desc');
  const studioTags = document.getElementById('studio-tags');

  studioTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.studio;
      const data = studioData[key];
      if (!data) return;
      studioTabs.forEach((t) => t.classList.toggle('active', t === tab));
      studioKicker.textContent = data.kicker;
      studioTitle.textContent = data.title;
      studioDesc.textContent = data.desc;
      studioTags.innerHTML = '';
      data.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        studioTags.appendChild(span);
      });
    });
  });

  // Slayt 7: Podcast Sunucuları Sırayla Vurgulansın
  const hostPills = Array.from(document.querySelectorAll('.host-pill'));
  if (hostPills.length === 2) {
    let activeHost = 0;
    setInterval(() => {
      activeHost = activeHost === 0 ? 1 : 0;
      hostPills[0].classList.toggle('speaking', activeHost === 0);
      hostPills[1].classList.toggle('speaking', activeHost === 1);
    }, 3200);
  }

  // Spotlight Kart İmleç Takibi
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  goToSlide(0);
})();
