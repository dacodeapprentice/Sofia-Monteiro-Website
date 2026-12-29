/**
 * ==============================================================================
 * SOFIA PORTFOLIO — SHARED IMAGE VIEWER / LIGHTBOX (lightbox.js)
 * ==============================================================================
 * Reusable, accessible, standalone lightbox with pan/zoom, responsive touch/mouse
 * dragging, preloading, focus trap, and bilingual EN/PT support.
 * Plain vanilla JS & CSS only — zero external libraries.
 * ==============================================================================
 */

class LightboxViewer {
  constructor() {
    this.items = [];
    this.currentIndex = 0;
    this.isOpen = false;
    this.zoom = 1;
    this.minZoom = 1;
    this.maxZoom = 8;
    this.zoomStep = 0.5;
    this.panX = 0;
    this.panY = 0;
    this.baseW = 0;
    this.baseH = 0;
    this.isGif = false;
    this.rafId = null;
    this.tweenId = null;
    this.isDragging = false;
    this.hasDragged = false;
    this.suppressNextClick = false;
    this.suppressClickTimer = null;
    this.pointerDownTarget = null;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.initialPanX = 0;
    this.initialPanY = 0;
    this.activePointerId = null;
    this.lastTriggerElement = null;

    this.dom = null;
    this.detailCtx = null;
    this.initDOM();
    this.bindGlobalEvents();
  }

  getCurrentLang() {
    if (typeof window !== 'undefined' && window.i18n && typeof window.i18n.getLanguage === 'function') {
      return window.i18n.getLanguage();
    }
    try {
      const saved = localStorage.getItem('sofia_portfolio_lang');
      if (saved === 'pt' || saved === 'en') return saved;
    } catch (_) {}
    const htmlLang = (document.documentElement.lang || '').toLowerCase();
    if (htmlLang.startsWith('pt')) return 'pt';
    return 'en';
  }

  t(key, fallback = '') {
    if (typeof window !== 'undefined' && window.i18n && typeof window.i18n.t === 'function') {
      const val = window.i18n.t(key);
      if (val && val !== key) return val;
    }
    const lang = this.getCurrentLang();
    const defaults = {
      en: {
        'lightbox.close': 'Close viewer (Esc)',
        'lightbox.prev': 'Previous photo (Left arrow)',
        'lightbox.next': 'Next photo (Right arrow)',
        'lightbox.zoom_in': 'Zoom in (+)',
        'lightbox.zoom_out': 'Zoom out (-)',
        'lightbox.reset_zoom': 'Reset to fit (1:1)',
        'lightbox.counter_of': 'of'
      },
      pt: {
        'lightbox.close': 'Fechar visualizador (Esc)',
        'lightbox.prev': 'Foto anterior (Seta esquerda)',
        'lightbox.next': 'Foto seguinte (Seta direita)',
        'lightbox.zoom_in': 'Aumentar zoom (+)',
        'lightbox.zoom_out': 'Diminuir zoom (-)',
        'lightbox.reset_zoom': 'Repor tamanho original (1:1)',
        'lightbox.counter_of': 'de'
      }
    };
    return (defaults[lang] && defaults[lang][key]) || (defaults.en && defaults.en[key]) || fallback;
  }

