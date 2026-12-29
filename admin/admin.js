/* Admin panel for beautymassage.cz: prices, durations, opening hours, closed days, contacts,
   notice, booking requests, history.
   Talks only to /admin/api/* (Cloudflare Pages Functions behind Cloudflare Access). */
(() => {
  'use strict';

  const MINUTES = [15, 30, 45, 60, 75, 90, 120];
  const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
  const DAY_FULL = { mon: 'Понедельник', tue: 'Вторник', wed: 'Среда', thu: 'Четверг', fri: 'Пятница', sat: 'Суббота', sun: 'Воскресенье' };
  const DAY_SHORT = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  const STATUS = { new: 'Новая', contacted: 'Связалась', booked: 'Записана', no_answer: 'Не ответила', spam: 'Спам' };

  const $ = (s, el = document) => el.querySelector(s);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'class') el.className = v;
      else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    for (const kid of kids.flat()) if (kid != null) el.append(kid.nodeType ? kid : document.createTextNode(kid));
    return el;
  };
  const fmtPrice = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' Kč';
  const fmtDate = iso => new Date(iso.includes('T') || iso.endsWith('Z') ? iso : iso.replace(' ', 'T') + 'Z')
    .toLocaleString('ru-RU', { timeZone: 'Europe/Prague', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  const clone = o => JSON.parse(JSON.stringify(o));

  let state = null;   // { base, today, names, services, hours, contacts, closures, notice }
  let orig = null;    // copy as loaded, to see what changed
  let watching = null;

  /* ---------- API ---------- */
  async function api(path, opts = {}) {
    const res = await fetch('/admin/api/' + path, {
      ...opts,
      headers: opts.body ? { 'Content-Type': 'application/json' } : {},
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      credentials: 'same-origin',
    });
    let data = null;
    try { data = await res.json(); } catch { /* not JSON: Access login page or outage */ }
    if (res.status === 401 || !data) throw new Error('Сессия истекла. Обновите страницу и войдите снова.');
    if (!data.ok) throw new Error(data.error || 'Ошибка ' + res.status);
    return data;
  }

  function status(text, kind = '') {
    const el = $('#status');
    el.hidden = !text;
    el.className = 'status ' + kind;
    el.textContent = text || '';
  }

  /* ---------- tabs ---------- */
  function showTab(name) {
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
    document.querySelectorAll('.panel').forEach(p => { p.hidden = p.id !== 'tab-' + name; });
    if (name === 'leads') loadLeads();
    if (name === 'history') loadHistory();
    try { localStorage.setItem('admin-tab', name); } catch { /* private mode */ }
  }
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => showTab(b.dataset.tab)));

  /* ---------- prices ---------- */
  const nameOf = id => (state && state.names[id] && (state.names[id].ru || state.names[id].cs)) || id;

  function renderPrices() {
    for (const group of ['face', 'body']) {
      const box = $('#rows-' + group);
      box.replaceChildren();
      state.services.filter(s => s.group === group).forEach(s => {
        const o = orig.services.find(x => x.id === s.id);
        const row = h('div', { class: 'row' });
        const input = h('input', { type: 'number', inputmode: 'numeric', min: 50, max: 20000, step: 10, value: s.price, 'aria-label': 'Цена: ' + nameOf(s.id), required: true });
        const select = h('select', { 'aria-label': 'Длительность: ' + nameOf(s.id) }, MINUTES.map(m => h('option', { value: m, selected: m === s.minutes }, m + ' мин')));
        const was = h('div', { class: 'was', hidden: true });
        const update = () => {
          const changed = s.price !== o.price || s.minutes !== o.minutes;
          row.classList.toggle('changed', changed);
          was.hidden = !changed;
          was.textContent = changed ? `Было: ${fmtPrice(o.price)}, ${o.minutes} мин` : '';
          dirty();
        };
        input.addEventListener('input', () => { s.price = Math.round(Number(input.value)); update(); });
        select.addEventListener('change', () => { s.minutes = Number(select.value); update(); });
        const cs = state.names[s.id] && state.names[s.id].cs;
        row.append(h('div', { class: 'name' }, nameOf(s.id), cs ? h('small', {}, cs) : null), h('div', { class: 'price' }, input, 'Kč'), select, was);
        box.append(row);
        update();
      });
    }
  }

  /* ---------- hours ---------- */
  function hoursText(days) {
    const parts = [];
    let i = 0;
    while (i < 7) {
      const cur = days[DAYS[i]];
      let j = i;
      while (j + 1 < 7 && JSON.stringify(days[DAYS[j + 1]]) === JSON.stringify(cur)) j++;
      if (cur) parts.push(`${DAY_SHORT[i]}${j > i ? '-' + DAY_SHORT[j] : ''} ${cur[0].replace(/^0/, '')}-${cur[1].replace(/^0/, '')}`);
      i = j + 1;
    }
    const closed = DAYS.map((d, k) => (days[d] ? null : DAY_SHORT[k])).filter(Boolean);
    if (closed.length) parts.push(closed.join(', ') + ' выходной');
    return parts.join(' · ');
  }

  function renderHours() {
    const box = $('#rows-hours');
    box.replaceChildren();
    DAYS.forEach(d => {
      const row = h('div', { class: 'row day' });
      const last = state.hours[d] || orig.hours[d] || ['10:00', '18:00'];
      const open = h('input', { type: 'checkbox', checked: !!state.hours[d] });
      const from = h('input', { type: 'time', step: 900, value: last[0], 'aria-label': DAY_FULL[d] + ': с' });
      const to = h('input', { type: 'time', step: 900, value: last[1], 'aria-label': DAY_FULL[d] + ': до' });
      const times = h('div', { class: 'times' });
      const update = () => {
        state.hours[d] = open.checked ? [from.value, to.value] : null;
        times.replaceChildren(...(open.checked ? [from, '–', to] : [h('span', { class: 'closed' }, 'выходной')]));
        const bad = open.checked && !(from.value && to.value && from.value < to.value);
        from.setCustomValidity(bad ? 'Начало должно быть раньше конца' : '');
        row.classList.toggle('changed', JSON.stringify(state.hours[d]) !== JSON.stringify(orig.hours[d]));
        $('#hoursPreview').textContent = hoursText(state.hours);
        dirty();
      };
      open.addEventListener('change', update);
      from.addEventListener('change', update);
      to.addEventListener('change', update);
      row.append(h('label', {}, open, DAY_FULL[d]), times);
      box.append(row);
      update();
    });
  }

  /* ---------- closed days ---------- */
  const fmtDay = d => (d ? d.split('-').reverse().join('.') : '…');
  const periodText = c => (c.from === c.to ? fmtDay(c.from) : `${fmtDay(c.from)} - ${fmtDay(c.to)}`);

  function renderClosures() {
    const box = $('#rows-closures');
    box.replaceChildren(...(state.closures.length ? state.closures.map((c, i) => {
      const row = h('div', { class: 'row closure' });
      const from = h('input', { type: 'date', value: c.from, min: state.today, required: true, 'aria-label': 'Первый выходной день' });
      const to = h('input', { type: 'date', value: c.to, min: c.from || state.today, required: true, 'aria-label': 'Последний выходной день' });
      const mark = () => row.classList.toggle('changed', !orig.closures.some(o => o.from === c.from && o.to === c.to));
      from.addEventListener('change', () => {
        c.from = from.value;
        to.min = c.from;
        if (!c.to || c.to < c.from) { c.to = c.from; to.value = c.to; }
        mark(); dirty();
      });
      to.addEventListener('change', () => { c.to = to.value; mark(); dirty(); });
      row.append(h('div', { class: 'times' }, 'с', from, 'по', to),
        h('button', { class: 'small', 'aria-label': 'Удалить ' + periodText(c), onclick: () => { state.closures.splice(i, 1); renderClosures(); dirty(); } }, 'Удалить'));
      mark();
      return row;
    }) : [h('p', { class: 'empty' }, 'Выходных дней не запланировано.')]));
  }
  $('#addClosure').addEventListener('click', () => {
    if (!state) return;
    state.closures.push({ from: '', to: '' });
    renderClosures();
    dirty();
    $('#rows-closures .closure:last-child input').focus();
  });

  /* ---------- contacts ---------- */
  const CONTACT_FIELDS = [
    ['phone', 'Телефон', 'tel', 'С кодом страны, например +420 721 761 411'],
    ['whatsapp', 'WhatsApp', 'tel', 'Номер для зелёной кнопки на сайте'],
    ['email', 'E-mail', 'email', 'Адрес, который видят клиенты'],
    ['instagram', 'Instagram', 'text', 'Имя профиля без @'],
  ];
  const digits = s => String(s).replace(/\D/g, '');

  function renderContacts() {
    const inputs = {};
    $('#fields-contacts').replaceChildren(...CONTACT_FIELDS.map(([key, label, type, hint]) => {
      const input = inputs[key] = h('input', { type, value: state.contacts[key], autocomplete: 'off', required: true });
      input.addEventListener('input', () => {
        const follow = key === 'phone' && digits(state.contacts.whatsapp) === digits(state.contacts.phone);
        state.contacts[key] = input.value;
        if (follow) { state.contacts.whatsapp = digits(input.value); inputs.whatsapp.value = state.contacts.whatsapp; }
        dirty();
      });
      return h('label', { class: 'fld' }, h('span', {}, label), input, h('small', {}, hint));
    }));
  }

  /* ---------- notice ---------- */
  const NOTICE_MAX = 160;
  const NOTICE_LANGS = [['cs', 'Текст на чешском'], ['en', 'Текст на английском'], ['ru', 'Текст на русском']];
  let draft = null;   // keeps the texts while the switch is off

  function renderNotice() {
    const on = $('#noticeOn');
    on.checked = !!state.notice;
    const box = $('#fields-notice');
    box.hidden = !state.notice;
    if (state.notice) {
      const n = state.notice;
      const date = (key, label) => {
        const input = h('input', { type: 'date', value: n[key], required: true });
        input.addEventListener('change', () => { n[key] = input.value; preview(); dirty(); });
        return h('label', { class: 'fld' }, h('span', {}, label), input);
      };
      box.replaceChildren(date('from', 'Показывать с'), date('until', 'Последний день показа'), ...NOTICE_LANGS.map(([l, label]) => {
        const left = h('small', {});
        const input = h('textarea', { rows: 2, maxlength: NOTICE_MAX, required: true }, n.text[l]);
        const count = () => { left.textContent = `Осталось знаков: ${NOTICE_MAX - input.value.length}`; };
        input.addEventListener('input', () => { n.text[l] = input.value; count(); preview(); dirty(); });
        count();
        return h('label', { class: 'fld wide' }, h('span', {}, label), input, left);
      }));
    }
    preview();
  }
  function preview() {
    const p = $('#noticePreview');
    const n = state.notice;
    p.hidden = !n || !n.text.cs.trim();
    if (!p.hidden) p.textContent = `На сайте с ${fmtDay(n.from)} по ${fmtDay(n.until)}: ${n.text.cs.trim()}`;
  }
  $('#noticeOn').addEventListener('change', e => {
    if (!state) return;
    if (e.target.checked) state.notice = draft || clone(orig.notice) || { from: state.today, until: '', text: { cs: '', en: '', ru: '' } };
    else { draft = state.notice; state.notice = null; }
    renderNotice();
    dirty();
  });

  /* ---------- save bar ---------- */
  function changes() {
    if (!state) return [];
    const out = [];
    state.services.forEach(s => {
      const o = orig.services.find(x => x.id === s.id);
      if (s.price !== o.price) out.push(`${nameOf(s.id)}: ${fmtPrice(o.price)} → ${fmtPrice(s.price)}`);
      if (s.minutes !== o.minutes) out.push(`${nameOf(s.id)}: ${o.minutes} → ${s.minutes} мин`);
    });
    if (JSON.stringify(state.hours) !== JSON.stringify(orig.hours)) out.push('Часы работы: ' + hoursText(state.hours));
    if (JSON.stringify(state.closures) !== JSON.stringify(orig.closures)) out.push('Выходные дни: ' + (state.closures.map(periodText).join(', ') || 'нет'));
    CONTACT_FIELDS.forEach(([k, label]) => {
      if (state.contacts[k].trim() !== orig.contacts[k]) out.push(`${label}: ${orig.contacts[k]} → ${state.contacts[k].trim()}`);
    });
    if (JSON.stringify(state.notice) !== JSON.stringify(orig.notice)) out.push('Объявление: ' + (state.notice ? state.notice.text.cs.trim() : 'убрать'));
    return out;
  }

  function dirty() {
    const n = changes().length;
    $('#savebar').hidden = n === 0;
    $('#saveText').textContent = n === 1 ? 'Одно несохранённое изменение' : `Несохранённых изменений: ${n}`;
  }

  function invalid() {
    for (const s of state.services) if (!Number.isInteger(s.price) || s.price < 50 || s.price > 20000) return `Проверьте цену «${nameOf(s.id)}»: от 50 до 20 000 Kč.`;
    for (const d of DAYS) { const x = state.hours[d]; if (x && !(x[0] && x[1] && x[0] < x[1])) return `${DAY_FULL[d]}: время начала должно быть раньше конца.`; }
    if (DAYS.every(d => !state.hours[d])) return 'Хотя бы один день должен быть рабочим.';
    for (const c of state.closures) {
      if (!c.from || !c.to) return 'Выходные дни: укажите обе даты или удалите строку.';
      if (c.from > c.to) return 'Выходные дни: первый день должен быть раньше последнего.';
    }
    if (digits(state.contacts.phone).length < 9) return 'Телефон: укажите номер с кодом страны.';
    if (!/^\S+@\S+\.\S{2,}$/.test(state.contacts.email.trim())) return 'E-mail: проверьте адрес.';
    if (!state.contacts.instagram.trim()) return 'Instagram: укажите имя профиля.';
    const n = state.notice;
    if (n) {
      if (!n.from || !n.until) return 'Объявление: укажите даты показа.';
      if (n.from > n.until) return 'Объявление: первый день должен быть раньше последнего.';
      const empty = NOTICE_LANGS.find(([l]) => !n.text[l].trim());
      if (empty) return `Объявление: заполните поле «${empty[1]}».`;
    }
    return null;
  }

  $('#discard').addEventListener('click', () => { state = { ...state, ...clone(orig) }; draft = null; renderAll(); status(''); });

  $('#save').addEventListener('click', async () => {
    const err = invalid();
    if (err) return status(err, 'bad');
    const list = changes();
    inGoogle = list.some(t => /^(Телефон|Часы работы|Выходные дни)/.test(t));
    if (!confirm('Сохранить и опубликовать на сайте?\n\n' + list.join('\n'))) return;
    const btn = $('#save');
    btn.disabled = true;
    status('Сохраняем…', 'warn');
    try {
      const r = await api('data', { method: 'POST', body: { base: state.base, services: state.services.map(s => ({ id: s.id, price: s.price, minutes: s.minutes })), hours: state.hours, contacts: state.contacts, closures: state.closures, notice: state.notice } });
      await loadData();
      if (r.unchanged) status('Изменений нет.');
      else { status('Сохранено. Сайт обновляется, обычно 1–2 минуты…', 'warn'); watchBuild(r.sha); }
    } catch (e) {
      status(e.message, 'bad');
    } finally {
      btn.disabled = false;
    }
  });

  // follow the GitHub build of a saved change until it is live
  let inGoogle = false;   // the change also has to be made in the Google profile
  function watchBuild(sha) {
    clearInterval(watching);
    const started = Date.now();
    watching = setInterval(async () => {
      try {
        const r = await api('history');
        const b = r.build;
        if (b && b.sha === sha && b.status === 'completed') {
          clearInterval(watching);
          if (b.conclusion === 'success') status('Готово: изменения на сайте. Если видите старые данные, обновите страницу сайта через минуту.' + (inGoogle ? ' Не забудьте исправить то же самое в Google-профиле.' : ''));
          else status('Сайт не обновился: ошибка сборки. Данные сохранены; напишите Алёне.', 'bad');
          if (!$('#tab-history').hidden) renderHistory(r);
        } else if (Date.now() - started > 8 * 60e3) {
          clearInterval(watching);
          status('Сборка идёт дольше обычного. Проверьте сайт позже или напишите Алёне.', 'warn');
        }
      } catch { /* keep trying */ }
    }, 10000);
  }

  window.addEventListener('beforeunload', e => { if (changes().length) { e.preventDefault(); e.returnValue = ''; } });

  /* ---------- leads ---------- */
  let leadFilter = '';
  async function loadLeads() {
    const box = $('#leads');
    try {
      const r = await api('leads' + (leadFilter ? '?status=' + leadFilter : ''));
      const counts = Object.fromEntries(r.counts.map(c => [c.status, c.n]));
      const total = r.counts.reduce((a, c) => a + c.n, 0);
      setNewCount(counts.new || 0);
      $('#leadFilters').replaceChildren(
        h('button', { 'aria-pressed': String(!leadFilter), onclick: () => { leadFilter = ''; loadLeads(); } }, `Все (${total})`),
        ...Object.entries(STATUS).map(([k, v]) => h('button', { 'aria-pressed': String(leadFilter === k), onclick: () => { leadFilter = k; loadLeads(); } }, `${v} (${counts[k] || 0})`)),
      );
      box.replaceChildren(...(r.items.length ? r.items.map(leadCard) : [h('p', { class: 'empty' }, 'Заявок нет.')]));
    } catch (e) {
      box.replaceChildren(h('p', { class: 'empty' }, e.message));
    }
  }

  function leadCard(l) {
    const sel = h('select', { 'aria-label': 'Статус' }, Object.entries(STATUS).map(([k, v]) => h('option', { value: k, selected: k === l.status }, v)));
    const note = h('input', { type: 'text', placeholder: 'Заметка (видна только здесь)', value: l.note || '', maxlength: 1000 });
    const card = h('article', { class: 'lead st-' + l.status },
      h('header', {}, h('span', { class: 'who' }, l.name || '—'), h('span', { class: 'when' }, fmtDate(l.created_at))),
      h('div', { class: 'contact' },
        l.phone ? h('a', { href: 'tel:' + l.phone.replace(/[^\d+]/g, '') }, l.phone) : null,
        l.phone ? h('a', { href: 'https://wa.me/' + l.phone.replace(/\D/g, ''), target: '_blank', rel: 'noopener' }, 'WhatsApp') : null,
        l.email ? h('a', { href: 'mailto:' + l.email }, l.email) : null),
      l.treatment ? h('div', {}, 'Процедура: ', h('b', {}, l.treatment)) : null,
      l.message ? h('div', { class: 'msg' }, l.message) : null,
      h('div', { class: 'act' }, sel, note));
    const save = async () => {
      try {
        await api('leads', { method: 'POST', body: { id: l.id, status: sel.value, note: note.value } });
        l.status = sel.value;
        card.className = 'lead st-' + l.status;
        status('Заявка обновлена.');
        if (leadFilter && leadFilter !== l.status) loadLeads();
      } catch (e) { status(e.message, 'bad'); }
    };
    sel.addEventListener('change', save);
    note.addEventListener('change', save);
    return card;
  }

  function setNewCount(n) {
    const b = $('#newCount');
    b.hidden = !n;
    b.textContent = n;
  }

  /* ---------- history ---------- */
  async function loadHistory() {
    try { renderHistory(await api('history')); } catch (e) { $('#history').replaceChildren(h('p', { class: 'empty' }, e.message)); }
  }

  // "Admin: bukalni-masaz 800→900 Kč, wed 9:00-20:00" -> readable Russian
  function humanize(msg) {
    return msg
      .replace(/^Admin: restore data from ([0-9a-f]+)/, 'Возврат к версии $1')
      .replace(/^Admin: /, '')
      .replace(/\bclosed days\b/, 'выходные дни').replace(/\bnotice off\b/, 'объявление убрано').replace(/\bnotice\b/, 'объявление')
      .replace(/\bphone\b/, 'телефон').replace(/\bwhatsapp\b/, 'WhatsApp').replace(/\bemail\b/, 'e-mail').replace(/\binstagram\b/, 'Instagram')
      .replace(/\b([a-z]+(?:-[a-z]+)+)\b/g, id => (state && state.names[id] ? nameOf(id) : id));
  }

  function renderHistory(r) {
    const box = $('#history');
    if (!r.items.length) return box.replaceChildren(h('p', { class: 'empty' }, 'Изменений пока не было.'));
    box.replaceChildren(...r.items.map((c, i) => h('div', { class: 'hist' },
      h('div', {}, h('div', { class: 'when' }, fmtDate(c.at) + (i === 0 ? ' · текущая версия' : '')), h('div', { class: 'msg' }, humanize(c.message))),
      i === 0 ? h('span') : h('button', { class: 'small', onclick: () => restore(c) }, 'Вернуть'))));
  }

  async function restore(c) {
    if (changes().length) return status('Сначала сохраните или отмените текущие изменения.', 'warn');
    if (!confirm('Вернуть цены, часы, выходные, контакты и объявление к состоянию на ' + fmtDate(c.at) + '?')) return;
    try {
      status('Возвращаем…', 'warn');
      const r = await api('history', { method: 'POST', body: { sha: c.sha } });
      await loadData();
      loadHistory();
      if (r.unchanged) return status('Данные уже такие, менять нечего.');
      status('Версия возвращена. Сайт обновляется…', 'warn');
      watchBuild(r.sha);
    } catch (e) { status(e.message, 'bad'); }
  }

  /* ---------- start ---------- */
  async function loadData() {
    const r = await api('data');
    const data = { services: r.services, hours: r.hours, contacts: r.contacts, closures: r.closures.filter(c => c.to >= r.today), notice: r.notice };
    state = { base: r.base, today: r.today, names: r.names, ...clone(data) };
    orig = clone(data);
    draft = null;
    renderAll();
  }
  function renderAll() { renderPrices(); renderHours(); renderClosures(); renderContacts(); renderNotice(); dirty(); }

  (async () => {
    let tab = 'prices';
    try { tab = localStorage.getItem('admin-tab') || tab; } catch { /* private mode */ }
    try {
      await loadData();
      showTab(tab);
      api('leads?status=new').then(r => setNewCount((r.counts.find(c => c.status === 'new') || {}).n || 0)).catch(() => {});
    } catch (e) {
      status(e.message, 'bad');
    }
  })();
})();
