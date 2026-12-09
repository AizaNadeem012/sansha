const { SVGS } = require('../data/svgs');
const {
  BUSINESS_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  WHATSAPP_DISPLAY,
  INSTAGRAM_URL,
  FACEBOOK_URL,
  TIKTOK_URL,
  OPENING_HOURS,
  INQUIRY_SERVICES,
  buildWhatsAppHref,
} = require('../data/siteData');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderInquiryModal() {
  const serviceOptions = INQUIRY_SERVICES.map(
    (s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`
  ).join('');

  const timeSlots = [
    '10:00 AM',
    '11:00 AM',
    '12:00 PM',
    '1:00 PM',
    '2:00 PM',
    '3:00 PM',
    '4:00 PM',
    '5:00 PM',
    '6:00 PM',
    '7:00 PM',
  ]
    .map((t) => `<option value="${t}">${t}</option>`)
    .join('');

  return `<div class="mv-modal" id="mv-inquiry-modal" role="dialog" aria-modal="true" aria-labelledby="mv-inquiry-title" aria-hidden="true">
    <div class="mv-modal-backdrop" data-mv-modal-close=""></div>
    <div class="mv-modal-panel">
      <button type="button" class="mv-modal-close" data-mv-modal-close="" aria-label="Close booking inquiry dialog">${SVGS.close}</button>
      <p class="mv-kicker">WHATSAPP INQUIRY · ${escapeHtml(BUSINESS_NAME.toUpperCase())}</p>
      <h2 id="mv-inquiry-title">Book Your Visit</h2>
      <p class="mv-modal-intro">Walk-in salon — most services need no appointment. For bridal makeup or longer treatments, prepare your WhatsApp message below to send to ${escapeHtml(WHATSAPP_DISPLAY)}.</p>
      <div class="mv-inquiry-note">Submitting prepares your details in WhatsApp so you can review or edit before sending. Appointments are confirmed directly by SanSha Beauty Lounge.</div>
      <form id="mv-inquiry-form" novalidate>
        <div class="mv-form-row">
          <label>
            Name <span>*</span>
            <input type="text" id="mv-inq-name" name="name" autocomplete="name" required placeholder="Your full name">
            <small class="mv-field-error" id="mv-err-name" aria-live="polite"></small>
          </label>
          <label>
            Phone Number <span>*</span>
            <input type="tel" id="mv-inq-phone" name="phone" autocomplete="tel" required placeholder="03XX XXXXXXX">
            <small class="mv-field-error" id="mv-err-phone" aria-live="polite"></small>
          </label>
        </div>
        <label>
          Interested Service <span>*</span>
          <select id="mv-inq-service" name="service" required>
            <option value="">Select a service...</option>
            ${serviceOptions}
          </select>
          <small class="mv-field-error" id="mv-err-service" aria-live="polite"></small>
        </label>
        <div class="mv-form-row">
          <label>
            Preferred Date <span>*</span>
            <input type="date" id="mv-inq-date" name="date" required>
            <small class="mv-field-error" id="mv-err-date" aria-live="polite"></small>
          </label>
          <label>
            Preferred Time <span>*</span>
            <select id="mv-inq-time" name="time" required>
              <option value="">Select a time (10:00 AM – 7:30 PM)...</option>
              ${timeSlots}
            </select>
            <small class="mv-field-error" id="mv-err-time" aria-live="polite"></small>
          </label>
        </div>
        <label>
          Optional Message
          <textarea id="mv-inq-message" name="message" rows="2" placeholder="Event details, bridal function (Barat/Walima/Nikah), or shade notes..."></textarea>
        </label>
        <label>
          WhatsApp Message Preview (Editable Before Sending)
          <textarea id="mv-inq-preview" name="preview" rows="3" placeholder="Your formatted WhatsApp message will update as you fill the fields..."></textarea>
        </label>
        <div class="mv-booking-feedback" id="mv-inq-feedback" aria-live="polite"></div>
        <div class="mv-inquiry-actions">
          <button type="submit" class="mv-gold-btn mv-submit">OPEN IN WHATSAPP ${SVGS.arrow}</button>
          <a class="mv-inquiry-direct" id="mv-inq-direct" href="${escapeHtml(buildWhatsAppHref())}" target="_blank" rel="noopener noreferrer">Open WhatsApp Directly ↗</a>
        </div>
      </form>
    </div>
  </div>`;
}

function renderFloatingControls() {
  return `<div class="mv-floating-actions" aria-label="Quick contact and page navigation">
    <button type="button" class="mv-back-top" id="mv-back-top" aria-label="Back to top">${SVGS.arrowUp}</button>
    <a class="mv-float-wa" href="${escapeHtml(buildWhatsAppHref())}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp with ${escapeHtml(BUSINESS_NAME)}">
      ${SVGS.whatsapp}
      <span class="mv-float-wa-label">WhatsApp</span>
    </a>
  </div>`;
}

function renderDocument({ title, description, siteClasses, content }) {
  const metaDesc =
    description ||
    'SanSha Beauty Lounge in Phase 2, Hayatabad, Peshawar — walk-in beauty salon for bridal makeup, hair, keratin, facials, waxing, laser and mani-pedi. Open daily 10:00 AM – 7:30 PM.';

  return `<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${escapeHtml(metaDesc)}">
  <meta name="theme-color" content="#080808">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(metaDesc)}">
  <meta property="og:type" content="website">
  <title>${escapeHtml(title)}</title>
  <link rel="icon" href="/assets/img/sansha/logo-dark.jpg" type="image/jpeg">
  <link rel="stylesheet" href="/assets/css/frontend.css">
  <link rel="stylesheet" href="/assets/css/trustindex-local.css">
  <link rel="stylesheet" href="/assets/css/inline-typography.css">
  <link rel="stylesheet" href="/assets/css/enhancements.css">
  <style>
    .ti-widget.ti-goog .ti-profile-img .ti-profile-avatar-initial {
      width: 40px;
      height: 40px;
      border-radius: 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
      font-family: "Trustindex Poppins", Arial, sans-serif !important;
      font-size: 18px;
      font-weight: 500;
      line-height: 1;
      text-transform: uppercase;
      user-select: none;
    }
    .ti-widget.ti-goog .ti-stars .ti-star-img {
      width: 17px;
      height: 17px;
      display: inline-block;
      vertical-align: middle;
    }
    .ti-widget.ti-goog .ti-header .ti-stars .ti-star-img {
      width: 30px;
      height: 30px;
    }
    .ti-widget.ti-goog .ti-header .ti-large-logo img {
      width: 110px !important;
      height: 35px !important;
      object-fit: contain;
    }
    .ti-widget.ti-goog .ti-platform-icon img {
      width: 20px !important;
      height: 20px !important;
    }
    .mv-tw-browser .mv-tw-result-group[hidden] {
      display: none !important;
    }
  </style>
</head>
<body class="mv-isolated">
  <div id="mv-site" class="${escapeHtml(siteClasses)}" dir="ltr" lang="en">
    ${content}
    ${renderFloatingControls()}
    <div id="mv-lightbox-mount"></div>
    ${renderInquiryModal()}
  </div>
  <script src="/assets/js/main.js?v=6" defer></script>
</body>
</html>`;
}

function renderHomeHeader() {
  return `<header class="mv-header" id="home">
  <div class="mv-header-inner mv-container">
    <a class="mv-brand" href="/" aria-label="${escapeHtml(BUSINESS_NAME)} Home">
      <img class="mv-logo-full" src="/assets/img/sansha/logo-dark.jpg" alt="${escapeHtml(BUSINESS_NAME)}">
      <img class="mv-logo-symbol" src="/assets/img/sansha/logo-dark.jpg" alt="${escapeHtml(BUSINESS_NAME)}">
      <span class="mv-brand-subtitle">SANSHA BEAUTY LOUNGE</span>
    </a>
    <nav class="mv-nav" id="mv-primary-nav" aria-label="Main menu">
      <a class="mv-current" href="#home" data-mv-nav-section="home">Home</a>
      <a href="#services" data-mv-nav-section="services">Services</a>
      <a href="/?mv_view=hair-studio">Hair Studio</a>
      <a href="/?mv_view=bridal-planner">Bridal Planner</a>
      <a href="/?mv_view=gallery">Gallery</a>
      <a href="/?mv_view=about">About</a>
      <a href="#contact" data-mv-nav-section="contact">Contact</a>
    </nav>
    <a href="${PHONE_HREF}" class="mv-outline-btn mv-header-book" aria-label="Call ${escapeHtml(BUSINESS_NAME)} on ${escapeHtml(PHONE_DISPLAY)}">CALL NOW</a>
    <button type="button" class="mv-menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mv-primary-nav">${SVGS.hamburger}</button>
  </div>
</header>`;
}

function renderSubpageHeader({ backHomeHref = '/', showAllServices = false, showBookNow = true, bookNowClass = 'mv-gold-btn', ariaLabel = 'Page navigation' }) {
  return `<header class="mv-detail-header" aria-label="${escapeHtml(BUSINESS_NAME)} navigation">
  <a class="mv-detail-logo" href="/">
    <img class="mv-logo-full" src="/assets/img/sansha/logo-dark.jpg" alt="${escapeHtml(BUSINESS_NAME)}">
    <img class="mv-logo-symbol" src="/assets/img/sansha/logo-dark.jpg" alt="${escapeHtml(BUSINESS_NAME)}">
    <span class="mv-brand-subtitle">SANSHA BEAUTY LOUNGE</span>
  </a>
  <nav class="mv-detail-headlinks" aria-label="${escapeHtml(ariaLabel)}">
    ${showAllServices ? '<a class="mv-back-link mv-back-services" href="/?mv_view=services">← All Services</a>' : ''}
    <a class="mv-back-link mv-back-home" href="${escapeHtml(backHomeHref)}">← Back to Home</a>
    ${showBookNow ? `<a class="${escapeHtml(bookNowClass)}" href="${escapeHtml(buildWhatsAppHref())}" data-mv-inquire-service="" target="_blank" rel="noopener noreferrer">BOOK YOUR VISIT</a>` : ''}
  </nav>
</header>`;
}

function renderOpeningHours() {
  return `<div class="mv-opening-hours" aria-label="Opening hours">
    ${OPENING_HOURS.map(
      (row) => `<div class="mv-hours-row"><span class="mv-hours-day">${escapeHtml(row.day)}</span><span class="mv-hours-times">${escapeHtml(row.times)}</span></div>`
    ).join('')}
  </div>`;
}

function renderSocials() {
  return `<div class="mv-socials" aria-label="Social media">
    <a href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(BUSINESS_NAME)} on Instagram">${SVGS.instagram}</a>
    <a href="${FACEBOOK_URL}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(BUSINESS_NAME)} on Facebook">${SVGS.facebook}</a>
    <a href="${TIKTOK_URL}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(BUSINESS_NAME)} on TikTok">${SVGS.tiktok}</a>
  </div>`;
}

module.exports = {
  escapeHtml,
  renderDocument,
  renderHomeHeader,
  renderSubpageHeader,
  renderOpeningHours,
  renderSocials,
};
