const { SVGS } = require('../data/svgs');
const {
  BUSINESS_NAME,
  TAGLINE,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_DISPLAY,
  EMAIL,
  ADDRESS,
  ADDRESS_SHORT,
  MAPS_URL,
  PRICE_NOTICE,
  SERVICE_CATEGORIES,
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  REVIEWS,
  SUBCATEGORIES,
  FAQS,
  HAIR_SHADES,
  BRIDAL_LOOKS,
  buildWhatsAppHref,
} = require('../data/siteData');
const {
  escapeHtml,
  renderDocument,
  renderHomeHeader,
  renderSubpageHeader,
  renderOpeningHours,
  renderSocials,
} = require('./layout');

function renderServiceCard(cat, titleTag = 'h3') {
  const titleClass = titleTag === 'h2' ? ' class="mv-service-card-title"' : '';
  return `<article class="mv-service-card">
    <a class="mv-service-image-link" href="/?mv_view=service&amp;mv_category=${escapeHtml(cat.slug)}">
      <img src="${escapeHtml(cat.image)}" alt="${escapeHtml(cat.title)} at ${escapeHtml(BUSINESS_NAME)}" loading="lazy" decoding="async">
    </a>
    <div class="mv-service-caption">
      <a class="mv-service-caption-text" href="/?mv_view=service&amp;mv_category=${escapeHtml(cat.slug)}">
        <${titleTag}${titleClass}>${escapeHtml(cat.title)}</${titleTag}>
        <p>${escapeHtml(cat.subtitle)}</p>
      </a>
      <a class="mv-circle-btn" href="/?mv_view=service&amp;mv_category=${escapeHtml(cat.slug)}" aria-label="Explore ${escapeHtml(cat.title)}">${SVGS.arrow}</a>
    </div>
  </article>`;
}

function renderGalleryButton(item, isHomeMode = false) {
  const catLabel = item.categories.join(' · ');
  const hiddenAttr = isHomeMode && !item.homeFeatured ? ' hidden' : '';
  return `<button type="button" class="mv-gallery-image mv-tile-${escapeHtml(item.layout)}" aria-label="View ${escapeHtml(item.title)} — ${escapeHtml(item.alt)}" data-gallery-index="${item.index}" data-gallery-cats="${escapeHtml(item.categories.join('|'))}" data-gallery-title="${escapeHtml(item.title)}" data-gallery-cat-label="${escapeHtml(catLabel)}" data-home-featured="${item.homeFeatured ? '1' : '0'}"${hiddenAttr}>
    <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" style="object-position:${escapeHtml(item.focus || 'center center')}" loading="lazy" decoding="async">
    <span class="mv-gallery-overlay" aria-hidden="true">
      <span class="mv-gallery-view-icon">${SVGS.expand}</span>
      <span class="mv-gallery-meta">
        <span class="mv-gallery-accent"></span>
        <span class="mv-gallery-cat">${escapeHtml(catLabel)}</span>
        <strong class="mv-gallery-title">${escapeHtml(item.title)}</strong>
      </span>
    </span>
  </button>`;
}

function renderGalleryFilters(mode) {
  const buttons = GALLERY_CATEGORIES.map((cat) => {
    const isAll = cat === 'All';
    const count = isAll
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((it) => it.categories.includes(cat)).length;
    return `<button type="button" class="mv-gallery-filter${isAll ? ' is-active' : ''}" role="tab" aria-selected="${isAll ? 'true' : 'false'}" data-mv-gallery-filter="${escapeHtml(cat)}">
      <span>${escapeHtml(cat)}</span>
      <small>${count}</small>
    </button>`;
  }).join('');

  const initialStatus =
    mode === 'home'
      ? `Showing 9 curated highlights (${GALLERY_ITEMS.length} total in gallery)`
      : `Showing ${GALLERY_ITEMS.length} verified salon photographs`;

  return `<div class="mv-gallery-toolbar mv-container-wide">
    <div class="mv-gallery-filters" role="tablist" aria-label="Filter gallery by beauty category">
      ${buttons}
    </div>
    <p class="mv-gallery-count" aria-live="polite">${escapeHtml(initialStatus)}</p>
  </div>`;
}

