(() => {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const speakerTabs = Array.from(document.querySelectorAll('.speaker-tab'));
  const progressBar = document.getElementById('progress-bar');
  const currentSlideNum = document.getElementById('current-slide-num');
  const totalSlideNum = document.getElementById('total-slide-num');
  const currentSectionLabel = document.getElementById('current-section-label');

  const notesPanel = document.getElementById('notes-panel');
  const notesSpeaker = document.getElementById('notes-speaker');
  const notesText = document.getElementById('notes-text');

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnToggleNotes = document.getElementById('btn-toggle-notes');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnScriptModal = document.getElementById('btn-script-modal');

  const scriptModal = document.getElementById('script-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const modalScriptList = document.getElementById('modal-script-list');
  const modalFilters = Array.from(document.querySelectorAll('.filter-chip'));

  const speakerColors = {
    nurettin: '#2563eb',
    duygu: '#0d9488',
    haci: '#d97706',
    irem: '#7c3aed',
  };

  let currentIndex = 0;
  let activeFilter = 'all';

  totalSlideNum.textContent = String(slides.length);

  function renderSlide(index) {
    if (index < 0 || index >= slides.length) return;
    currentIndex = index;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentIndex);
    });

    const activeSlide = slides[currentIndex];
    const speakerKey = activeSlide.dataset.speaker || 'nurettin';
    const speakerName = activeSlide.dataset.speakerName || '';
    const sectionName = activeSlide.dataset.section || '';
    const noteEl = activeSlide.querySelector('.speaker-note-data');

    currentSlideNum.textContent = String(currentIndex + 1);
    currentSectionLabel.textContent = sectionName;

    notesSpeaker.textContent = speakerName;
    notesText.textContent = noteEl ? noteEl.textContent.trim() : '';

    const progressPercent = ((currentIndex + 1) / slides.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
    progressBar.style.backgroundColor = speakerColors[speakerKey] || '#2563eb';

    speakerTabs.forEach((tab) => {
      tab.classList.toggle('active', tab.dataset.speaker === speakerKey);
    });

    btnPrev.disabled = currentIndex === 0;
    btnNext.disabled = currentIndex === slides.length - 1;
  }

  function renderScriptModalList() {
    modalScriptList.innerHTML = '';

    slides.forEach((slide, index) => {
      const speakerKey = slide.dataset.speaker || 'nurettin';
      if (activeFilter !== 'all' && speakerKey !== activeFilter) return;

      const speakerName = slide.dataset.speakerName || '';
      const heading = slide.querySelector('h1, h2');
      const titleText = heading ? heading.textContent.trim() : `Slayt ${index + 1}`;
      const noteEl = slide.querySelector('.speaker-note-data');
      const noteContent = noteEl ? noteEl.textContent.trim() : '';

      const card = document.createElement('div');
      card.className = 'script-card';

      const top = document.createElement('div');
      top.className = 'script-card-top';

      const jumpBtn = document.createElement('button');
      jumpBtn.className = 'script-slide-link';
      jumpBtn.textContent = `Slayt ${index + 1}: ${titleText}`;
      jumpBtn.addEventListener('click', () => {
        renderSlide(index);
        closeModal();
      });

      const badge = document.createElement('span');
      badge.className = `speaker-badge badge-${speakerKey}`;
      badge.textContent = speakerName;

      top.appendChild(jumpBtn);
      top.appendChild(badge);

      const paragraph = document.createElement('p');
      paragraph.textContent = noteContent;

      card.appendChild(top);
      card.appendChild(paragraph);
      modalScriptList.appendChild(card);
    });
  }

  function openModal() {
    renderScriptModalList();
    scriptModal.hidden = false;
  }

  function closeModal() {
    scriptModal.hidden = true;
  }

  function toggleNotes() {
    const isHidden = notesPanel.classList.toggle('is-hidden');
    btnToggleNotes.classList.toggle('active', !isHidden);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  btnPrev.addEventListener('click', () => renderSlide(currentIndex - 1));
  btnNext.addEventListener('click', () => renderSlide(currentIndex + 1));
  btnToggleNotes.addEventListener('click', toggleNotes);
  btnFullscreen.addEventListener('click', toggleFullscreen);
  btnScriptModal.addEventListener('click', openModal);
  btnCloseModal.addEventListener('click', closeModal);

  scriptModal.addEventListener('click', (event) => {
    if (event.target === scriptModal) closeModal();
  });

  speakerTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetIndex = Number(tab.dataset.goto);
      if (!Number.isNaN(targetIndex)) {
        renderSlide(targetIndex);
      }
    });
  });

  modalFilters.forEach((chip) => {
    chip.addEventListener('click', () => {
      activeFilter = chip.dataset.filter || 'all';
      modalFilters.forEach((c) => c.classList.toggle('active', c === chip));
      renderScriptModalList();
    });
  });

  document.addEventListener('keydown', (event) => {
    if (!scriptModal.hidden) {
      if (event.key === 'Escape') closeModal();
      return;
    }

    if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'PageDown') {
      event.preventDefault();
      renderSlide(currentIndex + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
      event.preventDefault();
      renderSlide(currentIndex - 1);
    } else if (event.key === 'n' || event.key === 'N') {
      toggleNotes();
    } else if (event.key === 'f' || event.key === 'F') {
      toggleFullscreen();
    }
  });

  // Dokunmatik kaydırma desteği
  let touchStartX = 0;
  const viewport = document.getElementById('slides-viewport');

  viewport.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  viewport.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(deltaX) > 50) {
      if (deltaX < 0) renderSlide(currentIndex + 1);
      else renderSlide(currentIndex - 1);
    }
  }, { passive: true });

  renderSlide(0);
})();
