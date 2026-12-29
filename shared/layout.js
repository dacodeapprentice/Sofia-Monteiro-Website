/**
 * Sofia — Unified Site Layout & Navigation Module
 * Provides unified header, slide-out drawer, footer, focus trap, and navigation interactions
 * across all pages of Sofia's portfolio and digital archive.
 * Fully internationalized (i18n) with data-i18n bindings and responsive EN | PT toggles.
 */

import { applyTranslations, bindToggleEvents, updateToggles } from '/shared/i18n.js';

(function () {
  const path = typeof window !== 'undefined' ? window.location.pathname.split('/').pop().toLowerCase() : '';

  function getActivePageKey() {
    if (!path || path === '' || path === 'index.html') return 'home';
    if (path.includes('about')) return 'about';
    if (path.includes('website')) return 'website';
    if (path.includes('ux-ui')) return 'ux-ui';
    if (path.includes('youtube')) return 'youtube';
    if (path.includes('instagram')) return 'instagram';
    if (path.includes('social-media')) return 'social-media';
    if (path.includes('contact')) return 'contact';
    if (path.includes('digital') || path.includes('3d') || path.includes('video') || path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') || path.includes('image') || path.includes('edited-images') || path.includes('product-project') || path.includes('editorial-design') || path.includes('editorial-detail') || path.includes('communication-design') || path.includes('communication-detail') || path.includes('free-mockups')) return 'digital-projects';
    if (path.includes('photo') || path.includes('analog') || path.includes('analogic')) return 'photography-projects';
    if (path.includes('drawings') || path.includes('exhibitions') || path.includes('printmaking') || path.includes('paintings') || path.includes('artwork-detail')) return 'artwork';
    return 'home';
  }

  const activeKey = getActivePageKey();
  const isOnlineProjectActive = ['website', 'youtube', 'instagram', 'social-media'].includes(activeKey);
  const isSocialActive = ['youtube', 'instagram', 'social-media'].includes(activeKey);
  const isDigitalProjectActive = activeKey === 'digital-projects' || activeKey === 'ux-ui';
  const isPhotographyProjectActive = activeKey === 'photography-projects';
  const isArtworkActive = activeKey === 'artwork';

  function renderHeader(container) {
    if (!container) return;

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <!-- Zone 1: Hamburger Menu Trigger (Left) + Sofia Wordmark -->
        <div class="flex items-center gap-3.5 shrink-0">
          <button
            id="hamburger-btn"
            type="button"
            class="flex items-center justify-center p-2 rounded-lg text-slate-300 hover:text-teal-300 hover:bg-[#101b26] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            aria-label="Open navigation menu"
            data-i18n-aria="nav.toggle_menu"
            aria-controls="left-hamburger-drawer"
            aria-expanded="false"
          >
            <svg class="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <span class="sr-only" data-i18n="nav.toggle_menu">Toggle Menu</span>
          </button>

          <a href="index.html" class="group flex items-center text-lg font-bold font-title tracking-tight text-white hover:text-teal-300 transition-colors">
            <span>Sofia Monteiro</span>
          </a>
        </div>

        <!-- Zone 2: Navigation Links (Connected via href to separate pages) -->
        <nav class="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7" aria-label="Main Navigation">
          <a
            href="index.html"
            class="font-title text-sm tracking-tight py-1 transition-colors relative ${activeKey === 'home' ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
          >
            <span data-i18n="nav.home">Home</span>
            ${activeKey === 'home' ? '<span class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"></span>' : ''}
          </a>

          <a
            href="about.html"
            class="font-title text-sm tracking-tight py-1 transition-colors relative ${activeKey === 'about' ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
          >
            <span data-i18n="nav.about">About</span>
            ${activeKey === 'about' ? '<span class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"></span>' : ''}
          </a>

          <!-- Online Projects Dropdown -->
          <div class="relative" id="online-projects-dropdown">
            <button
              type="button"
              id="online-projects-btn"
              aria-haspopup="true"
              aria-expanded="false"
              class="font-title text-sm tracking-tight py-1 flex items-center gap-1.5 focus:outline-none cursor-pointer transition-colors ${isOnlineProjectActive ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
            >
              <span data-i18n="nav.online_projects">Online work</span>
              <svg id="online-projects-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu (Piled vertically) -->
            <div
              id="online-projects-menu"
              role="menu"
              class="absolute top-full left-0 mt-2 w-48 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-50 hidden"
            >
              <a
                href="website.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${activeKey === 'website' ? 'bg-[#121e2b] text-teal-300 font-medium' : ''}"
              >
                <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.websites">Websites</span>
              </a>

              <!-- Social Media Item: Submenu opens to the right -->
              <div class="relative group/sub" id="online-projects-sub-social">
                <div
                  role="button"
                  tabindex="0"
                  id="online-projects-social-trigger"
                  aria-haspopup="true"
                  aria-expanded="false"
                  class="flex items-center justify-between w-full px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] group-hover/sub:bg-[#121e2b] group-hover/sub:text-white group-hover/sub:rounded-r-none group-hover/sub:-mr-1.5 group-hover/sub:pr-3 cursor-pointer transition-all ${isSocialActive ? 'bg-[#121e2b] text-emerald-300 font-medium' : ''}"
                >
                  <div class="flex items-center gap-2.5">
                    <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.social_media">Social Media</span>
                  </div>
                  <svg class="w-3.5 h-3.5 text-slate-400 group-hover/sub:text-emerald-300 group-hover/sub:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                <!-- Submenu Opening to the Right -->
                <div
                  id="social-media-submenu"
                  role="menu"
                  class="absolute left-full top-0 ml-0 w-44 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-50 hidden group-hover/sub:block focus-within:block before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-['']"
                >
                  <a
                    href="youtube.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${activeKey === 'youtube' ? 'bg-[#121e2b] text-red-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-red-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.youtube">YouTube</span>
                  </a>

                  <a
                    href="instagram.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${activeKey === 'instagram' ? 'bg-[#121e2b] text-pink-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-pink-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.instagram">Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Digital Projects Dropdown -->
          <div class="relative" id="digital-projects-dropdown">
            <button
              type="button"
              id="digital-projects-btn"
              aria-haspopup="true"
              aria-expanded="false"
              class="font-title text-sm tracking-tight py-1 flex items-center gap-1.5 focus:outline-none cursor-pointer transition-colors ${isDigitalProjectActive ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
            >
              <span data-i18n="nav.digital_projects">Digital work</span>
              <svg id="digital-projects-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu (Piled vertically) -->
            <div
              id="digital-projects-menu"
              role="menu"
              class="absolute top-full left-0 mt-2 w-52 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-50 hidden"
            >
              <!-- 3D Item (Name only, with submenu that opens to the right) -->
              <div class="relative group/dp3d" id="digital-projects-sub-3d">
                <div
                  role="button"
                  tabindex="0"
                  id="digital-projects-3d-trigger"
                  aria-haspopup="true"
                  aria-expanded="false"
                  class="flex items-center justify-between w-full px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] group-hover/dp3d:bg-[#121e2b] group-hover/dp3d:text-white group-hover/dp3d:rounded-r-none group-hover/dp3d:-mr-1.5 group-hover/dp3d:pr-3 cursor-pointer transition-all"
                >
                  <div class="flex items-center gap-2.5">
                    <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.3d">3D</span>
                  </div>
                  <svg class="w-3.5 h-3.5 text-slate-400 group-hover/dp3d:text-cyan-300 group-hover/dp3d:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                <!-- Submenu 1: Assets (opens to the right of 3D) -->
                <div
                  id="assets-submenu"
                  role="menu"
                  class="absolute left-full top-0 ml-0 w-44 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-[51] hidden group-hover/dp3d:block focus-within:block before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-['']"
                >
                  <!-- Assets Item (Name only, with submenus models & effects opening to the right) -->
                  <div class="relative group/dpassets" id="digital-projects-sub-assets">
                    <div
                      role="button"
                      tabindex="0"
                      id="digital-projects-assets-trigger"
                      aria-haspopup="true"
                      aria-expanded="false"
                      class="flex items-center justify-between w-full px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] group-hover/dpassets:bg-[#121e2b] group-hover/dpassets:text-white group-hover/dpassets:rounded-r-none group-hover/dpassets:-mr-1.5 group-hover/dpassets:pr-3 cursor-pointer transition-all"
                    >
                      <div class="flex items-center gap-2.5">
                        <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                        </svg>
                        <span class="font-title text-sm tracking-tight" data-i18n="nav.assets">Assets</span>
                      </div>
                      <svg class="w-3.5 h-3.5 text-slate-400 group-hover/dpassets:text-emerald-300 group-hover/dpassets:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    <!-- Submenu 2: Models and Effects (opens to the right of Assets) -->
                    <div
                      id="assets-children-submenu"
                      role="menu"
                      class="absolute left-full top-0 ml-0 w-44 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-[52] hidden group-hover/dpassets:block focus-within:block before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-['']"
                    >
                      <a
                        href="models.html"
                        role="menuitem"
                        class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('models') || path.includes('model-detail') ? 'bg-[#121e2b] text-teal-300 font-medium' : ''}"
                      >
                        <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                        </svg>
                        <span class="font-title text-sm tracking-tight" data-i18n="nav.models">Models</span>
                      </a>

                      <a
                        href="effects.html"
                        role="menuitem"
                        class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('effects') || path.includes('effect-detail') ? 'bg-[#121e2b] text-pink-300 font-medium' : ''}"
                      >
                        <svg class="w-4 h-4 text-pink-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                        <span class="font-title text-sm tracking-tight" data-i18n="nav.effects">Effects</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Video Editing Item -->
              <a
                href="video-editing.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('video-editing') ? 'bg-[#121e2b] text-amber-300 font-medium' : ''}"
              >
                <svg class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.video_editing">Video Editing</span>
              </a>

              <!-- Design Item (Title only, with submenu opening to the right) -->
              <div class="relative group/dpimg" id="digital-projects-sub-img">
                <div
                  role="button"
                  tabindex="0"
                  id="digital-projects-img-trigger"
                  aria-haspopup="true"
                  aria-expanded="false"
                  class="flex items-center justify-between w-full px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] group-hover/dpimg:bg-[#121e2b] group-hover/dpimg:text-white group-hover/dpimg:rounded-r-none group-hover/dpimg:-mr-1.5 group-hover/dpimg:pr-3 cursor-pointer transition-all ${path.includes('edited-images') || path.includes('product-project') || path.includes('editorial-design') || path.includes('editorial-detail') || path.includes('communication-design') || path.includes('communication-detail') || path.includes('free-mockups') || path.includes('image-editing') || path.includes('ux-ui') ? 'bg-[#121e2b] text-emerald-300 font-medium' : ''}"
                >
                  <div class="flex items-center gap-2.5">
                    <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.image_editing">Design</span>
                  </div>
                  <svg class="w-3.5 h-3.5 text-slate-400 group-hover/dpimg:text-emerald-300 group-hover/dpimg:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>

                <!-- Submenu Opening to the Right: Brand design, Editorial design, Free Mockups & UX/UI -->
                <div
                  id="image-editing-submenu"
                  role="menu"
                  class="absolute left-full top-0 ml-0 w-48 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-[51] hidden group-hover/dpimg:block focus-within:block before:absolute before:-left-3 before:top-0 before:bottom-0 before:w-3 before:content-['']"
                >
                  <a
                    href="edited-images.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('edited-images') || path.includes('product-project') ? 'bg-[#121e2b] text-emerald-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.edited_images">Brand design</span>
                  </a>

                  <a
                    href="editorial-design.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('editorial-design') || path.includes('editorial-detail') ? 'bg-[#121e2b] text-teal-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.editorial_design">Editorial design</span>
                  </a>

                  <a
                    href="communication-design.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('communication-design') || path.includes('communication-detail') ? 'bg-[#121e2b] text-emerald-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.communication_design">Communication design</span>
                  </a>

                  <a
                    href="free-mockups.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('free-mockups') ? 'bg-[#121e2b] text-cyan-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.free_mockups">Free Mockups</span>
                  </a>

                  <a
                    href="ux-ui.html"
                    role="menuitem"
                    class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${activeKey === 'ux-ui' || path.includes('ux-ui') ? 'bg-[#121e2b] text-cyan-300 font-medium' : ''}"
                  >
                    <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                    </svg>
                    <span class="font-title text-sm tracking-tight" data-i18n="nav.ux_ui">UX/UI</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Photography Projects Dropdown -->
          <div class="relative" id="photography-projects-dropdown">
            <button
              type="button"
              id="photography-projects-btn"
              aria-haspopup="true"
              aria-expanded="false"
              class="font-title text-sm tracking-tight py-1 flex items-center gap-1.5 focus:outline-none cursor-pointer transition-colors ${isPhotographyProjectActive ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
            >
              <span data-i18n="nav.photography_projects">Photography work</span>
              <svg id="photography-projects-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu (Piled vertically) -->
            <div
              id="photography-projects-menu"
              role="menu"
              class="absolute top-full left-0 mt-2 w-52 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-50 hidden"
            >
              <!-- All Photography Gallery link -->
              <a
                href="photography.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all"
              >
                <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.all_photography">Gallery (All)</span>
              </a>

              <!-- Analogic Item -->
              <a
                href="photography.html#analogic"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all"
              >
                <svg class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.analogic">Analogic</span>
              </a>

              <!-- Digital Item -->
              <a
                href="photography.html#digital"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all"
              >
                <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.digital">Digital</span>
              </a>
            </div>
          </div>

          <!-- Artwork Dropdown -->
          <div class="relative" id="artwork-projects-dropdown">
            <button
              type="button"
              id="artwork-projects-btn"
              aria-haspopup="true"
              aria-expanded="false"
              class="font-title text-sm tracking-tight py-1 flex items-center gap-1.5 focus:outline-none cursor-pointer transition-colors ${isArtworkActive ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
            >
              <span data-i18n="nav.artwork">Artwork</span>
              <svg id="artwork-projects-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Dropdown Menu (Piled vertically) -->
            <div
              id="artwork-projects-menu"
              role="menu"
              class="absolute top-full left-0 mt-2 w-52 rounded-xl bg-[#0c1520]/95 backdrop-blur-xl border border-teal-900/60 shadow-2xl p-1.5 z-50 hidden"
            >
              <!-- Drawings -->
              <a
                href="drawings.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('drawings') ? 'bg-[#121e2b] text-teal-300 font-medium' : ''}"
              >
                <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.drawings">Drawings</span>
              </a>

              <!-- Exhibitions -->
              <a
                href="exhibitions.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('exhibitions') ? 'bg-[#121e2b] text-emerald-300 font-medium' : ''}"
              >
                <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.exhibitions">Exhibitions</span>
              </a>

              <!-- Printmaking -->
              <a
                href="printmaking.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('printmaking') ? 'bg-[#121e2b] text-cyan-300 font-medium' : ''}"
              >
                <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.printmaking">Printmaking</span>
              </a>

              <!-- Paintings -->
              <a
                href="paintings.html"
                role="menuitem"
                class="group/item flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#121e2b] transition-all ${path.includes('paintings') ? 'bg-[#121e2b] text-amber-300 font-medium' : ''}"
              >
                <svg class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
                <span class="font-title text-sm tracking-tight" data-i18n="nav.paintings">Paintings</span>
              </a>
            </div>
          </div>

          <a
            href="contact.html"
            class="font-title text-sm tracking-tight py-1 transition-colors relative ${activeKey === 'contact' ? 'text-teal-300 font-semibold' : 'text-slate-400 hover:text-slate-100 font-medium'}"
          >
            <span data-i18n="nav.contact">Contact</span>
            ${activeKey === 'contact' ? '<span class="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full"></span>' : ''}
          </a>
        </nav>

        <!-- Zone 3: Language Toggle (EN | PT) -->
        <div class="flex items-center gap-2 shrink-0">
          <div class="lang-switcher inline-flex items-center bg-[#0d1622] p-1 rounded-xl border border-teal-900/50 shadow-inner" role="group" aria-label="Language selector">
            <button
              type="button"
              data-lang-btn="en"
              class="px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              aria-label="Switch to English"
              data-i18n-aria="lang.select_en"
            >
              EN
            </button>
            <span class="text-slate-600 px-0.5 text-xs select-none" aria-hidden="true">|</span>
            <button
              type="button"
              data-lang-btn="pt"
              class="px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              aria-label="Mudar para Português"
              data-i18n-aria="lang.select_pt"
            >
              PT
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderDrawer(container) {
    if (!container) return;

    container.innerHTML = `
      <!-- Backdrop -->
      <div id="drawer-backdrop" class="fixed inset-0 z-40 bg-[#04070a]/80 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300" aria-hidden="true"></div>

      <!-- Aside Drawer -->
      <aside
        id="left-hamburger-drawer"
        aria-label="Navigation drawer"
        role="dialog"
        aria-modal="true"
        class="fixed top-0 bottom-0 left-0 z-50 w-80 max-w-[85vw] bg-[#0a1118] border-r border-teal-900/40 shadow-2xl flex flex-col justify-between transform -translate-x-full transition-transform duration-300 ease-out"
      >
        <!-- Drawer Header with Sofia's Avatar -->
        <div class="p-6 border-b border-teal-950/60 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-full bg-gradient-to-tr from-teal-700 to-emerald-500 p-[1.5px] shadow-sm overflow-hidden shrink-0">
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1' fill='%230b141e'%3E%3Crect width='1' height='1' fill='%230b141e'/%3E%3C/svg%3E"
                data-image="drawer.avatar"
                alt="Sofia Monteiro"
                data-i18n-alt="home.portrait_alt"
                referrerpolicy="no-referrer"
                class="w-full h-full object-cover rounded-full"
              />
            </div>
            <div>
              <a href="index.html" class="font-title text-base font-semibold text-white tracking-tight hover:text-teal-300 transition-colors">
                Sofia Monteiro
              </a>
              <p class="text-xs text-slate-400 font-sans" data-i18n="drawer.subtitle">Creative &amp; Digital Archive</p>
            </div>
          </div>

          <button
            id="drawer-close-btn"
            type="button"
            class="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 cursor-pointer"
            aria-label="Close navigation menu"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Drawer Language Switcher Bar -->
        <div class="px-6 py-3 flex items-center justify-between border-b border-teal-950/40 bg-[#080d12]/60">
          <span class="text-xs font-semibold font-title tracking-wider uppercase text-teal-400/80" data-i18n="drawer.navigation">Navigation</span>
          <div class="lang-switcher inline-flex items-center bg-[#0d1622] p-1 rounded-xl border border-teal-900/50 shadow-inner" role="group" aria-label="Language selector">
            <button
              type="button"
              data-lang-btn="en"
              class="px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              aria-label="Switch to English"
              data-i18n-aria="lang.select_en"
            >
              EN
            </button>
            <span class="text-slate-600 px-0.5 text-xs select-none" aria-hidden="true">|</span>
            <button
              type="button"
              data-lang-btn="pt"
              class="px-2.5 py-1 rounded-lg text-xs font-mono font-medium transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
              aria-label="Mudar para Português"
              data-i18n-aria="lang.select_pt"
            >
              PT
            </button>
          </div>
        </div>

        <!-- Drawer Navigation Items -->
        <div class="flex-1 overflow-y-auto px-4 py-4">
          <nav class="space-y-1.5" aria-label="Sidebar Navigation">
            <a
              href="index.html"
              class="group flex items-center justify-between px-3.5 py-3 rounded-xl transition-all duration-150 ${activeKey === 'home' ? 'bg-teal-950/40 text-teal-300 border border-teal-800/40 font-medium' : 'text-slate-300 hover:text-white hover:bg-[#101b26] border border-transparent'}"
            >
              <span class="font-title text-sm tracking-tight ${activeKey === 'home' ? 'text-teal-200' : 'group-hover:text-teal-200'}" data-i18n="nav.home">Home</span>
              <svg class="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a
              href="about.html"
              class="group flex items-center justify-between px-3.5 py-3 rounded-xl transition-all duration-150 ${activeKey === 'about' ? 'bg-teal-950/40 text-teal-300 border border-teal-800/40 font-medium' : 'text-slate-300 hover:text-white hover:bg-[#101b26] border border-transparent'}"
            >
              <span class="font-title text-sm tracking-tight ${activeKey === 'about' ? 'text-teal-200' : 'group-hover:text-teal-200'}" data-i18n="nav.about">About</span>
              <svg class="w-4 h-4 text-slate-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <!-- Online Projects Accordion -->
            <div class="rounded-xl border border-teal-950/70 bg-[#070e14]/50 overflow-hidden">
              <button
                type="button"
                id="drawer-projects-accordion-btn"
                class="w-full flex items-center justify-between p-3.5 text-left text-slate-300 hover:text-white hover:bg-[#101b26] transition-colors cursor-pointer"
                aria-expanded="${isOnlineProjectActive ? 'true' : 'false'}"
              >
                <div class="flex items-center gap-2.5">
                  <span class="font-title text-sm font-semibold tracking-tight ${isOnlineProjectActive ? 'text-teal-200' : ''}" data-i18n="nav.online_projects">Online Projects</span>
                </div>
                <svg id="drawer-projects-chevron" class="w-4 h-4 text-slate-400 transition-transform duration-200 ${isOnlineProjectActive ? 'rotate-180 text-teal-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div id="drawer-projects-sublist" class="px-2 pb-2.5 pt-1 space-y-1 border-t border-teal-950/60 bg-[#060b10]/60 ${isOnlineProjectActive ? '' : 'hidden'}">
                <a href="website.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${activeKey === 'website' ? 'bg-[#0f1924] text-teal-200 font-medium' : ''}">
                  <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.websites">Websites</span>
                </a>

                <!-- Social Media nested list -->
                <div class="pt-1">
                  <button
                    type="button"
                    id="drawer-social-accordion-btn"
                    class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-colors cursor-pointer"
                    aria-expanded="${isSocialActive ? 'true' : 'false'}"
                  >
                    <div class="flex items-center gap-2.5">
                      <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.social_media">Social Media</span>
                    </div>
                    <svg id="drawer-social-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${isSocialActive ? 'rotate-180 text-emerald-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div id="drawer-social-sublist" class="pl-6 pr-1 pt-1 space-y-1 ${isSocialActive ? '' : 'hidden'}">
                    <a href="youtube.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${activeKey === 'youtube' ? 'bg-[#0f1924] text-red-200 font-medium' : ''}">
                      <svg class="w-4 h-4 text-red-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.youtube">YouTube</span>
                    </a>

                    <a href="instagram.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${activeKey === 'instagram' ? 'bg-[#0f1924] text-pink-200 font-medium' : ''}">
                      <svg class="w-4 h-4 text-pink-400 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.instagram">Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Digital Projects Accordion -->
            <div class="rounded-xl border border-teal-950/70 bg-[#070e14]/50 overflow-hidden">
              <button
                type="button"
                id="drawer-digital-accordion-btn"
                class="w-full flex items-center justify-between p-3.5 text-left text-slate-300 hover:text-white hover:bg-[#101b26] transition-colors cursor-pointer"
                aria-expanded="${isDigitalProjectActive ? 'true' : 'false'}"
              >
                <div class="flex items-center gap-2.5">
                  <span class="font-title text-sm font-semibold tracking-tight ${isDigitalProjectActive ? 'text-teal-200' : ''}" data-i18n="nav.digital_projects">Digital Projects</span>
                </div>
                <svg id="drawer-digital-chevron" class="w-4 h-4 text-slate-400 transition-transform duration-200 ${isDigitalProjectActive ? 'rotate-180 text-teal-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div id="drawer-digital-sublist" class="px-2 pb-2.5 pt-1 space-y-1 border-t border-teal-950/60 bg-[#060b10]/60 ${isDigitalProjectActive ? '' : 'hidden'}">
                <!-- 3D Accordion -->
                <div>
                  <button
                    type="button"
                    id="drawer-3d-accordion-btn"
                    class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-colors cursor-pointer"
                    aria-expanded="${path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') ? 'true' : 'false'}"
                  >
                    <div class="flex items-center gap-2.5">
                      <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.3d">3D</span>
                    </div>
                    <svg id="drawer-3d-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') ? 'rotate-180 text-cyan-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div id="drawer-3d-sublist" class="pl-4 pr-1 pt-1 space-y-1 ${path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') ? '' : 'hidden'}">
                    <!-- Assets Accordion -->
                    <div>
                      <button
                        type="button"
                        id="drawer-assets-accordion-btn"
                        class="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-colors cursor-pointer"
                        aria-expanded="${path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') ? 'true' : 'false'}"
                      >
                        <div class="flex items-center gap-2.5">
                          <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                          </svg>
                          <span class="font-title text-sm tracking-tight" data-i18n="nav.assets">Assets</span>
                        </div>
                        <svg id="drawer-assets-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') ? 'rotate-180 text-emerald-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                          <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      <div id="drawer-assets-sublist" class="pl-6 pr-1 pt-1 space-y-1 ${path.includes('models') || path.includes('model-detail') || path.includes('effects') || path.includes('effect-detail') ? '' : 'hidden'}">
                        <a href="models.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('models') || path.includes('model-detail') ? 'bg-[#0f1924] text-teal-300 font-medium' : ''}">
                          <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                          </svg>
                          <span class="font-title text-sm tracking-tight" data-i18n="nav.models">Models</span>
                        </a>

                        <a href="effects.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('effects') || path.includes('effect-detail') ? 'bg-[#0f1924] text-pink-300 font-medium' : ''}">
                          <svg class="w-4 h-4 text-pink-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                          </svg>
                          <span class="font-title text-sm tracking-tight" data-i18n="nav.effects">Effects</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Video Editing -->
                <a href="video-editing.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('video-editing') ? 'bg-[#0f1924] text-amber-300 font-medium' : ''}">
                  <svg class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.video_editing">Video Editing</span>
                </a>

                <!-- Design Accordion -->
                <div>
                  <button
                    type="button"
                    id="drawer-imgedit-accordion-btn"
                    class="w-full flex items-center justify-between px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-colors cursor-pointer"
                    aria-expanded="${path.includes('edited-images') || path.includes('product-project') || path.includes('editorial-design') || path.includes('editorial-detail') || path.includes('communication-design') || path.includes('communication-detail') || path.includes('free-mockups') || path.includes('image-editing') || path.includes('ux-ui') ? 'true' : 'false'}"
                  >
                    <div class="flex items-center gap-2.5">
                      <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.image_editing">Design</span>
                    </div>
                    <svg id="drawer-imgedit-chevron" class="w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${path.includes('edited-images') || path.includes('product-project') || path.includes('editorial-design') || path.includes('editorial-detail') || path.includes('communication-design') || path.includes('communication-detail') || path.includes('free-mockups') || path.includes('image-editing') || path.includes('ux-ui') ? 'rotate-180 text-emerald-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  <div id="drawer-imgedit-sublist" class="pl-4 pr-1 pt-1 space-y-1 ${path.includes('edited-images') || path.includes('product-project') || path.includes('editorial-design') || path.includes('editorial-detail') || path.includes('communication-design') || path.includes('communication-detail') || path.includes('free-mockups') || path.includes('image-editing') || path.includes('ux-ui') ? '' : 'hidden'}">
                    <a href="edited-images.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('edited-images') || path.includes('product-project') ? 'bg-[#0f1924] text-emerald-300 font-medium' : ''}">
                      <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.edited_images">Brand design</span>
                    </a>

                    <a href="editorial-design.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('editorial-design') || path.includes('editorial-detail') ? 'bg-[#0f1924] text-teal-300 font-medium' : ''}">
                      <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.editorial_design">Editorial design</span>
                    </a>

                    <a href="communication-design.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('communication-design') || path.includes('communication-detail') ? 'bg-[#0f1924] text-emerald-300 font-medium' : ''}">
                      <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.communication_design">Communication design</span>
                    </a>

                    <a href="free-mockups.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('free-mockups') ? 'bg-[#0f1924] text-cyan-300 font-medium' : ''}">
                      <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.free_mockups">Free Mockups</span>
                    </a>

                    <a href="ux-ui.html" class="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${activeKey === 'ux-ui' || path.includes('ux-ui') ? 'bg-[#0f1924] text-cyan-300 font-medium' : ''}">
                      <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                      </svg>
                      <span class="font-title text-sm tracking-tight" data-i18n="nav.ux_ui">UX/UI</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <!-- Photography Projects Accordion -->
            <div class="rounded-xl border border-teal-950/70 bg-[#070e14]/50 overflow-hidden">
              <button
                type="button"
                id="drawer-photo-accordion-btn"
                class="w-full flex items-center justify-between p-3.5 text-left text-slate-300 hover:text-white hover:bg-[#101b26] transition-colors cursor-pointer"
                aria-expanded="${isPhotographyProjectActive ? 'true' : 'false'}"
              >
                <div class="flex items-center gap-2.5">
                  <span class="font-title text-sm font-semibold tracking-tight ${isPhotographyProjectActive ? 'text-teal-200' : ''}" data-i18n="nav.photography_projects">Photography Projects</span>
                </div>
                <svg id="drawer-photo-chevron" class="w-4 h-4 text-slate-400 transition-transform duration-200 ${isPhotographyProjectActive ? 'rotate-180 text-teal-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div id="drawer-photo-sublist" class="px-2 pb-2.5 pt-1 space-y-1 border-t border-teal-950/60 bg-[#060b10]/60 ${isPhotographyProjectActive ? '' : 'hidden'}">
                <a href="photography.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all">
                  <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.all_photography">Gallery (All)</span>
                </a>

                <a href="photography.html#analogic" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all">
                  <svg class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.analogic">Analogic</span>
                </a>

                <a href="photography.html#digital" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all">
                  <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.digital">Digital</span>
                </a>
              </div>
            </div>

            <!-- Artwork Accordion -->
            <div class="rounded-xl border border-teal-950/70 bg-[#070e14]/50 overflow-hidden">
              <button
                type="button"
                id="drawer-artwork-accordion-btn"
                class="w-full flex items-center justify-between p-3.5 text-left text-slate-300 hover:text-white hover:bg-[#101b26] transition-colors cursor-pointer"
                aria-expanded="${isArtworkActive ? 'true' : 'false'}"
              >
                <div class="flex items-center gap-2.5">
                  <span class="font-title text-sm font-semibold tracking-tight ${isArtworkActive ? 'text-teal-200' : ''}" data-i18n="nav.artwork">Artwork</span>
                </div>
                <svg id="drawer-artwork-chevron" class="w-4 h-4 text-slate-400 transition-transform duration-200 ${isArtworkActive ? 'rotate-180 text-teal-400' : ''}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div id="drawer-artwork-sublist" class="px-2 pb-2.5 pt-1 space-y-1 border-t border-teal-950/60 bg-[#060b10]/60 ${isArtworkActive ? '' : 'hidden'}">
                <a href="drawings.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('drawings') ? 'bg-[#0f1924] text-teal-300 font-medium' : ''}">
                  <svg class="w-4 h-4 text-teal-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.drawings">Drawings</span>
                </a>

                <a href="exhibitions.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('exhibitions') ? 'bg-[#0f1924] text-emerald-300 font-medium' : ''}">
                  <svg class="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.exhibitions">Exhibitions</span>
                </a>

                <a href="printmaking.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('printmaking') ? 'bg-[#0f1924] text-cyan-300 font-medium' : ''}">
                  <svg class="w-4 h-4 text-cyan-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.printmaking">Printmaking</span>
                </a>

                <a href="paintings.html" class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-[#0f1924] transition-all ${path.includes('paintings') ? 'bg-[#0f1924] text-amber-300 font-medium' : ''}">
                  <svg class="w-4 h-4 text-amber-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                  <span class="font-title text-sm tracking-tight" data-i18n="nav.paintings">Paintings</span>
                </a>
              </div>
            </div>

            <a
              href="contact.html"
              class="group flex items-center justify-between px-3.5 py-3 rounded-xl transition-all duration-150 ${activeKey === 'contact' ? 'bg-teal-950/40 text-teal-300 border border-teal-800/40 font-medium' : 'text-slate-300 hover:text-white hover:bg-[#101b26] border border-transparent'}"
            >
              <span class="font-title text-sm tracking-tight ${activeKey === 'contact' ? 'text-teal-200' : 'group-hover:text-teal-200'}" data-i18n="nav.contact">Contact</span>
              <svg class="w-4 h-4 text-slate-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </nav>
        </div>

        <div class="p-4 border-t border-teal-950/60 text-xs text-slate-400">
          <p>© <span class="drawer-copyright-year">2026</span> <span data-i18n="footer.rights">Sofia Monteiro. All rights reserved.</span></p>
        </div>
      </aside>
    `;
  }

  function renderFooter(container) {
    if (!container) return;

    container.innerHTML = `
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-teal-950/60">
          <div class="space-y-2">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full bg-teal-400"></span>
              <span class="font-title text-xl font-bold tracking-tight text-white">Sofia Monteiro</span>
            </div>
            <p class="font-serif text-slate-300 text-base italic max-w-md" data-i18n="footer.quote">
              "Crafting calm, useful websites and thoughtful digital experiences."
            </p>
          </div>

          <nav class="flex flex-wrap items-center gap-6" aria-label="Footer Navigation">
            <a href="index.html" class="font-title text-sm ${activeKey === 'home' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.home">Home</a>
            <a href="about.html" class="font-title text-sm ${activeKey === 'about' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.about">About</a>
            <div class="flex items-center gap-3">
              <span class="font-title text-xs uppercase tracking-wider text-teal-400/80 font-semibold" data-i18n="footer.online_label">Online Projects:</span>
              <a href="website.html" class="font-title text-sm ${activeKey === 'website' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.websites">Websites</a>
              <a href="youtube.html" class="font-title text-sm ${activeKey === 'youtube' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.youtube">YouTube</a>
              <a href="instagram.html" class="font-title text-sm ${activeKey === 'instagram' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.instagram">Instagram</a>
            </div>
            <div class="flex items-center gap-3">
              <span class="font-title text-xs uppercase tracking-wider text-teal-400/80 font-semibold" data-i18n="footer.digital_label">Digital Projects:</span>
              <span class="font-title text-sm text-slate-400"><span data-i18n="nav.3d">3D</span> (<span data-i18n="nav.assets">Assets</span>: <a href="models.html" class="hover:text-teal-300 transition-colors ${path.includes('models') || path.includes('model-detail') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.models">Models</span></a>, <a href="effects.html" class="hover:text-teal-300 transition-colors ${path.includes('effects') || path.includes('effect-detail') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.effects">Effects</span></a>)</span>
              <span class="text-slate-600">·</span>
              <a href="video-editing.html" class="font-title text-sm ${path.includes('video-editing') ? 'text-teal-300 font-medium' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.video_editing">Video Editing</a>
              <span class="text-slate-600">·</span>
              <span class="font-title text-sm text-slate-400"><span data-i18n="nav.image_editing">Design</span> (<a href="edited-images.html" class="hover:text-teal-300 transition-colors ${path.includes('edited-images') || path.includes('product-project') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.edited_images">Brand design</span></a>, <a href="editorial-design.html" class="hover:text-teal-300 transition-colors ${path.includes('editorial-design') || path.includes('editorial-detail') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.editorial_design">Editorial design</span></a>, <a href="communication-design.html" class="hover:text-teal-300 transition-colors ${path.includes('communication-design') || path.includes('communication-detail') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.communication_design">Communication design</span></a>, <a href="free-mockups.html" class="hover:text-teal-300 transition-colors ${path.includes('free-mockups') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.free_mockups">Free Mockups</span></a>, <a href="ux-ui.html" class="hover:text-teal-300 transition-colors ${activeKey === 'ux-ui' || path.includes('ux-ui') ? 'text-teal-300 font-medium' : ''}"><span data-i18n="nav.ux_ui">UX/UI</span></a>)</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="font-title text-xs uppercase tracking-wider text-teal-400/80 font-semibold" data-i18n="footer.photo_label">Photography Projects:</span>
              <a href="photography.html" class="font-title text-sm ${activeKey === 'photography-projects' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.all_photography">Gallery</a>
              <span class="text-slate-600">·</span>
              <a href="photography.html#analogic" class="font-title text-sm text-slate-400 hover:text-teal-300 transition-colors" data-i18n="nav.analogic">Analogic</a>
              <span class="text-slate-600">·</span>
              <a href="photography.html#digital" class="font-title text-sm text-slate-400 hover:text-teal-300 transition-colors" data-i18n="nav.digital">Digital</a>
            </div>
            <div class="flex items-center gap-3">
              <span class="font-title text-xs uppercase tracking-wider text-teal-400/80 font-semibold" data-i18n="footer.artwork_label">Artwork:</span>
              <a href="drawings.html" class="font-title text-sm ${path.includes('drawings') ? 'text-teal-300 font-medium' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.drawings">Drawings</a>
              <span class="text-slate-600">·</span>
              <a href="exhibitions.html" class="font-title text-sm ${path.includes('exhibitions') ? 'text-teal-300 font-medium' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.exhibitions">Exhibitions</a>
              <span class="text-slate-600">·</span>
              <a href="printmaking.html" class="font-title text-sm ${path.includes('printmaking') ? 'text-teal-300 font-medium' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.printmaking">Printmaking</a>
              <span class="text-slate-600">·</span>
              <a href="paintings.html" class="font-title text-sm ${path.includes('paintings') ? 'text-teal-300 font-medium' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.paintings">Paintings</a>
            </div>
            <a href="contact.html" class="font-title text-sm ${activeKey === 'contact' ? 'text-teal-300' : 'text-slate-400 hover:text-teal-300'} transition-colors" data-i18n="nav.contact">Contact</a>
          </nav>
        </div>

        <div class="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-slate-400">
          <div>
            <span>&copy; <span id="copyright-year">2026</span> <span data-i18n="footer.rights">Sofia Monteiro. All rights reserved.</span></span>
          </div>

          <div class="flex items-center gap-4">
            <button id="back-to-top-btn" type="button" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0a1118] hover:bg-[#101b26] text-slate-300 hover:text-white border border-teal-900/40 transition-colors cursor-pointer" aria-label="Back to top of page">
              <span data-i18n="footer.back_to_top">Back to Top</span>
              <svg class="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function initInteractions() {
    const currentYear = new Date().getFullYear();
    const copyrightYearEl = document.getElementById('copyright-year');
    if (copyrightYearEl) copyrightYearEl.textContent = currentYear;
    document.querySelectorAll('.drawer-copyright-year').forEach((el) => (el.textContent = currentYear));

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    const leftDrawer = document.getElementById('left-hamburger-drawer');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');

    let previousActiveElement = null;

    function getFocusableElements(container) {
      if (!container) return [];
      return Array.from(
        container.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      );
    }

    function openDrawer() {
      previousActiveElement = document.activeElement;
      leftDrawer.classList.remove('-translate-x-full');
      leftDrawer.classList.add('translate-x-0');
      drawerBackdrop.classList.remove('opacity-0', 'pointer-events-none');
      drawerBackdrop.classList.add('opacity-100', 'pointer-events-auto');
      document.body.style.overflow = 'hidden';
      if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'true');

      setTimeout(() => {
        if (drawerCloseBtn) {
          drawerCloseBtn.focus();
        } else {
          const focusables = getFocusableElements(leftDrawer);
          if (focusables.length > 0) focusables[0].focus();
        }
      }, 50);
    }

    function closeDrawer() {
      leftDrawer.classList.remove('translate-x-0');
      leftDrawer.classList.add('-translate-x-full');
      drawerBackdrop.classList.remove('opacity-100', 'pointer-events-auto');
      drawerBackdrop.classList.add('opacity-0', 'pointer-events-none');
      document.body.style.overflow = '';
      if (hamburgerBtn) hamburgerBtn.setAttribute('aria-expanded', 'false');

      if (hamburgerBtn) {
        hamburgerBtn.focus();
      } else if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
        previousActiveElement.focus();
      }
    }

    if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      const isDrawerOpen = leftDrawer && !leftDrawer.classList.contains('-translate-x-full');
      if (!isDrawerOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }

      if (e.key === 'Tab') {
        const focusables = getFocusableElements(leftDrawer);
        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });

    // 1. Desktop Dropdown: Online Projects
    const dropdown = document.getElementById('online-projects-dropdown');
    const btn = document.getElementById('online-projects-btn');
    const menu = document.getElementById('online-projects-menu');
    const chevron = document.getElementById('online-projects-chevron');
    const socialSubTrigger = document.getElementById('online-projects-social-trigger');
    const socialSubmenu = document.getElementById('social-media-submenu');

    let closeTimer = null;
    let socialCloseTimer = null;

    function activateSocial() {
      if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (socialCloseTimer) {
        clearTimeout(socialCloseTimer);
        socialCloseTimer = null;
      }
      if (socialSubmenu) socialSubmenu.classList.remove('hidden');
      if (socialSubTrigger) {
        socialSubTrigger.setAttribute('aria-expanded', 'true');
        socialSubTrigger.classList.add('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-emerald-500/30');
      }
    }

    function deactivateSocial() {
      if (socialCloseTimer) {
        clearTimeout(socialCloseTimer);
        socialCloseTimer = null;
      }
      if (socialSubmenu) socialSubmenu.classList.add('hidden');
      if (socialSubTrigger) {
        socialSubTrigger.setAttribute('aria-expanded', 'false');
        socialSubTrigger.classList.remove('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-emerald-500/30');
      }
    }

    function scheduleDeactivateSocial() {
      if (socialCloseTimer) clearTimeout(socialCloseTimer);
      socialCloseTimer = setTimeout(() => {
        deactivateSocial();
      }, 250);
    }

    function openMenu() {
      if (closeTimer) clearTimeout(closeTimer);
      if (menu) menu.classList.remove('hidden');
      if (btn) btn.setAttribute('aria-expanded', 'true');
      if (chevron) chevron.classList.add('rotate-180', 'text-teal-400');
    }

    function closeMenu() {
      if (closeTimer) clearTimeout(closeTimer);
      if (menu) menu.classList.add('hidden');
      deactivateSocial();
      if (btn) btn.setAttribute('aria-expanded', 'false');
      if (chevron) chevron.classList.remove('rotate-180', 'text-teal-400');
    }

    function scheduleClose() {
      closeTimer = setTimeout(() => {
        closeMenu();
      }, 200);
    }

    if (dropdown && btn && menu) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = menu.classList.contains('hidden');
        if (isHidden) {
          closeDigitalProjects();
          closePhotoProjects();
          closeArtworkProjects();
          openMenu();
        } else {
          scheduleClose();
        }
      });

      dropdown.addEventListener('mouseenter', openMenu);
      dropdown.addEventListener('mouseleave', scheduleClose);

      dropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeMenu();
          btn.focus();
        }
      });
    }

    if (socialSubTrigger && socialSubmenu) {
      socialSubTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = socialSubmenu.classList.contains('hidden');
        if (isHidden) {
          activateSocial();
        } else {
          deactivateSocial();
        }
      });

      const socialSubWrapper = document.getElementById('online-projects-sub-social');
      if (socialSubWrapper) {
        socialSubWrapper.addEventListener('mouseenter', activateSocial);
        socialSubWrapper.addEventListener('mouseleave', scheduleDeactivateSocial);
      }
    }

    // 2. Desktop Dropdown: Digital Projects
    const dpDropdown = document.getElementById('digital-projects-dropdown');
    const dpBtn = document.getElementById('digital-projects-btn');
    const dpMenu = document.getElementById('digital-projects-menu');
    const dpChevron = document.getElementById('digital-projects-chevron');
    const dp3dTrigger = document.getElementById('digital-projects-3d-trigger');
    const dpAssetsSubmenu = document.getElementById('assets-submenu');
    const dpAssetsTrigger = document.getElementById('digital-projects-assets-trigger');
    const dpAssetsChildrenSubmenu = document.getElementById('assets-children-submenu');
    const dpImgTrigger = document.getElementById('digital-projects-img-trigger');
    const dpImgSubmenu = document.getElementById('image-editing-submenu');

    let dpCloseTimer = null;
    let dp3dCloseTimer = null;
    let dpAssetsCloseTimer = null;
    let dpImgCloseTimer = null;

    function activate3D() {
      deactivateImageEditing();
      if (dpCloseTimer) {
        clearTimeout(dpCloseTimer);
        dpCloseTimer = null;
      }
      if (dp3dCloseTimer) {
        clearTimeout(dp3dCloseTimer);
        dp3dCloseTimer = null;
      }
      if (dpAssetsSubmenu) dpAssetsSubmenu.classList.remove('hidden');
      if (dp3dTrigger) {
        dp3dTrigger.setAttribute('aria-expanded', 'true');
        dp3dTrigger.classList.add('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-cyan-500/30');
      }
    }

    function deactivate3D() {
      if (dp3dCloseTimer) {
        clearTimeout(dp3dCloseTimer);
        dp3dCloseTimer = null;
      }
      if (dpAssetsSubmenu) dpAssetsSubmenu.classList.add('hidden');
      if (dpAssetsChildrenSubmenu) dpAssetsChildrenSubmenu.classList.add('hidden');
      if (dp3dTrigger) {
        dp3dTrigger.setAttribute('aria-expanded', 'false');
        dp3dTrigger.classList.remove('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-cyan-500/30');
      }
      deactivateAssets();
    }

    function scheduleDeactivate3D() {
      if (dp3dCloseTimer) clearTimeout(dp3dCloseTimer);
      dp3dCloseTimer = setTimeout(() => {
        deactivate3D();
      }, 250);
    }

    function activateAssets() {
      activate3D();
      if (dpAssetsCloseTimer) {
        clearTimeout(dpAssetsCloseTimer);
        dpAssetsCloseTimer = null;
      }
      if (dpAssetsChildrenSubmenu) dpAssetsChildrenSubmenu.classList.remove('hidden');
      if (dpAssetsTrigger) {
        dpAssetsTrigger.setAttribute('aria-expanded', 'true');
        dpAssetsTrigger.classList.add('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-emerald-500/30');
      }
    }

    function deactivateAssets() {
      if (dpAssetsCloseTimer) {
        clearTimeout(dpAssetsCloseTimer);
        dpAssetsCloseTimer = null;
      }
      if (dpAssetsChildrenSubmenu) dpAssetsChildrenSubmenu.classList.add('hidden');
      if (dpAssetsTrigger) {
        dpAssetsTrigger.setAttribute('aria-expanded', 'false');
        dpAssetsTrigger.classList.remove('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-emerald-500/30');
      }
    }

    function scheduleDeactivateAssets() {
      if (dpAssetsCloseTimer) clearTimeout(dpAssetsCloseTimer);
      dpAssetsCloseTimer = setTimeout(() => {
        deactivateAssets();
      }, 250);
    }

    function activateImageEditing() {
      deactivate3D();
      if (dpCloseTimer) {
        clearTimeout(dpCloseTimer);
        dpCloseTimer = null;
      }
      if (dpImgCloseTimer) {
        clearTimeout(dpImgCloseTimer);
        dpImgCloseTimer = null;
      }
      if (dpImgSubmenu) dpImgSubmenu.classList.remove('hidden');
      if (dpImgTrigger) {
        dpImgTrigger.setAttribute('aria-expanded', 'true');
        dpImgTrigger.classList.add('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-emerald-500/30');
      }
    }

    function deactivateImageEditing() {
      if (dpImgCloseTimer) {
        clearTimeout(dpImgCloseTimer);
        dpImgCloseTimer = null;
      }
      if (dpImgSubmenu) dpImgSubmenu.classList.add('hidden');
      if (dpImgTrigger) {
        dpImgTrigger.setAttribute('aria-expanded', 'false');
        dpImgTrigger.classList.remove('bg-[#121e2b]', 'text-white', 'rounded-r-none', '-mr-1.5', 'pr-3', 'ring-1', 'ring-emerald-500/30');
      }
    }

    function scheduleDeactivateImageEditing() {
      if (dpImgCloseTimer) clearTimeout(dpImgCloseTimer);
      dpImgCloseTimer = setTimeout(() => {
        deactivateImageEditing();
      }, 250);
    }

    function openDigitalProjects() {
      if (dpCloseTimer) clearTimeout(dpCloseTimer);
      if (dpMenu) dpMenu.classList.remove('hidden');
      if (dpBtn) dpBtn.setAttribute('aria-expanded', 'true');
      if (dpChevron) dpChevron.classList.add('rotate-180', 'text-teal-400');
    }

    function closeDigitalProjects() {
      if (dpCloseTimer) clearTimeout(dpCloseTimer);
      if (dp3dCloseTimer) clearTimeout(dp3dCloseTimer);
      if (dpAssetsCloseTimer) clearTimeout(dpAssetsCloseTimer);
      if (dpImgCloseTimer) clearTimeout(dpImgCloseTimer);
      if (dpMenu) dpMenu.classList.add('hidden');
      deactivate3D();
      deactivateImageEditing();
      if (dpBtn) dpBtn.setAttribute('aria-expanded', 'false');
      if (dpChevron) dpChevron.classList.remove('rotate-180', 'text-teal-400');
    }

    function scheduleCloseDigitalProjects() {
      dpCloseTimer = setTimeout(() => {
        closeDigitalProjects();
      }, 200);
    }

    if (dpDropdown && dpBtn && dpMenu) {
      dpBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = dpMenu.classList.contains('hidden');
        if (isHidden) {
          closeMenu();
          closePhotoProjects();
          closeArtworkProjects();
          openDigitalProjects();
        } else {
          scheduleCloseDigitalProjects();
        }
      });

      dpDropdown.addEventListener('mouseenter', openDigitalProjects);
      dpDropdown.addEventListener('mouseleave', scheduleCloseDigitalProjects);

      dpDropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeDigitalProjects();
          dpBtn.focus();
        }
      });
    }

    if (dp3dTrigger && dpAssetsSubmenu) {
      dp3dTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = dpAssetsSubmenu.classList.contains('hidden');
        if (isHidden) {
          activate3D();
        } else {
          deactivate3D();
        }
      });

      const dp3dWrapper = document.getElementById('digital-projects-sub-3d');
      if (dp3dWrapper) {
        dp3dWrapper.addEventListener('mouseenter', activate3D);
        dp3dWrapper.addEventListener('mouseleave', scheduleDeactivate3D);
      }
    }

    if (dpAssetsTrigger && dpAssetsChildrenSubmenu) {
      dpAssetsTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = dpAssetsChildrenSubmenu.classList.contains('hidden');
        if (isHidden) {
          activateAssets();
        } else {
          deactivateAssets();
        }
      });

      const dpAssetsWrapper = document.getElementById('digital-projects-sub-assets');
      if (dpAssetsWrapper) {
        dpAssetsWrapper.addEventListener('mouseenter', activateAssets);
        dpAssetsWrapper.addEventListener('mouseleave', scheduleDeactivateAssets);
      }
    }

    if (dpImgTrigger && dpImgSubmenu) {
      dpImgTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = dpImgSubmenu.classList.contains('hidden');
        if (isHidden) {
          activateImageEditing();
        } else {
          deactivateImageEditing();
        }
      });

      const dpImgWrapper = document.getElementById('digital-projects-sub-img');
      if (dpImgWrapper) {
        dpImgWrapper.addEventListener('mouseenter', activateImageEditing);
        dpImgWrapper.addEventListener('mouseleave', scheduleDeactivateImageEditing);
      }
    }

    // 3. Desktop Dropdown: Photography Projects
    const photoDropdown = document.getElementById('photography-projects-dropdown');
    const photoBtn = document.getElementById('photography-projects-btn');
    const photoMenu = document.getElementById('photography-projects-menu');
    const photoChevron = document.getElementById('photography-projects-chevron');

    let photoCloseTimer = null;

    function openPhotoProjects() {
      if (photoCloseTimer) clearTimeout(photoCloseTimer);
      if (photoMenu) photoMenu.classList.remove('hidden');
      if (photoBtn) photoBtn.setAttribute('aria-expanded', 'true');
      if (photoChevron) photoChevron.classList.add('rotate-180', 'text-teal-400');
    }

    function closePhotoProjects() {
      if (photoMenu) photoMenu.classList.add('hidden');
      if (photoBtn) photoBtn.setAttribute('aria-expanded', 'false');
      if (photoChevron) photoChevron.classList.remove('rotate-180', 'text-teal-400');
    }

    function scheduleClosePhotoProjects() {
      photoCloseTimer = setTimeout(() => {
        closePhotoProjects();
      }, 200);
    }

    if (photoDropdown && photoBtn && photoMenu) {
      photoBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = photoMenu.classList.contains('hidden');
        if (isHidden) {
          closeMenu();
          closeDigitalProjects();
          closeArtworkProjects();
          openPhotoProjects();
        } else {
          scheduleClosePhotoProjects();
        }
      });

      photoDropdown.addEventListener('mouseenter', openPhotoProjects);
      photoDropdown.addEventListener('mouseleave', scheduleClosePhotoProjects);

      photoDropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closePhotoProjects();
          photoBtn.focus();
        }
      });
    }

    // 4. Desktop Dropdown: Artwork
    const artworkDropdown = document.getElementById('artwork-projects-dropdown');
    const artworkBtn = document.getElementById('artwork-projects-btn');
    const artworkMenu = document.getElementById('artwork-projects-menu');
    const artworkChevron = document.getElementById('artwork-projects-chevron');

    let artworkCloseTimer = null;

    function openArtworkProjects() {
      if (artworkCloseTimer) clearTimeout(artworkCloseTimer);
      if (artworkMenu) artworkMenu.classList.remove('hidden');
      if (artworkBtn) artworkBtn.setAttribute('aria-expanded', 'true');
      if (artworkChevron) artworkChevron.classList.add('rotate-180', 'text-teal-400');
    }

    function closeArtworkProjects() {
      if (artworkCloseTimer) clearTimeout(artworkCloseTimer);
      if (artworkMenu) artworkMenu.classList.add('hidden');
      if (artworkBtn) artworkBtn.setAttribute('aria-expanded', 'false');
      if (artworkChevron) artworkChevron.classList.remove('rotate-180', 'text-teal-400');
    }

    function scheduleCloseArtworkProjects() {
      artworkCloseTimer = setTimeout(() => {
        closeArtworkProjects();
      }, 200);
    }

    if (artworkDropdown && artworkBtn && artworkMenu) {
      artworkBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = artworkMenu.classList.contains('hidden');
        if (isHidden) {
          closeMenu();
          closeDigitalProjects();
          closePhotoProjects();
          openArtworkProjects();
        } else {
          scheduleCloseArtworkProjects();
        }
      });

      artworkDropdown.addEventListener('mouseenter', openArtworkProjects);
      artworkDropdown.addEventListener('mouseleave', scheduleCloseArtworkProjects);

      artworkDropdown.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeArtworkProjects();
          artworkBtn.focus();
        }
      });
    }

    // Outside click listener
    document.addEventListener('click', function (e) {
      if (dropdown && !dropdown.contains(e.target)) {
        closeMenu();
      }
      if (dpDropdown && !dpDropdown.contains(e.target)) {
        closeDigitalProjects();
      }
      if (photoDropdown && !photoDropdown.contains(e.target)) {
        closePhotoProjects();
      }
      if (artworkDropdown && !artworkDropdown.contains(e.target)) {
        closeArtworkProjects();
      }
    });

    // Drawer Accordions
    const drawerProjectsBtn = document.getElementById('drawer-projects-accordion-btn');
    const drawerProjectsSublist = document.getElementById('drawer-projects-sublist');
    const drawerProjectsChevron = document.getElementById('drawer-projects-chevron');

    if (drawerProjectsBtn && drawerProjectsSublist) {
      drawerProjectsBtn.addEventListener('click', function () {
        const isHidden = drawerProjectsSublist.classList.contains('hidden');
        if (isHidden) {
          drawerProjectsSublist.classList.remove('hidden');
          drawerProjectsBtn.setAttribute('aria-expanded', 'true');
          if (drawerProjectsChevron) drawerProjectsChevron.classList.add('rotate-180', 'text-teal-400');
        } else {
          drawerProjectsSublist.classList.add('hidden');
          drawerProjectsBtn.setAttribute('aria-expanded', 'false');
          if (drawerProjectsChevron) drawerProjectsChevron.classList.remove('rotate-180', 'text-teal-400');
        }
      });
    }

    const drawerSocialBtn = document.getElementById('drawer-social-accordion-btn');
    const drawerSocialSublist = document.getElementById('drawer-social-sublist');
    const drawerSocialChevron = document.getElementById('drawer-social-chevron');

    if (drawerSocialBtn && drawerSocialSublist) {
      drawerSocialBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = drawerSocialSublist.classList.contains('hidden');
        if (isHidden) {
          drawerSocialSublist.classList.remove('hidden');
          drawerSocialBtn.setAttribute('aria-expanded', 'true');
          if (drawerSocialChevron) drawerSocialChevron.classList.add('rotate-180', 'text-emerald-400');
        } else {
          drawerSocialSublist.classList.add('hidden');
          drawerSocialBtn.setAttribute('aria-expanded', 'false');
          if (drawerSocialChevron) drawerSocialChevron.classList.remove('rotate-180', 'text-emerald-400');
        }
      });
    }

    const drawerDigitalBtn = document.getElementById('drawer-digital-accordion-btn');
    const drawerDigitalSublist = document.getElementById('drawer-digital-sublist');
    const drawerDigitalChevron = document.getElementById('drawer-digital-chevron');

    if (drawerDigitalBtn && drawerDigitalSublist) {
      drawerDigitalBtn.addEventListener('click', function () {
        const isHidden = drawerDigitalSublist.classList.contains('hidden');
        if (isHidden) {
          drawerDigitalSublist.classList.remove('hidden');
          drawerDigitalBtn.setAttribute('aria-expanded', 'true');
          if (drawerDigitalChevron) drawerDigitalChevron.classList.add('rotate-180', 'text-teal-400');
        } else {
          drawerDigitalSublist.classList.add('hidden');
          drawerDigitalBtn.setAttribute('aria-expanded', 'false');
          if (drawerDigitalChevron) drawerDigitalChevron.classList.remove('rotate-180', 'text-teal-400');
        }
      });
    }

    const drawer3dBtn = document.getElementById('drawer-3d-accordion-btn');
    const drawer3dSublist = document.getElementById('drawer-3d-sublist');
    const drawer3dChevron = document.getElementById('drawer-3d-chevron');

    if (drawer3dBtn && drawer3dSublist) {
      drawer3dBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = drawer3dSublist.classList.contains('hidden');
        if (isHidden) {
          drawer3dSublist.classList.remove('hidden');
          drawer3dBtn.setAttribute('aria-expanded', 'true');
          if (drawer3dChevron) drawer3dChevron.classList.add('rotate-180', 'text-cyan-400');
        } else {
          drawer3dSublist.classList.add('hidden');
          drawer3dBtn.setAttribute('aria-expanded', 'false');
          if (drawer3dChevron) drawer3dChevron.classList.remove('rotate-180', 'text-cyan-400');
        }
      });
    }

    const drawerAssetsBtn = document.getElementById('drawer-assets-accordion-btn');
    const drawerAssetsSublist = document.getElementById('drawer-assets-sublist');
    const drawerAssetsChevron = document.getElementById('drawer-assets-chevron');

    if (drawerAssetsBtn && drawerAssetsSublist) {
      drawerAssetsBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = drawerAssetsSublist.classList.contains('hidden');
        if (isHidden) {
          drawerAssetsSublist.classList.remove('hidden');
          drawerAssetsBtn.setAttribute('aria-expanded', 'true');
          if (drawerAssetsChevron) drawerAssetsChevron.classList.add('rotate-180', 'text-emerald-400');
        } else {
          drawerAssetsSublist.classList.add('hidden');
          drawerAssetsBtn.setAttribute('aria-expanded', 'false');
          if (drawerAssetsChevron) drawerAssetsChevron.classList.remove('rotate-180', 'text-emerald-400');
        }
      });
    }

    const drawerImgeditBtn = document.getElementById('drawer-imgedit-accordion-btn');
    const drawerImgeditSublist = document.getElementById('drawer-imgedit-sublist');
    const drawerImgeditChevron = document.getElementById('drawer-imgedit-chevron');

    if (drawerImgeditBtn && drawerImgeditSublist) {
      drawerImgeditBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isHidden = drawerImgeditSublist.classList.contains('hidden');
        if (isHidden) {
          drawerImgeditSublist.classList.remove('hidden');
          drawerImgeditBtn.setAttribute('aria-expanded', 'true');
          if (drawerImgeditChevron) drawerImgeditChevron.classList.add('rotate-180', 'text-emerald-400');
        } else {
          drawerImgeditSublist.classList.add('hidden');
          drawerImgeditBtn.setAttribute('aria-expanded', 'false');
          if (drawerImgeditChevron) drawerImgeditChevron.classList.remove('rotate-180', 'text-emerald-400');
        }
      });
    }

    const drawerPhotoBtn = document.getElementById('drawer-photo-accordion-btn');
    const drawerPhotoSublist = document.getElementById('drawer-photo-sublist');
    const drawerPhotoChevron = document.getElementById('drawer-photo-chevron');

    if (drawerPhotoBtn && drawerPhotoSublist) {
      drawerPhotoBtn.addEventListener('click', function () {
        const isHidden = drawerPhotoSublist.classList.contains('hidden');
        if (isHidden) {
          drawerPhotoSublist.classList.remove('hidden');
          drawerPhotoBtn.setAttribute('aria-expanded', 'true');
          if (drawerPhotoChevron) drawerPhotoChevron.classList.add('rotate-180', 'text-teal-400');
        } else {
          drawerPhotoSublist.classList.add('hidden');
          drawerPhotoBtn.setAttribute('aria-expanded', 'false');
          if (drawerPhotoChevron) drawerPhotoChevron.classList.remove('rotate-180', 'text-teal-400');
        }
      });
    }

    const drawerArtworkBtn = document.getElementById('drawer-artwork-accordion-btn');
    const drawerArtworkSublist = document.getElementById('drawer-artwork-sublist');
    const drawerArtworkChevron = document.getElementById('drawer-artwork-chevron');

    if (drawerArtworkBtn && drawerArtworkSublist) {
      drawerArtworkBtn.addEventListener('click', function () {
        const isHidden = drawerArtworkSublist.classList.contains('hidden');
        if (isHidden) {
          drawerArtworkSublist.classList.remove('hidden');
          drawerArtworkBtn.setAttribute('aria-expanded', 'true');
          if (drawerArtworkChevron) drawerArtworkChevron.classList.add('rotate-180', 'text-teal-400');
        } else {
          drawerArtworkSublist.classList.add('hidden');
          drawerArtworkBtn.setAttribute('aria-expanded', 'false');
          if (drawerArtworkChevron) drawerArtworkChevron.classList.remove('rotate-180', 'text-teal-400');
        }
      });
    }

    // Back to top button
    const backToTop = document.getElementById('back-to-top-btn');
    if (backToTop) {
      backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  const UNDER_CONSTRUCTION_HTML = `
    <div class="flex flex-col md:flex-row items-center gap-8 md:gap-12">
      <div class="w-full max-w-xs sm:max-w-sm md:w-[360px] shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 420 320" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto drop-shadow-xl" role="img" aria-label="Cute character building a webpage under construction">
          <path d="M52 192C36 130 74 62 142 46C212 30 296 48 344 102C392 156 382 238 318 268C254 298 158 294 104 264C68 244 62 230 52 192Z" fill="#0f2332"/>
          <ellipse cx="210" cy="276" rx="145" ry="12" fill="#071018"/>
          <rect x="136" y="54" width="210" height="148" rx="14" fill="#0a1622" stroke="#1e4959" stroke-width="2.5"/>
          <path d="M136 68C136 60.268 142.268 54 150 54H332C339.732 54 346 60.268 346 68V82H136V68Z" fill="#112838"/>
          <circle cx="154" cy="68" r="4" fill="#f472b6"/>
          <circle cx="168" cy="68" r="4" fill="#fbbf24"/>
          <circle cx="182" cy="68" r="4" fill="#34d399"/>
          <rect x="154" y="98" width="94" height="54" rx="8" fill="#134e4a" fill-opacity="0.55" stroke="#2dd4bf" stroke-width="1.8" stroke-dasharray="5 4"/>
          <rect x="260" y="98" width="68" height="14" rx="5" fill="#1e3a4c"/>
          <rect x="260" y="120" width="52" height="10" rx="4" fill="#172d3c"/>
          <rect x="260" y="138" width="60" height="10" rx="4" fill="#172d3c"/>
          <rect x="154" y="164" width="174" height="22" rx="6" fill="#0f2938"/>
          <rect x="164" y="171" width="64" height="8" rx="4" fill="#2dd4bf" fill-opacity="0.7"/>
          <g transform="translate(274 134)">
            <rect width="92" height="62" rx="10" fill="#122738" stroke="#34d399" stroke-width="2"/>
            <circle cx="22" cy="24" r="9" fill="#34d399" fill-opacity="0.25" stroke="#34d399" stroke-width="1.8"/>
            <rect x="38" y="18" width="38" height="6" rx="3" fill="#99f6e4"/>
            <rect x="38" y="29" width="26" height="5" rx="2.5" fill="#475569"/>
            <rect x="14" y="42" width="64" height="8" rx="4" fill="#14b8a6" fill-opacity="0.5"/>
          </g>
          <g transform="translate(88 76)" opacity="0.9">
            <circle cx="18" cy="18" r="10" stroke="#2dd4bf" stroke-width="3" stroke-dasharray="4 3"/>
            <circle cx="18" cy="18" r="4" fill="#0f2332" stroke="#2dd4bf" stroke-width="2"/>
          </g>
          <path d="M358 58L361 66L369 69L361 72L358 80L355 72L347 69L355 66L358 58Z" fill="#fde68a"/>
          <path d="M74 146L76 151L81 153L76 155L74 160L72 155L67 153L72 151L74 146Z" fill="#5eead4"/>
          <circle cx="384" cy="116" r="3.5" fill="#f472b6"/>
          <circle cx="132" cy="110" r="11" fill="#1e293b"/>
          <circle cx="116" cy="128" r="20" fill="#1e293b"/>
          <path d="M106 226L98 268" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
          <path d="M126 226L134 268" stroke="#1e293b" stroke-width="11" stroke-linecap="round"/>
          <ellipse cx="94" cy="272" rx="11" ry="5.5" fill="#14b8a6"/>
          <ellipse cx="138" cy="272" rx="11" ry="5.5" fill="#14b8a6"/>
          <path d="M94 176C94 162 104 152 118 152C132 152 142 162 142 176L146 228H90L94 176Z" fill="#0d9488"/>
          <path d="M98 164L138 164" stroke="#5eead4" stroke-width="2" stroke-opacity="0.35" stroke-linecap="round"/>
          <rect x="112" y="141" width="12" height="14" rx="5" fill="#f5cba7"/>
          <circle cx="118" cy="130" r="16" fill="#f5cba7"/>
          <path d="M102 128C103 117 112 112 122 113C131 114 135 122 134 128C128 122 112 122 102 128Z" fill="#1e293b"/>
          <circle cx="114" cy="131" r="4.5" stroke="#0f172a" stroke-width="1.6" fill="#e0f2fe" fill-opacity="0.25"/>
          <circle cx="126" cy="131" r="4.5" stroke="#0f172a" stroke-width="1.6" fill="#e0f2fe" fill-opacity="0.25"/>
          <line x1="118.5" y1="131" x2="121.5" y2="131" stroke="#0f172a" stroke-width="1.6"/>
          <path d="M116 139C118 141 122 141 124 139" stroke="#7c2d12" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="109" cy="136" r="2.2" fill="#fda4af" fill-opacity="0.65"/>
          <circle cx="131" cy="136" r="2.2" fill="#fda4af" fill-opacity="0.65"/>
          <path d="M137 167L168 150" stroke="#0d9488" stroke-width="11" stroke-linecap="round"/>
          <circle cx="170" cy="149" r="5.5" fill="#f5cba7"/>
          <path d="M167 152L187 132" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
          <path d="M187 132L192 127" stroke="#f8fafc" stroke-width="3" stroke-linecap="round"/>
          <path d="M97 168L82 198" stroke="#0d9488" stroke-width="11" stroke-linecap="round"/>
          <circle cx="81" cy="200" r="5.5" fill="#f5cba7"/>
          <g transform="translate(212 224)">
            <rect x="2" y="42" width="48" height="8" rx="4" fill="#b45309"/>
            <path d="M12 42L21 8C22 5 24 4 26 4C28 4 30 5 31 8L40 42H12Z" fill="#f59e0b"/>
            <path d="M17 24H35L37 31H15L17 24Z" fill="#fef3c7"/>
            <path d="M19.5 14H32.5L34 20H18L19.5 14Z" fill="#fef3c7"/>
          </g>
        </svg>
      </div>
      <div class="flex-1 text-center md:text-left space-y-4">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-amber-950/60 border border-amber-700/50 text-amber-300 text-xs font-mono">
          <span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
          <span data-i18n="construction.badge">Under Construction</span>
        </div>
        <h2 class="font-title text-2xl sm:text-3xl font-bold text-white tracking-tight" data-i18n="construction.title">
          This part of the website is still under construction.
        </h2>
        <p class="font-serif text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl" data-i18n="construction.desc">
          I am currently crafting and organizing the content for this section. Thank you for your patience — please check back soon!
        </p>
        <div class="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a href="index.html" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-title font-semibold bg-teal-950/70 hover:bg-teal-900/80 text-teal-300 border border-teal-800/50 transition-all cursor-pointer">
            <span data-i18n="construction.btn_home">Back to Home</span>
            <svg class="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a href="contact.html" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-title font-medium bg-[#080d12] hover:bg-[#101c28] text-slate-300 hover:text-white border border-teal-900/40 transition-all cursor-pointer">
            <span data-i18n="construction.btn_contact">Get in Touch</span>
          </a>
        </div>
      </div>
    </div>
  `;

  function renderUnderConstructionNotices() {
    const targets = document.querySelectorAll('[data-under-construction]');
    targets.forEach((el) => {
      if (!el.classList.contains('rounded-2xl')) {
        el.className = 'rounded-2xl bg-[#0c1520] border border-teal-900/30 p-6 sm:p-10 md:p-12 shadow-xl';
      }
      if (el.children.length === 0) {
        el.innerHTML = UNDER_CONSTRUCTION_HTML;
      }
    });
  }

  function initLayout() {
    renderHeader(document.getElementById('site-header'));
    renderDrawer(document.getElementById('site-drawer'));
    renderFooter(document.getElementById('site-footer'));
    renderUnderConstructionNotices();
    initInteractions();

    // Bind language switchers and apply initial translations
    bindToggleEvents();
    applyTranslations();

    if (typeof window !== 'undefined' && window.siteImages && typeof window.siteImages.apply === 'function') {
      window.siteImages.apply();
    }

    window.dispatchEvent(new CustomEvent('layout:mounted'));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }
})();