function renderTrustindexWidget() {
  const starImg = '<img class="ti-star-img" src="/assets/img/trustindex/star-f.svg" alt="Google Star" loading="lazy" decoding="async">';
  const fourStars = starImg.repeat(4);

  const reviewCards = REVIEWS.map((rev) => {
    const avatarHtml = rev.avatarImg
      ? `<div class="ti-profile-img"><img src="${escapeHtml(rev.avatarImg)}" alt="${escapeHtml(rev.name)}" loading="lazy" decoding="async"></div>`
      : `<div class="ti-profile-img"><div class="ti-profile-avatar-initial" style="background:${escapeHtml(rev.avatarBg || '#5c6bc0')}">${escapeHtml(rev.avatarInitial || rev.name.charAt(0))}</div></div>`;

    const readMoreHtml = rev.readMore
      ? `<span class="ti-read-more" data-collapse-text="Hide" data-container=".ti-review-content" data-open-text="Read more" role="button" tabindex="0"><span class="ti-read-more-active">Read more</span></span>`
      : '';

    return `<article class="ti-review-item source-Google ti-image-layout-thumbnail">
      <div class="ti-inner">
        <div class="ti-review-header">
          <div class="ti-platform-icon"><img src="/assets/img/trustindex/google-icon.svg" alt="Google" loading="lazy" decoding="async"></div>
          ${avatarHtml}
          <div class="ti-profile-details">
            <div class="ti-name">${escapeHtml(rev.name)}</div>
            <div class="ti-date">${escapeHtml(rev.date)}</div>
          </div>
        </div>
        <div class="ti-review-text-container ti-review-content"><span class="mv-quote-mark" aria-hidden="true">“</span>${escapeHtml(rev.text)}</div>
        <div class="mv-review-footer-meta">
          <span class="mv-verified-tag"><span class="ti-verified-review ti-verified-platform" aria-hidden="true"></span>Verified Google Review</span>
          ${readMoreHtml}
        </div>
      </div>
    </article>`;
  }).join('');

  return `<div class="mv-trustindex-widget mv-container-wide" aria-label="Google customer reviews for ${escapeHtml(BUSINESS_NAME)}">
    <div class="ti-widget ti-goog ti-review-text-mode-readmore ti-text-align-left" data-layout-category="slider" data-layout-id="34" data-set-id="dark-background">
      <div class="ti-widget-container ti-col-4">
        <div class="ti-header ti-header-grid source-Google">
          <div class="ti-fade-container">
            <div class="ti-rating-text"><strong class="ti-rating">3.9 / 5</strong></div>
            <span class="ti-stars star-lg" aria-label="3.9 out of 5 stars on Google">${fourStars}</span>
            <div class="ti-rating-text"><span class="nowrap">Based on <strong>92 reviews</strong></span></div>
            <div class="ti-large-logo"><div class="ti-v-center"><img src="/assets/img/trustindex/logo-dark.svg" alt="Google" width="110" height="35" loading="lazy" decoding="async"></div></div>
          </div>
        </div>
        <div class="ti-reviews-container" role="region" aria-roledescription="carousel" aria-label="Client testimonials">
          <div class="ti-controls">
            <div class="ti-prev" role="button" tabindex="0" aria-label="Previous testimonials"></div>
            <div class="ti-next" role="button" tabindex="0" aria-label="Next testimonials"></div>
          </div>
          <div class="ti-reviews-container-wrapper">
            ${reviewCards}
          </div>
          <div class="mv-ti-dots" role="tablist" aria-label="Choose testimonial slide"></div>
          <div class="ti-controls-line"><div class="dot"></div></div>
        </div>
      </div>
    </div>
  </div>`;
}

function renderFaqAccordions() {
  return FAQS.map(
    (faq, idx) => `<details class="mv-tw-service mv-faq-item"${idx === 0 ? ' open' : ''}>
      <summary class="mv-tw-service-summary">
        <span class="mv-tw-service-title">${escapeHtml(faq.question)}</span>
        <span class="mv-tw-chevron" aria-hidden="true">⌄</span>
      </summary>
      <div class="mv-tw-variants">
        <div class="mv-tw-variant">
          <div class="mv-tw-variant-info">
            <p>${escapeHtml(faq.answer)}</p>
          </div>
        </div>
      </div>
    </details>`
  ).join('');
}

function renderTreatwellBrowser({ activeMajor = 'ALL', showFilters = true, isPriceOnly = false }) {
  const visibleGroups = activeMajor === 'ALL'
    ? SUBCATEGORIES
    : SUBCATEGORIES.filter((g) => g.major === activeMajor);

  const firstActiveId = visibleGroups.length ? visibleGroups[0].id : '';

  const filtersHtml = showFilters
    ? `<div class="mv-tw-filters" role="navigation" aria-label="Filter by main category">
        <button type="button" class="mv-tw-filter${activeMajor === 'ALL' ? ' is-active' : ''}" data-mv-tw-filter="ALL" data-mv-tw-url="/?mv_view=prices" aria-pressed="${activeMajor === 'ALL' ? 'true' : 'false'}"><span class="mv-tw-filter-icon" aria-hidden="true">✦</span>All</button>
        ${SERVICE_CATEGORIES.map((cat) => {
          const isActive = activeMajor === cat.major;
          return `<button type="button" class="mv-tw-filter${isActive ? ' is-active' : ''}" data-mv-tw-filter="${escapeHtml(cat.major)}" data-mv-tw-url="/?mv_view=service&amp;mv_category=${escapeHtml(cat.slug)}" aria-pressed="${isActive ? 'true' : 'false'}"><span class="mv-tw-filter-icon" aria-hidden="true">${cat.icon}</span>${escapeHtml(cat.filterLabel)}</button>`;
        }).join('')}
      </div>`
    : '';

  const sidebarButtons = SUBCATEGORIES.map((group) => {
    const isHidden = activeMajor !== 'ALL' && group.major !== activeMajor;
    const isActive = group.id === firstActiveId;
    return `<button type="button" class="mv-tw-subcategory${isActive ? ' is-active' : ''}" data-mv-tw-sub="${escapeHtml(group.id)}" data-mv-tw-major="${escapeHtml(group.major)}"${isHidden ? ' hidden' : ''}><span>${escapeHtml(group.title)}</span><small>(${group.count})</small></button>`;
  }).join('');

  const resultGroups = SUBCATEGORIES.map((group) => {
    const isActive = group.id === firstActiveId;
    const servicesHtml = group.services.map((svc) => {
      const caption = svc.multi ? '<span class="mv-tw-options-caption">Walk-in welcome · Call or WhatsApp for details</span>' : '';
      const waHref = buildWhatsAppHref(svc.title);
      const variantsHtml = svc.variants
        .map((v) => {
          const nameHtml = v.name ? `<strong>${escapeHtml(v.name)}</strong>` : '';
          return `<div class="mv-tw-variant">
            <div class="mv-tw-variant-info">
              ${nameHtml}
              <small>${escapeHtml(v.duration)}</small>
            </div>
            <span class="mv-tw-price">${escapeHtml(v.price)}</span>
            <a class="mv-tw-select" href="${escapeHtml(waHref)}" data-mv-inquire-service="${escapeHtml(svc.title)}" target="_blank" rel="noopener noreferrer" aria-label="Inquire on WhatsApp about ${escapeHtml(svc.title)}">WhatsApp</a>
          </div>`;
        })
        .join('');

      return `<details class="mv-tw-service" open>
        <summary class="mv-tw-service-summary">
          <span class="mv-tw-service-title">${escapeHtml(svc.title)}</span>
          <span class="mv-tw-chevron" aria-hidden="true">⌄</span>
        </summary>
        ${caption}
        <div class="mv-tw-variants">${variantsHtml}</div>
      </details>`;
    }).join('');

    return `<div class="mv-tw-result-group" id="${escapeHtml(group.id)}" data-mv-tw-major="${escapeHtml(group.major)}"${isActive ? '' : ' hidden'}>
      <h3 class="mv-tw-mobile-group-title">${escapeHtml(group.title)}</h3>
      ${servicesHtml}
    </div>`;
  }).join('');

  const headingHtml = isPriceOnly
    ? `<div class="mv-tw-price-heading"><h2>Service Directory &amp; Pricing Guide</h2></div>`
    : `<div class="mv-tw-browser-heading">
        <p class="mv-kicker">WALK-IN &amp; BOOKING SERVICES</p>
        <h2>Browse Services</h2>
        <p>Select a category to explore treatments. Walk in daily 10:00 AM – 7:30 PM, or inquire on WhatsApp for bridal and longer sessions.</p>
      </div>`;

  const sectionClass = isPriceOnly ? 'mv-tw-browser mv-tw-price-sidebar' : 'mv-tw-browser';

  return `<section class="${sectionClass}" data-mv-tw-browser="" data-mv-tw-single-major="${activeMajor !== 'ALL' ? '1' : '0'}" aria-label="Browse services and inquiry guide">
    ${headingHtml}
    ${filtersHtml}
    <div class="mv-tw-layout">
      <nav class="mv-tw-sidebar" aria-label="Service subcategories">
        ${sidebarButtons}
      </nav>
      <div class="mv-tw-results">
        ${resultGroups}
        <p class="mv-tw-note">${escapeHtml(PRICE_NOTICE)} Walk-in salon — most services do not require an appointment. Bridal makeup and longer treatments should be booked ahead on ${escapeHtml(PHONE_DISPLAY)} or WhatsApp ${escapeHtml(WHATSAPP_DISPLAY)}.</p>
      </div>
    </div>
  </section>`;
}

