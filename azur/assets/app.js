/*
 * Azur · interacțiunile din pagină
 * Construiește pagina din content.js, apoi pornește meniul, calculatorul, sliderul, galeria și formularul.
 * În previzualizarea din panou (?preview=1) primește conținutul nesalvat prin postMessage.
 */
(function () {
  'use strict'
  var html = document.documentElement
  var app = document.getElementById('app')
  var params = new URLSearchParams(location.search)
  var preview = params.has('preview')
  var base = html.getAttribute('data-base') || ''
  var S = window.SITE
  var lang = params.get('lang') || html.lang || (S && S.languages[0])
  if (!app || !S) return

  if (preview) {
    try { var d = localStorage.getItem('azur-draft'); if (d) S = JSON.parse(d) } catch (e) {}
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'azur-preview') return
      S = e.data.site; lang = e.data.lang || lang
      var y = window.scrollY; start(); window.scrollTo(0, y)
    })
    document.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (a && !/^#/.test(a.getAttribute('href'))) e.preventDefault() }, true)
  }

  var $ = function (s, r) { return (r || document).querySelector(s) }
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) }
  function L(v) { return v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] || v[S.languages[0]] || '') : (v || '') }

  function start() {
    if (S.languages.indexOf(lang) < 0) lang = S.languages[0]
    html.lang = lang
    html.style.setProperty('--accent', S.accent)
    html.style.setProperty('--accent2', S.accent2 || S.accent)
    var page = window.AzurRender(S, lang, base)
    app.innerHTML = page.body()
    var h = page.head()
    document.title = h.title
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', h.description)
    wire()
  }

  function wire() {
    html.classList.add('ready')

    /* Meniu pe telefon și bara de sus */
    var burger = $('.burger')
    if (burger) burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true'
      burger.setAttribute('aria-expanded', String(open)); html.classList.toggle('nav-open', open)
    })
    $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { burger && burger.setAttribute('aria-expanded', 'false'); html.classList.remove('nav-open') }) })
    var top = $('[data-top]')
    function onScroll() { if (top) top.classList.toggle('is-stuck', window.scrollY > 16) }
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll()
    var langs = $('.langs')
    if (langs) document.addEventListener('click', function (e) { if (!langs.contains(e.target)) langs.open = false })

    /* Calculatorul de economii */
    var calc = $('.calc')
    if (calc) {
      var sel = $('.calc__country', calc)
      var fmt = function (n) { return Math.round(n).toLocaleString(lang === 'en' ? 'en-GB' : lang) + ' ' + S.currency }
      var update = function () {
        var home = 0, here = 0, any = false
        $$('.calc__row', calc).forEach(function (row) {
          var q = +$('output', row).value || 0
          if (!q) return
          any = true
          var ab = JSON.parse(row.getAttribute('data-abroad') || '{}')
          here += q * +row.getAttribute('data-price')
          home += q * (+ab[sel.value] || +row.getAttribute('data-price'))
        })
        $('.calc__empty', calc).hidden = any
        $('.calc__nums', calc).hidden = !any
        if (!any) return
        $('.calc__home', calc).textContent = fmt(home)
        $('.calc__here', calc).textContent = fmt(here)
        $('.calc__diff', calc).textContent = fmt(Math.max(home - here, 0))
        $('.calc__pct', calc).textContent = home > here ? '−' + Math.round((home - here) / home * 100) + '%' : ''
      }
      $$('.calc__row', calc).forEach(function (row, i) {
        var out = $('output', row)
        if (i === 0) out.value = 1
        $$('button', row).forEach(function (b) {
          b.addEventListener('click', function () {
            out.value = Math.min(Math.max((+out.value || 0) + +b.getAttribute('data-step'), 0), 28)
            row.classList.toggle('is-on', +out.value > 0); update()
          })
        })
        row.classList.toggle('is-on', +out.value > 0)
      })
      sel.addEventListener('change', update)
      update()
    }

    /* Înainte și după */
    $$('.ba').forEach(function (ba) { var r = $('.ba__range', ba); r.addEventListener('input', function () { ba.style.setProperty('--pos', r.value + '%') }) })

    /* Galeria se deschide mare */
    var box = $('.lightbox')
    if (box && box.showModal) {
      $$('.gallery__item').forEach(function (b) {
        b.addEventListener('click', function () { $('img', box).src = b.getAttribute('data-full').replace(/w=\d+/, 'w=1600'); box.showModal() })
      })
      box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('.lightbox__close')) box.close() })
    }

    /* Formularul „Primește planul”: trimite la adresa din content.js (form.endpoint) */
    var form = $('.form')
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault()
      var msg = $('.form__msg', form), btn = $('button[type=submit]', form), s = S.send
      var show = function (t, ok) { msg.textContent = t; msg.hidden = false; msg.className = 'form__msg ' + (ok ? 'is-ok' : 'is-err') }
      if (!form.checkValidity()) { form.reportValidity(); return }
      var files = $('input[type=file]', form).files, size = 0
      for (var i = 0; i < files.length; i++) size += files[i].size
      var max = +form.getAttribute('data-max') || 10
      if (size > max * 1024 * 1024) { show(L(s.toobig) + ' ' + max + ' MB.', false); return }
      var endpoint = form.getAttribute('data-endpoint')
      if (!endpoint) { show(L(s.demo), true); return }
      btn.disabled = true; btn.textContent = L(s.sending)
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); show(L(s.ok), true) })
        .catch(function () { show(L(s.error), false) })
        .then(function () { btn.disabled = false; btn.textContent = L(s.submit) })
    })

    /* Program: ziua de azi evidențiată, anul în subsol */
    var day = new Date().getDay() || 7
    $$('.hours tr[data-day="' + day + '"]').forEach(function (tr) { tr.classList.add('is-today') })
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear() })

    /* Apariție la scroll */
    if (!preview && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { rootMargin: '0px 0px -8% 0px' })
      $$('.h2, .steps li, .treat, .pack, .why__item, .person, .review, .travel__item, .faq details').forEach(function (el, i) {
        el.classList.add('rv'); el.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(el)
      })
    }

    if (location.hash.length > 1 && !preview) {
      var t = document.getElementById(decodeURIComponent(location.hash.slice(1)))
      if (t) requestAnimationFrame(function () { t.scrollIntoView() })
    }
  }

  start()
})()
