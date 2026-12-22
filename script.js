(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const chapterBtns = Array.from(document.querySelectorAll('.ch-btn'));
  const gotoBtns = Array.from(document.querySelectorAll('[data-goto]'));
  const progressFill = document.getElementById('progress-fill');
  const slideCounter = document.getElementById('slide-counter');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnFullscreen = document.getElementById('btn-fullscreen');

  // Slayt 7: Uygulamalı Kullanım Prompt / Girdi / Çıktı Verileri
  const demoExamples = {
    p1: {
      input: 'GİRDİ: Ders_Notlari.pdf + YouTube Ders Videosu (42 dk)',
      prompt: '"Yüklediğim PDF ve YouTube videosundaki temel kavramları 3 ana başlıkta özetle; her maddenin hangi kaynaktan geldiğini alıntı numarasıyla belirt."',
      outLabel: 'Elde Edilen Çıktı (Doğrulanabilir Alıntılı)',
      points: [
        '1. Kaynak Temelli Çalışma [1]: Model yalnızca yüklenen 2 kaynağa dayanarak kavram tanımlarını hatasız özetledi.',
        '2. Video & PDF Çaprazlaması [2]: YouTube videosundaki uygulama örneğini PDF içindeki teorik başlıkla doğrudan eşleştirdi.',
        '3. Tıklanabilir Referans: [1] ve [2] numaralarına tıklandığında ilgili sayfa ve video zaman damgası anında açıldı.',
      ],
    },
    p2: {
      input: 'GİRDİ: Aynı Defter (PDF + Resmî Dokümantasyon + YouTube)',
      prompt: '"Bu kaynaklara göre 5 slaytlık bir sunum taslağı ve konuyu ölçen 5 adet kısa cevaplı sınav sorusu hazırla."',
      outLabel: 'Elde Edilen Çıktı (Sunum Taslağı & Çalışma Rehberi)',
      points: [
        'Sunum Taslağı: Giriş, temel kavramlar, karşılaştırma, uygulama örneği ve sonuç şeklinde 5 düzenli slayt akışı üretildi.',
        'Sınav Soruları: Her soru doğrudan yüklenen belgedeki anahtar kavramlara göre ve cevap anahtarıyla birlikte oluşturuldu.',
        'Nota Dönüştürme: Çıktı tek tıkla Stüdyo notlarına kaydedilip düzenlenebilir hale getirildi.',
      ],
    },
    p3: {
      input: 'GİRDİ: Stüdyo Paneli -> Zihin Haritası (Mind Map) Aracı',
      prompt: 'Tek tıkla Stüdyo panelinden "Zihin Haritası Oluştur" komutu çalıştırıldı.',
      outLabel: 'Elde Edilen Çıktı (İnteraktif Görsel Harita)',
      points: [
        'Otomatik Dallanma: Tüm kaynaklardaki ana konular merkez düğüm etrafında hiyerarşik alt dallara ayrıldı.',
        'Tıklanabilir Keşif: Herhangi bir alt dala tıklandığında sohbet ekranında o konunun kaynaklı açıklaması açıldı.',
        'Hızlı Tekrar: Karmaşık ders notları tek ekranda görsel olarak özetlendi.',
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

  // Slayt 7: Uygulama Prompt/Çıktı Sekmeleri
  const demoTabs = Array.from(document.querySelectorAll('[data-demo]'));
  const demoInput = document.getElementById('demo-input');
  const demoPrompt = document.getElementById('demo-prompt');
  const demoOutLabel = document.getElementById('demo-out-label');
  const demoPoints = document.getElementById('demo-points');

  demoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const data = demoExamples[tab.dataset.demo];
      if (!data) return;
      demoTabs.forEach((el) => el.classList.toggle('active', el === tab));
      demoInput.textContent = data.input;
      demoPrompt.textContent = data.prompt;
      demoOutLabel.textContent = data.outLabel;
      demoPoints.innerHTML = '';
      data.points.forEach((pt) => {
        const li = document.createElement('li');
        li.textContent = pt;
        demoPoints.appendChild(li);
      });
    });
  });

  goToSlide(0);
})();