function renderHomepage() {
  const content = `${renderHomeHeader()}

  <section class="mv-hero" aria-label="Welcome to ${escapeHtml(BUSINESS_NAME)}" style="--mv-hero-min:400px;--mv-hero-position:62%;--mv-hero-opacity:1.00;--mv-hero-indent:0px">
    <img class="mv-hero-photo" src="/assets/img/sansha/gallery/entrance-floral-arch.jpg" alt="${escapeHtml(BUSINESS_NAME)} floral arch entrance in Phase 2, Hayatabad, Peshawar" fetchpriority="high">
    <div class="mv-hero-fade"></div>
    <div class="mv-container mv-hero-content">
      <p class="mv-kicker mv-hero-kicker">WELCOME TO SANSHA BEAUTY LOUNGE</p>
      <h1>SANSHA</h1>
      <p class="mv-hero-tagline">${escapeHtml(TAGLINE)}.</p>
      <p class="mv-hero-copy">Bridal and party makeup, hair, keratin, facials, waxing, laser and mani-pedi — all under one roof in Phase 2, Hayatabad, Peshawar.</p>
      <a href="${escapeHtml(buildWhatsAppHref())}" data-mv-inquire-service="" target="_blank" rel="noopener noreferrer" class="mv-gold-btn">BOOK YOUR VISIT ${SVGS.arrow}</a>
      <div class="mv-benefits">
        <div class="mv-benefit">${SVGS.lotus}<span>Walk-In Salon</span></div>
        <div class="mv-benefit">${SVGS.diamond}<span>16 Services Under One Roof</span></div>
        <div class="mv-benefit">${SVGS.heart}<span>Open Daily 10 AM – 7:30 PM</span></div>
      </div>
    </div>
  </section>

  <section class="mv-services mv-section mv-reveal" id="services" style="--mv-service-cols:6;--mv-service-mobile-cols:2;--mv-service-gap:8px;--mv-service-radius:3px;background:#080808">
    <div class="mv-container">
      <div class="mv-section-head">
        <div>
          <p class="mv-kicker">OUR SERVICES</p>
          <h2>Sixteen Services Under One Roof.<span class="mv-title-line"></span></h2>
        </div>
        <div class="mv-services-actions" aria-label="Explore services and pricing">
          <a href="/?mv_view=services" class="mv-view-link">EXPLORE OUR SERVICES ${SVGS.arrow}</a>
          <a href="/?mv_view=prices" class="mv-view-link mv-view-price-link">PRICES &amp; FAQ ${SVGS.arrow}</a>
        </div>
      </div>
    </div>
    <div class="mv-service-grid mv-container-wide">
      ${SERVICE_CATEGORIES.map((cat) => renderServiceCard(cat, 'h3')).join('')}
    </div>
  </section>

  <section class="mv-about mv-reveal" id="about" style="--mv-about-ratio:49%;--mv-about-min-height:258px;--mv-about-bg:#080808;--mv-about-watermark:none">
    <div class="mv-about-image">
      <img src="/assets/img/sansha/gallery/salon-hair-floor.jpg" alt="Hair styling floor inside ${escapeHtml(BUSINESS_NAME)}, Hayatabad, Peshawar" loading="lazy" decoding="async">
    </div>
    <div class="mv-about-body">
      <p class="mv-kicker">WHY SANSHA</p>
      <h2>Walk-In Luxury in Hayatabad.<span class="mv-title-line"></span></h2>
      <p class="mv-about-copy">SanSha Beauty Lounge is a walk-in beauty salon at Deans Hights, Phase 2, Hayatabad, Peshawar. Most services need no appointment — walk in seven days a week, or book bridal and longer visits ahead.</p>
      <div class="mv-feature-grid">
        <div>${SVGS.checkCircle}<span>Walk-In Salon</span></div>
        <div>${SVGS.checkCircle}<span>16 Services Under One Roof</span></div>
        <div>${SVGS.checkCircle}<span>Real Salon Photos &amp; Work</span></div>
        <div>${SVGS.checkCircle}<span>Open 7 Days: 10 AM – 7:30 PM</span></div>
      </div>
      <a href="/?mv_view=about" class="mv-outline-btn mv-about-btn">ABOUT &amp; FAQ ${SVGS.arrow}</a>
    </div>
  </section>

  <section class="mv-gallery mv-section mv-reveal" id="gallery" style="--mv-gallery-cols:4;--mv-gallery-mobile-cols:2;--mv-gallery-gap:10px;background:#080808">
    <div class="mv-container">
      <div class="mv-section-head mv-gallery-head">
        <div>
          <p class="mv-kicker">OUR WORK · PORTFOLIO</p>
          <h2>Real Beauty. Real Salon Work.<span class="mv-title-line"></span></h2>
          <p class="mv-gallery-subtitle">Unretouched bridal looks, hair colour, mehndi, and private suites at our Phase 2, Hayatabad studio.</p>
        </div>
        <a href="/?mv_view=gallery" class="mv-view-link">VIEW FULL GALLERY ${SVGS.arrow}</a>
      </div>
    </div>
    ${renderGalleryFilters('home')}
    <div class="mv-gallery-grid mv-editorial-masonry mv-container-wide" data-mv-gallery="home" data-mv-active-cat="All">
      ${GALLERY_ITEMS.map((item) => renderGalleryButton(item, true)).join('')}
    </div>
  </section>

  <section class="mv-reviews mv-section mv-reveal" id="reviews" style="--mv-reviews-cols:3;--mv-reviews-gap:20px;background:#080808">
    <div class="mv-container">
      <div class="mv-section-head">
        <div>
          <p class="mv-kicker">WHAT OUR CLIENTS SAY</p>
          <h2>Trusted by Clients Across Peshawar<span class="mv-title-line"></span></h2>
        </div>
      </div>
    </div>
    <p class="mv-review-count mv-container-wide"><span>GOOGLE REVIEWS · 3.9 / 5 BASED ON 92 REVIEWS</span></p>
    ${renderTrustindexWidget()}
  </section>

  <footer class="mv-footer" id="contact" style="--mv-footer-bg:#0a0807;--mv-footer-logo-width:165px">
    <div class="mv-footer-glow"></div>
    <div class="mv-container mv-footer-columns">
      <a class="mv-footer-brand" href="#home">
        <img src="/assets/img/sansha/logo-dark.jpg" alt="${escapeHtml(BUSINESS_NAME)}" loading="lazy" decoding="async">
      </a>
      <div class="mv-footer-main">
        <h2>${escapeHtml(TAGLINE)}.</h2>
        <a href="${escapeHtml(buildWhatsAppHref())}" data-mv-inquire-service="" target="_blank" rel="noopener noreferrer" class="mv-gold-btn">CHAT ON WHATSAPP ${SVGS.arrow}</a>
      </div>
      <div class="mv-footer-details">
        <div class="mv-footer-line">${SVGS.pin}<a class="mv-footer-address" href="${MAPS_URL}" target="_blank" rel="noopener noreferrer">${escapeHtml(ADDRESS_SHORT)}</a></div>
        <div class="mv-footer-line">${SVGS.phone}<a href="${PHONE_HREF}">${escapeHtml(PHONE_DISPLAY)}</a> · <a href="${escapeHtml(buildWhatsAppHref())}" target="_blank" rel="noopener noreferrer">WhatsApp ${escapeHtml(WHATSAPP_DISPLAY)}</a></div>
        <div class="mv-footer-line mv-footer-hours">${SVGS.clock}${renderOpeningHours()}</div>
        <div class="mv-footer-line mv-footer-social-line"><span>FOLLOW US</span>${renderSocials()}</div>
      </div>
    </div>
    <div class="mv-copyright">© 2026 ${escapeHtml(BUSINESS_NAME)}. All rights reserved.</div>
  </footer>`;

  return renderDocument({
    title: `${BUSINESS_NAME} | Beauty Salon in Hayatabad, Peshawar`,
    siteClasses: 'mv-site',
    content,
  });
}

