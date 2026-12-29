(function () {
  'use strict';

  const LOGICAL_WIDTH = 1280;
  const LOGICAL_HEIGHT = 720;
  const MOBILE_BREAKPOINT = 768;

  const appEl = document.getElementById('presentation-app');
  const stageWrapper = document.getElementById('stage-wrapper');
  const slideViewport = document.getElementById('slide-viewport');
  const slideCanvas = document.getElementById('slide-canvas');
  const progressFill = document.getElementById('top-progress-fill');

  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const slideSelect = document.getElementById('slide-select');
  const slideCounter = document.getElementById('slide-counter');

  const notesToggleBtn = document.getElementById('notes-toggle-btn');
  const notesPanel = document.getElementById('notes-panel');
  const closeNotesBtn = document.getElementById('close-notes-btn');
  const notesSlideBadge = document.getElementById('notes-slide-badge');
  const notesBody = document.getElementById('notes-body');

  const fullscreenBtn = document.getElementById('fullscreen-btn');
  const fsEnterIcon = document.getElementById('fs-enter-icon');
  const fsExitIcon = document.getElementById('fs-exit-icon');
  const fullscreenLabel = document.getElementById('fullscreen-label');

  const slides = window.DAY1_SLIDES || [];
  let currentIndex = 0;
  let isFullscreen = false;
  let idleTimer = null;

  function init() {
    if (!slides.length) return;

    populateSlideSelector();

    const hashMatch = window.location.hash.match(/^#slide-(\d+)$/);
    if (hashMatch) {
      const idx = parseInt(hashMatch[1], 10) - 1;
      if (idx >= 0 && idx < slides.length) {
        currentIndex = idx;
      }
    }

    renderSlide(currentIndex, false);
    updateCanvasScale();
    bindEvents();
  }

  function populateSlideSelector() {
    slideSelect.innerHTML = '';
    slides.forEach((slide, idx) => {
      const option = document.createElement('option');
      option.value = String(idx);
      option.textContent = `${idx + 1}. ${slide.shortTitle}`;
      slideSelect.appendChild(option);
    });
  }

  function renderSlide(index, animate = true) {
    currentIndex = Math.max(0, Math.min(index, slides.length - 1));
    const slide = slides[currentIndex];

    if (animate) {
      slideCanvas.classList.add('is-transitioning');
      setTimeout(() => {
        slideCanvas.innerHTML = slide.render();
        slideCanvas.classList.remove('is-transitioning');
      }, 90);
    } else {
      slideCanvas.innerHTML = slide.render();
    }

    // Update controls & progress
    const slideNum = currentIndex + 1;
    slideCounter.textContent = `${slideNum} / ${slides.length}`;
    slideSelect.value = String(currentIndex);
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === slides.length - 1;

    const pct = (slideNum / slides.length) * 100;
    progressFill.style.width = `${pct}%`;

    // Update speaker notes
    renderNotes(slide, slideNum);

    // Scroll mobile stage back to top on slide change
    if (window.innerWidth < MOBILE_BREAKPOINT && !isFullscreen) {
      stageWrapper.scrollTop = 0;
    }

    // Update URL hash cleanly
    if (history.replaceState) {
      history.replaceState(null, '', `#slide-${slideNum}`);
    }
  }

  function renderNotes(slide, slideNum) {
    notesSlideBadge.textContent = `Slide ${slideNum} of ${slides.length} — ${slide.shortTitle}`;
    const n = slide.notes;
    notesBody.innerHTML = `
      <div class="note-section">
        <h3>What to Explain</h3>
        <p>${n.explain}</p>
      </div>
      <div class="note-section">
        <h3>Key Talking Points &amp; Examples</h3>
        <ul>
          ${n.talkingPoints.map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </div>
      <div class="note-section note-callout">
        <h3>Ask Participants</h3>
        <p>${n.question}</p>
      </div>
      <div class="note-section note-transition">
        <h3>Transition</h3>
        <p>${n.transition}</p>
      </div>
    `;
    notesBody.scrollTop = 0;
  }

  function updateCanvasScale() {
    const isMobileLayout = window.innerWidth < MOBILE_BREAKPOINT && !isFullscreen;

    if (isMobileLayout) {
      slideViewport.style.width = '';
      slideViewport.style.height = '';
      slideCanvas.style.transform = '';
      return;
    }

    const styles = window.getComputedStyle(stageWrapper);
    const padX = parseFloat(styles.paddingLeft) + parseFloat(styles.paddingRight);
    const padY = parseFloat(styles.paddingTop) + parseFloat(styles.paddingBottom);

    const availW = Math.max(200, stageWrapper.clientWidth - padX);
    const availH = Math.max(150, stageWrapper.clientHeight - padY);

    const aspect = LOGICAL_WIDTH / LOGICAL_HEIGHT;
    let targetW = availW;
    let targetH = targetW / aspect;

    if (targetH > availH) {
      targetH = availH;
      targetW = targetH * aspect;
    }

    const scale = targetW / LOGICAL_WIDTH;

    slideViewport.style.width = `${Math.floor(targetW)}px`;
    slideViewport.style.height = `${Math.floor(targetH)}px`;
    slideCanvas.style.transform = `scale(${scale})`;
  }

  function goToSlide(index) {
    if (index < 0 || index >= slides.length || index === currentIndex) return;
    renderSlide(index, true);
  }

  function toggleNotes(forceState) {
    const shouldShow = typeof forceState === 'boolean' ? forceState : notesPanel.hidden;
    notesPanel.hidden = !shouldShow;
    notesToggleBtn.setAttribute('aria-pressed', String(shouldShow));
    requestAnimationFrame(updateCanvasScale);
  }

  function setFullscreenUI(active) {
    isFullscreen = active;
    appEl.classList.toggle('is-fullscreen', active);
    fullscreenBtn.setAttribute('aria-pressed', String(active));
    fsEnterIcon.hidden = active;
    fsExitIcon.hidden = !active;
    fullscreenLabel.textContent = active ? 'Exit' : 'Present';

    if (!active) {
      appEl.classList.remove('controls-hidden');
      clearTimeout(idleTimer);
    } else {
      scheduleIdleHide();
    }

    requestAnimationFrame(() => {
      updateCanvasScale();
      setTimeout(updateCanvasScale, 80);
    });
  }

  function toggleFullscreen() {
    const nativeFsEl = document.fullscreenElement || document.webkitFullscreenElement;

    if (!isFullscreen && !nativeFsEl) {
      const req = appEl.requestFullscreen || appEl.webkitRequestFullscreen;
      if (req) {
        Promise.resolve(req.call(appEl))
          .then(() => setFullscreenUI(true))
          .catch(() => setFullscreenUI(true));
      } else {
        setFullscreenUI(true);
      }
    } else {
      if (nativeFsEl) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
          Promise.resolve(exit.call(document))
            .then(() => setFullscreenUI(false))
            .catch(() => setFullscreenUI(false));
        } else {
          setFullscreenUI(false);
        }
      } else {
        setFullscreenUI(false);
      }
    }
  }

  function scheduleIdleHide() {
    if (!isFullscreen) return;
    appEl.classList.remove('controls-hidden');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (isFullscreen) {
        appEl.classList.add('controls-hidden');
      }
    }, 2400);
  }

  function isEditableTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      target.isContentEditable
    );
  }

  function bindEvents() {
    prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
    nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

    slideSelect.addEventListener('change', (e) => {
      goToSlide(parseInt(e.target.value, 10));
      slideSelect.blur();
    });

    notesToggleBtn.addEventListener('click', () => toggleNotes());
    closeNotesBtn.addEventListener('click', () => toggleNotes(false));
    fullscreenBtn.addEventListener('click', toggleFullscreen);

    window.addEventListener('resize', updateCanvasScale);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => updateCanvasScale());
      ro.observe(stageWrapper);
    }

    document.addEventListener('fullscreenchange', () => {
      const active = Boolean(document.fullscreenElement);
      setFullscreenUI(active);
    });

    document.addEventListener('webkitfullscreenchange', () => {
      const active = Boolean(document.webkitFullscreenElement);
      setFullscreenUI(active);
    });

    appEl.addEventListener('mousemove', scheduleIdleHide);
    appEl.addEventListener('touchstart', scheduleIdleHide, { passive: true });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isFullscreen) {
        if (!document.fullscreenElement && !document.webkitFullscreenElement) {
          setFullscreenUI(false);
        }
        return;
      }

      if (isEditableTarget(e.target)) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
          e.preventDefault();
          goToSlide(currentIndex + 1);
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goToSlide(currentIndex - 1);
          break;
        case ' ':
          if (e.target.tagName !== 'BUTTON') {
            e.preventDefault();
            goToSlide(currentIndex + 1);
          }
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(slides.length - 1);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'n':
        case 'N':
          if (!isFullscreen) {
            e.preventDefault();
            toggleNotes();
          }
          break;
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