  initDOM() {
    if (document.getElementById('sofia-lightbox-overlay')) {
      const overlay = document.getElementById('sofia-lightbox-overlay');
      const detailCanvas = document.getElementById('lightbox-detail-canvas');
      this.dom = {
        overlay,
        stage: document.getElementById('lightbox-stage'),
        image: document.getElementById('lightbox-image'),
        detailCanvas,
        zoomReadout: document.getElementById('lightbox-zoom-readout'),
        counter: document.getElementById('lightbox-counter'),
        caption: document.getElementById('lightbox-caption'),
        prevBtn: document.getElementById('lightbox-prev-btn'),
        nextBtn: document.getElementById('lightbox-next-btn'),
        zoomInBtn: document.getElementById('lightbox-zoom-in-btn'),
        zoomOutBtn: document.getElementById('lightbox-zoom-out-btn'),
        resetZoomBtn: document.getElementById('lightbox-reset-btn'),
        closeBtn: document.getElementById('lightbox-close-btn')
      };
      this.detailCtx = detailCanvas ? detailCanvas.getContext('2d') : null;
      return;
    }

    const overlay = document.createElement('div');
    overlay.id = 'sofia-lightbox-overlay';
    overlay.className = 'fixed inset-0 z-50 bg-[#04070a]/95 backdrop-blur-md flex flex-col justify-between hidden opacity-0 transition-opacity duration-200 select-none';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Image viewer');
    overlay.tabIndex = -1;

    overlay.innerHTML = `
      <!-- Lightbox Header Controls -->
      <div id="lightbox-header" class="relative z-20 flex items-center justify-between px-4 sm:px-6 py-4 bg-gradient-to-b from-[#060b11]/90 to-transparent">
        <div class="flex items-center gap-3">
          <span id="lightbox-counter" class="font-mono text-xs font-semibold text-teal-300 bg-teal-950/70 border border-teal-800/50 px-2.5 py-1 rounded-md shadow-sm">
            1 / 1
          </span>
          <span id="lightbox-caption" class="text-xs sm:text-sm text-slate-300 font-sans max-w-xs sm:max-w-md md:max-w-xl truncate" title=""></span>
        </div>

        <div class="flex items-center gap-1.5 sm:gap-2">
          <!-- Live Zoom Percentage Readout -->
          <span
            id="lightbox-zoom-readout"
            class="hidden font-mono text-[11px] sm:text-xs font-medium text-teal-300 tabular-nums px-1.5 select-none"
            aria-live="polite"
          >100%</span>

          <!-- Zoom In Button -->
          <button
            type="button"
            id="lightbox-zoom-in-btn"
            class="p-2 sm:p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            aria-label="Zoom in (+)"
            data-i18n-aria="lightbox.zoom_in"
            title="Zoom in (+)"
          >
            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
          </button>

          <!-- Zoom Out Button -->
          <button
            type="button"
            id="lightbox-zoom-out-btn"
            class="p-2 sm:p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            aria-label="Zoom out (-)"
            data-i18n-aria="lightbox.zoom_out"
            title="Zoom out (-)"
          >
            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
            </svg>
          </button>

          <!-- Reset Zoom to Fit Button -->
          <button
            type="button"
            id="lightbox-reset-btn"
            class="p-2 sm:p-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            aria-label="Reset zoom to fit"
            data-i18n-aria="lightbox.reset_zoom"
            title="Reset to fit"
          >
            <svg class="w-4 h-4 sm:w-5 sm:h-5 text-teal-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>

          <!-- Close (X) Button -->
          <button
            type="button"
            id="lightbox-close-btn"
            class="p-2 sm:p-2.5 rounded-lg text-slate-300 hover:text-red-400 hover:bg-slate-800/70 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer ml-1 sm:ml-2"
            aria-label="Close viewer (Esc)"
            data-i18n-aria="lightbox.close"
            title="Close (Esc)"
          >
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Main Stage / Canvas Area -->
      <div id="lightbox-stage" class="relative flex-1 w-full flex items-center justify-center overflow-hidden cursor-zoom-out p-4 sm:p-8 touch-none">
        <!-- Previous Arrow Button -->
        <button
          type="button"
          id="lightbox-prev-btn"
          class="absolute left-2 sm:left-6 z-30 p-3 sm:p-3.5 rounded-full bg-[#080d12]/80 hover:bg-[#121e2a] text-teal-300 hover:text-white border border-teal-900/60 shadow-xl active:scale-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
          aria-label="Previous photo (Left arrow)"
          data-i18n-aria="lightbox.prev"
          title="Previous (Left arrow)"
        >
          <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <!-- Current Active Image (sized directly, no CSS transform: scale blur) -->
        <img
          id="lightbox-image"
          src=""
          alt=""
          decoding="async"
          referrerpolicy="no-referrer"
          class="absolute object-contain rounded-xl shadow-2xl select-none max-w-none max-h-none"
          draggable="false"
        />

        <!-- Full-Resolution Viewport Region Canvas (only renders visible zoomed area at native DPR) -->
        <canvas
          id="lightbox-detail-canvas"
          class="absolute pointer-events-none hidden"
          aria-hidden="true"
        ></canvas>

        <!-- Next Arrow Button -->
        <button
          type="button"
          id="lightbox-next-btn"
          class="absolute right-2 sm:right-6 z-30 p-3 sm:p-3.5 rounded-full bg-[#080d12]/80 hover:bg-[#121e2a] text-teal-300 hover:text-white border border-teal-900/60 shadow-xl active:scale-90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
          aria-label="Next photo (Right arrow)"
          data-i18n-aria="lightbox.next"
          title="Next (Right arrow)"
        >
          <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <!-- Bottom Hint Bar -->
      <div id="lightbox-footer" class="relative z-20 px-4 py-3 bg-gradient-to-t from-[#060b11]/90 to-transparent text-center text-[11px] sm:text-xs font-mono text-slate-400">
        <span class="hidden sm:inline">Use Arrow keys &larr; &rarr; to navigate · Scroll to zoom · Drag to pan when zoomed · Esc to close</span>
        <span class="sm:hidden">Swipe or tap arrows to navigate · Tap outside to close</span>
      </div>
    `;

    document.body.appendChild(overlay);

    const detailCanvas = overlay.querySelector('#lightbox-detail-canvas');
    this.dom = {
      overlay,
      stage: overlay.querySelector('#lightbox-stage'),
      image: overlay.querySelector('#lightbox-image'),
      detailCanvas,
      zoomReadout: overlay.querySelector('#lightbox-zoom-readout'),
      counter: overlay.querySelector('#lightbox-counter'),
      caption: overlay.querySelector('#lightbox-caption'),
      prevBtn: overlay.querySelector('#lightbox-prev-btn'),
      nextBtn: overlay.querySelector('#lightbox-next-btn'),
      zoomInBtn: overlay.querySelector('#lightbox-zoom-in-btn'),
      zoomOutBtn: overlay.querySelector('#lightbox-zoom-out-btn'),
      resetZoomBtn: overlay.querySelector('#lightbox-reset-btn'),
      closeBtn: overlay.querySelector('#lightbox-close-btn')
    };
    this.detailCtx = detailCanvas ? detailCanvas.getContext('2d') : null;

    this.bindDOMEvents();
  }