function renderServicesPage() {
  const content = `${renderSubpageHeader({
    backHomeHref: '/',
    showAllServices: false,
    showBookNow: true,
    bookNowClass: 'mv-gold-btn mv-directory-book',
    ariaLabel: 'Page navigation',
  })}
  <main id="mv-directory-content">
    <div class="mv-detail-intro mv-directory-intro">
      <p class="mv-kicker">OUR SERVICES</p>
      <h1>Sixteen Services Under One Roof.</h1>
      <p>Explore our services across Hair, Nails, Brows &amp; Lashes, Makeup &amp; Weddings, Waxing, and Facial &amp; Skin. Walk in daily 10:00 AM – 7:30 PM, or contact us on WhatsApp for bridal and longer appointments.</p>
    </div>
    <section class="mv-directory-cards" aria-label="All service categories">
      <div class="mv-service-grid mv-container-wide" style="--mv-service-cols:6;--mv-service-mobile-cols:2;--mv-service-gap:8px;--mv-service-radius:3px;">
        ${SERVICE_CATEGORIES.map((cat) => renderServiceCard(cat, 'h2')).join('')}
      </div>
    </section>
    <section class="mv-studio-promo-strip mv-container-wide" aria-label="Interactive beauty experiences">
      <div class="mv-promo-card">
        <p class="mv-kicker">INTERACTIVE PREVIEW</p>
        <h2>Virtual Hair Colour Studio</h2>
        <p>Upload your hair photograph privately in your browser to preview Chocolate Brown, Caramel, Honey Blonde, Burgundy, Copper, Jet Black, and Balayage shades.</p>
        <a class="mv-gold-btn" href="/?mv_view=hair-studio">OPEN HAIR COLOUR STUDIO ${SVGS.arrow}</a>
      </div>
      <div class="mv-promo-card">
        <p class="mv-kicker">WEDDING CONCIERGE</p>
        <h2>Bridal Inspiration Planner</h2>
        <p>Explore genuine SanSha bridal makeup, hairstyles, nail care, and mehndi looks, save your inspiration board, and send your wedding request on WhatsApp.</p>
        <a class="mv-gold-btn" href="/?mv_view=bridal-planner">OPEN BRIDAL PLANNER ${SVGS.arrow}</a>
      </div>
    </section>
  </main>
  <footer class="mv-directory-footer">
    <a href="/">← Back to Home</a>
    <span>SANSHA BEAUTY LOUNGE · ${escapeHtml(PHONE_DISPLAY)}</span>
  </footer>`;

  return renderDocument({
    title: `Services | ${BUSINESS_NAME}`,
    siteClasses: 'mv-site mv-detail-page mv-services-page',
    content,
  });
}

