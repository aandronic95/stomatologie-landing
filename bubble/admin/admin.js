/*
 * Panoul de administrare (comun temelor)
 * Editează content.js din browser, arată previzualizarea și publică pe GitHub (un singur commit cu textele și pozele noi).
 * Fără token, panoul merge în mod demo: modificările rămân în acest browser.
 */
(function () {
  'use strict'

  var SCH = window.THEME_SCHEMA
  var UIL = ['ro', 'en', 'it', 'ru', 'uk']
  var T = {
    panel: ['Panou', 'Panel', 'Pannello', 'Панель', 'Панель'],
    contentLang: ['Limba textelor', 'Text language', 'Lingua dei testi', 'Язык текстов', 'Мова текстів'],
    uiLang: ['Limba panoului', 'Panel language', 'Lingua del pannello', 'Язык панели', 'Мова панелі'],
    preview: ['Previzualizare', 'Preview', 'Anteprima', 'Просмотр', 'Перегляд'],
    publish: ['Publică', 'Publish', 'Pubblica', 'Опубликовать', 'Опублікувати'],
    publishing: ['Se publică…', 'Publishing…', 'Pubblicazione…', 'Публикация…', 'Публікація…'],
    published: ['Publicat. Site-ul se actualizează în 1–2 minute.', 'Published. The site updates in 1–2 minutes.', 'Pubblicato. Il sito si aggiorna in 1–2 minuti.', 'Опубликовано. Сайт обновится через 1–2 минуты.', 'Опубліковано. Сайт оновиться за 1–2 хвилини.'],
    settings: ['Conectare GitHub', 'GitHub connection', 'Connessione GitHub', 'Подключение GitHub', 'Підключення GitHub'],
    export: ['Descarcă o copie (JSON)', 'Download a copy (JSON)', 'Scarica una copia (JSON)', 'Скачать копию (JSON)', 'Завантажити копію (JSON)'],
    import: ['Încarcă o copie (JSON)', 'Load a copy (JSON)', 'Carica una copia (JSON)', 'Загрузить копию (JSON)', 'Завантажити копію з файлу (JSON)'],
    reset: ['Renunță la modificări', 'Discard changes', 'Annulla le modifiche', 'Отменить изменения', 'Скасувати зміни'],
    openSite: ['Deschide site-ul', 'Open the site', 'Apri il sito', 'Открыть сайт', 'Відкрити сайт'],
    desktop: ['Calculator', 'Desktop', 'Desktop', 'Компьютер', 'Комп’ютер'],
    mobile: ['Telefon', 'Phone', 'Telefono', 'Телефон', 'Телефон'],
    saved: ['Totul e publicat', 'Everything is published', 'Tutto pubblicato', 'Всё опубликовано', 'Усе опубліковано'],
    dirty: ['Modificări nepublicate', 'Unpublished changes', 'Modifiche non pubblicate', 'Неопубликованные изменения', 'Неопубліковані зміни'],
    demo: ['Mod demo: modificările rămân doar în acest browser. Conectează GitHub din meniul ⋯ ca să le publici pe site.', 'Demo mode: changes stay in this browser only. Connect GitHub from the ⋯ menu to publish them.', 'Modalità demo: le modifiche restano in questo browser. Collega GitHub dal menu ⋯ per pubblicarle.', 'Демо-режим: изменения остаются только в этом браузере. Подключите GitHub в меню ⋯, чтобы публиковать.', 'Демо-режим: зміни залишаються лише в цьому браузері. Підключіть GitHub у меню ⋯, щоб публікувати.'],
    demoSaved: ['Salvat în acest browser (mod demo).', 'Saved in this browser (demo mode).', 'Salvato in questo browser (demo).', 'Сохранено в этом браузере (демо).', 'Збережено в цьому браузері (демо).'],
    add: ['Adaugă', 'Add', 'Aggiungi', 'Добавить', 'Додати'],
    remove: ['Șterge', 'Remove', 'Elimina', 'Удалить', 'Видалити'],
    up: ['Mută sus', 'Move up', 'Sposta su', 'Выше', 'Вище'],
    down: ['Mută jos', 'Move down', 'Sposta giù', 'Ниже', 'Нижче'],
    upload: ['Încarcă poză', 'Upload photo', 'Carica foto', 'Загрузить фото', 'Завантажити фото'],
    imgUrl: ['sau link spre imagine', 'or image link', 'o link all’immagine', 'или ссылка на изображение', 'або посилання на зображення'],
    fallback: ['Gol = se folosește textul în', 'Empty = uses the text in', 'Vuoto = usa il testo in', 'Пусто = используется текст на', 'Порожньо = використовується текст'],
    main: ['principală', 'main', 'principale', 'основной', 'основна'],
    closed: ['Închis', 'Closed', 'Chiuso', 'Выходной', 'Вихідний'],
    open: ['Deschis', 'Opens', 'Apre', 'Открытие', 'Відкриття'],
    close: ['Închide', 'Closes', 'Chiude', 'Закрытие', 'Закриття'],
    confirmRemove: ['Ștergi acest element?', 'Remove this item?', 'Eliminare questo elemento?', 'Удалить этот элемент?', 'Видалити цей елемент?'],
    confirmReset: ['Renunți la toate modificările nepublicate?', 'Discard all unpublished changes?', 'Annullare tutte le modifiche non pubblicate?', 'Отменить все неопубликованные изменения?', 'Скасувати всі неопубліковані зміни?'],
    confirmOverwrite: ['Între timp, content.js a fost modificat pe GitHub. Publici totuși varianta din panou?', 'content.js changed on GitHub in the meantime. Publish the panel version anyway?', 'Nel frattempo content.js è cambiato su GitHub. Pubblicare comunque?', 'content.js изменили на GitHub. Всё равно опубликовать версию из панели?', 'content.js змінили на GitHub. Все одно опублікувати версію з панелі?'],
    importOk: ['Copia a fost încărcată. Verifică și apasă Publică.', 'Copy loaded. Check it and press Publish.', 'Copia caricata. Controlla e premi Pubblica.', 'Копия загружена. Проверьте и нажмите «Опубликовать».', 'Копію завантажено. Перевірте й натисніть «Опублікувати».'],
    importBad: ['Fișierul nu e o copie a site-ului.', 'This file is not a site copy.', 'Il file non è una copia del sito.', 'Файл не является копией сайта.', 'Файл не є копією сайту.'],
    loadErr: ['Nu am putut citi content.js', 'Could not read content.js', 'Impossibile leggere content.js', 'Не удалось прочитать content.js', 'Не вдалося прочитати content.js'],
    ghTitle: ['Conectare la GitHub', 'Connect to GitHub', 'Connessione a GitHub', 'Подключение к GitHub', 'Підключення до GitHub'],
    ghHelp: ['Panoul salvează direct în depozitul site-ului. Tokenul rămâne doar în acest browser.', 'The panel saves straight to the site repository. The token stays in this browser only.', 'Il pannello salva direttamente nel repository. Il token resta in questo browser.', 'Панель сохраняет прямо в репозиторий сайта. Токен хранится только в этом браузере.', 'Панель зберігає прямо в репозиторій сайту. Токен зберігається лише в цьому браузері.'],
    ghSteps: ['<li>GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.</li><li>Repository access: doar depozitul site-ului.</li><li>Permissions → Contents: Read and write. Copiază tokenul aici.</li>', '<li>GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.</li><li>Repository access: only the site repository.</li><li>Permissions → Contents: Read and write. Paste the token here.</li>', '<li>GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.</li><li>Repository access: solo il repository del sito.</li><li>Permissions → Contents: Read and write. Incolla qui il token.</li>', '<li>GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.</li><li>Repository access: только репозиторий сайта.</li><li>Permissions → Contents: Read and write. Вставьте токен сюда.</li>', '<li>GitHub → Settings → Developer settings → Fine-grained tokens → Generate new token.</li><li>Repository access: лише репозиторій сайту.</li><li>Permissions → Contents: Read and write. Вставте токен сюди.</li>'],
    ghOwner: ['Utilizator sau organizație', 'User or organisation', 'Utente o organizzazione', 'Пользователь или организация', 'Користувач або організація'],
    ghRepo: ['Depozit (repository)', 'Repository', 'Repository', 'Репозиторий', 'Репозиторій'],
    ghBranch: ['Ramura', 'Branch', 'Branch', 'Ветка', 'Гілка'],
    ghToken: ['Token', 'Token', 'Token', 'Токен', 'Токен'],
    connect: ['Conectează', 'Connect', 'Collega', 'Подключить', 'Підключити'],
    disconnect: ['Deconectează', 'Disconnect', 'Scollega', 'Отключить', 'Відключити'],
    cancel: ['Renunță', 'Cancel', 'Annulla', 'Отмена', 'Скасувати'],
    checking: ['Verific…', 'Checking…', 'Verifica…', 'Проверка…', 'Перевірка…'],
    ghOk: ['Conectat la', 'Connected to', 'Collegato a', 'Подключено к', 'Підключено до'],
    ghNoPush: ['Tokenul nu are drept de scriere (Contents: Read and write).', 'The token cannot write (Contents: Read and write).', 'Il token non può scrivere (Contents: Read and write).', 'У токена нет права записи (Contents: Read and write).', 'Токен не має права запису (Contents: Read and write).'],
    ghFail: ['GitHub a răspuns cu o eroare:', 'GitHub returned an error:', 'GitHub ha risposto con un errore:', 'GitHub вернул ошибку:', 'GitHub повернув помилку:'],
    chars: ['caractere', 'characters', 'caratteri', 'символов', 'символів'],
    sectionsHint: ['Bifate = afișate pe site', 'Ticked = shown on the site', 'Spuntate = visibili sul sito', 'Отмеченные показываются на сайте', 'Позначені показуються на сайті'],
    autoHelp: ['Textele scurte de pe butoane, etichete și mesaje.', 'Short texts on buttons, labels and messages.', 'Testi brevi di pulsanti, etichette e messaggi.', 'Короткие тексты кнопок, подписей и сообщений.', 'Короткі тексти кнопок, підписів і повідомлень.'],
    imgBig: ['Poza e mare; o micșorez la 1920 px.', 'Large photo; resizing to 1920 px.', 'Foto grande; la riduco a 1920 px.', 'Фото большое; уменьшаю до 1920 px.', 'Фото велике; зменшую до 1920 px.'],
    commitMsg: ['Actualizare din panou', 'Update from panel', 'Aggiornamento dal pannello', 'Обновление из панели', 'Оновлення з панелі'],
  }

  var ID = SCH.ID
  var LS_CFG = ID + '-admin-cfg', LS_DRAFT = ID + '-admin-draft', LS_UI = ID + '-admin-ui', LS_PREVIEW = ID + '-draft'
  function store(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v)); return true } catch (e) { return false } }
  function load(k) { try { var v = localStorage.getItem(k); return v && JSON.parse(v) } catch (e) { return null } }

  var ui = load(LS_UI) || (function () { var n = (navigator.language || 'ro').slice(0, 2); return n === 'ua' ? 'uk' : (UIL.indexOf(n) > -1 ? n : 'ro') })()
  function t(k) { var a = T[k] || SCH.LBL[k]; return a ? a[UIL.indexOf(ui)] || a[0] : k }

  var cfg = load(LS_CFG) || {}
  var S = null, baseText = '', remoteText = '', pending = {}, lang = 'ro', group = 'general'
  var openSet = {}

  var $ = function (s) { return document.querySelector(s) }
  function h(tag, attrs, kids) {
    var el = document.createElement(tag)
    if (attrs) for (var k in attrs) {
      var v = attrs[k]
      if (v == null || v === false) continue
      if (k === 'class') el.className = v
      else if (k === 'text') el.textContent = v
      else if (k === 'html') el.innerHTML = v
      else if (k === 'value') el.value = v
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v)
      else if (k in el && typeof v !== 'string') el[k] = v
      else el.setAttribute(k, v === true ? '' : v)
    }
    ;(kids || []).forEach(function (c) { if (c != null) el.appendChild(typeof c === 'string' ? document.createTextNode(c) : c) })
    return el
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)) }
  function main() { return S.languages[0] }
  function isI18(v) { return v && typeof v === 'object' && !Array.isArray(v) }
  function Lv(v, l) { return isI18(v) ? (v[l || lang] != null ? v[l || lang] : '') : (v == null ? '' : v) }
  function toast(msg, err) { var el = $('#toast'); el.textContent = msg; el.className = 'toast is-on' + (err ? ' is-err' : ''); clearTimeout(toast.t); toast.t = setTimeout(function () { el.className = 'toast' }, err ? 7000 : 4000) }

  /* ---------- citire și scriere content.js ---------- */
  function parseContent(text) {
    try { var i = text.indexOf('{', text.indexOf('window.SITE')); return JSON.parse(text.slice(i, text.lastIndexOf('}') + 1)) } catch (e) {
      var w = {}; new Function('window', text)(w); return w.SITE
    }
  }
  function serialize(site) {
    return '/*\n * Conținutul site-ului. Se editează din panou (/admin/) sau direct aici.\n * După modificare, rulează node build.mjs (pe GitHub se face singur).\n */\nwindow.SITE = ' + JSON.stringify(site, null, 2) + '\n'
  }
  function b64utf8(s) { return btoa(unescape(encodeURIComponent(s))) }
  function utf8b64(s) { return decodeURIComponent(escape(atob(s.replace(/\s/g, '')))) }

  function gh(method, path, body) {
    return fetch('https://api.github.com/repos/' + cfg.owner + '/' + cfg.repo + path, {
      method: method, cache: 'no-store',
      headers: { Authorization: 'Bearer ' + cfg.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      body: body ? JSON.stringify(body) : undefined,
    }).then(function (r) {
      return r.json().catch(function () { return {} }).then(function (j) { if (!r.ok) { var e = new Error((j && j.message) || r.status); e.status = r.status; throw e } return j })
    })
  }
  function connected() { return !!(cfg.token && cfg.owner && cfg.repo) }
  function fetchRemote() {
    return gh('GET', '/contents/content.js?ref=' + encodeURIComponent(cfg.branch || 'main')).then(function (j) { return utf8b64(j.content) })
  }
  function fetchLocal() { return fetch('../content.js', { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text() }) }

  /* ---------- stare ---------- */
  var saveT, pvT
  function changed(rerender) {
    store(LS_DRAFT, { site: S, base: baseText, pending: pending }) || store(LS_DRAFT, { site: S, base: baseText })
    updateState()
    clearTimeout(pvT); pvT = setTimeout(sendPreview, 180)
    if (rerender) renderGroup()
  }
  function isDirty() { return JSON.stringify(S) !== JSON.stringify(parseContent(baseText)) || Object.keys(pending).length > 0 }
  function updateState() {
    var d = isDirty()
    $('#state').textContent = d ? t('dirty') : t('saved')
    $('#state').className = 'bar__state' + (d ? ' is-dirty' : '')
  }

  /* ---------- previzualizare ---------- */
  var frame = $('#frame')
  function siteForPreview() {
    var s = JSON.stringify(S)
    Object.keys(pending).forEach(function (p) { s = s.split(JSON.stringify(p)).join(JSON.stringify(pending[p])) })
    return JSON.parse(s)
  }
  function sendPreview() {
    store(LS_PREVIEW, JSON.stringify(S))
    try { frame.contentWindow.postMessage({ type: ID + '-preview', site: siteForPreview(), lang: lang }, location.origin) } catch (e) {}
  }
  frame.addEventListener('load', sendPreview)
  document.querySelectorAll('[data-dev]').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('[data-dev]').forEach(function (x) { x.classList.toggle('is-on', x === b) })
      $('#frameWrap').classList.toggle('is-mobile', b.getAttribute('data-dev') === 'mobile')
    })
  })
  $('#togglePreview').addEventListener('click', function () { document.body.classList.toggle('show-pv') })
  $('#closePreview').addEventListener('click', function () { document.body.classList.remove('show-pv') })

  /* ---------- traduceri interfață ---------- */
  function applyUi() {
    document.documentElement.lang = ui
    document.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t(el.getAttribute('data-t')) })
    document.querySelectorAll('[data-t-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-t-html')) })
    $('#demoNote').textContent = t('demo')
    var u = $('#uiLang'); u.innerHTML = ''
    UIL.forEach(function (l) { u.appendChild(h('option', { value: l, text: SCH.LANGS[l], selected: l === ui })) })
    if (S) { renderSide(); renderGroup(); updateState() }
  }
  $('#uiLang').addEventListener('change', function () { ui = this.value; store(LS_UI, ui); applyUi() })

  function renderLangSelect() {
    var sel = $('#lang'); sel.innerHTML = ''
    if (S.languages.indexOf(lang) < 0) lang = main()
    S.languages.forEach(function (l, i) { sel.appendChild(h('option', { value: l, text: SCH.LANGS[l] + (i === 0 ? ' ★' : ''), selected: l === lang })) })
  }
  $('#lang').addEventListener('change', function () {
    lang = this.value
    var y = $('#main').scrollTop; renderGroup(); $('#main').scrollTop = y
    sendPreview()
  })

  /* ---------- meniu ---------- */
  var menu = $('#menu')
  $('#more').addEventListener('click', function (e) { e.stopPropagation(); menu.hidden = !menu.hidden; this.setAttribute('aria-expanded', String(!menu.hidden)) })
  document.addEventListener('click', function (e) { if (!menu.contains(e.target)) menu.hidden = true })
  $('#mExport').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' })
    var a = h('a', { href: URL.createObjectURL(blob), download: ID + '-continut-' + new Date().toISOString().slice(0, 10) + '.json' })
    document.body.appendChild(a); a.click(); a.remove()
  })
  $('#mImport').addEventListener('click', function () { $('#importFile').click() })
  $('#importFile').addEventListener('change', function () {
    var f = this.files[0]; this.value = ''
    if (!f) return
    f.text().then(function (txt) {
      var o = JSON.parse(txt); if (o.site) o = o.site
      if (!o || !Array.isArray(o.languages) || !Array.isArray(o.sections)) throw new Error()
      S = o; renderLangSelect(); renderSide(); changed(true); toast(t('importOk'))
    }).catch(function () { toast(t('importBad'), true) })
  })
  $('#mReset').addEventListener('click', function () {
    if (!confirm(t('confirmReset'))) return
    S = parseContent(baseText); pending = {}; store(LS_DRAFT, null)
    renderLangSelect(); renderSide(); changed(true)
  })
  $('#mSettings').addEventListener('click', openSettings)

  /* ---------- setări GitHub ---------- */
  var dlg = $('#settings'), form = $('#settingsForm')
  function openSettings() {
    menu.hidden = true
    form.owner.value = cfg.owner || ''; form.repo.value = cfg.repo || ''; form.branch.value = cfg.branch || 'main'; form.token.value = cfg.token || ''
    $('#settingsMsg').hidden = true
    $('#ghDisconnect').hidden = !connected()
    dlg.showModal()
  }
  $('#ghCancel').addEventListener('click', function () { dlg.close() })
  $('#ghDisconnect').addEventListener('click', function () { cfg = {}; store(LS_CFG, null); dlg.close(); updateMode() })
  form.addEventListener('submit', function (e) {
    e.preventDefault()
    var c = { owner: form.owner.value.trim(), repo: form.repo.value.trim().replace(/\.git$/, ''), branch: form.branch.value.trim() || 'main', token: form.token.value.trim() }
    var m = $('#settingsMsg'); m.hidden = false; m.className = 'msg'; m.textContent = t('checking')
    var old = cfg; cfg = c
    gh('GET', '').then(function (repo) {
      if (repo.permissions && !repo.permissions.push) throw new Error(t('ghNoPush'))
      return fetchRemote()
    }).then(function (text) {
      store(LS_CFG, cfg)
      var dirty = isDirty()
      baseText = text; remoteText = text
      if (!dirty) { S = parseContent(text); renderLangSelect(); renderSide(); renderGroup() }
      changed(); updateMode()
      m.className = 'msg is-ok'; m.textContent = t('ghOk') + ' ' + cfg.owner + '/' + cfg.repo
      setTimeout(function () { dlg.close() }, 900)
    }).catch(function (err) {
      cfg = old
      m.className = 'msg is-err'; m.textContent = t('ghFail') + ' ' + err.message
    })
  })
  function updateMode() { $('#demoNote').hidden = connected() }

  /* ---------- publicare ---------- */
  $('#publish').addEventListener('click', publish)
  function publish() {
    if (!connected()) { store(LS_DRAFT, { site: S, base: baseText, pending: pending }); toast(t('demoSaved')); return }
    var btn = $('#publish'); btn.disabled = true; btn.textContent = t('publishing')
    var branch = cfg.branch || 'main', text = serialize(S), used = Object.keys(pending).filter(function (p) { return text.indexOf(JSON.stringify(p)) > -1 })
    var parent, tree
    fetchRemote().then(function (remote) {
      if (remote !== baseText && remote !== text && !confirm(t('confirmOverwrite'))) throw new Error('cancel')
      return gh('GET', '/git/ref/heads/' + encodeURIComponent(branch))
    }).then(function (ref) {
      parent = ref.object.sha
      return gh('GET', '/git/commits/' + parent)
    }).then(function (c) {
      tree = c.tree.sha
      return Promise.all(used.map(function (p) {
        return gh('POST', '/git/blobs', { content: pending[p].split(',')[1], encoding: 'base64' }).then(function (b) { return { path: p, mode: '100644', type: 'blob', sha: b.sha } })
      }).concat(gh('POST', '/git/blobs', { content: text, encoding: 'utf-8' }).then(function (b) { return { path: 'content.js', mode: '100644', type: 'blob', sha: b.sha } })))
    }).then(function (entries) {
      return gh('POST', '/git/trees', { base_tree: tree, tree: entries })
    }).then(function (nt) {
      return gh('POST', '/git/commits', { message: t('commitMsg') + ' · ' + new Date().toLocaleString(), tree: nt.sha, parents: [parent] })
    }).then(function (nc) {
      return gh('PATCH', '/git/refs/heads/' + encodeURIComponent(branch), { sha: nc.sha })
    }).then(function () {
      baseText = text; pending = {}; store(LS_DRAFT, null); updateState(); sendPreview()
      toast(t('published'))
    }).catch(function (err) {
      if (err.message !== 'cancel') toast(t('ghFail') + ' ' + err.message, true)
    }).then(function () { btn.disabled = false; btn.textContent = t('publish') })
  }
  window.addEventListener('beforeunload', function (e) { if (connected() && S && isDirty()) { e.preventDefault(); e.returnValue = '' } })

  /* ---------- imagini ---------- */
  function imgSrc(p) {
    if (!p) return ''
    if (pending[p]) return pending[p]
    return /^(https?:|data:|\/\/)/.test(p) ? p : '../' + p
  }
  function pickImage(cb) {
    var inp = $('#imgFile')
    inp.onchange = function () {
      var f = inp.files[0]; inp.value = ''
      if (!f) return
      var slug = f.name.toLowerCase().replace(/\.[^.]+$/, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'poza'
      var stamp = Date.now().toString(36)
      if (/svg|gif/.test(f.type)) {
        var r = new FileReader()
        r.onload = function () { var p = 'images/uploads/' + slug + '-' + stamp + (f.type.indexOf('svg') > -1 ? '.svg' : '.gif'); pending[p] = r.result; cb(p) }
        r.readAsDataURL(f); return
      }
      var url = URL.createObjectURL(f), im = new Image()
      im.onload = function () {
        var max = 1920, w = im.naturalWidth, hh = im.naturalHeight
        if (w > max || hh > max) { var k = max / Math.max(w, hh); w = Math.round(w * k); hh = Math.round(hh * k); toast(t('imgBig')) }
        var cv = document.createElement('canvas'); cv.width = w; cv.height = hh
        var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, hh); cx.drawImage(im, 0, 0, w, hh)
        var p = 'images/uploads/' + slug + '-' + stamp + '.jpg'
        pending[p] = cv.toDataURL('image/jpeg', 0.85)
        URL.revokeObjectURL(url); cb(p)
      }
      im.src = url
    }
    inp.click()
  }

  /* ---------- formulare ---------- */
  function resolve(root, path, create) {
    var parts = path.split('.'), o = root
    for (var i = 0; i < parts.length - 1; i++) {
      if (o[parts[i]] == null) { if (!create) return [null, parts[parts.length - 1]]; o[parts[i]] = {} }
      o = o[parts[i]]
    }
    return [o, parts[parts.length - 1]]
  }
  function labelOf(f, obj, key) {
    if (f.l) return t(f.l)
    var v = obj[key]
    var m = isI18(v) ? v[main()] : v
    if (Array.isArray(m)) m = m.slice(0, 3).join(', ') + '…'
    return m ? String(m).slice(0, 70) : key
  }
  function langTag() { return h('span', { class: 'tag', text: lang.toUpperCase() }) }

  function wrapField(f, obj, key, input, extra) {
    var i18 = /^(t|ta|tl)$/.test(f.t)
    return h('label', { class: 'f' + (f.t === 'b' ? ' f--check' : '') }, [
      h('span', { class: 'f__l' }, [labelOf(f, obj, key), i18 && S.languages.length > 1 ? langTag() : null]),
      input, extra || null,
    ])
  }

  function field(f, obj, key, path) {
    var v = obj[key]
    switch (f.t) {
      case 's': return wrapField(f, obj, key, h('input', { value: v == null ? '' : v, oninput: function () { obj[key] = this.value; changed() } }))
      case 'n': return wrapField(f, obj, key, h('div', { class: 'unit' }, [h('input', { type: 'number', inputmode: 'decimal', step: 'any', value: v == null ? '' : v, oninput: function () { obj[key] = this.value === '' ? 0 : Number(this.value); changed() } }), f.unit ? h('span', { text: S.currency }) : null]))
      case 'b': return h('label', { class: 'f f--check' }, [h('input', { type: 'checkbox', checked: !!v, onchange: function () { obj[key] = this.checked; changed() } }), h('span', { text: labelOf(f, obj, key) })])
      case 'c': {
        var txt = h('input', { value: v || '', class: 'mono', oninput: function () { if (/^#[0-9a-f]{6}$/i.test(this.value)) { obj[key] = this.value; col.value = this.value; changed() } } })
        var col = h('input', { type: 'color', value: v || '#000000', oninput: function () { obj[key] = this.value; txt.value = this.value; changed() } })
        return wrapField(f, obj, key, h('div', { class: 'color' }, [col, txt]))
      }
      case 'sel': return wrapField(f, obj, key, h('select', { onchange: function () { obj[key] = this.value; changed(true) } }, f.opts.map(function (o) { return h('option', { value: o[0], text: t(o[1]), selected: v === o[0] }) })))
      case 't': case 'ta': {
        var cur = Lv(v), ph = lang !== main() ? Lv(v, main()) : ''
        var counter = f.max ? h('small', { class: 'count' }) : null
        function count(s) { if (counter) { counter.textContent = s.length + ' / ' + f.max + ' ' + t('chars'); counter.classList.toggle('is-over', s.length > f.max) } }
        var inp = h(f.t === 't' ? 'input' : 'textarea', { value: cur, placeholder: ph, rows: f.t === 'ta' ? Math.min(8, Math.max(2, Math.ceil(String(cur || ph).length / 60) + String(cur || ph).split('\n').length - 1)) : null, oninput: function () {
          if (!isI18(obj[key])) { var old = obj[key]; obj[key] = {}; if (old) obj[key][main()] = old }
          obj[key][lang] = this.value; count(this.value); changed()
        } })
        count(cur || '')
        var hint = lang !== main() ? h('small', { class: 'hint', text: t('fallback') + ' ' + SCH.LANGS[main()] }) : null
        return wrapField(f, obj, key, inp, h('div', { class: 'f__foot' }, [hint, counter]))
      }
      case 'tl': {
        var arr = isI18(v) ? v[lang] : null, phl = lang !== main() && isI18(v) ? (v[main()] || []).join('\n') : ''
        return wrapField(f, obj, key, h('textarea', { rows: Math.max(3, ((arr && arr.length) || phl.split('\n').length) + 1), value: (arr || []).join('\n'), placeholder: phl, oninput: function () {
          if (!isI18(obj[key])) obj[key] = {}
          var lines = this.value.split('\n').map(function (s) { return s.trim() }).filter(Boolean)
          if (lines.length) obj[key][lang] = lines; else delete obj[key][lang]
          changed()
        } }), lang !== main() ? h('small', { class: 'hint', text: t('fallback') + ' ' + SCH.LANGS[main()] }) : null)
      }
      case 'img': return wrapField(f, obj, key, imgEditor(v, function (p) { obj[key] = p; changed() }))
      case 'imgs': {
        if (!Array.isArray(obj[key])) obj[key] = []
        var list = obj[key]
        return h('div', { class: 'f' }, [h('span', { class: 'f__l', text: labelOf(f, obj, key) }), h('div', { class: 'imgs' }, list.map(function (p, i) {
          return h('div', { class: 'imgs__item' }, [imgEditor(p, function (np) { list[i] = np; changed() }), h('div', { class: 'row-btns' }, [
            mini('↑', t('up'), i > 0 && function () { list.splice(i - 1, 0, list.splice(i, 1)[0]); changed(true) }),
            mini('↓', t('down'), i < list.length - 1 && function () { list.splice(i + 1, 0, list.splice(i, 1)[0]); changed(true) }),
            mini('×', t('remove'), function () { if (confirm(t('confirmRemove'))) { list.splice(i, 1); changed(true) } }),
          ])])
        }).concat(h('button', { type: 'button', class: 'b b--ghost b--sm add', text: '+ ' + t('add'), onclick: function () { pickImage(function (p) { list.push(p); changed(true) }) } })))])
      }
      case 'list': return listEditor(f, obj, key, path)
      case 'abroad': {
        if (!isI18(obj[key])) obj[key] = {}
        var ab = obj[key]
        return h('div', { class: 'f' }, [h('span', { class: 'f__l', text: t(f.l) }), h('div', { class: 'abroad' }, (S.calculator.countries || []).map(function (c) {
          return h('label', {}, [h('span', { text: (c.flag || '') + ' ' + (Lv(c.name) || Lv(c.name, main()) || c.code) }), h('div', { class: 'unit' }, [h('input', { type: 'number', value: ab[c.code] == null ? '' : ab[c.code], oninput: function () { if (this.value === '') delete ab[c.code]; else ab[c.code] = Number(this.value); changed() } }), h('span', { text: S.currency })])])
        }))])
      }
      case 'hours': return hoursEditor()
      case 'sections': return sectionsEditor()
      case 'langs': return langsEditor(f)
    }
    return null
  }

  function mini(sym, title, fn) { return h('button', { type: 'button', class: 'mini', title: title, 'aria-label': title, text: sym, disabled: !fn, onclick: fn || null }) }

  function imgEditor(v, set) {
    var prev = h('div', { class: 'img__prev' }, v ? [h('img', { src: imgSrc(v), alt: '' })] : [])
    var url = h('input', { value: v && !pending[v] ? v : '', placeholder: t('imgUrl'), oninput: function () { set(this.value.trim()); prev.innerHTML = ''; if (this.value) prev.appendChild(h('img', { src: imgSrc(this.value.trim()), alt: '' })) } })
    return h('div', { class: 'img' }, [prev, h('div', { class: 'img__ctl' }, [
      h('button', { type: 'button', class: 'b b--ghost b--sm', text: t('upload'), onclick: function () { pickImage(function (p) { set(p); prev.innerHTML = ''; prev.appendChild(h('img', { src: imgSrc(p), alt: '' })); url.value = '' }) } }),
      url,
    ])])
  }

  function listEditor(f, obj, key, path) {
    if (!Array.isArray(obj[key])) obj[key] = []
    var list = obj[key]
    function sumOf(it, i) {
      var s = f.sum ? it[f.sum] : ''
      s = isI18(s) ? (s[lang] || s[main()] || '') : s
      if (f.sum === 'text' && it.type === 'gap') s = '⏸ ' + s
      else if (f.sum === 'text' && it.days) s = it.days + ' · ' + s
      return (i + 1) + '. ' + (s || '—')
    }
    return h('div', { class: 'f list' }, [h('span', { class: 'f__l', text: t(f.l) }), h('div', { class: 'list__items' }, list.map(function (it, i) {
      var p = path + '.' + i
      var d = h('details', { class: 'item', open: !!openSet[p], ontoggle: function () { openSet[p] = d.open } }, [
        h('summary', {}, [h('span', { class: 'item__t', text: sumOf(it, i) }), h('span', { class: 'row-btns' }, [
          mini('↑', t('up'), i > 0 && function (e) { e.preventDefault(); list.splice(i - 1, 0, list.splice(i, 1)[0]); swapOpen(path, i, i - 1); changed(true) }),
          mini('↓', t('down'), i < list.length - 1 && function (e) { e.preventDefault(); list.splice(i + 1, 0, list.splice(i, 1)[0]); swapOpen(path, i, i + 1); changed(true) }),
          mini('×', t('remove'), function (e) { e.preventDefault(); if (confirm(t('confirmRemove'))) { list.splice(i, 1); delete openSet[p]; changed(true) } }),
        ])]),
        h('div', { class: 'item__body' }, f.fields.filter(function (sf) { return !sf.when || sf.when(it) }).map(function (sf) {
          var el = field(sf, it, sf.k, p + '.' + sf.k)
          if (sf.k === f.sum && el) el.addEventListener('input', function () { d.querySelector('.item__t').textContent = sumOf(it, i) })
          return el
        })),
      ])
      return d
    }).concat(h('button', { type: 'button', class: 'b b--ghost b--sm add', text: '+ ' + t('add'), onclick: function () { list.push(f.add()); openSet[path + '.' + (list.length - 1)] = true; changed(true) } })))])
  }
  function swapOpen(path, a, b) { var x = openSet[path + '.' + a], y = openSet[path + '.' + b]; openSet[path + '.' + a] = y; openSet[path + '.' + b] = x }

  function hoursEditor() {
    var names = (S.ui.days_names && (S.ui.days_names[lang] || S.ui.days_names[main()])) || ['1', '2', '3', '4', '5', '6', '7']
    if (!Array.isArray(S.hours)) S.hours = []
    for (var d = 1; d <= 7; d++) if (!S.hours.some(function (x) { return x.day === d })) S.hours.push({ day: d, open: '', close: '' })
    S.hours.sort(function (a, b) { return a.day - b.day })
    return h('div', { class: 'hours' }, [h('div', { class: 'hours__head' }, [h('span'), h('span', { text: t('open') }), h('span', { text: t('close') }), h('span', { text: t('closed') })])].concat(S.hours.map(function (x) {
      var o = h('input', { type: 'time', value: x.open, disabled: !x.open && !x.close, oninput: function () { x.open = this.value; changed() } })
      var c = h('input', { type: 'time', value: x.close, disabled: !x.open && !x.close, oninput: function () { x.close = this.value; changed() } })
      return h('div', { class: 'hours__row' }, [h('b', { text: names[x.day - 1] }), o, c, h('input', { type: 'checkbox', checked: !x.open && !x.close, 'aria-label': t('closed'), onchange: function () {
        if (this.checked) { x.open = ''; x.close = '' } else { x.open = '09:00'; x.close = '18:00' }
        changed(true)
      } })])
    })))
  }

  function sectionsEditor() {
    var all = S.sections.concat(SCH.SECTIONS.filter(function (s) { return S.sections.indexOf(s) < 0 }))
    return h('div', { class: 'f' }, [h('span', { class: 'f__l', text: t('sectionsHint') }), h('ol', { class: 'order' }, all.map(function (s, i) {
      var on = S.sections.indexOf(s) > -1
      return h('li', { class: on ? '' : 'is-off' }, [
        h('label', {}, [h('input', { type: 'checkbox', checked: on, disabled: s === 'hero', onchange: function () {
          if (this.checked) { S.sections = all.filter(function (x) { return x === s || S.sections.indexOf(x) > -1 }) } else S.sections = S.sections.filter(function (x) { return x !== s })
          changed(true); renderSide()
        } }), h('span', { text: t('g_' + (SCH.SECTION_GROUP[s] || s)) })]),
        h('span', { class: 'row-btns' }, [
          mini('↑', t('up'), on && S.sections.indexOf(s) > 0 && function () { var j = S.sections.indexOf(s); S.sections.splice(j - 1, 0, S.sections.splice(j, 1)[0]); changed(true) }),
          mini('↓', t('down'), on && S.sections.indexOf(s) < S.sections.length - 1 && function () { var j = S.sections.indexOf(s); S.sections.splice(j + 1, 0, S.sections.splice(j, 1)[0]); changed(true) }),
        ]),
      ])
    }))])
  }

  function langsEditor(f) {
    var all = S.languages.concat(Object.keys(SCH.LANGS).filter(function (l) { return S.languages.indexOf(l) < 0 }))
    return h('div', { class: 'f' }, [h('span', { class: 'f__l', text: t(f.l) }), h('ol', { class: 'order' }, all.map(function (l) {
      var on = S.languages.indexOf(l) > -1, j = S.languages.indexOf(l)
      return h('li', { class: on ? '' : 'is-off' }, [
        h('label', {}, [h('input', { type: 'checkbox', checked: on, disabled: on && S.languages.length === 1, onchange: function () {
          if (this.checked) S.languages.push(l); else S.languages = S.languages.filter(function (x) { return x !== l })
          renderLangSelect(); changed(true)
        } }), h('span', { text: SCH.LANGS[l] + (j === 0 ? '  ★ ' + t('main') : '') })]),
        h('span', { class: 'row-btns' }, [
          mini('↑', t('up'), on && j > 0 && function () { S.languages.splice(j - 1, 0, S.languages.splice(j, 1)[0]); renderLangSelect(); changed(true) }),
          mini('↓', t('down'), on && j < S.languages.length - 1 && function () { S.languages.splice(j + 1, 0, S.languages.splice(j, 1)[0]); renderLangSelect(); changed(true) }),
        ]),
      ])
    }))])
  }

  function autoFields(rootKey) {
    var o = S[rootKey] || {}
    return Object.keys(o).filter(function (k) { return k !== 'title' || rootKey !== 'send' }).map(function (k) {
      var v = o[k], m = isI18(v) ? v[main()] : v
      return { k: rootKey + '.' + k, t: Array.isArray(m) ? 'tl' : (String(m || '').length > 60 ? 'ta' : 't') }
    })
  }

  /* ---------- navigare ---------- */
  function renderSide() {
    var side = $('#side'); side.innerHTML = ''
    SCH.GROUPS.forEach(function (g) {
      var sec = SCH.SECTIONS.indexOf(g.id) > -1 || g.id === 'contact'
      var hidden = sec && S.sections.indexOf(g.id) < 0
      side.appendChild(h('a', { href: '#' + g.id, class: (g.id === group ? 'is-on' : '') + (hidden ? ' is-hidden' : ''), text: t('g_' + g.id), onclick: function (e) { e.preventDefault(); go(g.id) } }))
    })
  }
  function go(id) {
    group = id; history.replaceState(null, '', '#' + id)
    renderSide(); renderGroup(); $('#main').scrollTop = 0
    var on = document.querySelector('.side .is-on'); if (on && on.scrollIntoView) on.scrollIntoView({ block: 'nearest', inline: 'center' })
  }
  function renderGroup() {
    var g = SCH.GROUPS.filter(function (x) { return x.id === group })[0] || SCH.GROUPS[0]
    var m = $('#main'), y = m.scrollTop
    m.innerHTML = ''
    m.appendChild(h('h1', { text: t('g_' + g.id) }))
    var help = SCH.GROUP_HELP[g.id] ? SCH.GROUP_HELP[g.id][UIL.indexOf(ui)] : (g.auto ? t('autoHelp') : '')
    if (help) m.appendChild(h('p', { class: 'muted', text: help }))
    var fields = g.fields || (g.auto === 'send' ? [{ k: 'send.title', t: 't', l: 'title' }, { k: 'send.text', t: 'ta', l: 'text' }].concat(autoFields('send').filter(function (f) { return f.k !== 'send.text' })) : autoFields(g.auto))
    var box = h('div', { class: 'card' })
    fields.forEach(function (f) {
      var r = resolve(S, f.k, true)
      var el = field(f, r[0], r[1], f.k)
      if (el) box.appendChild(el)
    })
    m.appendChild(box)
    m.scrollTop = y
  }

  /* ---------- pornire ---------- */
  function boot(text, err) {
    baseText = text
    var draft = load(LS_DRAFT)
    S = parseContent(text)
    if (draft && draft.site && draft.base === text) { S = draft.site; pending = draft.pending || {} }
    lang = main()
    var hash = location.hash.slice(1)
    if (SCH.GROUPS.some(function (g) { return g.id === hash })) group = hash
    renderLangSelect(); applyUi(); updateMode(); updateState()
    store(LS_PREVIEW, JSON.stringify(S))
    frame.src = '../?preview=1&lang=' + lang
    if (err) toast(err, true)
  }
  applyUi()
  ;(connected() ? fetchRemote().catch(function (e) { return fetchLocal().then(function (t2) { boot(t2, t('ghFail') + ' ' + e.message); return null }) }) : fetchLocal())
    .then(function (text) { if (text != null) boot(text) })
    .catch(function (e) { $('#main').appendChild(h('p', { class: 'msg is-err', text: t('loadErr') + ': ' + e.message })) })
})()