  bindDOMEvents() {
    const { overlay, stage, image, prevBtn, nextBtn, zoomInBtn, zoomOutBtn, resetZoomBtn, closeBtn } = this.dom;

    // Navigation buttons
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.prev();
    });

    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.next();
    });

    // Zoom buttons
    zoomInBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.zoomIn();
    });

    zoomOutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.zoomOut();
    });

    resetZoomBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.resetZoom();
    });

    // Close button
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.close();
    });

    // Backdrop click outside photo closes viewer
    stage.addEventListener('click', (e) => {
      if (this.suppressNextClick) {
        this.suppressNextClick = false;
        if (this.suppressClickTimer) {
          clearTimeout(this.suppressClickTimer);
          this.suppressClickTimer = null;
        }
        return;
      }
      const isBackdropTarget = e.target === stage;
      if (!isBackdropTarget) return;
      if (this.pointerDownTarget && this.pointerDownTarget !== stage) {
        this.pointerDownTarget = null;
        return;
      }
      this.pointerDownTarget = null;
      this.close();
    });

    // Double-click on photo toggles zoom toward cursor
    image.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      if (this.zoom > 1.02) {
        this.resetZoom(true);
      } else {
        const target = Math.min(this.maxZoom, Math.max(2, this.getNativeFitRatio()));
        this.zoomTo(Math.min(target, 3), e.clientX, e.clientY, true);
      }
    });

    // Mouse wheel scroll to zoom in/out centered around the cursor
    stage.addEventListener(
      'wheel',
      (e) => {
        if (!this.isOpen) return;
        e.preventDefault();
        if (e.deltaY === 0) return;

        // Scale step gently for smooth mouse wheel & trackpad zooming
        const rawDelta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
        const clamped = Math.max(-120, Math.min(120, rawDelta));
        const factor = Math.pow(0.996, clamped);
        const targetZoom = Math.min(this.maxZoom, Math.max(this.minZoom, this.zoom * factor));
        const finalZoom = targetZoom <= 1.02 ? 1 : targetZoom;

        if (Math.abs(finalZoom - this.zoom) > 0.0005) {
          this.zoomTo(finalZoom, e.clientX, e.clientY, false);
        }
      },
      { passive: false }
    );

    // Drag to pan when zoomed
    const onPointerDown = (e) => {
      this.pointerDownTarget = e.target;
      if (e.target.closest('button')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      if (this.zoom <= 1) return;

      this.cancelTween();
      e.preventDefault();
      this.isDragging = true;
      this.hasDragged = false;
      this.activePointerId = e.pointerId;
      this.dragStartX = e.clientX;
      this.dragStartY = e.clientY;
      this.initialPanX = this.panX;
      this.initialPanY = this.panY;
    };

    const onPointerMove = (e) => {
      if (!this.isDragging || this.zoom <= 1 || e.pointerId !== this.activePointerId) return;
      e.preventDefault();
      const dx = e.clientX - this.dragStartX;
      const dy = e.clientY - this.dragStartY;

      if (!this.hasDragged && Math.hypot(dx, dy) > 4) {
        this.hasDragged = true;
        image.style.cursor = 'grabbing';
        try {
          stage.setPointerCapture?.(e.pointerId);
        } catch (_) {}
      }

      if (this.hasDragged) {
        this.panX = this.initialPanX + dx;
        this.panY = this.initialPanY + dy;
        this.clampPan();
        this.scheduleRender();
      }
    };

    const onPointerUp = (e) => {
      if (!this.isDragging || e.pointerId !== this.activePointerId) return;
      const wasDrag = this.hasDragged;
      this.isDragging = false;
      this.hasDragged = false;
      this.activePointerId = null;

      if (wasDrag) {
        this.suppressNextClick = true;
        if (this.suppressClickTimer) clearTimeout(this.suppressClickTimer);
        this.suppressClickTimer = setTimeout(() => {
          this.suppressNextClick = false;
          this.suppressClickTimer = null;
        }, 120);
        try {
          stage.releasePointerCapture?.(e.pointerId);
        } catch (_) {}
      }

      this.scheduleRender();
    };

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);
  }

  bindGlobalEvents() {
    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      if (!this.isOpen) return;

      switch (e.key) {
        case 'Escape':
          e.preventDefault();
          this.close();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          this.prev();
          break;
        case 'ArrowRight':
          e.preventDefault();
          this.next();
          break;
        case '+':
        case '=':
          e.preventDefault();
          this.zoomIn();
          break;
        case '-':
        case '_':
          e.preventDefault();
          this.zoomOut();
          break;
        case '0':
          e.preventDefault();
          this.resetZoom();
          break;
        case 'Tab':
          this.handleFocusTrap(e);
          break;
      }
    });

    // Language change updates
    window.addEventListener('languagechange', () => {
      this.updateLabels();
      this.updateCaption();
    });

    // Keep fitted dimensions & crisp detail canvas aligned on window resize
    window.addEventListener('resize', () => {
      if (!this.isOpen) return;
      this.computeBaseLayout();
      this.clampPan();
      this.scheduleRender();
    });
  }

  handleFocusTrap(e) {
    if (!this.dom || !this.dom.overlay) return;
    const focusables = Array.from(
      this.dom.overlay.querySelectorAll('button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  }

  updateLabels() {
    if (!this.dom) return;
    const { closeBtn, prevBtn, nextBtn, zoomInBtn, zoomOutBtn, resetZoomBtn } = this.dom;

    closeBtn.setAttribute('aria-label', this.t('lightbox.close'));
    closeBtn.setAttribute('title', this.t('lightbox.close'));

    prevBtn.setAttribute('aria-label', this.t('lightbox.prev'));
    prevBtn.setAttribute('title', this.t('lightbox.prev'));

    nextBtn.setAttribute('aria-label', this.t('lightbox.next'));
    nextBtn.setAttribute('title', this.t('lightbox.next'));

    zoomInBtn.setAttribute('aria-label', this.t('lightbox.zoom_in'));
    zoomInBtn.setAttribute('title', this.t('lightbox.zoom_in'));

    zoomOutBtn.setAttribute('aria-label', this.t('lightbox.zoom_out'));
    zoomOutBtn.setAttribute('title', this.t('lightbox.zoom_out'));

    resetZoomBtn.setAttribute('aria-label', this.t('lightbox.reset_zoom'));
    resetZoomBtn.setAttribute('title', this.t('lightbox.reset_zoom'));

    this.updateCounter();
  }

  getAltText(item) {
    if (!item) return '';
    const lang = this.getCurrentLang();
    if (typeof item.alt === 'object' && item.alt !== null) {
      return item.alt[lang] || item.alt.en || '';
    }
    return String(item.alt || '');
  }

  updateCounter() {
    if (!this.dom || !this.dom.counter) return;
    const total = this.items.length;
    const cur = total > 0 ? this.currentIndex + 1 : 0;
    const ofWord = this.t('lightbox.counter_of', '/');
    this.dom.counter.textContent = `${cur} ${ofWord === '/' ? '/' : ofWord} ${total}`;
  }

  updateCaption() {
    if (!this.dom || !this.dom.caption) return;
    const item = this.items[this.currentIndex];
    const altText = this.getAltText(item);
    this.dom.caption.textContent = altText;
    this.dom.caption.setAttribute('title', altText);
    if (this.dom.image) {
      this.dom.image.setAttribute('alt', altText);
    }
  }

  getNativeFitRatio() {
    const img = this.dom && this.dom.image;
    if (!img || !img.naturalWidth || !this.baseW) return 2;
    return img.naturalWidth / this.baseW;
  }

  computeBaseLayout() {
    if (!this.dom || !this.dom.stage || !this.dom.image) return;
    const { stage, image } = this.dom;
    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    if (!stageW || !stageH) return;

    const maxW = stageW * 0.88;
    const maxH = stageH * 0.88;
    const natW = image.naturalWidth;
    const natH = image.naturalHeight;

    if (natW > 0 && natH > 0) {
      const ratio = Math.min(maxW / natW, maxH / natH);
      this.baseW = natW * ratio;
      this.baseH = natH * ratio;
      // Allow zooming past 1:1 native pixel resolution for ultra high-res assets (capped at 12x)
      const nativeScale = Math.max(natW / Math.max(1, this.baseW), natH / Math.max(1, this.baseH));
      this.maxZoom = Math.max(4, Math.min(12, Math.ceil(nativeScale * 1.5)));
    } else {
      this.baseW = maxW;
      this.baseH = maxH;
      this.maxZoom = 8;
    }
  }

  clampPan() {
    if (!this.dom || !this.dom.stage || this.zoom <= 1) {
      this.panX = 0;
      this.panY = 0;
      return;
    }
    const stageW = this.dom.stage.clientWidth;
    const stageH = this.dom.stage.clientHeight;
    const dispW = this.baseW * this.zoom;
    const dispH = this.baseH * this.zoom;
    const maxPanX = Math.max(0, (dispW - stageW * 0.86) / 2);
    const maxPanY = Math.max(0, (dispH - stageH * 0.86) / 2);
    this.panX = Math.max(-maxPanX, Math.min(maxPanX, this.panX));
    this.panY = Math.max(-maxPanY, Math.min(maxPanY, this.panY));
  }

  cancelTween() {
    if (this.tweenId !== null) {
      cancelAnimationFrame(this.tweenId);
      this.tweenId = null;
    }
  }

  hideDetailCanvas() {
    if (this.dom && this.dom.detailCanvas) {
      this.dom.detailCanvas.classList.add('hidden');
      if (this.detailCtx) {
        this.detailCtx.clearRect(0, 0, this.dom.detailCanvas.width, this.dom.detailCanvas.height);
      }
    }
  }

  scheduleRender() {
    if (this.rafId !== null) return;
    this.rafId = requestAnimationFrame(() => {
      this.rafId = null;
      this.renderFrame();
    });
  }

  renderFrame() {
    if (!this.dom || !this.dom.stage || !this.dom.image) return;
    const { stage, image, detailCanvas, zoomReadout } = this.dom;
    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;
    if (!stageW || !stageH) return;

    if (!this.baseW || !this.baseH) {
      this.computeBaseLayout();
    }

    const dispW = this.baseW * this.zoom;
    const dispH = this.baseH * this.zoom;
    const imgLeft = (stageW - dispW) / 2 + this.panX;
    const imgTop = (stageH - dispH) / 2 + this.panY;

    // Directly size the base image (no CSS transform: scale blur)
    image.style.transform = '';
    image.style.left = `${imgLeft}px`;
    image.style.top = `${imgTop}px`;
    image.style.width = `${dispW}px`;
    image.style.height = `${dispH}px`;
    image.style.borderRadius = this.zoom > 1.02 ? '0px' : '12px';
    image.style.cursor = this.zoom > 1 ? (this.isDragging && this.hasDragged ? 'grabbing' : 'grab') : 'default';
    stage.style.cursor = this.zoom > 1 ? (this.isDragging && this.hasDragged ? 'grabbing' : 'grab') : 'zoom-out';

    if (zoomReadout) {
      const pct = Math.round(this.zoom * 100);
      zoomReadout.textContent = `${pct}%`;
      if (this.zoom > 1.02) {
        zoomReadout.classList.remove('hidden');
      } else {
        zoomReadout.classList.add('hidden');
      }
    }

    // Viewport-only full-resolution rendering onto high-DPI canvas when zoomed into static images
    const natW = image.naturalWidth;
    const natH = image.naturalHeight;
    const shouldRenderDetail =
      detailCanvas &&
      this.detailCtx &&
      !this.isGif &&
      this.zoom > 1.02 &&
      image.complete &&
      natW > 0 &&
      natH > 0;

    if (!shouldRenderDetail) {
      this.hideDetailCanvas();
      return;
    }

    // Exact visible intersection of zoomed image with the stage viewport
    const visLeft = Math.max(0, imgLeft);
    const visTop = Math.max(0, imgTop);
    const visRight = Math.min(stageW, imgLeft + dispW);
    const visBottom = Math.min(stageH, imgTop + dispH);
    const visW = visRight - visLeft;
    const visH = visBottom - visTop;

    if (visW <= 1 || visH <= 1) {
      this.hideDetailCanvas();
      return;
    }

    // Map ONLY the visible rectangle into full native image pixels
    const scaleX = natW / dispW;
    const scaleY = natH / dispH;
    let sx = (visLeft - imgLeft) * scaleX;
    let sy = (visTop - imgTop) * scaleY;
    let sw = visW * scaleX;
    let sh = visH * scaleY;

    // Clamp cleanly inside [0, natW] x [0, natH]
    if (sx < 0) {
      sw += sx;
      sx = 0;
    }
    if (sy < 0) {
      sh += sy;
      sy = 0;
    }
    if (sx + sw > natW) sw = natW - sx;
    if (sy + sh > natH) sh = natH - sy;

    if (sw <= 0 || sh <= 0) {
      this.hideDetailCanvas();
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const targetW = Math.max(1, Math.round(visW * dpr));
    const targetH = Math.max(1, Math.round(visH * dpr));

    if (detailCanvas.width !== targetW || detailCanvas.height !== targetH) {
      detailCanvas.width = targetW;
      detailCanvas.height = targetH;
    }

    detailCanvas.style.left = `${visLeft}px`;
    detailCanvas.style.top = `${visTop}px`;
    detailCanvas.style.width = `${visW}px`;
    detailCanvas.style.height = `${visH}px`;

    try {
      const ctx = this.detailCtx;
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(image, sx, sy, sw, sh, 0, 0, targetW, targetH);
      detailCanvas.classList.remove('hidden');
    } catch (_) {
      this.hideDetailCanvas();
    }
  }

  applyTransform() {
    this.scheduleRender();
  }

  resetZoom(smooth = false) {
    this.cancelTween();
    if (smooth && this.zoom > 1.01) {
      this.zoomTo(1, null, null, true);
      return;
    }
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.hideDetailCanvas();
    this.renderFrame();
  }

  zoomIn() {
    const step = this.zoom >= 3 ? 1 : this.zoomStep;
    this.zoomTo(Math.min(this.maxZoom, Number((this.zoom + step).toFixed(2))), null, null, true);
  }

  zoomOut() {
    const step = this.zoom > 3 ? 1 : this.zoomStep;
    const next = Math.max(this.minZoom, Number((this.zoom - step).toFixed(2)));
    this.zoomTo(next <= 1.02 ? 1 : next, null, null, true);
  }

  zoomTo(newZoom, focusX = null, focusY = null, smooth = true) {
    this.cancelTween();
    const startZoom = this.zoom;
    const startPanX = this.panX;
    const startPanY = this.panY;
    const targetZoom = Math.min(this.maxZoom, Math.max(this.minZoom, newZoom));

    let targetPanX = startPanX;
    let targetPanY = startPanY;

    if (targetZoom <= 1) {
      targetPanX = 0;
      targetPanY = 0;
    } else if (focusX !== null && focusY !== null && this.dom && this.dom.stage && startZoom !== targetZoom) {
      const rect = this.dom.stage.getBoundingClientRect();
      const ox = focusX - (rect.left + rect.width / 2);
      const oy = focusY - (rect.top + rect.height / 2);
      const ratio = targetZoom / startZoom;
      targetPanX = ox - (ox - startPanX) * ratio;
      targetPanY = oy - (oy - startPanY) * ratio;
    } else if (startZoom > 0 && startZoom !== targetZoom) {
      const ratio = targetZoom / startZoom;
      targetPanX = startPanX * ratio;
      targetPanY = startPanY * ratio;
    }

    // Compute clamped destination pan for the target zoom level
    const prevZoom = this.zoom;
    const prevPanX = this.panX;
    const prevPanY = this.panY;
    this.zoom = targetZoom;
    this.panX = targetPanX;
    this.panY = targetPanY;
    this.clampPan();
    targetPanX = this.panX;
    targetPanY = this.panY;
    this.zoom = prevZoom;
    this.panX = prevPanX;
    this.panY = prevPanY;

    if (!smooth || Math.abs(targetZoom - startZoom) < 0.001) {
      this.zoom = targetZoom;
      this.panX = targetPanX;
      this.panY = targetPanY;
      this.scheduleRender();
      return;
    }

    const duration = 180;
    const startTime = performance.now();
    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      this.zoom = startZoom + (targetZoom - startZoom) * eased;
      this.panX = startPanX + (targetPanX - startPanX) * eased;
      this.panY = startPanY + (targetPanY - startPanY) * eased;
      this.renderFrame();
      if (t < 1) {
        this.tweenId = requestAnimationFrame(tick);
      } else {
        this.tweenId = null;
      }
    };
    this.tweenId = requestAnimationFrame(tick);
  }

  preloadNeighbours() {
    if (this.items.length <= 1) return;
    const prevIdx = (this.currentIndex - 1 + this.items.length) % this.items.length;
    const nextIdx = (this.currentIndex + 1) % this.items.length;

    [prevIdx, nextIdx].forEach((idx) => {
      const item = this.items[idx];
      if (item && item.url) {
        const img = new Image();
        img.decoding = 'async';
        img.referrerPolicy = 'no-referrer';
        img.src = item.url;
      }
    });
  }

  displayImage() {
    const item = this.items[this.currentIndex];
    if (!item) return;

    this.cancelTween();
    this.isGif = /\.gif(\?|$)/i.test(String(item.url || ''));
    this.baseW = 0;
    this.baseH = 0;
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.hideDetailCanvas();
    this.updateCounter();
    this.updateCaption();

    const { image } = this.dom;
    image.referrerPolicy = 'no-referrer';
    image.decoding = 'async';
    image.alt = this.getAltText(item);

    const onReady = () => {
      if (image.getAttribute('src') !== item.url) return;
      this.computeBaseLayout();
      this.renderFrame();
      if (typeof image.decode === 'function') {
        image.decode().then(() => {
          if (this.isOpen && image.getAttribute('src') === item.url) {
            this.computeBaseLayout();
            this.renderFrame();
          }
        }).catch(() => {});
      }
    };

    image.onload = onReady;
    image.onerror = () => {
      image.onerror = null;
      this.hideDetailCanvas();
      console.warn(`[lightbox.js] Image failed to load: ${item.url}`);
      image.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 10' width='16' height='10'%3E%3Crect width='16' height='10' fill='%230b141e'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2364748b' font-size='1' font-family='sans-serif'%3EUnavailable%3C/text%3E%3C/svg%3E";
    };

    image.src = item.url;
    if (image.complete && image.naturalWidth > 0) {
      onReady();
    } else {
      this.renderFrame();
    }

    this.preloadNeighbours();
  }

  open(items, startIndex = 0, triggerElement = null) {
    if (!items || items.length === 0) return;

    this.items = items;
    this.currentIndex = Math.max(0, Math.min(startIndex, items.length - 1));
    this.lastTriggerElement = triggerElement || document.activeElement;
    this.isOpen = true;

    // Prevent background scrolling
    document.body.style.overflow = 'hidden';

    this.dom.overlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      this.dom.overlay.classList.remove('opacity-0');
      this.dom.overlay.classList.add('opacity-100');
      this.computeBaseLayout();
      this.renderFrame();
    });

    this.updateLabels();
    this.displayImage();

    // Move focus inside lightbox (Close button first)
    setTimeout(() => {
      if (this.dom.closeBtn) this.dom.closeBtn.focus();
    }, 50);
  }

  close() {
    if (!this.isOpen) return;
    this.isOpen = false;

    this.dom.overlay.classList.remove('opacity-100');
    this.dom.overlay.classList.add('opacity-0');

    setTimeout(() => {
      this.dom.overlay.classList.add('hidden');
      document.body.style.overflow = '';
      this.resetZoom();

      // Return focus to trigger photo
      if (this.lastTriggerElement && typeof this.lastTriggerElement.focus === 'function') {
        this.lastTriggerElement.focus();
      }
    }, 200);
  }

  prev() {
    if (this.items.length === 0) return;
    this.currentIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
    this.displayImage();
  }

  next() {
    if (this.items.length === 0) return;
    this.currentIndex = (this.currentIndex + 1) % this.items.length;
    this.displayImage();
  }
}

// Global Singleton for the site
let lightboxInstance = null;

export function getLightbox() {
  if (!lightboxInstance) {
    lightboxInstance = new LightboxViewer();
  }
  return lightboxInstance;
}

export function openLightbox(items, startIndex = 0, triggerElement = null) {
  const viewer = getLightbox();
  viewer.open(items, startIndex, triggerElement);
}

if (typeof window !== 'undefined') {
  window.lightbox = {
    get: getLightbox,
    open: openLightbox
  };
}