function renderServiceCategoryPage(categorySlug) {
  const cat = SERVICE_CATEGORIES.find((c) => c.slug === categorySlug) || SERVICE_CATEGORIES[0];

  const content = `${renderSubpageHeader({
    backHomeHref: '/',
    showAllServices: true,
    showBookNow: true,
    bookNowClass: 'mv-gold-btn mv-directory-book',
    ariaLabel: 'Page navigation',
  })}
  <main id="mv-directory-content">
    <div class="mv-detail-intro mv-directory-intro">
      <p class="mv-kicker">OUR SERVICES</p>
      <h1>${escapeHtml(cat.title)}</h1>
      <p>${escapeHtml(cat.subtitle)}</p>
      ${
        cat.slug === 'hair'
          ? `<div style="margin-top:20px;"><a class="mv-outline-btn" href="/?mv_view=hair-studio">TRY VIRTUAL HAIR COLOUR STUDIO ${SVGS.arrow}</a></div>`
          : cat.slug === 'makeup'
          ? `<div style="margin-top:20px;"><a class="mv-outline-btn" href="/?mv_view=bridal-planner">OPEN BRIDAL INSPIRATION PLANNER ${SVGS.arrow}</a></div>`
          : ''
      }
    </div>
    ${renderTreatwellBrowser({ activeMajor: cat.major, showFilters: true, isPriceOnly: false })}
  </main>
  <footer class="mv-directory-footer">
    <a href="/?mv_view=services">← Back to All Services</a>
    <span>SANSHA BEAUTY LOUNGE · WHATSAPP ${escapeHtml(WHATSAPP_DISPLAY)}</span>
  </footer>`;

  return renderDocument({
    title: `${cat.title} | Services | ${BUSINESS_NAME}`,
    siteClasses: 'mv-site mv-detail-page mv-services-page',
    content,
  });
}

function renderPricesPage() {
  const content = `${renderSubpageHeader({
    backHomeHref: '/',
    showAllServices: false,
    showBookNow: false,
    ariaLabel: 'Back to homepage',
  })}
  <main id="mv-price-only-content" class="mv-price-only-content">
    <div class="mv-price-only-title">
      <p class="mv-kicker">PRICING &amp; BOOKING</p>
      <h1>Service Guide</h1>
      <p style="color:#beb6ad;font-size:15px;line-height:1.8;margin-top:16px;">${escapeHtml(PRICE_NOTICE)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:20px;">
        <a class="mv-gold-btn" href="${escapeHtml(buildWhatsAppHref())}" data-mv-inquire-service="" target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP ${SVGS.arrow}</a>
        <a class="mv-outline-btn" href="${PHONE_HREF}">CALL NOW: ${escapeHtml(PHONE_DISPLAY)}</a>
      </div>
    </div>
    ${renderTreatwellBrowser({ activeMajor: 'ALL', showFilters: false, isPriceOnly: true })}
    <section aria-label="Frequently Asked Questions" style="margin-top:40px;border-top:1px solid #35291e;padding-top:32px;">
      <p class="mv-kicker">FREQUENTLY ASKED QUESTIONS</p>
      <h2 style="font-size:clamp(24px,3.2vw,34px);margin:8px 0 18px;color:#f8f5f1;">Common Questions</h2>
      ${renderFaqAccordions()}
    </section>
  </main>`;

  return renderDocument({
    title: `Prices & FAQ | ${BUSINESS_NAME}`,
    siteClasses: 'mv-site mv-detail-page mv-services-page mv-price-only-page',
    content,
  });
}

function renderGalleryPage() {
  const content = `${renderSubpageHeader({
    backHomeHref: '/#gallery',
    showAllServices: false,
    showBookNow: true,
    bookNowClass: 'mv-gold-btn',
    ariaLabel: 'Page navigation',
  })}
  <main>
    <div class="mv-detail-intro mv-gallery-page-intro">
      <p class="mv-kicker">OUR WORK · PORTFOLIO</p>
      <h1>Real Beauty. Real Salon Work.</h1>
      <p>Every photograph below was taken at SanSha Beauty Lounge in Phase 2, Hayatabad — bridal makeup, bridal mehndi, hair colour, styling, our rooms and our entrance. Filter by category or tap any image to inspect it in detail.</p>
    </div>
    ${renderGalleryFilters('full')}
    <div class="mv-full-gallery mv-editorial-masonry" data-mv-gallery="full" data-mv-active-cat="All">
      ${GALLERY_ITEMS.map((item) => renderGalleryButton(item, false)).join('')}
    </div>
  </main>
  <div class="mv-detail-bottom">
    <p>${escapeHtml(TAGLINE)}.</p>
    <a class="mv-back-link" href="/#gallery">← BACK TO HOME</a>
  </div>
  <div class="mv-detail-copyright">
    SANSHA BEAUTY LOUNGE
    ${renderSocials()}
  </div>`;

  return renderDocument({
    title: `Gallery | ${BUSINESS_NAME}`,
    siteClasses: 'mv-site mv-detail-page',
    content,
  });
}

