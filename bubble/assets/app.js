/*
 * Bubble · interacțiuni: meniu, test, abonamente, galerie cu filtre, formular de programare.
 * Pagina se desenează din content.js prin render.js; aici doar o facem vie.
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
    try { var d = localStorage.getItem('bubble-draft'); if (d) S = JSON.parse(d) } catch (e) {}
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || e.data.type !== 'bubble-preview') return
      S = e.data.site; lang = e.data.lang || lang
      var y = window.scrollY; start(); window.scrollTo(0, y)
    })
    document.addEventListener('click', function (e) { var a = e.target.closest('a[href]'); if (a && !/^#/.test(a.getAttribute('href'))) e.preventDefault() }, true)
  }

  var $ = function (s, r) { return (r || document).querySelector(s) }
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)) }
  var page

  function start() {
    if (S.languages.indexOf(lang) < 0) lang = S.languages[0]
    html.lang = lang
    html.style.setProperty('--accent', S.accent)
    html.style.setProperty('--accent2', S.accent2 || S.accent)
    page = window.BubbleRender(S, lang, base)
    app.innerHTML = page.body()
    var h = page.head()
    document.title = h.title
    var md = $('meta[name="description"]'); if (md) md.setAttribute('content', h.description)
    wire()
  }
  function L(v) { return page.L(v) }

  var docWired = false
  function wire() {
    html.classList.add('ready')

    /* Meniu pe telefon și bara de sus */
    var burger = $('.burger')
    if (burger) burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') !== 'true'
      burger.setAttribute('aria-expanded', String(open)); html.classList.toggle('nav-open', open)
    })
    $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { burger && burger.setAttribute('aria-expanded', 'false'); html.classList.remove('nav-open') }) })
    var tp = $('[data-top]'); if (tp) tp.classList.toggle('is-stuck', window.scrollY > 16)
    if (!docWired) {
      docWired = true
      window.addEventListener('scroll', function () { var t = $('[data-top]'); if (t) t.classList.toggle('is-stuck', window.scrollY > 16) }, { passive: true })
      document.addEventListener('click', function (e) { var l = $('.langs'); if (l && !l.contains(e.target)) l.open = false })
    }

    /* Testul: fiecare răspuns votează un rezultat; întrebările pot avea pondere */
    var quiz = $('[data-quiz]')
    if (quiz) {
      var qs = $$('.quiz__q', quiz), res = $$('.quiz__res', quiz), answers = []
      var show = function (el) {
        $$('.quiz__start, .quiz__q, .quiz__res', quiz).forEach(function (x) { x.hidden = x !== el })
        var f = el.querySelector('button, a'); if (f && answers.length) f.focus({ preventScroll: true })
      }
      var finish = function () {
        var score = {}
        answers.forEach(function (a) { score[a.to] = (score[a.to] || 0) + a.w })
        var best = res[0], bs = -1
        res.forEach(function (r) { var s = score[r.getAttribute('data-res')] || 0; if (s > bs) { bs = s; best = r } })
        if (best) show(best)
      }
      $('[data-quiz-start]', quiz).addEventListener('click', function () { answers = []; if (qs[0]) show(qs[0]) })
      qs.forEach(function (q, i) {
        var w = +q.getAttribute('data-weight') || 1
        $$('.opt', q).forEach(function (o) {
          o.addEventListener('click', function () {
            answers[i] = { to: o.getAttribute('data-to'), w: w }; answers.length = i + 1
            if (qs[i + 1]) show(qs[i + 1]); else finish()
          })
        })
        var back = $('[data-quiz-back]', q); if (back) back.addEventListener('click', function () { show(qs[i - 1]) })
      })
      $$('[data-quiz-restart]', quiz).forEach(function (b) { b.addEventListener('click', function () { answers = []; if (qs[0]) show(qs[0]) }) })
      $$('[data-quiz-book]', quiz).forEach(function (a) {
        a.addEventListener('click', function () {
          var form = $('.form'); if (!form) return
          var msg = form.querySelector('textarea'); if (msg && !msg.value) msg.value = a.getAttribute('data-quiz-book')
        })
      })
    }

    /* Abonamente: lunar sau anual */
    var plans = $('.plans')
    $$('.toggle button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.toggle button').forEach(function (x) { x.classList.toggle('is-on', x === b) })
        if (plans) plans.setAttribute('data-period', b.getAttribute('data-period'))
      })
    })

    /* Galerie: filtre pe categorie și comparație înainte/după */
    $$('.chip').forEach(function (c) {
      c.addEventListener('click', function () {
        var k = c.getAttribute('data-cat')
        $$('.chip').forEach(function (x) { x.classList.toggle('is-on', x === c) })
        $$('.case').forEach(function (cs) { cs.hidden = !!k && cs.getAttribute('data-cat') !== k })
      })
    })
    $$('.ba').forEach(function (ba) { var r = $('.ba__range', ba); r.addEventListener('input', function () { ba.style.setProperty('--pos', r.value + '%') }) })

    /* Programare: trimite la adresa din content.js (form.endpoint) */
    var form = $('.form')
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault()
      var msg = $('.form__msg', form), btn = $('button[type=submit]', form), s = S.book
      var say = function (t, ok) { msg.textContent = t; msg.hidden = false; msg.className = 'form__msg ' + (ok ? 'is-ok' : 'is-err') }
      if (!form.checkValidity()) { form.reportValidity(); return }
      var endpoint = form.getAttribute('data-endpoint')
      if (!endpoint) { say(L(s.demo), true); return }
      btn.disabled = true; btn.textContent = L(s.sending)
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say(L(s.ok), true) })
        .catch(function () { say(L(s.error), false) })
        .then(function () { btn.disabled = false; btn.textContent = L(s.submit) })
    })

    /* Program: ziua de azi evidențiată, anul în subsol */
    var day = new Date().getDay() || 7
    $$('.hours tr[data-day="' + day + '"]').forEach(function (tr) { tr.classList.add('is-today') })
    $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear() })

    /* Apariție la scroll */
    if (!preview && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }) }, { rootMargin: '0px 0px -8% 0px' })
      $$('.h2, .svc, .tl__i, .plan, .case, .person, .review, .faq details').forEach(function (el, i) {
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
