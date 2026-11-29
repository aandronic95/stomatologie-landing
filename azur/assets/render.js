/*
 * Azur · randarea paginii din content.js
 * Același cod rulează în browser, în build.mjs (HTML static pentru Google) și în previzualizarea din panou.
 * Textele se schimbă din panoul de administrare (/admin/) sau din content.js, nu aici.
 */
(function (root) {
  'use strict'

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c] }) }
  var LANG_NAMES = { ro: 'Română', en: 'English', it: 'Italiano', ru: 'Русский', uk: 'Українська' }

  function make(S, lang, base) {
    var main = S.languages[0]
    function L(v) {
      if (v == null) return ''
      if (typeof v === 'object' && !Array.isArray(v)) {
        if (v[lang] != null && v[lang] !== '') return v[lang]
        return v[main] != null ? v[main] : ''
      }
      return v
    }
    function T(v) { return esc(L(v)) }
    function U(k) { return T(S.ui[k]) }
    function img(p) { return /^(https?:)?\/\//.test(p) || !p ? p : base + p }
    function money(n) { return esc(Number(n).toLocaleString(lang === 'en' ? 'en-GB' : lang, { maximumFractionDigits: 0 })) + ' ' + esc(S.currency) }
    var book = S.booking.url
    var wa = S.contact.whatsapp ? 'https://wa.me/' + S.contact.whatsapp : ''
    var tel = 'tel:' + String(S.contact.phone).replace(/[^\d+]/g, '')
    var ids = { calculator: 'calculator', treatments: 'tratamente', packages: 'pachete', send: 'plan', contact: 'contact' }

    function head2(title, text, center) {
      return '<div class="head' + (center ? ' head--c' : '') + '"><h2 class="h2">' + T(title) + '</h2>' + (text ? '<p class="lead">' + T(text) + '</p>' : '') + '</div>'
    }
    function list(items) { return '<ul class="checks">' + (items || []).map(function (x) { return '<li>' + T(x) + '</li>' }).join('') + '</ul>' }
    function totalDays(plan) { return (plan || []).reduce(function (s, p) { return s + (p.type === 'visit' ? Number(p.days) || 0 : 0) }, 0) }

    var R = {}

    R.hero = function () {
      var h = S.hero
      return '<section class="hero" id="top"><div class="wrap hero__grid">' +
        '<div class="hero__copy">' +
          '<p class="eyebrow">' + T(h.kicker) + '</p>' +
          '<h1 class="hero__title">' + L(h.title).split('\n').map(function (l, i) { return '<span' + (i ? ' class="it"' : '') + '>' + esc(l) + '</span>' }).join(' ') + '</h1>' +
          '<p class="hero__text">' + T(h.text) + '</p>' +
          '<div class="hero__actions"><a class="btn btn--accent" href="#plan">' + T(h.cta) + '</a><a class="btn btn--line" href="#calculator">' + T(h.cta2) + '</a></div>' +
          '<dl class="badges">' + h.badges.map(function (b) { return '<div><dt>' + esc(b.value) + '</dt><dd>' + T(b.label) + '</dd></div>' }).join('') + '</dl>' +
        '</div>' +
        '<div class="hero__media"><div class="hero__img"><img src="' + esc(img(S.images.hero)) + '" alt="" fetchpriority="high" width="1000" height="1200"></div>' +
          '<div class="hero__sun" aria-hidden="true"></div><div class="hero__wave" aria-hidden="true"></div></div>' +
      '</div></section>'
    }

    R.steps = function () {
      var s = S.steps
      return '<section class="section section--sand"><div class="wrap">' + head2(s.title, null, true) +
        '<ol class="steps">' + s.items.map(function (x, i) {
          return '<li><span class="steps__n">' + (i + 1) + '</span><h3>' + T(x.title) + '</h3><p>' + T(x.text) + '</p></li>'
        }).join('') + '</ol></div></section>'
    }

    R.calculator = function () {
      var c = S.calculator
      var rows = S.treatments.items.map(function (t) {
        return '<li class="calc__row" data-id="' + esc(t.id) + '" data-price="' + Number(t.price) + '" data-abroad="' + esc(JSON.stringify(t.abroad || {})) + '">' +
          '<span class="calc__name">' + T(t.name) + '</span>' +
          '<span class="qty"><button type="button" data-step="-1" aria-label="−">−</button><output>0</output><button type="button" data-step="1" aria-label="+">+</button></span></li>'
      }).join('')
      var opts = c.countries.map(function (k, i) { return '<option value="' + esc(k.code) + '"' + (i === 0 ? ' selected' : '') + '>' + esc(k.flag || '') + ' ' + T(k.name) + '</option>' }).join('')
      return '<section class="section" id="calculator"><div class="wrap calc">' +
        '<div>' + head2(c.title, c.text) +
          '<label class="field"><span>' + T(c.country) + '</span><select class="calc__country">' + opts + '</select></label>' +
          '<ul class="calc__list">' + rows + '</ul></div>' +
        '<div class="calc__result" aria-live="polite">' +
          '<p class="calc__empty">' + T(c.empty) + '</p>' +
          '<div class="calc__nums" hidden>' +
            '<p><span>' + T(c.home) + '</span><s class="calc__home"></s></p>' +
            '<p><span>' + T(c.here) + '</span><b class="calc__here"></b></p>' +
            '<p class="calc__save"><span>' + T(c.save) + '</span><b class="calc__diff"></b><em class="calc__pct"></em></p>' +
          '</div>' +
          '<a class="btn btn--accent btn--block" href="#plan">' + T(S.hero.cta) + '</a>' +
          '<p class="note">' + T(c.note) + '</p>' +
        '</div></div></section>'
    }

    R.treatments = function () {
      var t = S.treatments
      return '<section class="section section--sand" id="tratamente"><div class="wrap">' + head2(t.title, t.text) +
        '<div class="treats">' + t.items.map(function (x) {
          var days = totalDays(x.plan)
          return '<article class="treat" id="t-' + esc(x.id) + '">' +
            '<div class="treat__top"><div><h3>' + T(x.name) + '</h3><p>' + T(x.desc) + '</p></div>' +
            '<p class="treat__price">' + (x.from ? '<small>' + U('from') + '</small> ' : '') + money(x.price) + '</p></div>' +
            (x.plan && x.plan.length ? '<details class="plan"><summary>' + U('plan') + (days ? ' · ' + U('total_days') + ': ' + days + ' ' + U('days') : '') + '</summary><ol class="plan__list">' +
              (function () {
                var n = 0
                return x.plan.map(function (p) {
                  if (p.type === 'gap') return '<li class="plan__gap">' + T(p.text) + '</li>'
                  n += 1
                  return '<li class="plan__visit"><b>' + U('visit') + ' ' + n + ' · ' + esc(p.days) + ' ' + U('days') + '</b><span>' + T(p.text) + '</span></li>'
                }).join('')
              })() + '</ol></details>' : '') +
          '</article>'
        }).join('') + '</div></div></section>'
    }

    R.packages = function () {
      var p = S.packages
      return '<section class="section" id="pachete"><div class="wrap">' + head2(p.title, p.text, true) +
        '<div class="packs">' + p.items.map(function (x) {
          return '<article class="pack' + (x.featured ? ' pack--featured' : '') + '">' + (x.tag ? '<span class="pack__tag">' + T(x.tag) + '</span>' : '') +
            '<h3>' + T(x.name) + '</h3>' +
            '<p class="pack__price">' + (Number(x.price) > 0 ? '<b>' + money(x.price) + '</b> <span>' + T(p.per) + '</span>' : '<b>' + T(x.free) + '</b>') + '</p>' +
            list(L(x.items)) + '<a class="btn ' + (x.featured ? 'btn--accent' : 'btn--line') + '" href="#plan">' + T(p.cta) + '</a></article>'
        }).join('') + '</div>' + (L(p.note) ? '<p class="note note--c">' + T(p.note) + '</p>' : '') + '</div></section>'
    }

    R.why = function () {
      var w = S.why
      return '<section class="section section--sea"><div class="wrap why">' +
        '<div class="why__img"><img src="' + esc(img(S.images.clinic)) + '" alt="" loading="lazy" width="1200" height="900"></div>' +
        '<div>' + head2(w.title) + '<div class="why__grid">' + w.items.map(function (x) {
          return '<div class="why__item"><h3>' + T(x.title) + '</h3><p>' + T(x.text) + '</p></div>'
        }).join('') + '</div></div></div></section>'
    }

    R.results = function () {
      var r = S.results
      var same = S.images.before === S.images.after
      return '<section class="section"><div class="wrap results">' +
        '<div>' + head2(r.title, r.text) + (L(r.caption) ? '<p class="results__cap">' + T(r.caption) + '</p>' : '') +
          '<div class="gallery">' + (S.images.gallery || []).map(function (src) {
            return '<button type="button" class="gallery__item" data-full="' + esc(img(src)) + '"><img src="' + esc(img(src)) + '" alt="" loading="lazy" width="600" height="600"></button>'
          }).join('') + '</div></div>' +
        '<div class="ba" style="--pos:50%">' +
          '<img class="ba__img' + (same ? ' ba__img--demo' : '') + '" src="' + esc(img(S.images.before)) + '" alt="' + U('before') + '" loading="lazy" width="1100" height="1100">' +
          '<div class="ba__after"><img class="ba__img" src="' + esc(img(S.images.after)) + '" alt="' + U('after') + '" loading="lazy" width="1100" height="1100"></div>' +
          '<span class="ba__tag ba__tag--l">' + U('before') + '</span><span class="ba__tag ba__tag--r">' + U('after') + '</span>' +
          '<span class="ba__handle" aria-hidden="true"></span><input class="ba__range" type="range" min="0" max="100" value="50" aria-label="' + T(r.title) + '">' +
        '</div></div></section>'
    }

    R.team = function () {
      var t = S.team
      return '<section class="section section--sand"><div class="wrap">' + head2(t.title, null, true) +
        '<div class="team">' + t.people.map(function (p) {
          return '<article class="person"><div class="person__img"><img src="' + esc(img(p.photo)) + '" alt="' + T(p.name) + '" loading="lazy" width="700" height="800"></div>' +
            '<h3>' + T(p.name) + '</h3><p class="person__role">' + T(p.role) + '</p>' + (p.langs ? '<p class="person__langs">' + esc(p.langs) + '</p>' : '') + '</article>'
        }).join('') + '</div></div></section>'
    }

    R.reviews = function () {
      var r = S.reviews
      return '<section class="section"><div class="wrap">' +
        '<div class="head head--row"><h2 class="h2">' + T(r.title) + '</h2><p class="rating"><b>' + esc(r.rating) + '</b><span class="stars" aria-hidden="true">★★★★★</span>' +
        (r.link ? '<a href="' + esc(r.link) + '" target="_blank" rel="noopener">' + esc(r.count) + ' ' + T(r.label) + '</a>' : '<span>' + esc(r.count) + ' ' + T(r.label) + '</span>') + '</p></div>' +
        '<div class="reviews">' + r.items.map(function (x) {
          return '<figure class="review"><blockquote>' + T(x.text) + '</blockquote><figcaption><span aria-hidden="true">' + esc(x.flag || '') + '</span> ' + esc(x.name) + '</figcaption></figure>'
        }).join('') + '</div></div></section>'
    }

    R.travel = function () {
      var t = S.travel
      return '<section class="section section--sea"><div class="wrap travel">' +
        '<div>' + head2(t.title, t.text) + '<div class="travel__grid">' + t.items.map(function (x) {
          return '<div class="travel__item"><h3>' + T(x.title) + '</h3><p>' + T(x.text) + '</p></div>'
        }).join('') + '</div></div>' +
        '<div class="travel__imgs"><img src="' + esc(img(S.images.travel)) + '" alt="" loading="lazy" width="800" height="1000"><img src="' + esc(img(S.images.stay)) + '" alt="" loading="lazy" width="800" height="1000"></div>' +
        '</div></section>'
    }

    R.send = function () {
      var s = S.send
      var opts = S.treatments.items.map(function (t) { return '<option>' + T(t.name) + '</option>' }).join('') + '<option>' + T(s.other) + '</option>'
      return '<section class="section section--sand" id="plan"><div class="wrap send">' +
        '<div>' + head2(s.title, s.text) +
          '<p class="send__alt">' + T(s.or) + ' ' +
            (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') +
            (S.contact.telegram ? ' · <a href="https://t.me/' + esc(S.contact.telegram) + '" target="_blank" rel="noopener">Telegram</a>' : '') +
            (S.contact.email ? ' · <a href="mailto:' + esc(S.contact.email) + '">' + esc(S.contact.email) + '</a>' : '') + '</p>' +
        '</div>' +
        '<form class="form" data-endpoint="' + esc(S.form.endpoint || '') + '" data-max="' + Number(S.form.maxMb || 10) + '" enctype="multipart/form-data" novalidate>' +
          '<label class="field"><span>' + T(s.name) + '</span><input name="name" required autocomplete="name"></label>' +
          '<label class="field"><span>' + T(s.contact) + '</span><input name="contact" required autocomplete="email"></label>' +
          '<label class="field"><span>' + T(s.interest) + '</span><select name="interest">' + opts + '</select></label>' +
          '<label class="field field--file"><span>' + T(s.files) + '</span><input name="files" type="file" accept="image/*,.pdf" multiple></label>' +
          '<label class="field"><span>' + T(s.message) + '</span><textarea name="message" rows="3"></textarea></label>' +
          '<label class="check"><input type="checkbox" name="consent" required><span>' + T(s.consent) + '</span></label>' +
          '<input type="hidden" name="language" value="' + esc(lang) + '">' +
          '<button class="btn btn--accent btn--block" type="submit">' + T(s.submit) + '</button>' +
          '<p class="form__msg" role="status" hidden></p>' +
        '</form></div></section>'
    }

    R.faq = function () {
      var f = S.faq
      return '<section class="section"><div class="wrap faq__wrap">' + head2(f.title) +
        '<div class="faq">' + f.items.map(function (x) { return '<details><summary>' + T(x.q) + '</summary><p>' + T(x.a) + '</p></details>' }).join('') + '</div></div></section>'
    }

    R.contact = function () {
      var c = S.contact, days = L(S.ui.days_names)
      var rows = S.hours.slice().sort(function (a, b) { return a.day - b.day }).map(function (h) {
        return '<tr data-day="' + h.day + '"><th>' + esc(days[h.day - 1]) + '</th><td>' + (h.open ? esc(h.open) + '–' + esc(h.close) : U('closed')) + '</td></tr>'
      }).join('')
      return '<section class="section section--sand" id="contact"><div class="wrap contact">' +
        '<div class="contact__card">' + head2(S.contactSection.title) +
          '<address><b>' + T(c.street) + '</b><span>' + T(c.city) + '</span>' + (L(c.airport) ? '<span>' + T(c.airport) + '</span>' : '') + '</address>' +
          '<table class="hours"><caption>' + U('hours') + '</caption>' + rows + '</table>' +
          '<div class="contact__btns"><a class="btn btn--accent" href="' + esc(book) + '" target="_blank" rel="noopener">' + T(S.booking.label) + '</a>' +
            '<a class="btn btn--line" href="' + esc(tel) + '">' + esc(c.phone) + '</a>' +
            (wa ? '<a class="btn btn--line" href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</div>' +
          (c.mapLink ? '<p><a class="link" href="' + esc(c.mapLink) + '" target="_blank" rel="noopener">' + U('route') + ' →</a></p>' : '') +
        '</div>' +
        '<div class="map">' + (c.mapEmbed ? '<iframe src="' + esc(c.mapEmbed) + '" title="' + T(S.contactSection.title) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>' : '') + '</div>' +
        '</div></section>'
    }

    function langHref(l) { return base + (l === main ? '' : l + '/') }

    function header() {
      var navKeys = [['calculator', 'nav_calc'], ['treatments', 'nav_treat'], ['packages', 'nav_pack'], ['send', 'nav_send'], ['contact', 'nav_contact']]
      var links = navKeys.filter(function (k) { return S.sections.indexOf(k[0]) > -1 })
      var langs = S.languages.length > 1 ? '<details class="langs"><summary aria-label="' + U('language') + '">' + lang.toUpperCase() + '</summary><ul>' + S.languages.map(function (l) {
        return '<li><a href="' + langHref(l) + '" hreflang="' + l + '" lang="' + l + '"' + (l === lang ? ' aria-current="true"' : '') + '>' + (LANG_NAMES[l] || l.toUpperCase()) + '</a></li>'
      }).join('') + '</ul></details>' : ''
      return '<header class="top" data-top><div class="wrap top__inner">' +
        '<a class="logo" href="#top"><span class="logo__mark" aria-hidden="true"></span><span><b>' + esc(S.brand.name) + '</b><small>' + T(S.brand.tagline) + '</small></span></a>' +
        '<nav class="nav" id="nav" aria-label="Menu">' + links.map(function (k) { return '<a href="#' + ids[k[0]] + '">' + U(k[1]) + '</a>' }).join('') + '</nav>' +
        langs + '<a class="btn btn--accent btn--sm top__cta" href="#plan">' + U('nav_send') + '</a>' +
        '<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>' +
        '</div></header>'
    }

    function footer() {
      var year = new Date().getFullYear()
      return '<footer class="foot"><div class="wrap foot__grid"><div><a class="logo" href="#top"><span class="logo__mark" aria-hidden="true"></span><span><b>' + esc(S.brand.name) + '</b><small>' + T(S.brand.tagline) + '</small></span></a><p>' + T(S.footer.text) + '</p></div>' +
        '<div class="foot__links"><a href="' + esc(tel) + '">' + esc(S.contact.phone) + '</a>' + (S.contact.email ? '<a href="mailto:' + esc(S.contact.email) + '">' + esc(S.contact.email) + '</a>' : '') + (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</div></div>' +
        '<div class="wrap foot__bottom">© <span data-year>' + year + '</span> ' + esc(S.brand.name) + '. ' + U('rights') + '</div></footer>' +
        '<nav class="dock"><a href="' + esc(tel) + '">' + U('call') + '</a>' + (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '<a class="dock__main" href="#plan">' + U('nav_send') + '</a></nav>' +
        '<dialog class="lightbox"><img alt=""><button type="button" class="lightbox__close" aria-label="×">×</button></dialog>'
    }

    function body() {
      return header() + '<main>' + S.sections.filter(function (k) { return R[k] }).map(function (k) { return R[k]() }).join('') + '</main>' + footer()
    }

    function head() {
      var c = S.contact
      var dn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      var url = S.url + '/' + (lang === main ? '' : lang + '/')
      var ld = {
        '@context': 'https://schema.org', '@type': 'Dentist', name: S.brand.name, url: url, description: L(S.seo.description),
        telephone: c.phone, email: c.email || undefined, priceRange: S.seo.priceRange,
        image: /^https?:/.test(S.seo.image) ? S.seo.image : S.url + '/' + S.seo.image,
        address: { '@type': 'PostalAddress', streetAddress: L(c.street), addressLocality: L(c.city), addressCountry: c.country },
        knowsLanguage: S.languages,
        openingHoursSpecification: S.hours.filter(function (h) { return h.open }).map(function (h) { return { '@type': 'OpeningHoursSpecification', dayOfWeek: dn[h.day - 1], opens: h.open, closes: h.close } }),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: L(S.treatments.title), itemListElement: S.treatments.items.map(function (t) {
          return { '@type': 'Offer', price: String(t.price), priceCurrency: 'EUR', itemOffered: { '@type': 'MedicalProcedure', name: L(t.name), description: L(t.desc) } }
        }) },
      }
      var faq = S.sections.indexOf('faq') > -1 ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: S.faq.items.map(function (x) { return { '@type': 'Question', name: L(x.q), acceptedAnswer: { '@type': 'Answer', text: L(x.a) } } }) } : null
      return { title: L(S.seo.title), description: L(S.seo.description), url: url, image: ld.image, jsonld: JSON.stringify(faq ? [ld, faq] : ld) }
    }

    return { body: body, head: head, L: L }
  }

  root.AzurRender = make
})(typeof window !== 'undefined' ? window : globalThis)