function renderAboutPage() {
  const content = `${renderSubpageHeader({
    backHomeHref: '/#about',
    showAllServices: false,
    showBookNow: true,
    bookNowClass: 'mv-gold-btn',
    ariaLabel: 'Page navigation',
  })}
  <main>
    <div class="mv-detail-intro">
      <p class="mv-kicker">OUR STORY</p>
      <h1>SanSha Beauty Lounge</h1>
      <p>${escapeHtml(TAGLINE)} — a walk-in beauty salon in Phase 2, Hayatabad, Peshawar offering 16 services under one roof.</p>
    </div>
    <section class="mv-story-grid" aria-label="About ${escapeHtml(BUSINESS_NAME)}">
      <img class="mv-story-photo" src="/assets/img/sansha/gallery/exterior-building.jpg" alt="${escapeHtml(BUSINESS_NAME)} building exterior in Phase 2, Hayatabad, Peshawar" loading="lazy" decoding="async">
      <div class="mv-story-content">
        <p class="mv-kicker">THE SALON</p>
        <h2>Sixteen Services, One Roof</h2>
        <p>SanSha Beauty Lounge is a walk-in beauty salon in Phase 2, Hayatabad, Peshawar. Walk in seven days a week for haircuts, blow-dry, waxing, threading, facials, manicure and pedicure — or call and WhatsApp ahead to reserve time for bridal makeup, party makeup, keratin and longer treatments. All services are performed in-salon (no home service and no medical treatments).</p>
        <div class="mv-story-value">
          <p class="mv-kicker">WHY CHOOSE US</p>
          <h2>Why SanSha?</h2>
          <p>Walk-in convenience with no appointment needed for most services • Sixteen services under one roof — bridal, hair, skin, nails and laser • Real salon photographs and actual client work • Open seven days a week, 10:00 AM – 7:30 PM • Professional, attentive and friendly salon experience.

${escapeHtml(PRICE_NOTICE)}</p>
        </div>
      </div>
    </section>

    <section class="mv-tw-browser" aria-label="Frequently Asked Questions" style="max-width:1090px;margin:20px auto 60px;">
      <div class="mv-tw-browser-heading">
        <p class="mv-kicker">FREQUENTLY ASKED QUESTIONS</p>
        <h2>Everything You Need to Know</h2>
        <p>Answers on walk-in visits, WhatsApp booking, services, opening hours and pricing.</p>
      </div>
      ${renderFaqAccordions()}
    </section>

    <section class="mv-location-section" id="location">
      <div class="mv-location-inner">
        <div>
          <p class="mv-kicker">VISIT US</p>
          <h2>Where to Find Us</h2>
          <p>Visit SanSha Beauty Lounge in Phase 2, Hayatabad, close to the main Phase 2 market. Call ${escapeHtml(PHONE_DISPLAY)}, WhatsApp ${escapeHtml(WHATSAPP_DISPLAY)}, or email ${escapeHtml(EMAIL)} before travelling.</p>
          <div style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">
            <a class="mv-back-link" href="${PHONE_HREF}">Call ${escapeHtml(PHONE_DISPLAY)} →</a>
            <a class="mv-back-link" href="${escapeHtml(buildWhatsAppHref())}" data-mv-inquire-service="" target="_blank" rel="noopener noreferrer">Chat on WhatsApp →</a>
          </div>
        </div>
        <div class="mv-location-card">
          <strong>SANSHA BEAUTY LOUNGE</strong>
          <span>${escapeHtml(ADDRESS)}</span>
          <span>Phone: ${escapeHtml(PHONE_DISPLAY)} · WhatsApp: ${escapeHtml(WHATSAPP_DISPLAY)}</span>
          ${renderOpeningHours()}
          <a class="mv-gold-btn" href="${MAPS_URL}" target="_blank" rel="noopener noreferrer">VIEW LOCATION ↗</a>
        </div>
      </div>
    </section>
  </main>
  <div class="mv-detail-bottom">
    <p>${escapeHtml(TAGLINE)}.</p>
    <a class="mv-back-link" href="/#about">← BACK TO HOME</a>
  </div>
  <div class="mv-detail-copyright">
    SANSHA BEAUTY LOUNGE
    ${renderSocials()}
  </div>`;

  return renderDocument({
    title: `About & FAQ | ${BUSINESS_NAME}`,
    siteClasses: 'mv-site mv-detail-page',
    content,
  });
}

