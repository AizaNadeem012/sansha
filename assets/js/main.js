(function () {
  'use strict';

  const WHATSAPP_BASE = 'https://wa.me/923139333377';
  const CLOSE_SVG =
    '<svg class="mv-icon " viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg>';
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/"/g, '&quot;');
  }

  // 1. Sticky Navigation & Mobile Menu
  function initStickyNav() {
    const toggle = document.querySelector('.mv-menu-toggle');
    const nav = document.getElementById('mv-primary-nav');
    if (!nav) return;

    const closeNav = () => {
      nav.classList.remove('mv-nav-open');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    };

    if (toggle) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('mv-nav-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href') || '';
        if (href.startsWith('#')) {
          const target = document.getElementById(href.slice(1));
          if (target) {
            e.preventDefault();
            closeNav();
            target.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
            if (window.history && window.history.replaceState) {
              window.history.replaceState(null, '', href);
            }
          }
        } else {
          closeNav();
        }
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('mv-nav-open')) {
        closeNav();
        if (toggle) toggle.focus();
      }
    });

    document.addEventListener('click', (e) => {
      if (
        nav.classList.contains('mv-nav-open') &&
        !nav.contains(e.target) &&
        toggle &&
        !toggle.contains(e.target)
      ) {
        closeNav();
      }
    });

    // Active section indicator on homepage scroll
    const sectionLinks = Array.from(nav.querySelectorAll('a[data-mv-nav-section]'));
    if (!sectionLinks.length) return;

    const observed = sectionLinks
      .map((a) => {
        const id = a.getAttribute('data-mv-nav-section');
        const el = id ? document.getElementById(id) : null;
        return el ? { a, el } : null;
      })
      .filter(Boolean);

    function updateActiveSection() {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      let active = observed[0];

      if (scrollBottom >= docHeight - 40) {
        active = observed[observed.length - 1];
      } else {
        const y = window.scrollY + 150;
        for (const item of observed) {
          if (item.el.offsetTop <= y) {
            active = item;
          }
        }
      }

      sectionLinks.forEach((l) => l.classList.remove('mv-current'));
      if (active) active.a.classList.add('mv-current');
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
  }

  // 2. Luxury Testimonials Carousel (Arrows, Dots, Touch Swipe, Auto-slide + Pause)
  function initTestimonialsCarousel() {
    const widget = document.querySelector('.ti-widget.ti-goog');
    const container = widget && widget.querySelector('.ti-widget-container');
    const wrapper = container && container.querySelector('.ti-reviews-container-wrapper');
    if (!widget || !container || !wrapper) return;

    const reviewsBox = container.querySelector('.ti-reviews-container');
    const prevBtn = container.querySelector('.ti-prev');
    const nextBtn = container.querySelector('.ti-next');
    const dotsBox = container.querySelector('.mv-ti-dots');
    const items = Array.from(wrapper.querySelectorAll('.ti-review-item'));
    if (!items.length) return;

    let currentOffset = 0;
    let autoplayTimer = null;
    let isHoveredOrFocused = false;
    let hasExpandedReview = false;

    function getVisibleCols() {
      const w = window.innerWidth;
      if (w >= 1024) return 4;
      if (w >= 600) return 2;
      return 1;
    }

    function buildDots(cols) {
      if (!dotsBox) return;
      const maxOffset = Math.max(0, items.length - cols);
      const stepCount = maxOffset + 1;
      dotsBox.innerHTML = '';

      for (let i = 0; i < stepCount; i++) {
        const dotBtn = document.createElement('button');
        dotBtn.type = 'button';
        dotBtn.className = 'mv-ti-dot' + (i === currentOffset ? ' is-active' : '');
        dotBtn.setAttribute('role', 'tab');
        dotBtn.setAttribute('aria-selected', i === currentOffset ? 'true' : 'false');
        dotBtn.setAttribute('aria-label', 'Show testimonials starting at ' + (i + 1));
        dotBtn.addEventListener('click', () => {
          currentOffset = i;
          applySlide(getVisibleCols());
          restartAutoplay();
        });
        dotsBox.appendChild(dotBtn);
      }
    }

    function applySlide(cols) {
      const maxOffset = Math.max(0, items.length - cols);
      if (currentOffset > maxOffset) currentOffset = maxOffset;
      if (currentOffset < 0) currentOffset = 0;

      const stepPct = 100 * currentOffset;
      items.forEach((el) => {
        el.style.transform = 'translateX(-' + stepPct + '%)';
      });

      if (prevBtn) {
        prevBtn.style.display = currentOffset <= 0 ? 'none' : 'block';
      }
      if (nextBtn) {
        nextBtn.style.display = currentOffset >= maxOffset ? 'none' : 'block';
      }
      if (dotsBox) {
        const dots = Array.from(dotsBox.querySelectorAll('.mv-ti-dot'));
        dots.forEach((d, idx) => {
          const active = idx === currentOffset;
          d.classList.toggle('is-active', active);
          d.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }
    }

    function slideBy(delta) {
      const cols = getVisibleCols();
      const maxOffset = Math.max(0, items.length - cols);
      if (maxOffset === 0) return;

      currentOffset += delta;
      if (currentOffset > maxOffset) currentOffset = 0;
      if (currentOffset < 0) currentOffset = maxOffset;
      applySlide(cols);
    }

    function updateLayout() {
      const cols = getVisibleCols();
      container.classList.remove('ti-col-1', 'ti-col-2', 'ti-col-3', 'ti-col-4');
      container.classList.add('ti-col-' + cols);
      const maxOffset = Math.max(0, items.length - cols);
      if (currentOffset > maxOffset) currentOffset = maxOffset;
      buildDots(cols);
      applySlide(cols);
    }

    function stopAutoplay() {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();
      if (prefersReducedMotion || isHoveredOrFocused || hasExpandedReview) return;
      autoplayTimer = setInterval(() => {
        slideBy(1);
      }, 5500);
    }

    function restartAutoplay() {
      stopAutoplay();
      startAutoplay();
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        slideBy(1);
        restartAutoplay();
      });
      nextBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          slideBy(1);
          restartAutoplay();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        slideBy(-1);
        restartAutoplay();
      });
      prevBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          slideBy(-1);
          restartAutoplay();
        }
      });
    }

    // Touch/swipe navigation on carousel
    if (reviewsBox) {
      let touchStartX = 0;
      let touchStartY = 0;

      reviewsBox.addEventListener(
        'touchstart',
        (e) => {
          if (!e.touches.length) return;
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          isHoveredOrFocused = true;
          stopAutoplay();
        },
        { passive: true }
      );

      reviewsBox.addEventListener(
        'touchend',
        (e) => {
          if (e.changedTouches.length) {
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              slideBy(dx < 0 ? 1 : -1);
            }
          }
          isHoveredOrFocused = false;
          startAutoplay();
        },
        { passive: true }
      );
    }

    widget.addEventListener('mouseenter', () => {
      isHoveredOrFocused = true;
      stopAutoplay();
    });
    widget.addEventListener('mouseleave', () => {
      isHoveredOrFocused = false;
      startAutoplay();
    });
    widget.addEventListener('focusin', () => {
      isHoveredOrFocused = true;
      stopAutoplay();
    });
    widget.addEventListener('focusout', (e) => {
      if (!widget.contains(e.relatedTarget)) {
        isHoveredOrFocused = false;
        startAutoplay();
      }
    });

    // Read more / Hide toggles
    wrapper.querySelectorAll('.ti-read-more').forEach((rm) => {
      const item = rm.closest('.ti-review-item');
      const labelEl = rm.querySelector('.ti-read-more-active') || rm;
      const openText = rm.getAttribute('data-open-text') || 'Read more';
      const collapseText = rm.getAttribute('data-collapse-text') || 'Hide';

      const toggleReadMore = () => {
        if (!item) return;
        const expanded = item.classList.toggle('ti-expanded');
        labelEl.textContent = expanded ? collapseText : openText;
        hasExpandedReview = Boolean(wrapper.querySelector('.ti-review-item.ti-expanded'));
        if (hasExpandedReview) {
          stopAutoplay();
        } else {
          startAutoplay();
        }
      };

      rm.addEventListener('click', toggleReadMore);
      rm.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleReadMore();
        }
      });
    });

    window.addEventListener('resize', updateLayout);
    updateLayout();
    startAutoplay();
  }

  // 3. Editorial Gallery Filters & Synchronized Lightbox
  function initEditorialGallery() {
    const grid = document.querySelector('[data-mv-gallery]');
    const filterBtns = Array.from(document.querySelectorAll('.mv-gallery-filter'));
    const countEl = document.querySelector('.mv-gallery-count');
    if (!grid || !filterBtns.length) return;

    const mode = grid.getAttribute('data-mv-gallery') || 'full';
    const tiles = Array.from(grid.querySelectorAll('.mv-gallery-image'));

    function applyFilter(category) {
      grid.setAttribute('data-mv-active-cat', category);

      filterBtns.forEach((btn) => {
        const isMatch = btn.getAttribute('data-mv-gallery-filter') === category;
        btn.classList.toggle('is-active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });

      let visibleCount = 0;
      tiles.forEach((tile) => {
        const cats = (tile.getAttribute('data-gallery-cats') || '').split('|');
        const isHomeFeatured = tile.getAttribute('data-home-featured') === '1';
        const show =
          category === 'All'
            ? mode === 'home'
              ? isHomeFeatured
              : true
            : cats.includes(category);

        if (show) {
          tile.removeAttribute('hidden');
          tile.classList.remove('is-filtering-in');
          if (!prefersReducedMotion) {
            void tile.offsetWidth;
            tile.classList.add('is-filtering-in');
          }
          visibleCount++;
        } else {
          tile.setAttribute('hidden', '');
          tile.classList.remove('is-filtering-in');
        }
      });

      if (countEl) {
        if (category === 'All') {
          countEl.textContent =
            mode === 'home'
              ? 'Showing ' + visibleCount + ' curated highlights (' + tiles.length + ' total in gallery)'
              : 'Showing ' + visibleCount + ' verified salon photographs';
        } else {
          countEl.textContent =
            'Showing ' +
            visibleCount +
            ' ' +
            category +
            (visibleCount === 1 ? ' photograph' : ' photographs');
        }
      }
    }

    filterBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        applyFilter(btn.getAttribute('data-mv-gallery-filter') || 'All');
      });
      btn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = filterBtns[(idx + 1) % filterBtns.length];
          next.focus();
          applyFilter(next.getAttribute('data-mv-gallery-filter') || 'All');
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = filterBtns[(idx - 1 + filterBtns.length) % filterBtns.length];
          prev.focus();
          applyFilter(prev.getAttribute('data-mv-gallery-filter') || 'All');
        }
      });
    });
  }

  function initLightbox() {
    const buttons = Array.from(document.querySelectorAll('.mv-gallery-image'));
    const mount = document.getElementById('mv-lightbox-mount');
    if (!buttons.length || !mount) return;

    let activeItems = [];
    let activeIndex = 0;
    let triggerEl = null;

    function getVisibleItems() {
      return Array.from(document.querySelectorAll('.mv-gallery-image:not([hidden])')).map((btn) => {
        const img = btn.querySelector('img');
        return {
          btn,
          src: img ? img.getAttribute('src') : '',
          alt: img ? img.getAttribute('alt') || '' : '',
          title: btn.getAttribute('data-gallery-title') || (img ? img.getAttribute('alt') || '' : ''),
          catLabel: btn.getAttribute('data-gallery-cat-label') || '',
        };
      });
    }

    function formatCaptionHtml(item, idx, total) {
      const badge = item.catLabel
        ? '<span class="mv-lightbox-cat-badge">' + escapeHtml(item.catLabel) + '</span>'
        : '';
      return badge + escapeHtml(item.title) + ' · ' + (idx + 1) + ' / ' + total;
    }

    function updateImage(index) {
      if (!activeItems.length) return;
      activeIndex = (index + activeItems.length) % activeItems.length;
      const item = activeItems[activeIndex];
      const imgEl = mount.querySelector('.mv-lightbox-body img');
      const capEl = mount.querySelector('.mv-lightbox-caption');

      if (!imgEl || !capEl) {
        renderLightbox(activeIndex);
        return;
      }

      imgEl.classList.add('is-switching');
      setTimeout(() => {
        imgEl.setAttribute('src', item.src);
        imgEl.setAttribute('alt', item.alt);
        capEl.innerHTML = formatCaptionHtml(item, activeIndex, activeItems.length);
        imgEl.classList.remove('is-switching');
      }, prefersReducedMotion ? 0 : 120);
    }

    function renderLightbox(index) {
      if (!activeItems.length) return;
      activeIndex = (index + activeItems.length) % activeItems.length;
      const item = activeItems[activeIndex];
      const multi = activeItems.length > 1;

      mount.innerHTML =
        '<div class="mv-modal mv-lightbox mv-open" role="dialog" aria-modal="true" aria-label="Salon image preview">' +
        '  <div class="mv-modal-backdrop" data-mv-close=""></div>' +
        '  <button type="button" class="mv-modal-close mv-lightbox-close" data-mv-close="" aria-label="Close image preview">' +
        CLOSE_SVG +
        '  </button>' +
        '  <div class="mv-lightbox-body">' +
        (multi
          ? '    <button type="button" class="mv-lightbox-prev" aria-label="Previous photo">‹</button>'
          : '    <span></span>') +
        '    <img src="' + escapeAttr(item.src) + '" alt="' + escapeAttr(item.alt) + '">' +
        (multi
          ? '    <button type="button" class="mv-lightbox-next" aria-label="Next photo">›</button>'
          : '    <span></span>') +
        '    <div class="mv-lightbox-caption">' +
        formatCaptionHtml(item, activeIndex, activeItems.length) +
        '</div>' +
        '  </div>' +
        '</div>';

      mount.querySelectorAll('[data-mv-close]').forEach((el) => {
        el.addEventListener('click', closeLightbox);
      });
      const prevBtn = mount.querySelector('.mv-lightbox-prev');
      const nextBtn = mount.querySelector('.mv-lightbox-next');
      const closeBtn = mount.querySelector('.mv-lightbox-close');
      const body = mount.querySelector('.mv-lightbox-body');

      if (prevBtn) prevBtn.addEventListener('click', () => updateImage(activeIndex - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => updateImage(activeIndex + 1));
      if (closeBtn) closeBtn.focus();

      if (body && multi) {
        let touchStartX = 0;
        let touchStartY = 0;
        body.addEventListener(
          'touchstart',
          (e) => {
            if (!e.touches.length) return;
            touchStartX = e.touches[0].clientX;
            touchStartY = e.touches[0].clientY;
          },
          { passive: true }
        );
        body.addEventListener(
          'touchend',
          (e) => {
            if (!e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - touchStartX;
            const dy = e.changedTouches[0].clientY - touchStartY;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
              updateImage(dx < 0 ? activeIndex + 1 : activeIndex - 1);
            }
          },
          { passive: true }
        );
      }
    }

    function closeLightbox() {
      mount.innerHTML = '';
      if (triggerEl && typeof triggerEl.focus === 'function') {
        triggerEl.focus();
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        triggerEl = btn;
        activeItems = getVisibleItems();
        const idx = activeItems.findIndex((it) => it.btn === btn);
        renderLightbox(idx >= 0 ? idx : 0);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (!mount.children.length) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && activeItems.length > 1) updateImage(activeIndex - 1);
      if (e.key === 'ArrowRight' && activeItems.length > 1) updateImage(activeIndex + 1);
    });
  }

  // 4. WhatsApp Booking & Inquiry Modal
  function initInquiryModal() {
    const modal = document.getElementById('mv-inquiry-modal');
    const form = document.getElementById('mv-inquiry-form');
    if (!modal || !form) return;

    const nameInput = document.getElementById('mv-inq-name');
    const phoneInput = document.getElementById('mv-inq-phone');
    const serviceSelect = document.getElementById('mv-inq-service');
    const dateInput = document.getElementById('mv-inq-date');
    const timeSelect = document.getElementById('mv-inq-time');
    const messageInput = document.getElementById('mv-inq-message');
    const previewInput = document.getElementById('mv-inq-preview');
    const directLink = document.getElementById('mv-inq-direct');
    const feedback = document.getElementById('mv-inq-feedback');

    const errName = document.getElementById('mv-err-name');
    const errPhone = document.getElementById('mv-err-phone');
    const errService = document.getElementById('mv-err-service');
    const errDate = document.getElementById('mv-err-date');
    const errTime = document.getElementById('mv-err-time');

    const todayStr = new Date().toISOString().split('T')[0];
    if (dateInput) dateInput.setAttribute('min', todayStr);

    let lastTrigger = null;
    let userEditedPreview = false;

    function buildFormattedMessage() {
      const parts = ['Hello SanSha Beauty Lounge,'];
      const service = serviceSelect ? serviceSelect.value.trim() : '';
      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const date = dateInput ? dateInput.value.trim() : '';
      const time = timeSelect ? timeSelect.value.trim() : '';
      const note = messageInput ? messageInput.value.trim() : '';

      if (service) {
        parts.push('I would like to inquire about: ' + service + '.');
      } else {
        parts.push('I would like to inquire about booking a salon visit.');
      }
      if (name) parts.push('Name: ' + name);
      if (phone) parts.push('Phone: ' + phone);
      if (date) parts.push('Preferred Date: ' + date);
      if (time) parts.push('Preferred Time: ' + time);
      if (note) parts.push('Notes: ' + note);

      return parts.join('\n');
    }

    function syncPreview() {
      const msg = buildFormattedMessage();
      if (previewInput && !userEditedPreview) {
        previewInput.value = msg;
      }
      const activeText = previewInput && previewInput.value.trim() ? previewInput.value.trim() : msg;
      if (directLink) {
        directLink.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(activeText);
      }
    }

    function clearErrors() {
      [errName, errPhone, errService, errDate, errTime].forEach((el) => {
        if (el) el.textContent = '';
      });
      if (feedback) feedback.textContent = '';
    }

    function validateForm() {
      clearErrors();
      let valid = true;

      if (!nameInput || nameInput.value.trim().length < 2) {
        if (errName) errName.textContent = 'Please enter your name.';
        valid = false;
      }

      const rawPhone = phoneInput ? phoneInput.value.trim() : '';
      const digits = rawPhone.replace(/\D/g, '');
      if (digits.length < 7) {
        if (errPhone) errPhone.textContent = 'Please enter a valid phone number.';
        valid = false;
      }

      if (!serviceSelect || !serviceSelect.value) {
        if (errService) errService.textContent = 'Please choose an interested service.';
        valid = false;
      }

      if (!dateInput || !dateInput.value) {
        if (errDate) errDate.textContent = 'Please select a preferred date.';
        valid = false;
      } else if (dateInput.value < todayStr) {
        if (errDate) errDate.textContent = 'Please choose today or a future date.';
        valid = false;
      }

      if (!timeSelect || !timeSelect.value) {
        if (errTime) errTime.textContent = 'Please select a preferred time.';
        valid = false;
      }

      return valid;
    }

    function openModal(serviceName, trigger) {
      lastTrigger = trigger || null;
      clearErrors();
      userEditedPreview = false;

      if (serviceSelect && serviceName) {
        const match = Array.from(serviceSelect.options).find(
          (opt) => opt.value.toLowerCase() === serviceName.toLowerCase()
        );
        if (match) {
          serviceSelect.value = match.value;
        }
      }

      syncPreview();
      modal.classList.add('mv-open');
      modal.setAttribute('aria-hidden', 'false');
      if (nameInput) nameInput.focus();
    }

    function closeModal() {
      modal.classList.remove('mv-open');
      modal.setAttribute('aria-hidden', 'true');
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    document.querySelectorAll('[data-mv-inquire-service]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const svc = btn.getAttribute('data-mv-inquire-service') || '';
        openModal(svc, btn);
      });
    });

    modal.querySelectorAll('[data-mv-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('mv-open')) {
        closeModal();
      }
    });

    [nameInput, phoneInput, serviceSelect, dateInput, timeSelect, messageInput].forEach((input) => {
      if (!input) return;
      input.addEventListener('input', syncPreview);
      input.addEventListener('change', syncPreview);
    });

    if (previewInput) {
      previewInput.addEventListener('input', () => {
        userEditedPreview = true;
        if (directLink) {
          const val = previewInput.value.trim() || buildFormattedMessage();
          directLink.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(val);
        }
      });
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const textToSend =
        previewInput && previewInput.value.trim()
          ? previewInput.value.trim()
          : buildFormattedMessage();
      const targetUrl = WHATSAPP_BASE + '?text=' + encodeURIComponent(textToSend);

      if (directLink) directLink.href = targetUrl;
      if (feedback) {
        feedback.textContent =
          'Opening WhatsApp with your prepared inquiry — please review and send directly to SanSha Beauty Lounge.';
      }
      window.open(targetUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // 5. Service & Price Browser
  function initTreatwellBrowser() {
    const browser = document.querySelector('[data-mv-tw-browser]');
    if (!browser) return;

    const filterBtns = Array.from(browser.querySelectorAll('.mv-tw-filter'));
    const subBtns = Array.from(browser.querySelectorAll('.mv-tw-subcategory'));
    const groups = Array.from(browser.querySelectorAll('.mv-tw-result-group'));

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetUrl = btn.getAttribute('data-mv-tw-url');
        if (targetUrl) {
          window.location.href = targetUrl;
        }
      });
    });

    subBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-mv-tw-sub');
        subBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        groups.forEach((grp) => {
          if (grp.id === targetId) {
            grp.removeAttribute('hidden');
          } else {
            grp.setAttribute('hidden', '');
          }
        });
      });
    });
  }

  // 6. Back-to-Top Control
  function initBackToTop() {
    const btn = document.getElementById('mv-back-top');
    if (!btn) return;

    function toggleVisibility() {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    }

    btn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    toggleVisibility();
  }

  // 7. Subtle Section Reveal Animations
  function initSectionReveals() {
    const els = Array.from(document.querySelectorAll('.mv-reveal'));
    if (!els.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
  }

  // 8. Virtual Hair Colour Studio (Local Canvas Simulation)
  function initHairStudio() {
    const shell = document.querySelector('[data-mv-hair-studio]');
    if (!shell) return;

    const SHADES = {
      'chocolate-brown': { name: 'Chocolate Brown', rgb: [74, 44, 29], strength: 0.62, lift: -18, balayage: false },
      'caramel-brown': { name: 'Caramel Brown', rgb: [152, 98, 48], strength: 0.56, lift: 12, balayage: false },
      'honey-blonde': { name: 'Honey Blonde', rgb: [204, 155, 86], strength: 0.58, lift: 34, balayage: false },
      'ash-blonde': { name: 'Ash Blonde', rgb: [184, 176, 154], strength: 0.56, lift: 36, balayage: false },
      burgundy: { name: 'Burgundy', rgb: [122, 24, 52], strength: 0.64, lift: -4, balayage: false },
      copper: { name: 'Copper', rgb: [190, 82, 36], strength: 0.6, lift: 16, balayage: false },
      black: { name: 'Jet Black', rgb: [24, 23, 26], strength: 0.72, lift: -38, balayage: false },
      'caramel-balayage': { name: 'Caramel Balayage', rgb: [178, 120, 62], strength: 0.62, lift: 24, balayage: true },
      'honey-ash-balayage': { name: 'Honey Ash Balayage', rgb: [196, 174, 134], strength: 0.6, lift: 32, balayage: true },
    };

    const fileInput = document.getElementById('mv-studio-file');
    const dropzone = document.getElementById('mv-studio-dropzone');
    const canvas = document.getElementById('mv-studio-canvas');
    const emptyEl = document.getElementById('mv-studio-empty');
    const badgeEl = document.getElementById('mv-studio-badge');
    const errorEl = document.getElementById('mv-studio-error');
    const deleteBtn = document.getElementById('mv-studio-delete');
    const resetBtn = document.getElementById('mv-studio-reset-shade');
    const stageActions = document.getElementById('mv-studio-stage-actions');
    const modePreviewBtn = document.getElementById('mv-studio-mode-preview');
    const modeOriginalBtn = document.getElementById('mv-studio-mode-original');
    const downloadLink = document.getElementById('mv-studio-download');
    const intensityInput = document.getElementById('mv-studio-intensity');
    const intensityVal = document.getElementById('mv-studio-intensity-val');
    const waLink = document.getElementById('mv-studio-wa');
    const shadeBtns = Array.from(shell.querySelectorAll('.mv-shade-btn'));
    const zoneBtns = Array.from(shell.querySelectorAll('.mv-zone-btn'));
    const sampleBtns = Array.from(shell.querySelectorAll('.mv-sample-chip'));

    let origImageData = null;
    let activeObjectUrl = null;
    let selectedShadeId = 'chocolate-brown';
    let viewMode = 'preview'; // 'preview' | 'original'
    let zoneMode = 'full'; // 'full' | 'balayage' | 'soft'
    let intensity = 0.6;

    function clamp(v) {
      return v < 0 ? 0 : v > 255 ? 255 : v;
    }

    function updateWhatsAppLink() {
      if (!waLink) return;
      const shade = SHADES[selectedShadeId] || SHADES['chocolate-brown'];
      const msg =
        'Hello SanSha Beauty Lounge, I tried your Virtual Hair Colour Studio and would like to inquire about ' +
        shade.name +
        ' hair colour.';
      waLink.href = WHATSAPP_BASE + '?text=' + encodeURIComponent(msg);
    }

    function renderSimulation() {
      if (!canvas || !origImageData) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (viewMode === 'original') {
        ctx.putImageData(origImageData, 0, 0);
        if (badgeEl) badgeEl.textContent = 'Original Photograph';
        if (downloadLink) {
          downloadLink.setAttribute('href', canvas.toDataURL('image/png'));
          downloadLink.removeAttribute('aria-disabled');
        }
        return;
      }

      const shade = SHADES[selectedShadeId] || SHADES['chocolate-brown'];
      const w = origImageData.width;
      const h = origImageData.height;
      const src = origImageData.data;
      const out = ctx.createImageData(w, h);
      const dst = out.data;

      const sr = shade.rgb[0];
      const sg = shade.rgb[1];
      const sb = shade.rgb[2];
      const useBalayage = zoneMode === 'balayage' || shade.balayage;
      const zoneMult = zoneMode === 'soft' ? 0.64 : 1.0;

      for (let i = 0; i < src.length; i += 4) {
        const r = src[i];
        const g = src[i + 1];
        const b = src[i + 2];
        const a = src[i + 3];

        const lum = 0.299 * r + 0.587 * g + 0.114 * b;

        // Heuristic skin-tone & bright background attenuation
        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        const isSkin = cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173 && r > g && r > b;
        const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
        const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
        const isBrightBg = lum > 226 && maxC - minC < 24;

        let regionWeight = 1.0;
        if (isSkin) regionWeight = 0.14;
        else if (isBrightBg) regionWeight = 0.12;

        let vertWeight = 1.0;
        if (useBalayage) {
          const yIdx = Math.floor(i / 4 / w);
          const yNorm = yIdx / h;
          if (yNorm < 0.26) vertWeight = 0.16;
          else if (yNorm > 0.62) vertWeight = 1.0;
          else vertWeight = 0.16 + ((yNorm - 0.26) / 0.36) * 0.84;
        }

        const alpha = Math.min(0.88, shade.strength * intensity * 1.45 * zoneMult * regionWeight * vertWeight);
        const liftedLum = clamp(lum + shade.lift * alpha);
        const lumRatio = lum > 12 ? liftedLum / lum : 1.0;

        // Soft luminance-preserving tint blend
        const shadeLum = Math.max(20, 0.299 * sr + 0.587 * sg + 0.114 * sb);
        const targetR = clamp((sr / shadeLum) * liftedLum);
        const targetG = clamp((sg / shadeLum) * liftedLum);
        const targetB = clamp((sb / shadeLum) * liftedLum);

        const baseR = clamp(r * Math.min(1.55, lumRatio));
        const baseG = clamp(g * Math.min(1.55, lumRatio));
        const baseB = clamp(b * Math.min(1.55, lumRatio));

        dst[i] = clamp(baseR * (1 - alpha) + targetR * alpha);
        dst[i + 1] = clamp(baseG * (1 - alpha) + targetG * alpha);
        dst[i + 2] = clamp(baseB * (1 - alpha) + targetB * alpha);
        dst[i + 3] = a;
      }

      ctx.putImageData(out, 0, 0);
      if (badgeEl) badgeEl.textContent = 'Approximate Colour Simulation · ' + shade.name;
      if (downloadLink) {
        downloadLink.setAttribute('href', canvas.toDataURL('image/png'));
        downloadLink.removeAttribute('aria-disabled');
      }
    }

    function loadImageFromSrc(imgSrc) {
      const img = new Image();
      img.onload = () => {
        const maxEdge = 900;
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (!w || !h) {
          if (errorEl) errorEl.textContent = 'Could not read image dimensions. Please choose another photo.';
          return;
        }
        if (w > maxEdge || h > maxEdge) {
          const scale = maxEdge / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }

        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        origImageData = ctx.getImageData(0, 0, w, h);

        canvas.removeAttribute('hidden');
        if (emptyEl) emptyEl.setAttribute('hidden', '');
        if (badgeEl) badgeEl.removeAttribute('hidden');
        if (deleteBtn) deleteBtn.removeAttribute('hidden');
        if (resetBtn) resetBtn.removeAttribute('hidden');
        if (stageActions) stageActions.removeAttribute('hidden');

        viewMode = 'preview';
        if (modePreviewBtn) {
          modePreviewBtn.classList.add('is-active');
          modePreviewBtn.setAttribute('aria-pressed', 'true');
        }
        if (modeOriginalBtn) {
          modeOriginalBtn.classList.remove('is-active');
          modeOriginalBtn.setAttribute('aria-pressed', 'false');
        }
        renderSimulation();
      };
      img.onerror = () => {
        if (errorEl) errorEl.textContent = 'Unable to load this image file. Please try a JPG, PNG, or WEBP photo.';
      };
      img.src = imgSrc;
    }

    function handleFile(file) {
      if (errorEl) errorEl.textContent = '';
      if (!file) return;

      const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
      if (file.type && !validTypes.includes(file.type)) {
        if (errorEl) errorEl.textContent = 'Unsupported file type. Please upload a JPG, PNG, or WEBP image.';
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        if (errorEl) errorEl.textContent = 'Image exceeds 10 MB limit. Please select a smaller photograph.';
        return;
      }

      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
        activeObjectUrl = null;
      }
      activeObjectUrl = URL.createObjectURL(file);
      loadImageFromSrc(activeObjectUrl);
    }

    function deletePhoto() {
      if (activeObjectUrl) {
        URL.revokeObjectURL(activeObjectUrl);
        activeObjectUrl = null;
      }
      origImageData = null;
      if (fileInput) fileInput.value = '';
      if (errorEl) errorEl.textContent = '';
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.setAttribute('hidden', '');
      }
      if (emptyEl) emptyEl.removeAttribute('hidden');
      if (badgeEl) badgeEl.setAttribute('hidden', '');
      if (deleteBtn) deleteBtn.setAttribute('hidden', '');
      if (resetBtn) resetBtn.setAttribute('hidden', '');
      if (stageActions) stageActions.setAttribute('hidden', '');
      if (downloadLink) {
        downloadLink.setAttribute('href', '#');
        downloadLink.setAttribute('aria-disabled', 'true');
      }
    }

    if (fileInput) {
      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files[0]) handleFile(fileInput.files[0]);
      });
    }

    if (dropzone) {
      dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
      dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('is-dragover');
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFile(e.dataTransfer.files[0]);
        }
      });
    }

    sampleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (errorEl) errorEl.textContent = '';
        const src = btn.getAttribute('data-mv-sample-src');
        if (src) loadImageFromSrc(src);
      });
    });

    shadeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedShadeId = btn.getAttribute('data-mv-shade-id') || 'chocolate-brown';
        shadeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        viewMode = 'preview';
        if (modePreviewBtn) {
          modePreviewBtn.classList.add('is-active');
          modePreviewBtn.setAttribute('aria-pressed', 'true');
        }
        if (modeOriginalBtn) {
          modeOriginalBtn.classList.remove('is-active');
          modeOriginalBtn.setAttribute('aria-pressed', 'false');
        }
        updateWhatsAppLink();
        renderSimulation();
      });
    });

    zoneBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        zoneMode = btn.getAttribute('data-mv-zone') || 'full';
        zoneBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        renderSimulation();
      });
    });

    if (intensityInput) {
      intensityInput.addEventListener('input', () => {
        const val = Number(intensityInput.value) || 60;
        intensity = val / 100;
        if (intensityVal) intensityVal.textContent = val + '%';
        renderSimulation();
      });
    }

    if (modePreviewBtn && modeOriginalBtn) {
      modePreviewBtn.addEventListener('click', () => {
        viewMode = 'preview';
        modePreviewBtn.classList.add('is-active');
        modePreviewBtn.setAttribute('aria-pressed', 'true');
        modeOriginalBtn.classList.remove('is-active');
        modeOriginalBtn.setAttribute('aria-pressed', 'false');
        renderSimulation();
      });
      modeOriginalBtn.addEventListener('click', () => {
        viewMode = 'original';
        modeOriginalBtn.classList.add('is-active');
        modeOriginalBtn.setAttribute('aria-pressed', 'true');
        modePreviewBtn.classList.remove('is-active');
        modePreviewBtn.setAttribute('aria-pressed', 'false');
        renderSimulation();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        intensity = 0.6;
        if (intensityInput) intensityInput.value = '60';
        if (intensityVal) intensityVal.textContent = '60%';
        zoneMode = 'full';
        zoneBtns.forEach((b) => {
          const active = b.getAttribute('data-mv-zone') === 'full';
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        viewMode = 'original';
        if (modeOriginalBtn) {
          modeOriginalBtn.classList.add('is-active');
          modeOriginalBtn.setAttribute('aria-pressed', 'true');
        }
        if (modePreviewBtn) {
          modePreviewBtn.classList.remove('is-active');
          modePreviewBtn.setAttribute('aria-pressed', 'false');
        }
        renderSimulation();
      });
    }

    if (deleteBtn) {
      deleteBtn.addEventListener('click', deletePhoto);
    }

    updateWhatsAppLink();
  }

  // 9. Bridal Inspiration Planner (Board, Replace/Remove, Summary, WhatsApp)
  function initBridalPlanner() {
    const shell = document.querySelector('[data-mv-bridal-planner]');
    if (!shell) return;

    const STORAGE_KEY = 'sansha_bridal_board_v1';
    const filterBtns = Array.from(shell.querySelectorAll('.mv-planner-filter'));
    const lookCards = Array.from(shell.querySelectorAll('.mv-look-card'));
    const boardList = document.getElementById('mv-board-list');
    const boardCount = document.getElementById('mv-board-count');
    const clearBtn = document.getElementById('mv-board-clear');
    const form = document.getElementById('mv-planner-form');
    const nameInput = document.getElementById('mv-planner-name');
    const dateInput = document.getElementById('mv-planner-date');
    const funcSelect = document.getElementById('mv-planner-function');
    const notesInput = document.getElementById('mv-planner-notes');
    const summaryEl = document.getElementById('mv-planner-summary');
    const feedbackEl = document.getElementById('mv-planner-feedback');
    const errName = document.getElementById('mv-planner-err-name');
    const errDate = document.getElementById('mv-planner-err-date');

    const todayStr = new Date().toISOString().split('T')[0];
    if (dateInput) dateInput.setAttribute('min', todayStr);

    const lookMap = {};
    lookCards.forEach((card) => {
      const id = card.getAttribute('data-mv-look-id');
      const img = card.querySelector('img');
      const titleEl = card.querySelector('h3');
      lookMap[id] = {
        id,
        category: card.getAttribute('data-mv-look-cat') || '',
        title: titleEl ? titleEl.textContent : '',
        src: img ? img.getAttribute('src') : '',
      };
    });

    let savedIds = [];
    try {
      const raw = window.localStorage ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          savedIds = parsed.filter((id) => Boolean(lookMap[id]));
        }
      }
    } catch (_e) {
      savedIds = [];
    }

    function persist() {
      try {
        if (window.localStorage) {
          window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds));
        }
      } catch (_e) {
        // Ignore storage errors
      }
    }

    function applyCategoryFilter(cat) {
      filterBtns.forEach((btn) => {
        const active = btn.getAttribute('data-mv-planner-filter') === cat;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      lookCards.forEach((card) => {
        const cardCat = card.getAttribute('data-mv-look-cat');
        if (cat === 'All Looks' || cardCat === cat) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    }

    function buildSummaryText() {
      const name = nameInput ? nameInput.value.trim() : '';
      const date = dateInput ? dateInput.value.trim() : '';
      const fn = funcSelect ? funcSelect.value.trim() : 'Barat';
      const notes = notesInput ? notesInput.value.trim() : '';

      const lines = ['SanSha Beauty Lounge — Bridal Consultation Request'];
      if (name) lines.push('Name: ' + name);
      lines.push('Function: ' + fn);
      lines.push('Wedding Date: ' + (date || 'Not selected yet'));

      if (savedIds.length) {
        lines.push('Selected Inspiration Looks (' + savedIds.length + '):');
        savedIds.forEach((id, idx) => {
          const item = lookMap[id];
          if (item) lines.push('  ' + (idx + 1) + '. [' + item.category + '] ' + item.title);
        });
      } else {
        lines.push('Selected Inspiration Looks: None saved yet');
      }

      if (notes) lines.push('Notes: ' + notes);
      return lines.join('\n');
    }

    function renderBoard() {
      if (boardCount) {
        boardCount.textContent = savedIds.length + ' saved';
      }
      if (clearBtn) {
        if (savedIds.length) clearBtn.removeAttribute('hidden');
        else clearBtn.setAttribute('hidden', '');
      }

      lookCards.forEach((card) => {
        const id = card.getAttribute('data-mv-look-id');
        const active = savedIds.includes(id);
        card.classList.toggle('is-selected', active);
        const btn = card.querySelector('.mv-look-toggle');
        if (btn) {
          btn.classList.toggle('is-selected', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
          btn.textContent = active ? '✓ SAVED ON BOARD' : '+ ADD TO BOARD';
        }
      });

      if (boardList) {
        if (!savedIds.length) {
          boardList.innerHTML =
            '<p class="mv-board-empty">Select looks from the gallery on the left to build your personal bridal inspiration board.</p>';
        } else {
          boardList.innerHTML = savedIds
            .map((id) => {
              const item = lookMap[id];
              if (!item) return '';
              return (
                '<div class="mv-board-item" data-mv-board-id="' + escapeAttr(id) + '">' +
                '  <img src="' + escapeAttr(item.src) + '" alt="' + escapeAttr(item.title) + '">' +
                '  <div class="mv-board-item-info">' +
                '    <small>' + escapeHtml(item.category) + '</small>' +
                '    <strong>' + escapeHtml(item.title) + '</strong>' +
                '  </div>' +
                '  <div class="mv-board-item-actions">' +
                '    <button type="button" class="mv-board-mini-btn" data-mv-replace-look="' + escapeAttr(id) + '" aria-label="Replace ' + escapeAttr(item.title) + '">Replace</button>' +
                '    <button type="button" class="mv-board-mini-btn" data-mv-remove-look="' + escapeAttr(id) + '" aria-label="Remove ' + escapeAttr(item.title) + '">×</button>' +
                '  </div>' +
                '</div>'
              );
            })
            .join('');

          boardList.querySelectorAll('[data-mv-remove-look]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const rid = btn.getAttribute('data-mv-remove-look');
              savedIds = savedIds.filter((x) => x !== rid);
              persist();
              renderBoard();
            });
          });

          boardList.querySelectorAll('[data-mv-replace-look]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const rid = btn.getAttribute('data-mv-replace-look');
              const item = lookMap[rid];
              savedIds = savedIds.filter((x) => x !== rid);
              persist();
              renderBoard();
              if (item && item.category) {
                applyCategoryFilter(item.category);
              }
              const catalog = document.getElementById('mv-planner-catalog');
              if (catalog) {
                catalog.scrollIntoView({
                  behavior: prefersReducedMotion ? 'auto' : 'smooth',
                  block: 'start',
                });
              }
            });
          });
        }
      }

      if (summaryEl) {
        summaryEl.textContent = buildSummaryText();
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyCategoryFilter(btn.getAttribute('data-mv-planner-filter') || 'All Looks');
      });
    });

    lookCards.forEach((card) => {
      const btn = card.querySelector('.mv-look-toggle');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mv-toggle-look');
        if (!id) return;
        if (savedIds.includes(id)) {
          savedIds = savedIds.filter((x) => x !== id);
        } else {
          savedIds.push(id);
        }
        persist();
        renderBoard();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        savedIds = [];
        persist();
        renderBoard();
      });
    }

    [nameInput, dateInput, funcSelect, notesInput].forEach((el) => {
      if (!el) return;
      el.addEventListener('input', () => {
        if (summaryEl) summaryEl.textContent = buildSummaryText();
      });
      el.addEventListener('change', () => {
        if (summaryEl) summaryEl.textContent = buildSummaryText();
      });
    });

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (errName) errName.textContent = '';
        if (errDate) errDate.textContent = '';
        if (feedbackEl) feedbackEl.textContent = '';

        let valid = true;
        if (!nameInput || nameInput.value.trim().length < 2) {
          if (errName) errName.textContent = 'Please enter your name.';
          valid = false;
        }
        if (!dateInput || !dateInput.value) {
          if (errDate) errDate.textContent = 'Please select your wedding or event date.';
          valid = false;
        } else if (dateInput.value < todayStr) {
          if (errDate) errDate.textContent = 'Please select today or a future date.';
          valid = false;
        }
        if (!savedIds.length && (!notesInput || !notesInput.value.trim())) {
          if (feedbackEl) {
            feedbackEl.textContent =
              'Please add at least one bridal look to your board or include preference notes before sending.';
          }
          valid = false;
        }
        if (!valid) return;

        const msg = 'Hello SanSha Beauty Lounge,\n' + buildSummaryText();
        const url = WHATSAPP_BASE + '?text=' + encodeURIComponent(msg);
        if (feedbackEl) {
          feedbackEl.textContent =
            'Opening WhatsApp with your Bridal Inspiration summary — please review and send directly to SanSha Beauty Lounge.';
        }
        window.open(url, '_blank', 'noopener,noreferrer');
      });
    }

    renderBoard();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initStickyNav();
    initTestimonialsCarousel();
    initEditorialGallery();
    initLightbox();
    initInquiryModal();
    initTreatwellBrowser();
    initBackToTop();
    initSectionReveals();
    initHairStudio();
    initBridalPlanner();
  });
})();
