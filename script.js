(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const chapterBtns = Array.from(document.querySelectorAll('.ch-btn'));
  const gotoBtns = Array.from(document.querySelectorAll('[data-goto]'));
  const progressFill = document.getElementById('progress-fill');
  const slideCounter = document.getElementById('slide-counter');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  // Slayt 3: İnteraktif Alıntı Verileri
  const citeData = {
    1: {
      ref: 'Kaynak [1] — Verimlilik_Raporu.pdf, Sayfa 14',
      quote: '"Kaynak tabanlı yapay zeka asistanları kullanan ekipler, belge okuma ve literatür tarama süresini ortalama %60 kısalttı."',
    },
    2: {
      ref: 'Kaynak [2] — Toplanti_Ozeti_2026.docx, Bölüm 2',
      quote: '"Video ve ses kayıtlarının tek defterde otomatik özetlenmesi, ekip içi tekrar eden bilgilendirme toplantılarını belirgin şekilde azalttı."',
    },
  };

  // Slayt 6: Stüdyo Üretim Araçları Verileri
  const studioTools = {
    slides: {
      kicker: 'SUNUM HAZIRLAMA',
      title: 'Sunum ve Slayt Taslağı Oluşturma',
      desc: 'Yüklediğiniz rapor, makale veya ders notlarını analiz ederek bölüm başlıklarını, her slaytta yer alacak ana maddeleri ve anlatım sırasını saniyeler içinde hazırlar.',
      points: [
        'Slayt başlıkları ve alt konu dağılımı',
        'Her slayt için 3-4 vurucu özet madde',
        'Kaynak belgelerden seçilmiş kanıt ve veriler',
      ],
    },
    mindmap: {
      kicker: 'GÖRSEL KAVRAM HARİTASI',
      title: 'İnteraktif Zihin Haritası (Mind Map)',
      desc: 'Tüm kaynaklardaki ana kavramları ve alt başlıkları dallanan bir harita olarak çizer. Herhangi bir dala tıkladığınızda o başlıkla ilgili detaylı açıklamayı anında sohbete getirir.',
      points: [
        'Büyük konuyu tek bakışta görebilme',
        'Tıklanabilir alt başlıklarla derinleşme',
        'Karmaşık ders ve raporlarda görsel hafıza desteği',
      ],
    },
    study: {
      kicker: 'SINAV VE TEKRAR HAZIRLIĞI',
      title: 'Çalışma Rehberi (Study Guide)',
      desc: 'Ders notlarınızdan ve kitap bölümlerinden otomatik olarak açık uçlu sınav soruları, kısa cevaplı testler ve temel kavramlar sözlüğü oluşturur.',
      points: [
        'Cevap anahtarlı örnek sınav soruları',
        'Konuya özgü terimler ve tanımlar sözlüğü',
        'Eksik kalınan noktalar için hızlı tekrar listesi',
      ],
    },
    brief: {
      kicker: 'RAPORLAMA VE KRONOLOJİ',
      title: 'Brifing Dokümanı ve Zaman Çizelgesi',
      desc: 'Uzun metinlerin ana fikrini yönetici özeti formatına getirir, sık sorulan soruları listeler ve belgelerdeki olayları tarih sırasına göre dizer.',
      points: [
        'Tek sayfada okunabilir yönetici özeti (Briefing Doc)',
        'Otomatik Sık Sorulan Sorular (SSS) seti',
        'Tarih ve olay odaklı kronolojik Zaman Çizelgesi',
      ],
    },
  };

  let currentIndex = 0;

  function pad(n) {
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

    const chapter = slides[currentIndex].dataset.chapter || 'nurettin';
    document.body.dataset.chapter = chapter;

    slideCounter.textContent = `${pad(currentIndex + 1)} / ${pad(slides.length)}`;
    progressFill.style.width = `${((currentIndex + 1) / slides.length) * 100}%`;

    chapterBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.chapter === chapter);
    });

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === slides.length - 1;
  }

  btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
  btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));

  gotoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.goto);
      if (!Number.isNaN(target)) goToSlide(target);
    });
  });

  btnFullscreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
    } else if (e.key === 'f' || e.key === 'F') {
      btnFullscreen.click();
    } else if (e.key === 'Home') {
      goToSlide(0);
    } else if (e.key === 'End') {
      goToSlide(slides.length - 1);
    }
  });

  // Dokunmatik kaydırma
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

  // Slayt 3: Alıntı Butonları
  const citeBtns = Array.from(document.querySelectorAll('.cite-tag'));
  const citeRef = document.getElementById('cite-ref');
  const citeQuote = document.getElementById('cite-quote');

  citeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = citeData[btn.dataset.cite];
      if (!item) return;
      citeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      citeRef.textContent = item.ref;
      citeQuote.textContent = item.quote;
    });
  });

  // Slayt 6: Stüdyo Sekmeleri
  const stItems = Array.from(document.querySelectorAll('.st-item'));
  const toolKicker = document.getElementById('tool-kicker');
  const toolTitle = document.getElementById('tool-title');
  const toolDesc = document.getElementById('tool-desc');
  const toolPoints = document.getElementById('tool-points');

  stItems.forEach((item) => {
    item.addEventListener('click', () => {
      const data = studioTools[item.dataset.tool];
      if (!data) return;
      stItems.forEach((el) => el.classList.toggle('active', el === item));
      toolKicker.textContent = data.kicker;
      toolTitle.textContent = data.title;
      toolDesc.textContent = data.desc;
      toolPoints.innerHTML = '';
      data.points.forEach((pt) => {
        const li = document.createElement('li');
        li.textContent = pt;
        toolPoints.appendChild(li);
      });
    });
  });

  goToSlide(0);
})();