function renderHairStudioPage() {
  const shadeButtons = HAIR_SHADES.map(
    (s, idx) => `<button type="button" class="mv-shade-btn${idx === 0 ? ' is-active' : ''}" data-mv-shade-id="${escapeHtml(s.id)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">
      <span class="mv-shade-swatch" style="background:${escapeHtml(s.swatch)}" aria-hidden="true"></span>
      <span class="mv-shade-meta">
        <strong>${escapeHtml(s.name)}</strong>
        <small>${escapeHtml(s.tone)}</small>
      </span>
    </button>`
  ).join('');

  const content = `${renderSubpageHeader({
    backHomeHref: '/',
    showAllServices: true,
    showBookNow: true,
    bookNowClass: 'mv-gold-btn mv-directory-book',
    ariaLabel: 'Page navigation',
  })}
  <main id="mv-hair-studio-content">
    <div class="mv-detail-intro mv-directory-intro">
      <p class="mv-kicker">VIRTUAL COLOUR EXPERIENCE</p>
      <h1>Hair Colour Studio</h1>
      <p>Upload your own hair photograph to preview SanSha-inspired hair shades locally in your browser. Nothing is uploaded to any server.</p>
    </div>

    <section class="mv-studio-shell mv-container-wide" data-mv-hair-studio="" aria-label="Interactive Virtual Hair Colour Studio">
      <div class="mv-studio-grid">
        <div class="mv-studio-stage">
          <div class="mv-studio-upload-bar">
            <label class="mv-gold-btn mv-studio-upload-label" for="mv-studio-file">
              UPLOAD HAIR PHOTO ${SVGS.arrow}
              <input type="file" id="mv-studio-file" accept="image/jpeg,image/png,image/webp" hidden>
            </label>
            <button type="button" class="mv-outline-btn" id="mv-studio-delete" hidden>DELETE PHOTO</button>
            <button type="button" class="mv-outline-btn" id="mv-studio-reset-shade" hidden>RESET SHADE</button>
          </div>
          <p class="mv-field-error" id="mv-studio-error" aria-live="polite"></p>

          <div class="mv-studio-samples" aria-label="Sample salon hair photographs">
            <span>Or try with a real SanSha hair photo:</span>
            <div class="mv-studio-sample-btns">
              <button type="button" class="mv-sample-chip" data-mv-sample-src="/assets/img/sansha/gallery/hair-highlights.jpg" data-mv-sample-name="Highlights Sample">Highlights</button>
              <button type="button" class="mv-sample-chip" data-mv-sample-src="/assets/img/sansha/gallery/hair-curls.jpg" data-mv-sample-name="Curled Hair Sample">Curled Hair</button>
              <button type="button" class="mv-sample-chip" data-mv-sample-src="/assets/img/sansha/gallery/hair-blowdry.jpg" data-mv-sample-name="Smooth Blow-Dry Sample">Smooth Blow-Dry</button>
            </div>
          </div>

          <div class="mv-studio-canvas-frame" id="mv-studio-dropzone">
            <div class="mv-studio-empty" id="mv-studio-empty">
              <p class="mv-kicker">STEP 1 · UPLOAD PHOTOGRAPH</p>
              <strong>Drop a JPG, PNG, or WEBP photo here (max 10 MB)</strong>
              <span>Best results with clear lighting showing your hair. Your image stays 100% on your device.</span>
            </div>
            <canvas id="mv-studio-canvas" hidden aria-label="Hair colour simulation preview canvas"></canvas>
            <span class="mv-studio-badge" id="mv-studio-badge" hidden>Approximate Colour Simulation</span>
          </div>

          <div class="mv-studio-stage-actions" id="mv-studio-stage-actions" hidden>
            <div class="mv-studio-compare-toggle" role="group" aria-label="Compare original and preview">
              <button type="button" class="mv-compare-btn is-active" id="mv-studio-mode-preview" aria-pressed="true">Preview</button>
              <button type="button" class="mv-compare-btn" id="mv-studio-mode-original" aria-pressed="false">Original</button>
            </div>
            <a class="mv-outline-btn" id="mv-studio-download" href="#" download="sansha-hair-colour-preview.png" aria-disabled="true">DOWNLOAD PREVIEW</a>
          </div>
        </div>

        <aside class="mv-studio-controls" aria-label="Hair shade controls">
          <p class="mv-kicker">STEP 2 · CHOOSE A SHADE</p>
          <h2>Select Colour Tone</h2>
          <div class="mv-shade-grid" role="group" aria-label="Hair colour shades">
            ${shadeButtons}
          </div>

          <div class="mv-studio-sliders">
            <label for="mv-studio-intensity">
              <span>Tone Intensity: <strong id="mv-studio-intensity-val">60%</strong></span>
              <input type="range" id="mv-studio-intensity" min="25" max="95" value="60">
            </label>

            <div class="mv-studio-zones" role="group" aria-label="Colour placement zone">
              <span class="mv-zone-label">Placement Simulation:</span>
              <div class="mv-zone-btns">
                <button type="button" class="mv-zone-btn is-active" data-mv-zone="full" aria-pressed="true">Full Head</button>
                <button type="button" class="mv-zone-btn" data-mv-zone="balayage" aria-pressed="false">Ends / Balayage</button>
                <button type="button" class="mv-zone-btn" data-mv-zone="soft" aria-pressed="false">Soft Glaze</button>
              </div>
            </div>
          </div>

          <div class="mv-studio-disclaimer">
            <strong>Approximate Colour Simulation</strong>
            <p>Processed locally in your browser — customer photos are never uploaded externally. Because automated hair-only isolation depends on photo lighting and angle, this preview is an approximate visual guide only and does not guarantee final salon colour results.</p>
          </div>

          <a class="mv-gold-btn mv-studio-cta" id="mv-studio-wa" href="${escapeHtml(buildWhatsAppHref('Hair Colour — Chocolate Brown'))}" target="_blank" rel="noopener noreferrer">ASK SANSHA ABOUT THIS SHADE ${SVGS.arrow}</a>
        </aside>
      </div>
    </section>
  </main>
  <footer class="mv-directory-footer">
    <a href="/?mv_view=service&amp;mv_category=hair">← Back to Hair Services</a>
    <span>SANSHA BEAUTY LOUNGE · WHATSAPP ${escapeHtml(WHATSAPP_DISPLAY)}</span>
  </footer>`;

  return renderDocument({
    title: `Virtual Hair Colour Studio | ${BUSINESS_NAME}`,
    description:
      'Try SanSha Beauty Lounge Virtual Hair Colour Studio — upload your hair photo privately in your browser to preview Chocolate Brown, Caramel, Honey Blonde, Ash Blonde, Burgundy, Copper, Jet Black, and Balayage shades.',
    siteClasses: 'mv-site mv-detail-page mv-services-page',
    content,
  });
}

