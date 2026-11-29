/*
 * Bubble · randarea paginii din content.js
 * Același cod rulează în browser, în build.mjs (HTML static pentru Google) și în previzualizarea din panou.
 * Textele se schimbă din panoul de administrare (/admin/) sau din content.js, nu aici.
 */
(function (root) {
  'use strict'

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c] }) }
  var LANG_NAMES = { ro: 'Română', en: 'English', it: 'Italiano', ru: 'Русский', uk: 'Українська' }

  /* Iconițe desenate de mână, 24×24 */
  var ICONS = {
    tooth: '<path d="M7 3c-2.5 0-4 2-4 4.5 0 3 1.2 4.6 1.8 7.6.4 2.2.8 5.9 2.5 5.9 1.8 0 1.7-4.6 3.7-4.6s1.9 4.6 3.7 4.6c1.7 0 2.1-3.7 2.5-5.9.6-3 1.8-4.6 1.8-7.6C21 5 19.5 3 17 3c-2 0-2.8 1.2-5 1.2S9 3 7 3Z"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>',
    brush: '<path d="M2.5 16.5h9"/><rect x="11.5" y="13" width="10" height="5.5" rx="2.2"/><path d="M13.8 13V8.5M16.5 13V7.5M19.2 13V8.5"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.2 14.2c1 1.4 2.3 2 3.8 2s2.8-.6 3.8-2"/><path d="M9 9.5h.01M15 9.5h.01"/>',
    braces: '<path d="M3.5 8.5c2.6 7 14.4 7 17 0"/><rect x="5.8" y="10.6" width="3.2" height="3.2" rx=".7"/><rect x="10.4" y="12.2" width="3.2" height="3.2" rx=".7"/><rect x="15" y="10.6" width="3.2" height="3.2" rx=".7"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5Z"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    baby: '<circle cx="12" cy="13" r="7"/><path d="M12 6c0-1.7 1-3 2.5-3"/><path d="M9.5 12h.01M14.5 12h.01"/><path d="M10 15.5c1.2.8 2.8.8 4 0"/>',
    check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
  }
  function icon(k, cls) { return '<svg class="' + (cls || 'ico') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[k] || ICONS.tooth) + '</svg>' }

  /* Mascota: un dințișor zâmbitor, original */
  var MASCOT = '<svg class="mascot" viewBox="0 0 120 130" aria-hidden="true"><path d="M33 10C17 10 8 22 8 38c0 18 7 27 10 45 2.5 14 5 37 15 37 11 0 10-28 27-28s16 28 27 28c10 0 12.5-23 15-37 3-18 10-27 10-45 0-16-9-28-25-28-12 0-17 7-27 7S45 10 33 10Z" fill="#fff" stroke="#1F2147" stroke-width="5" stroke-linejoin="round"/><circle cx="44" cy="50" r="6" fill="#1F2147"/><circle cx="76" cy="50" r="6" fill="#1F2147"/><circle cx="46" cy="48" r="2" fill="#fff"/><circle cx="78" cy="48" r="2" fill="#fff"/><path d="M46 66c8 9 20 9 28 0" fill="none" stroke="#1F2147" stroke-width="5" stroke-linecap="round"/><circle cx="34" cy="64" r="6" fill="#FF8FB1" opacity=".7"/><circle cx="86" cy="64" r="6" fill="#FF8FB1" opacity=".7"/></svg>'

  function make(S, lang, base) {
    var main = S.languages[0]
    function L(v) {
      if (v == null) return ''
      if (typeof v === 'object' && !Array.isArray(v)) {
        if (v[lang] != null && v[lang] !== '' && !(Array.isArray(v[lang]) && !v[lang].length)) return v[lang]
        return v[main] != null ? v[main] : ''
      }
      return v
    }
    function T(v) { return esc(L(v)) }
    function U(k) { return T(S.ui[k]) }
    function img(p) { return /^(https?:|data:)?\/\//.test(p) || /^data:/.test(p) || !p ? p : base + p }
    function money(n) { return esc(Number(n).toLocaleString(lang === 'en' ? 'en-GB' : lang, { maximumFractionDigits: 0 })) + ' ' + esc(S.currency) }
    var book = S.booking.url
    var wa = S.contact.whatsapp ? 'https://wa.me/' + S.contact.whatsapp : ''
    var tel = 'tel:' + String(S.contact.phone).replace(/[^\d+]/g, '')
    var on = function (k) { return S.sections.indexOf(k) > -1 }
    var bookHref = on('book') ? '#programare' : book

    function head2(title, text, center) {
      return '<div class="head' + (center ? ' head--c' : '') + '"><h2 class="h2">' + T(title) + '</h2>' + (text && L(text) ? '<p class="lead">' + T(text) + '</p>' : '') + '</div>'
    }
    function list(items) { return '<ul class="checks">' + (items || []).map(function (x) { return '<li>' + icon('check', 'checks__i') + '<span>' + esc(x) + '</span></li>' }).join('') + '</ul>' }

    var R = {}

    R.hero = function () {
      var h = S.hero
      return '<section class="hero" id="top"><div class="wrap hero__grid">' +
        '<div class="hero__copy">' +
          '<p class="pill">' + icon('sparkle', 'pill__i') + T(h.kicker) + '</p>' +
          '<h1 class="hero__title">' + L(h.title).split('\n').map(function (l, i) { return (i ? '<span class="hl"><em>' + esc(l) + '</em></span>' : '<span>' + esc(l) + '</span>') }).join(' ') + '</h1>' +
          '<p class="hero__text">' + T(h.text) + '</p>' +
          '<div class="hero__actions"><a class="btn btn--accent" href="' + esc(bookHref) + '">' + T(h.cta) + '</a>' +
            (on('quiz') ? '<a class="btn btn--ghost" href="#test">' + T(h.cta2) + ' →</a>' : '') + '</div>' +
          '<dl class="badges">' + (h.badges || []).map(function (b, i) { return '<div class="badge badge--' + (i % 4) + '"><dt>' + esc(b.value) + '</dt><dd>' + T(b.label) + '</dd></div>' }).join('') + '</dl>' +
        '</div>' +
        '<div class="hero__media">' +
          '<span class="blob blob--a" aria-hidden="true"></span><span class="blob blob--b" aria-hidden="true"></span>' +
          '<div class="hero__img"><img src="' + esc(img(S.images.hero)) + '" alt="" fetchpriority="high" width="1000" height="1100"></div>' +
          MASCOT +
          '<span class="dot dot--1" aria-hidden="true"></span><span class="dot dot--2" aria-hidden="true"></span><span class="dot dot--3" aria-hidden="true"></span>' +
        '</div>' +
      '</div></section>'
    }

    R.quiz = function () {
      var q = S.quiz
      var qs = q.questions || []
      return '<section class="section section--violet" id="test"><div class="wrap quiz">' +
        '<div class="quiz__intro">' + head2(q.title) +
          '<div class="quiz__img"><img src="' + esc(img(S.images.quiz)) + '" alt="" loading="lazy" width="900" height="900"></div></div>' +
        '<div class="quiz__card" data-quiz>' +
          '<div class="quiz__start"><span class="quiz__big">' + icon('star') + '</span><p>' + T(q.text) + '</p><button type="button" class="btn btn--accent" data-quiz-start>' + T(q.start) + '</button></div>' +
          qs.map(function (x, i) {
            return '<div class="quiz__q" role="group" aria-labelledby="q' + i + '" data-q="' + i + '" data-weight="' + (Number(x.weight) || 1) + '" hidden>' +
              '<p class="quiz__step">' + T(q.step) + ' ' + (i + 1) + ' ' + T(q.of) + ' ' + qs.length + '</p>' +
              '<div class="quiz__bar"><span style="width:' + Math.round((i + 1) / qs.length * 100) + '%"></span></div>' +
              '<h3 class="quiz__qt" id="q' + i + '">' + T(x.q) + '</h3>' +
              '<div class="quiz__opts">' + (x.options || []).map(function (o) { return '<button type="button" class="opt" data-to="' + esc(o.to) + '">' + T(o.text) + '</button>' }).join('') + '</div>' +
              (i ? '<button type="button" class="link quiz__back" data-quiz-back>← ' + T(q.back) + '</button>' : '') +
            '</div>'
          }).join('') +
          (q.results || []).map(function (r) {
            return '<div class="quiz__res" data-res="' + esc(r.id) + '" hidden><p class="quiz__step">' + T(q.result_kicker) + '</p><h3>' + T(r.title) + '</h3><p>' + T(r.text) + '</p>' +
              '<div class="quiz__acts"><a class="btn btn--accent" href="' + esc(bookHref) + '" data-quiz-book="' + esc(L(r.title)) + '">' + T(S.hero.cta) + '</a><button type="button" class="link" data-quiz-restart>' + T(q.restart) + '</button></div></div>'
          }).join('') +
          '<p class="quiz__note">' + T(q.note) + '</p>' +
        '</div></div></section>'
    }

    R.services = function () {
      var s = S.services
      return '<section class="section" id="servicii"><div class="wrap">' + head2(s.title, s.text, true) +
        '<div class="svcs">' + s.items.map(function (x, i) {
          return '<article class="svc svc--' + (i % 4) + '"><span class="svc__ico">' + icon(x.icon) + '</span>' +
            (L(x.age) ? '<span class="svc__age">' + T(x.age) + '</span>' : '') +
            '<h3>' + T(x.name) + '</h3><p>' + T(x.desc) + '</p>' +
            '<p class="svc__price">' + (x.from ? '<small>' + U('from') + '</small> ' : '') + money(x.price) + '</p></article>'
        }).join('') + '</div></div></section>'
    }

    R.visit = function () {
      var v = S.visit
      return '<section class="section section--sun" id="prima-vizita"><div class="wrap visit">' +
        '<div>' + head2(v.title, v.text) +
          '<ol class="tl">' + v.steps.map(function (x, i) { return '<li class="tl__i"><span class="tl__n">' + (i + 1) + '</span><div><h3>' + T(x.title) + '</h3><p>' + T(x.text) + '</p></div></li>' }).join('') + '</ol></div>' +
        '<aside class="visit__side">' +
          '<div class="visit__img"><img src="' + esc(img(S.images.visit)) + '" alt="" loading="lazy" width="1000" height="1200"></div>' +
          '<div class="card card--bring"><h3>' + T(v.bring_title) + '</h3>' + list(L(v.bring)) + '</div>' +
          (L(v.tip) ? '<div class="card card--tip"><h3>' + icon('heart', 'card__i') + T(v.tip_title) + '</h3><p>' + T(v.tip) + '</p></div>' : '') +
        '</aside></div></section>'
    }

    R.plans = function () {
      var p = S.plans
      return '<section class="section" id="abonamente"><div class="wrap">' + head2(p.title, p.text, true) +
        '<div class="toggle" role="group"><button type="button" class="is-on" data-period="m">' + T(p.monthly) + '</button><button type="button" data-period="y">' + T(p.yearly) + (L(p.save) ? ' <em>' + T(p.save) + '</em>' : '') + '</button></div>' +
        '<div class="plans" data-period="m">' + p.items.map(function (x) {
          return '<article class="plan' + (x.featured ? ' plan--featured' : '') + '">' + (L(x.tag) ? '<span class="plan__tag">' + T(x.tag) + '</span>' : '') +
            '<h3>' + T(x.name) + '</h3><p class="plan__desc">' + T(x.desc) + '</p>' +
            '<p class="plan__price"><span class="m"><b>' + money(x.monthly) + '</b> ' + T(p.per_month) + '</span><span class="y"><b>' + money(x.yearly) + '</b> ' + T(p.per_year) + '</span></p>' +
            list(L(x.items)) + '<a class="btn ' + (x.featured ? 'btn--accent' : 'btn--line') + ' btn--block" href="' + esc(bookHref) + '">' + T(p.cta) + '</a></article>'
        }).join('') + '</div>' + (L(p.note) ? '<p class="note note--c">' + T(p.note) + '</p>' : '') + '</div></section>'
    }

    R.gallery = function () {
      var g = S.gallery
      var cats = []
      ;(g.cases || []).forEach(function (c) { var k = L(c.cat); if (k && cats.indexOf(k) < 0) cats.push(k) })
      return '<section class="section section--mint" id="rezultate"><div class="wrap">' + head2(g.title, g.text, true) +
        (cats.length > 1 ? '<div class="chips" role="group"><button type="button" class="chip is-on" data-cat="">' + U('all') + '</button>' + cats.map(function (c) { return '<button type="button" class="chip" data-cat="' + esc(c) + '">' + esc(c) + '</button>' }).join('') + '</div>' : '') +
        '<div class="cases">' + (g.cases || []).map(function (c) {
          var same = c.before === c.after
          return '<article class="case" data-cat="' + esc(L(c.cat)) + '">' +
            '<div class="ba" style="--pos:50%">' +
              '<img class="ba__img' + (same ? ' ba__img--demo' : '') + '" src="' + esc(img(c.before)) + '" alt="' + U('before') + '" loading="lazy" width="900" height="900">' +
              '<div class="ba__after"><img class="ba__img" src="' + esc(img(c.after)) + '" alt="' + U('after') + '" loading="lazy" width="900" height="900"></div>' +
              '<span class="ba__tag ba__tag--l">' + U('before') + '</span><span class="ba__tag ba__tag--r">' + U('after') + '</span>' +
              '<span class="ba__handle" aria-hidden="true"></span><input class="ba__range" type="range" min="0" max="100" value="50" aria-label="' + T(c.title) + '">' +
            '</div>' +
            '<div class="case__b"><span class="case__cat">' + T(c.cat) + '</span><h3>' + T(c.title) + '</h3><p>' + T(c.text) + '</p></div></article>'
        }).join('') + '</div></div></section>'
    }

    R.team = function () {
      var t = S.team
      return '<section class="section"><div class="wrap">' + head2(t.title, null, true) +
        '<div class="team">' + t.people.map(function (p, i) {
          return '<article class="person person--' + (i % 4) + '"><div class="person__img"><img src="' + esc(img(p.photo)) + '" alt="' + T(p.name) + '" loading="lazy" width="700" height="800"></div>' +
            '<h3>' + T(p.name) + '</h3><p class="person__role">' + T(p.role) + '</p>' + (L(p.fact) ? '<p class="person__fact">' + icon('star', 'person__i') + T(p.fact) + '</p>' : '') + '</article>'
        }).join('') + '</div></div></section>'
    }

    R.reviews = function () {
      var r = S.reviews
      return '<section class="section section--pink"><div class="wrap">' +
        '<div class="head head--row"><h2 class="h2">' + T(r.title) + '</h2><p class="rating"><b>' + esc(r.rating) + '</b><span class="stars" aria-hidden="true">★★★★★</span>' +
        (r.link ? '<a href="' + esc(r.link) + '" target="_blank" rel="noopener">' + esc(r.count) + ' ' + T(r.label) + '</a>' : '<span>' + esc(r.count) + ' ' + T(r.label) + '</span>') + '</p></div>' +
        '<div class="reviews">' + r.items.map(function (x) {
          return '<figure class="review"><blockquote>' + T(x.text) + '</blockquote><figcaption>' + T(x.name) + '</figcaption></figure>'
        }).join('') + '</div></div></section>'
    }

    R.faq = function () {
      var f = S.faq
      return '<section class="section"><div class="wrap faq__wrap">' + head2(f.title) +
        '<div class="faq">' + f.items.map(function (x) { return '<details><summary>' + T(x.q) + '</summary><p>' + T(x.a) + '</p></details>' }).join('') + '</div></div></section>'
    }

    R.book = function () {
      var s = S.book
      var opts = S.services.items.map(function (t) { return '<option>' + T(t.name) + '</option>' }).join('') + '<option>' + T(s.other) + '</option>'
      return '<section class="section section--violet" id="programare"><div class="wrap bookw">' +
        '<div class="bookw__copy">' + head2(s.title, s.text) +
          '<p class="bookw__alt">' + T(s.or) + ' ' +
            (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a> · ' : '') +
            '<a href="' + esc(tel) + '">' + esc(S.contact.phone) + '</a>' +
            (book ? ' · <a href="' + esc(book) + '" target="_blank" rel="noopener">' + T(S.booking.label) + '</a>' : '') + '</p>' + MASCOT +
        '</div>' +
        '<form class="form" data-endpoint="' + esc(S.form.endpoint || '') + '" novalidate>' +
          '<div class="form__row"><label class="field"><span>' + T(s.child) + '</span><input name="child" required></label>' +
          '<label class="field field--s"><span>' + T(s.age) + '</span><input name="age" inputmode="numeric" maxlength="3"></label></div>' +
          '<div class="form__row"><label class="field"><span>' + T(s.parent) + '</span><input name="parent" required autocomplete="name"></label>' +
          '<label class="field"><span>' + T(s.phone) + '</span><input name="phone" type="tel" required autocomplete="tel"></label></div>' +
          '<label class="field"><span>' + T(s.service) + '</span><select name="service">' + opts + '</select></label>' +
          '<label class="field"><span>' + T(s.message) + '</span><textarea name="message" rows="3"></textarea></label>' +
          '<label class="check"><input type="checkbox" name="consent" required><span>' + T(s.consent) + '</span></label>' +
          '<input type="hidden" name="language" value="' + esc(lang) + '">' +
          '<button class="btn btn--accent btn--block" type="submit">' + T(s.submit) + '</button>' +
          '<p class="form__msg" role="status" hidden></p>' +
        '</form></div></section>'
    }

    R.contact = function () {
      var c = S.contact, days = L(S.ui.days_names)
      var rows = S.hours.slice().sort(function (a, b) { return a.day - b.day }).map(function (h) {
        return '<tr data-day="' + h.day + '"><th>' + esc(days[h.day - 1]) + '</th><td>' + (h.open ? esc(h.open) + '–' + esc(h.close) : U('closed')) + '</td></tr>'
      }).join('')
      return '<section class="section" id="contact"><div class="wrap contact">' +
        '<div class="contact__card">' + head2(S.contactSection.title) +
          '<address><b>' + T(c.street) + '</b><span>' + T(c.city) + '</span>' + (L(c.parking) ? '<span>' + T(c.parking) + '</span>' : '') + '</address>' +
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
      var navKeys = [['quiz', 'nav_quiz', 'test'], ['services', 'nav_services', 'servicii'], ['visit', 'nav_visit', 'prima-vizita'], ['plans', 'nav_plans', 'abonamente']]
      var links = navKeys.filter(function (k) { return on(k[0]) })
      var langs = S.languages.length > 1 ? '<details class="langs"><summary aria-label="' + U('language') + '">' + lang.toUpperCase() + '</summary><ul>' + S.languages.map(function (l) {
        return '<li><a href="' + langHref(l) + '" hreflang="' + l + '" lang="' + l + '"' + (l === lang ? ' aria-current="true"' : '') + '>' + (LANG_NAMES[l] || l.toUpperCase()) + '</a></li>'
      }).join('') + '</ul></details>' : ''
      return '<header class="top" data-top><div class="wrap top__inner">' +
        '<a class="logo" href="#top"><span class="logo__mark" aria-hidden="true">' + icon('tooth') + '</span><span><b>' + esc(S.brand.name) + '</b><small>' + T(S.brand.tagline) + '</small></span></a>' +
        '<nav class="nav" id="nav" aria-label="Menu">' + links.map(function (k) { return '<a href="#' + k[2] + '">' + U(k[1]) + '</a>' }).join('') + '</nav>' +
        langs + '<a class="btn btn--accent btn--sm top__cta" href="' + esc(bookHref) + '">' + U('nav_book') + '</a>' +
        '<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu"><span></span><span></span></button>' +
        '</div></header>'
    }

    function footer() {
      var year = new Date().getFullYear()
      return '<footer class="foot"><div class="wrap foot__grid"><div><a class="logo" href="#top"><span class="logo__mark" aria-hidden="true">' + icon('tooth') + '</span><span><b>' + esc(S.brand.name) + '</b><small>' + T(S.brand.tagline) + '</small></span></a><p>' + T(S.footer.text) + '</p></div>' +
        '<div class="foot__links"><a href="' + esc(tel) + '">' + esc(S.contact.phone) + '</a>' + (S.contact.email ? '<a href="mailto:' + esc(S.contact.email) + '">' + esc(S.contact.email) + '</a>' : '') + (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + (S.contact.telegram ? '<a href="https://t.me/' + esc(S.contact.telegram) + '" target="_blank" rel="noopener">Telegram</a>' : '') + '</div></div>' +
        '<div class="wrap foot__bottom">© <span data-year>' + year + '</span> ' + esc(S.brand.name) + '. ' + U('rights') + '</div></footer>' +
        '<nav class="dock"><a href="' + esc(tel) + '">' + U('call') + '</a>' + (wa ? '<a href="' + esc(wa) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '<a class="dock__main" href="' + esc(bookHref) + '">' + U('nav_book') + '</a></nav>'
    }

    function body() {
      return header() + '<main>' + S.sections.filter(function (k) { return R[k] }).map(function (k) { return R[k]() }).join('') + '</main>' + footer()
    }

    function head() {
      var c = S.contact
      var dn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
      var url = S.url + '/' + (lang === main ? '' : lang + '/')
      var cur = { lei: 'MDL', '€': 'EUR', 'eur': 'EUR', 'ron': 'RON', '$': 'USD' }[String(S.currency).toLowerCase()] || String(S.currency).toUpperCase()
      var ld = {
        '@context': 'https://schema.org', '@type': 'Dentist', name: S.brand.name, url: url, description: L(S.seo.description),
        telephone: c.phone, email: c.email || undefined, priceRange: S.seo.priceRange,
        image: /^https?:/.test(S.seo.image) ? S.seo.image : S.url + '/' + S.seo.image,
        medicalSpecialty: 'Pediatric',
        address: { '@type': 'PostalAddress', streetAddress: L(c.street), addressLocality: L(c.city), addressCountry: c.country },
        knowsLanguage: S.languages,
        openingHoursSpecification: S.hours.filter(function (h) { return h.open }).map(function (h) { return { '@type': 'OpeningHoursSpecification', dayOfWeek: dn[h.day - 1], opens: h.open, closes: h.close } }),
        hasOfferCatalog: { '@type': 'OfferCatalog', name: L(S.services.title), itemListElement: S.services.items.map(function (t) {
          return { '@type': 'Offer', price: String(t.price), priceCurrency: cur, itemOffered: { '@type': 'MedicalProcedure', name: L(t.name), description: L(t.desc) } }
        }) },
      }
      var faq = on('faq') ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: S.faq.items.map(function (x) { return { '@type': 'Question', name: L(x.q), acceptedAnswer: { '@type': 'Answer', text: L(x.a) } } }) } : null
      return { title: L(S.seo.title), description: L(S.seo.description), url: url, image: ld.image, jsonld: JSON.stringify(faq ? [ld, faq] : ld) }
    }

    return { body: body, head: head, L: L }
  }

  root.BubbleRender = make
})(typeof window !== 'undefined' ? window : globalThis)