function renderBridalPlannerPage() {
  const categories = [
    'All Looks',
    'Bridal Makeup',
    'Bridal Hairstyles',
    'Nail Designs',
    'Bridal Mehndi & Beauty',
  ];

  const filterButtons = categories
    .map(
      (cat, idx) => `<button type="button" class="mv-gallery-filter mv-planner-filter${idx === 0 ? ' is-active' : ''}" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}" data-mv-planner-filter="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`
    )
    .join('');

  const lookCards = BRIDAL_LOOKS.map(
    (look) => `<article class="mv-look-card" data-mv-look-id="${escapeHtml(look.id)}" data-mv-look-cat="${escapeHtml(look.category)}">
      <div class="mv-look-thumb">
        <img src="${escapeHtml(look.src)}" alt="${escapeHtml(look.title)}" style="object-position:${escapeHtml(look.focus)}" loading="lazy" decoding="async">
        ${look.isIllustration ? '<span class="mv-look-ref-badge">Service Illustration Reference</span>' : ''}
      </div>
      <div class="mv-look-body">
        <span class="mv-look-cat">${escapeHtml(look.category)}</span>
        <h3>${escapeHtml(look.title)}</h3>
        <p>${escapeHtml(look.subtitle)}</p>
        <button type="button" class="mv-outline-btn mv-look-toggle" data-mv-toggle-look="${escapeHtml(look.id)}" aria-pressed="false">+ ADD TO BOARD</button>
      </div>
    </article>`
  ).join('');

  const content = `${renderSubpageHeader({
    backHomeHref: '/',
    showAllServices: true,
    showBookNow: true,
    bookNowClass: 'mv-gold-btn mv-directory-book',
    ariaLabel: 'Page navigation',
  })}
  <main id="mv-bridal-planner-content">
    <div class="mv-detail-intro mv-directory-intro">
      <p class="mv-kicker">SANSHA BRIDAL CONCIERGE</p>
      <h1>Bridal Inspiration Planner</h1>
      <p>Explore genuine SanSha bridal makeup, hairstyles, nail care, and mehndi looks. Build your personal inspiration board, add your wedding date and notes, and send your consultation request on WhatsApp.</p>
    </div>

    <section class="mv-planner-shell mv-container-wide" data-mv-bridal-planner="" aria-label="Bridal Inspiration Planner">
      <div class="mv-planner-toolbar">
        <div class="mv-gallery-filters" role="tablist" aria-label="Filter bridal looks by category">
          ${filterButtons}
        </div>
      </div>

      <div class="mv-planner-grid">
        <div class="mv-planner-catalog" id="mv-planner-catalog">
          ${lookCards}
        </div>

        <aside class="mv-planner-board" aria-label="Personal Bridal Inspiration Board">
          <div class="mv-board-head">
            <div>
              <p class="mv-kicker">YOUR PERSONAL BOARD</p>
              <h2>Saved Inspiration</h2>
            </div>
            <span class="mv-board-count" id="mv-board-count">0 saved</span>
          </div>

          <div class="mv-board-list" id="mv-board-list">
            <p class="mv-board-empty">Select looks from the gallery on the left to build your personal bridal inspiration board.</p>
          </div>

          <div class="mv-board-actions-row">
            <button type="button" class="mv-inquiry-direct" id="mv-board-clear" hidden>Clear Board</button>
          </div>

          <form class="mv-board-form" id="mv-planner-form" novalidate>
            <label>
              Bride / Client Name <span>*</span>
              <input type="text" id="mv-planner-name" required placeholder="Your full name">
              <small class="mv-field-error" id="mv-planner-err-name" aria-live="polite"></small>
            </label>
            <div class="mv-form-row">
              <label>
                Wedding / Event Date <span>*</span>
                <input type="date" id="mv-planner-date" required>
                <small class="mv-field-error" id="mv-planner-err-date" aria-live="polite"></small>
              </label>
              <label>
                Bridal Function <span>*</span>
                <select id="mv-planner-function" required>
                  <option value="Barat">Barat</option>
                  <option value="Walima">Walima</option>
                  <option value="Nikah">Nikah</option>
                  <option value="Mehndi">Mehndi</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Multiple Functions">Multiple Functions</option>
                </select>
              </label>
            </div>
            <label>
              Dress Colours &amp; Bridal Notes
              <textarea id="mv-planner-notes" rows="2" placeholder="Outfit colours, jewellery tone, dupatta setting, or hair preferences..."></textarea>
            </label>

            <div class="mv-planner-summary-box">
              <span class="mv-kicker">CONSULTATION SUMMARY</span>
              <pre class="mv-planner-summary" id="mv-planner-summary"></pre>
            </div>

            <div class="mv-booking-feedback" id="mv-planner-feedback" aria-live="polite"></div>

            <button type="submit" class="mv-gold-btn mv-submit">SEND ON WHATSAPP ${SVGS.arrow}</button>
          </form>
        </aside>
      </div>
    </section>
  </main>
  <footer class="mv-directory-footer">
    <a href="/?mv_view=service&amp;mv_category=makeup">← Back to Makeup &amp; Weddings</a>
    <span>SANSHA BEAUTY LOUNGE · WHATSAPP ${escapeHtml(WHATSAPP_DISPLAY)}</span>
  </footer>`;

  return renderDocument({
    title: `Bridal Inspiration Planner | ${BUSINESS_NAME}`,
    description:
      'Plan your Barat, Walima, Nikah, or Mehndi look with SanSha Beauty Lounge Bridal Inspiration Planner in Hayatabad, Peshawar.',
    siteClasses: 'mv-site mv-detail-page mv-services-page',
    content,
  });
}

module.exports = {
  renderHomepage,
  renderServicesPage,
  renderServiceCategoryPage,
  renderPricesPage,
  renderGalleryPage,
  renderAboutPage,
  renderHairStudioPage,
  renderBridalPlannerPage,
};
