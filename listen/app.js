/* ============================================================
   听力馆 · 试听页逻辑（设计原型，不上线）
   ------------------------------------------------------------
   正式接入时，这里的交互迁进 js/listen.js、页面骨架迁进 listen.html。
   四种体验：
     熏听  看画面听整段：按 cues 逐句高亮、说话的人会动、中文默认藏起来（点了才显示）
     精听  逐题做：进题自动放一遍；放音次数按站的规矩（第 1–4 站不限，5–6 站 3 遍，7 站起 2 遍）
           答完给反馈 +「再听这句」（证据句回放，不占放音次数）+ 可看原文
     冲刺  第 10 站仿真卷：每部分先放「题目要求」（考试播音），只放 2 遍，交卷才出成绩，再逐题复盘
     声线  18 个角色逐个试听 + 多人对话 +「谁和谁比较像」表 —— 最后要人耳确认
   语法和 app.js 同一档：不用 flat/flatMap、?.、??。
   数据：data.js（LISTEN_DEMO，由 tools/build-listen-data.js --demo 生成，音轨里带 cues）
   ============================================================ */
(function () {
  'use strict';
  const D = typeof LISTEN_DEMO !== 'undefined' ? LISTEN_DEMO : null, CAST = (D && D.cast) || {}, LEVELS = (D && D.index.levels) || [], TASKS = (D && D.index.tasks) || {}, PIC = (D && D.pic) || {};
  const EXTRA_PIC = { 'ice cream': '🍦' };                       // 站内词库和场景表情都没有的图（pics-extra.json 登记过）
  const KIND = { topic: '主题关', mix: '混合关', test: '阶段测试', paper: '仿真卷' };
  const PRAISE = ['太棒了！', '听得太准啦！', '小耳朵真灵！', '答对啦！'];
  const byId = {}, byLv = {};
  D.units.forEach(u => { byId[u.id] = u; (byLv[u.lv] = byLv[u.lv] || []).push(u); });
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const lvOf = n => { for (let i = 0; i < LEVELS.length; i++) if (LEVELS[i].lv === n) return LEVELS[i]; return LEVELS[0]; };
  const tName = tt => (TASKS && TASKS[tt]) ? (tt + ' ' + TASKS[tt].zh) : String(tt);
  const maxPlays = lv => { const m = /^(\d+)/.exec(lvOf(lv).plays); return m ? Number(m[1]) : 0; };     // 0 = 不限
  const trackOf = (u, id) => u.tracks.filter(t => t.id === id)[0];
  const whoName = (u, t, g) => (g && g.as) || (CAST[g.who] ? CAST[g.who].zh : g.who);
  const avatarOf = w => {
    if (CAST[w]) return CAST[w].emoji || '🙂';
    const k = Object.keys(CAST).filter(r => CAST[r].id === w)[0];
    return k ? CAST[k].emoji : '🙂';
  };
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* ---------- 词图：和主站 iconOf 同口径（词库表情 → 场景表情 → 新画的图） ---------- */
  const emojiOf = w => { w = String(w).toLowerCase(); return PIC[w] || PROP_EMOJI[w] || CLS_EMOJI[w] || EXTRA_PIC[w] || ''; };
  const picHTML = w => '<span class="wsvg emj" role="img" aria-label="' + esc(w) + '">' + esc(emojiOf(w) || '🖼️') + '</span>';
  const colorHTML = c => '<span class="swatch" style="background:' + (WORD_COLOR_L[c] || '#CCC') + '"></span>';
  const clockHTML = (h, m) => {
    const hand = (ang, len, w, col) => { const r = ang * Math.PI / 180; return '<line x1="52" y1="52" x2="' + (52 + len * Math.sin(r)).toFixed(1) + '" y2="' + (52 - len * Math.cos(r)).toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; };
    let ticks = '';
    [0, 90, 180, 270].forEach(a => { const r = a * Math.PI / 180; ticks += '<line x1="' + (52 + 39 * Math.sin(r)).toFixed(1) + '" y1="' + (52 - 39 * Math.cos(r)).toFixed(1) + '" x2="' + (52 + 45 * Math.sin(r)).toFixed(1) + '" y2="' + (52 - 45 * Math.cos(r)).toFixed(1) + '" stroke="#6B7280" stroke-width="3"/>'; });
    return '<svg class="clock" viewBox="0 0 104 104" role="img" aria-label="钟面">' +
      '<circle cx="52" cy="52" r="48" fill="#fff" stroke="#B9C3D6" stroke-width="4"/>' + ticks +
      hand(((h % 12) + m / 60) * 30, 26, 5, '#2D3142') + hand(m * 6, 38, 4, '#FF6B6B') + '<circle cx="52" cy="52" r="4" fill="#2D3142"/></svg>';
  };
  const posHTML = (item, prep, base) => {
    const eI = emojiOf(item) || '❓', eB = emojiOf(base) || '📦';
    const txt = (x, y, s, e) => '<text x="' + x + '" y="' + y + '" font-size="' + s + '" text-anchor="middle">' + e + '</text>';
    const P = {
      'on': [52, 80, 40, 52, 40, 30], under: [52, 34, 40, 52, 70, 30], in: [52, 56, 44, 52, 58, 22],
      behind: [62, 64, 40, 32, 32, 26], 'in front of': [40, 44, 36, 70, 72, 34],
      near: [74, 56, 38, 30, 54, 30], 'next to': [74, 56, 38, 30, 54, 30], beside: [74, 56, 38, 30, 54, 30],
      above: [52, 68, 40, 52, 26, 30], over: [52, 68, 40, 52, 26, 30], below: [52, 30, 40, 52, 70, 30]
    }[prep];
    if (prep === 'between') return '<svg class="pos" viewBox="0 0 104 84">' + txt(22, 62, 26, eB) + txt(52, 48, 28, eI) + txt(82, 62, 26, eB) + '</svg>';
    if (!P) return picHTML(item);
    const dim = prep === 'behind' ? ' opacity=".55"' : '';
    return '<svg class="pos" viewBox="0 0 104 84" role="img" aria-label="' + esc(item + ' ' + prep + ' ' + base) + '">' +
      (prep === 'behind' ? txt(P[3], P[4], P[5], eI) + txt(P[0], P[1], P[2], eB) : txt(P[0], P[1], P[2], eB) + '<g' + dim + '>' + txt(P[3], P[4], P[5], eI) + '</g>') + '</svg>';
  };
  const optHTML = o => {
    if (o.w !== undefined) return picHTML(o.w);
    if (o.ws) {
      const m = String(o.ws[1]);
      if (/^\d+$/.test(m)) return '<span class="emjs">' + new Array(Math.min(Number(m), 10) + 1).join(picHTML(o.ws[0])) + '</span>';
      if (WORD_COLOR_L[m]) return '<span class="row" style="gap:8px">' + colorHTML(m) + picHTML(o.ws[0]) + '</span>';
      return picHTML(o.ws[0]);
    }
    if (o.t !== undefined) return '<span class="txt">' + esc(o.t) + '</span>';
    if (o.n !== undefined) return '<span class="txt">' + esc(o.n) + '</span>';
    if (o.clock) return clockHTML(o.clock[0], o.clock[1]);
    if (o.color) return colorHTML(o.color);
    if (o.pos) return posHTML(o.pos[0], o.pos[1], o.pos[2]);
    if (o.tf !== undefined) return '<span class="tf">' + (o.tf ? '✓' : '✗') + '</span><span>' + (o.tf ? '对' : '错') + '</span>';
    if (o.who) return '<span class="avbox"><span class="av">' + avatarOf(o.who) + '</span>' + esc(o.who) + '</span>';
    return '<span class="txt">?</span>';
  };
  const optText = o => o.t !== undefined ? o.t : o.n !== undefined ? String(o.n) : o.w !== undefined ? o.w : o.ws ? o.ws.join(' ') : o.clock ? o.clock.join(':') : o.color || (o.pos ? o.pos.join(' ') : o.who || (o.tf ? '对' : '错'));

  /* ---------- 音频：一条 <audio> 走天下；cue 回放靠 currentTime ---------- */
  const AU = new Audio();
  AU.preload = 'auto';
  const now = { unit: null, track: null, stopAt: 0, onend: null };
  const srcOf = (u, t) => 'audio/' + u.id + '_' + t.id + '.mp3';
  function playTrack(u, t, fromMs, toMs, onend) {
    now.unit = u; now.track = t; now.stopAt = toMs || 0; now.onend = onend || null;
    AU.src = srcOf(u, t);
    AU.currentTime = Math.max(0, fromMs || 0) / 1000;
    const p = AU.play();
    if (p && p.catch) p.catch(() => {});
  }
  function playSeg(u, t, i) { const c = t.cues[i]; playTrack(u, t, Math.max(0, c[0] - 120), c[1] + 260); }
  function stopAudio() { now.stopAt = 0; now.onend = null; AU.pause(); }
  let tickFn = null;
  const tick = () => { if (tickFn) tickFn(AU.currentTime * 1000, now.track); };
  AU.addEventListener('timeupdate', () => {
    if (now.stopAt && AU.currentTime * 1000 >= now.stopAt) { AU.pause(); now.stopAt = 0; const f = now.onend; now.onend = null; if (f) f(); }
    tick();
  });
  AU.addEventListener('ended', () => { const f = now.onend; now.onend = null; if (f) f(); tick(); });
  (function loop() { if (!AU.paused) tick(); requestAnimationFrame(loop); })();

  /* ---------- 视图切换 ---------- */
  let current = null;
  function go(view, arg) {
    if (current && current.leave) current.leave();
    stopAudio(); tickFn = null;
    $$('.nav-link').forEach(b => b.classList.toggle('on', b.getAttribute('data-go') === (view === 'stage' ? 'home' : view)));
    ['home', 'stage', 'voices'].forEach(v => { $('#view-' + v).hidden = (v !== view); });
    current = { home: homeView, stage: stageView, voices: voicesView }[view](arg);
    window.scrollTo(0, 0);
  }
  $$('.nav-link').forEach(b => b.addEventListener('click', () => go(b.getAttribute('data-go'))));

  /* ================= 选关 ================= */
  let homeLv = 1;
  function homeView() {
    const st = $('#stations');
    st.innerHTML = '';
    LEVELS.forEach(L => {
      const n = (byLv[L.lv] || []).length;
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip' + (L.lv === homeLv ? ' on' : '');
      b.innerHTML = L.emoji + ' 第 ' + L.lv + ' 站 ' + esc(L.name) + (n ? ' · ' + n + ' 关' : '');
      b.addEventListener('click', () => { homeLv = L.lv; homeView(); });
      st.appendChild(b);
    });
    const L = lvOf(homeLv), us = byLv[homeLv] || [], box = $('#units');
    box.innerHTML = '<div class="card" style="margin-top:12px"><h2>' + L.emoji + ' 第 ' + L.lv + ' 站 · ' + esc(L.name) +
      '<small>' + esc(L.stage) + ' · ' + esc(L.band) + ' · ' + esc(L.suit) + ' · 语速约 ' + L.wpm + ' 词/分钟 · 每关 ' + L.words[0] + '–' + L.words[1] + ' 词 · 放音 ' + esc(L.plays) + ' · ' + esc(L.speakers) + '</small></h2>' +
      '<p class="note" style="margin:4px 0 0">' + esc(L.goal) + '<br>画面支持：' + esc(L.support) + '　题型：' + L.taskList.map(t => esc(tName(t))).join('、') + '</p></div>';
    if (!us.length) {
      box.insertAdjacentHTML('beforeend', '<div class="card"><p class="note" style="margin:0">这一站还没有样例。样例是给实现方当「标准答案」用的；正式生产时每一站 50 关都按大纲（syllabus.json）逐关写。</p></div>');
      return;
    }
    us.forEach(u => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'ucard';
      b.innerHTML = '<div class="u-top"><span class="u-ic">' + u.icon + '</span><span>' + esc(u.zh) + '</span></div>' +
        '<div class="u-sub">' + u.id + ' · ' + (KIND[u.kind] || u.kind) + ' · ' + u.qs.length + ' 题 · ' +
        (u.pre && u.pre.length ? '听前词卡：' + u.pre.map(p => esc(p.w)).join(' / ') : '没有听前词卡') + '</div>' +
        '<div class="u-tags">' + u.tt.map(t => '<span>' + esc(tName(t)) + '</span>').join('') + '</div>';
      b.addEventListener('click', () => go('stage', { unit: u, mode: u.kind === 'paper' ? 'paper' : 'listen' }));
      box.appendChild(b);
    });
  }

  /* ================= 关卡：熏听 / 精听 / 冲刺 ================= */
  function stageView(arg) {
    const u = arg.unit, root = $('#view-stage'), L = lvOf(u.lv), isPaper = u.kind === 'paper';
    let mode = arg.mode || 'listen';
    const head = () => '<button class="btn ghost sm" id="back" type="button">← 选关</button>' +
      '<div class="page-title" style="margin:8px 0 4px"><h1 style="font-size:1.3rem">' + u.icon + ' ' + esc(u.zh) + '</h1>' +
      '<p>第 ' + u.lv + ' 站 ' + esc(L.name) + ' · ' + u.id + ' · 语速约 ' + L.wpm + ' 词/分钟 · 放音 ' + esc(L.plays) + '</p></div>' +
      '<div class="tabs">' +
      (isPaper ? '<button class="tab' + (mode === 'paper' ? ' on' : '') + '" data-m="paper" type="button">🏁 冲刺</button>' : '<button class="tab' + (mode === 'quiz' ? ' on' : '') + '" data-m="quiz" type="button">✏️ 精听</button>') +
      '<button class="tab' + (mode === 'listen' ? ' on' : '') + '" data-m="listen" type="button">👂 熏听</button></div>';
    const mount = html => { root.innerHTML = head() + html; $('#back').addEventListener('click', () => go('home')); $$('.tab', root).forEach(b => b.addEventListener('click', () => { mode = b.getAttribute('data-m'); run(); })); };
    function run() { tickFn = null; stopAudio(); if (mode === 'listen') listen(); else quiz(mode === 'paper'); }

    /* ---------- 熏听 ---------- */
    function listen() {
      const tracks = u.tracks.filter(t => /^t\d+$/.test(t.id));
      let ti = Math.max(0, arg.track ? tracks.map(t => t.id).indexOf(arg.track) : 0), si = -1, auto = true;
      let t = tracks[ti];
      mount('<div class="card"><div class="scene" id="sc"></div><div class="spk-chip" id="spk" hidden></div><ol class="lines" id="lines"></ol>' +
        '<div class="row" style="margin-top:10px"><button class="btn mint" id="playAll" type="button">▶ 从头播放</button>' +
        '<button class="btn ghost sm" id="prev" type="button">⏮ 上一句</button><button class="btn ghost sm" id="again" type="button">🔁 重听这句</button><button class="btn ghost sm" id="next" type="button">⏭ 下一句</button>' +
        '<button class="btn ghost sm" id="zh" type="button">🈶 中文</button><button class="btn ghost sm" id="autoB" type="button">🔗 自动连播</button></div>' +
        '<div class="tchips" id="tchips"></div><p class="hint">💡 ' + esc(u.tip) + (u.pre && u.pre.length ? '　听前词卡：' + u.pre.map(p => esc(p.w) + '（' + esc(p.zh) + '）').join('、') : '') + '</p></div>');
      const lines = () => {
        $('#lines').innerHTML = t.segs.map((g, k) => '<li data-k="' + k + '" tabindex="0"><span class="no">' + (k + 1) + '</span><span>' + esc(g.en) + '<span class="zh">' + esc(g.zh) + '</span></span></li>').join('');
        $$('#lines li').forEach(li => {
          const open = () => { si = Number(li.getAttribute('data-k')); paint(); playSeg(u, t, si); };
          li.addEventListener('click', open);
          li.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
        });
      };
      const chips = () => {
        $('#tchips').innerHTML = tracks.map((x, k) => '<button class="chip' + (k === ti ? ' on' : ' soft') + '" type="button" data-k="' + k + '">音轨 ' + (k + 1) + '：' + esc(x.segs[0].en.slice(0, 16)) + (x.segs[0].en.length > 16 ? '…' : '') + '</button>').join('');
        $$('#tchips .chip').forEach(c => c.addEventListener('click', () => { ti = Number(c.getAttribute('data-k')); t = tracks[ti]; si = -1; lines(); chips(); paint(); playTrack(u, t, 0, 0, onEnd); }));
      };
      const paint = () => {
        $$('#lines li').forEach((li, k) => li.classList.toggle('on', k === si));
        const g = t.segs[si], chip = $('#spk');
        if (!g) { chip.hidden = true; $('#sc').innerHTML = drawSceneL(u.art || 'home|ming,lili||·'); return; }
        chip.hidden = false;
        chip.innerHTML = '<span class="av">' + avatarOf(g.who) + '</span>' + esc(whoName(u, t, g));
        $('#sc').innerHTML = drawSceneL(g.art || u.art || 'home|ming,lili||·', g.who);
      };
      const onEnd = () => { si = -1; paint(); if (auto && ti < tracks.length - 1) { ti++; t = tracks[ti]; si = -1; lines(); chips(); playTrack(u, t, 0, 0, onEnd); } };
      tickFn = ms => {
        if (now.track !== t) return;
        let k = -1;
        for (let i = 0; i < t.cues.length; i++) if (ms >= t.cues[i][0] - 40 && ms < t.cues[i][1] + 200) k = i;
        if (k >= 0 && k !== si) { si = k; paint(); }
      };
      $('#playAll').addEventListener('click', () => { ti = 0; t = tracks[ti]; si = -1; lines(); chips(); playTrack(u, t, 0, 0, onEnd); });
      $('#again').addEventListener('click', () => { if (si >= 0) playSeg(u, t, si); else playTrack(u, t, 0, 0, onEnd); });
      $('#prev').addEventListener('click', () => { si = Math.max(0, si - 1); paint(); playSeg(u, t, si); });
      $('#next').addEventListener('click', () => { si = Math.min(t.segs.length - 1, si + 1); paint(); playSeg(u, t, si); });
      $('#zh').addEventListener('click', () => { document.body.classList.toggle('show-zh'); $('#zh').classList.toggle('on'); });
      $('#autoB').addEventListener('click', () => { auto = !auto; $('#autoB').classList.toggle('on'); });
      $('#autoB').classList.add('on');
      lines(); chips(); paint();
      playTrack(u, t, 0, 0, onEnd);
    }

    /* ---------- 精听 / 冲刺 ---------- */
    function quiz(paper) {
      const qs = u.qs, limit = maxPlays(u.lv), res = [];
      let i = 0, cur = null, lastPart = null, finish = null;
      const evList = q => {
        if (q.t === 'judge') return q.items.filter(x => !x.a).map(x => x.ev);
        if (q.t === 'cloze') return q.rows.map(r => r.ev);
        if (q.t === 'order') return q.opts.map((x, k) => q.a.indexOf(k));
        if (q.t === 'match') return q.ev || [];
        return q.ev === undefined ? [] : (Array.isArray(q.ev) ? q.ev : [q.ev]);
      };
      const evBtn = (tr, k, label) => { const g = tr.segs[k]; return '<div class="fb-row"><span class="who">' + avatarOf(g.who) + '</span><span><span class="en">' + esc(g.en) + '</span><span class="zh" style="display:block">' + esc(whoName(u, tr, g)) + '：' + esc(g.zh) + '</span></span><button class="btn sm lemon" data-ev="' + k + '" type="button">🔊 ' + (label || '再听这句') + '</button></div>'; };
      const bindEv = (tr, box, once) => { $$('[data-ev]', box).forEach(b => b.addEventListener('click', () => { playSeg(u, tr, Number(b.getAttribute('data-ev'))); if (once) b.disabled = true; })); };

      /* --- 各题型的作答区：返回 { result, lock, readout } --- */
      function rChoice(q, tr, box) {
        box.innerHTML = '<div class="opts">' + q.opts.map((o, k) => '<button class="opt" type="button" data-i="' + k + '">' + optHTML(o) + '</button>').join('') + '</div>';
        const btns = $$('.opt', box); let pickI = -1;
        btns.forEach(b => b.addEventListener('click', () => { if (cur.done) return; stopAudio(); pickI = Number(b.getAttribute('data-i')); finish(); }));
        return {
          result: () => ({ ok: pickI === q.a, ev: (evList(q)[0] === undefined ? -1 : evList(q)[0]), detail: optText(q.opts[q.a]) }),
          lock: r => { btns.forEach(x => { x.disabled = true; }); btns[q.a].classList.add(r.ok ? 'ok' : 'show'); if (!r.ok && pickI >= 0) btns[pickI].classList.add('bad'); },
          readout: () => optText(q.opts[q.a])
        };
      }
      function rJudge(q, tr, box) {
        const pick = [];
        box.innerHTML = q.items.map((it, r) => '<div class="jrow" data-r="' + r + '"><span class="jt">' + esc(it.en) + '<span class="zh">' + esc(it.zh) + '</span></span>' +
          '<button class="tfbtn y" type="button" aria-label="对">✓</button><button class="tfbtn n" type="button" aria-label="错">✗</button></div>').join('');
        $$('.jrow', box).forEach(row => {
          const r = Number(row.getAttribute('data-row')), f = v => { if (cur.done) return; pick[r] = v; $('.tfbtn.y', row).classList.toggle('on', v === true); $('.tfbtn.n', row).classList.toggle('on', v === false); if (pick.length === q.items.length && pick.every(x => x !== undefined)) { stopAudio(); finish(); } };
          $('.tfbtn.y', row).addEventListener('click', () => f(true));
          $('.tfbtn.n', row).addEventListener('click', () => f(false));
        });
        return {
          result: () => { const w = q.items.map((it, r) => it.a !== pick[r]); return { ok: w.every(x => !x), ev: w.some(Boolean) ? q.items[w.indexOf(true)].ev : q.items[0].ev, detail: '' }; },
          lock: r => { $$('.jrow', box).forEach(row => { const k = Number(row.getAttribute('data-row')); $$('.tfbtn', row).forEach(b => { b.disabled = true; b.classList.add(b.classList.contains('y') === q.items[k].a ? 'ok' : 'bad'); }); }); },
          readout: () => ''
        };
      }
      function rOrder(q, tr, box) {
        const order = q.opts.map((x, k) => k).sort((a, b) => q.a[a] - q.a[b]);
        let seq = [];
        box.innerHTML = '<div class="opts">' + q.opts.map((o, k) => '<button class="opt" type="button" data-i="' + k + '">' + optHTML(o) + '<span class="onum"></span></button>').join('') + '</div>' +
          '<div class="row"><span class="hint">按听到的先后，依次点图。</span><button class="btn ghost sm" id="reorder" type="button">重来</button></div>';
        const btns = $$('.opt', box);
        const show = () => btns.forEach((b, k) => { const p = seq.indexOf(k); b.classList.toggle('sel', p >= 0); $('.onum', b).textContent = p >= 0 ? '第 ' + (p + 1) : ''; });
        btns.forEach(b => b.addEventListener('click', () => { const k = Number(b.getAttribute('data-i')); if (cur.done || seq.indexOf(k) >= 0) return; seq.push(k); show(); if (seq.length === btns.length) { stopAudio(); finish(); } }));
        $('#reorder', box).addEventListener('click', () => { if (cur.done) return; seq = []; show(); });
        return {
          result: () => ({ ok: seq.every((k, p) => k === order[p]), ev: evList(q)[seq.findIndex((k, p) => k !== order[p])] === undefined ? 0 : evList(q)[seq.findIndex((k, p) => k !== order[p])], detail: order.map(k => optText(q.opts[k])).join(' → ') }),
          lock: r => { btns.forEach(b => { b.disabled = true; }); if (!r.ok) { seq = order.slice(); show(); btns.forEach(b => b.classList.add('show')); } else btns.forEach(b => b.classList.add('ok')); },
          readout: () => order.map(k => optText(q.opts[k])).join(' → ')
        };
      }
      function rMatch(q, tr, box) {
        const pairs = q.left.map(() => -1); let selL = -1;
        const itemHTML = x => x.w !== undefined ? picHTML(x.w) : x.who !== undefined ? '<span class="av">' + avatarOf(x.who) + '</span>' : esc(x.t);
        box.innerHTML = '<div class="match"><div class="mcol" id="mL">' + q.left.map((x, k) => '<button class="mitem" type="button" data-l="' + k + '">' + itemHTML(x) + '<span class="pno"></span></button>').join('') + '</div>' +
          '<div class="mcol" id="mR">' + q.right.map((x, k) => '<button class="mitem" type="button" data-r="' + k + '">' + itemHTML(x) + '</button>').join('') + '</div></div>' +
          '<div class="row"><span class="hint">先点左边一个人，再点右边对应的一项。</span><button class="btn mint" id="msub" type="button" disabled>确定</button></div>';
        const show = () => {
          $$('#mL .mitem', box).forEach(b => { const k = Number(b.getAttribute('data-l')); b.classList.toggle('sel', k === selL); $('.pno', b).textContent = pairs[k] >= 0 ? (k + 1) : ''; });
          $$('#mR .mitem', box).forEach(b => { const k = Number(b.getAttribute('data-r')); b.classList.toggle('sel', pairs.indexOf(k) >= 0); });
          $('#msub', box).disabled = pairs.some(x => x < 0);
        };
        $$('#mL .mitem', box).forEach(b => b.addEventListener('click', () => { if (cur.done) return; const k = Number(b.getAttribute('data-l')); if (pairs[k] >= 0) pairs[k] = -1; selL = k; show(); }));
        $$('#mR .mitem', box).forEach(b => b.addEventListener('click', () => { if (cur.done || selL < 0) return; const k = Number(b.getAttribute('data-r')); if (pairs.indexOf(k) >= 0) return; pairs[selL] = k; selL = -1; show(); }));
        $('#msub', box).addEventListener('click', () => { if (cur.done) return; stopAudio(); finish(); });
        return {
          result: () => { const w = pairs.some((p, k) => p !== q.a[k]); return { ok: !w, ev: w ? q.ev[pairs.findIndex((p, k) => p !== q.a[k])] : q.ev[0], detail: '' }; },
          lock: r => {
            for (let k = 0; k < pairs.length; k++) pairs[k] = q.a[k];
            selL = -1; show();
            $$('#mL .mitem, #mR .mitem', box).forEach(b => { b.disabled = true; b.classList.add(r.ok ? 'ok' : 'show'); });
          },
          readout: () => ''
        };
      }
      function rCloze(q, tr, box) {
        const fill = q.rows.map(() => -1); let sel = -1;
        box.innerHTML = q.rows.map((r, k) => '<div class="crow"><span class="lab">' + esc(r.label) + '<small>' + esc(r.zh) + '</small></span><button class="blank" type="button" data-b="' + k + '"></button></div>').join('') +
          '<div class="bankc">' + q.bank.map((c, k) => '<button class="chip" type="button" data-c="' + k + '">' + esc(c) + '</button>').join('') + '</div>' +
          '<div class="row"><span class="hint">点一个词，它就会填进选中的空里；点填好的空可以放回去。</span><button class="btn mint" id="csub" type="button" disabled>确定</button></div>';
        const show = () => {
          $$('.blank', box).forEach(b => { const k = Number(b.getAttribute('data-b')); b.textContent = fill[k] >= 0 ? q.bank[fill[k]] : ''; b.classList.toggle('sel', k === sel); });
          $$('.bankc .chip', box).forEach(c => c.classList.toggle('used', fill.indexOf(Number(c.getAttribute('data-c'))) >= 0));
          $('#csub', box).disabled = fill.some(x => x < 0);
        };
        $$('.blank', box).forEach(b => b.addEventListener('click', () => { if (cur.done) return; const k = Number(b.getAttribute('data-b')); if (fill[k] >= 0) fill[k] = -1; else sel = k; show(); }));
        $$('.bankc .chip', box).forEach(c => c.addEventListener('click', () => {
          if (cur.done) return;
          let k = sel >= 0 && fill[sel] < 0 ? sel : fill.indexOf(-1);
          if (k < 0) return;
          fill[k] = Number(c.getAttribute('data-c')); sel = fill.indexOf(-1); show();
        }));
        $('#csub', box).addEventListener('click', () => { if (cur.done) return; stopAudio(); finish(); });
        return {
          result: () => { const w = q.rows.some((r, k) => String(q.bank[fill[k]]).toLowerCase() !== String(r.a).toLowerCase()); return { ok: !w, ev: w ? q.rows[q.rows.findIndex((r, k) => String(q.bank[fill[k]]).toLowerCase() !== String(r.a).toLowerCase())].ev : q.rows[0].ev, detail: '' }; },
          lock: r => { sel = -1; show(); $$('.blank', box).forEach((b, k) => { b.disabled = true; b.classList.add(String(q.bank[fill[k]]).toLowerCase() === String(q.rows[k].a).toLowerCase() ? 'ok' : 'bad'); b.textContent = r.ok ? b.textContent : q.rows[k].a + (String(q.bank[fill[k]]).toLowerCase() === String(q.rows[k].a).toLowerCase() ? '' : '（你填的：' + q.bank[fill[k]] + '）'); }); $$('.bankc .chip', box).forEach(c => c.disabled = true); },
          readout: () => ''
        };
      }
      function rType(q, tr, box) {
        box.innerHTML = '<input class="typein" id="tin" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + (q.key === 'num' ? '写数字' : '写字母') + '" aria-label="' + esc(q.zh || q.q) + '">' +
          '<div class="row" style="margin-top:10px"><span class="hint">' + esc(q.zh || '') + '</span><button class="btn mint" id="tsub" type="button">确定</button></div>';
        const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/^0+(\d)/, '$1');
        const okk = () => norm($('#tin').value) === norm(q.a) || (q.key === 'num' && Number($('#tin').value) === Number(q.a));
        const sub = () => { if (cur.done) return; stopAudio(); finish(); };
        $('#tin', box).addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sub(); } });
        $('#tin', box).addEventListener('input', () => { if (q.key === 'num') $('#tin', box).value = $('#tin', box).value.replace(/[^\d:]/g, ''); else $('#tin', box).value = $('#tin', box).value.replace(/[^a-zA-Z ]/g, ''); });
        $('#tsub', box).addEventListener('click', sub);
        setTimeout(() => { try { $('#tin', box).focus(); } catch (e) {} }, 200);
        return {
          result: () => ({ ok: okk(), ev: evList(q)[0] === undefined ? -1 : evList(q)[0], detail: String(q.a) }),
          lock: r => { const tin = $('#tin', box); tin.disabled = true; tin.classList.add(r.ok ? 'ok' : 'bad'); if (!r.ok) tin.value = String(q.a) + (tin.value ? '（你写的：' + tin.value + '）' : ''); },
          readout: () => String(q.a)
        };
      }

      function render() {
        const q = qs[i], tr = trackOf(u, q.track);
        cur = { q: q, tr: tr, plays: 0, done: false };
        const part = (paper && q.part != null && u.parts) ? u.parts[q.part - 1] : null;
        mount('<div class="card">' + (part ? '<div class="part-head"><b>第 ' + part.n + ' 部分 · ' + esc(part.zh) + '（' + part.nq + ' 题 · ' + esc(tName(part.tt)) + '）</b>题目要求：' + esc(part.say) + '</div>' : '') +
          '<div class="q-head"><span class="tt">' + esc(tName(q.tt)) + '</span>' + (part ? '<button class="chip soft" id="againP" type="button">🔊 重听题目要求</button>' : '') + '<span class="prog">' + (i + 1) + ' / ' + qs.length + '</span></div>' +
          '<div class="row"><button class="btn coral" id="playB" type="button">▶ 播放</button><span class="hint" id="playN"></span></div>' +
          '<p class="q-prompt">' + esc(q.q) + '</p>' + (q.pic ? '<div style="text-align:center;margin:6px 0">' + picHTML(q.pic.w) + '</div>' : '') +
          '<div id="opts"></div><div id="fb"></div><div id="nav" class="row"></div></div>');
        const ctl = { choice: rChoice, judge: rJudge, order: rOrder, match: rMatch, cloze: rCloze, type: rType }[q.t](q, tr, $('#opts'));
        const playN = () => { $('#playN').textContent = limit ? '这道题还可听 ' + Math.max(0, limit - cur.plays) + ' 次' : '这道题可以反复听'; $('#playB').disabled = !!limit && cur.plays >= limit; };
        const play = () => { if (limit && cur.plays >= limit) return; cur.plays++; playTrack(u, tr, 0, 0); playN(); };
        $('#playB').addEventListener('click', play);
        if (part) {
          $('#againP').addEventListener('click', () => playTrack(u, trackOf(u, part.track), 0, 0));
          if (q.part !== lastPart) { lastPart = q.part; playTrack(u, trackOf(u, part.track), 0, 0, play); } else play();
        } else play();
        const nav = () => {
          $('#nav').innerHTML = '<button class="btn orange" id="nextQ" type="button">' + (i < qs.length - 1 ? '下一题 →' : (paper ? '交卷，看成绩' : '看成绩')) + '</button>';
          $('#nextQ').addEventListener('click', () => { i++; if (i < qs.length) render(); else end(); });
        };
        finish = function () {
          if (cur.done) return;
          cur.done = true;
          const r = ctl.result(); res[i] = r; ctl.lock(r);
          if (paper) { $('#fb').innerHTML = '<div class="feedback good">已经记下了。仿真卷做完才出成绩。</div>'; nav(); return; }
          const k = r.ev, evs = evList(q), once = u.lv >= 7;
          $('#fb').innerHTML = '<div class="feedback ' + (r.ok ? 'good' : 'again') + '"><b>' + (r.ok ? pick(PRAISE) : '差一点点。') + '</b>' +
            (r.ok ? '' : '正确答案：' + esc(ctl.readout() || '见高亮')) + (k >= 0 && tr.segs[k] ? evBtn(tr, k, r.ok ? '再听这句' : '听听这句话') : '') +
            '<div class="row" style="margin-top:8px"><button class="btn ghost sm" id="scriptB" type="button">📄 看原文</button></div><div id="script"></div></div>';
          if (k >= 0) bindEv(tr, $('#fb'), once);
          $('#scriptB').addEventListener('click', () => {
            const on = $('#script').innerHTML !== '';
            $('#script').innerHTML = on ? '' : tr.segs.map(g => '<div class="rv"><span class="mark">' + avatarOf(g.who) + '</span><div class="rv-q">' + esc(g.en) + '<span class="evline">' + esc(whoName(u, tr, g)) + '：' + esc(g.zh) + '</span></div></div>').join('');
            $('#scriptB').textContent = on ? '📄 看原文' : '📄 收起原文';
          });
          nav();
        };
      }
      function end() {
        stopAudio();
        const right = res.filter(r => r && r.ok).length, pct = right / qs.length;
        const stars = pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.5 ? 1 : 0;
        const title = paper ? '成绩单' : '本关成绩';
        mount('<div class="card"><div class="score"><div class="stars">' + '⭐'.repeat(stars) + (stars < 3 ? '<span style="opacity:.25">' + '⭐'.repeat(3 - stars) + '</span>' : '') + '</div>' +
          '<div class="big">' + right + ' / ' + qs.length + '</div><div class="hint">' + title + ' · ' + (stars === 3 ? '全对或接近全对，可以去下一关了' : stars === 2 ? '不错！把错的那几题再听一遍' : stars === 1 ? '再熏听一遍，然后重做' : '建议先回熏听，把整段听熟') + '</div></div></div>' +
          '<div class="card"><h2>逐题复盘<small>' + (paper ? '仿真卷：交卷后才显示对错' : '点「再听这句」只重放答案所在的那一句') + '</small></h2>' +
          qs.map((q, k) => {
            const tr = trackOf(u, q.track), evs = evList(q), r = res[k] || { ok: false, ev: evs[0] }, ev = r.ok || r.ev < 0 ? (evs[0] === undefined ? -1 : evs[0]) : r.ev;
            return '<div class="rv"><span class="mark">' + (res[k] && res[k].ok ? '✅' : '❌') + '</span><div class="rv-q">' + (k + 1) + '. ' + esc(q.q) + (res[k] && res[k].detail ? ' <b>' + esc(res[k].detail) + '</b>' : '') +
              (ev >= 0 && tr.segs[ev] ? '<button class="btn sm lemon" data-ev="' + q.track + '|' + ev + '" type="button" style="margin:4px 0 0">🔊 再听这句</button><span class="evline">' + esc(tr.segs[ev].en) + '</span>' : '') + '</div></div>';
          }).join('') + '</div>' +
          '<div class="row"><button class="btn mint" id="againQ" type="button">🔁 再做一遍</button><button class="btn grape" id="toListen" type="button">👂 去熏听</button>' +
          (function () { const us = byLv[u.lv] || [], k = us.indexOf(u); if (k < 0 || k >= us.length - 1) return ''; return '<button class="btn orange" id="nextU" type="button">下一关：' + esc(us[k + 1].zh) + ' →</button>'; })() + '</div>');
        $$('[data-ev]', root).forEach(b => { const p = b.getAttribute('data-ev').split('|'); b.addEventListener('click', () => playSeg(u, trackOf(u, p[0]), Number(p[1]))); });
        $('#againQ').addEventListener('click', () => quiz(paper));
        $('#toListen').addEventListener('click', () => { mode = 'listen'; run(); });
        const nu = $('#nextU'); if (nu) nu.addEventListener('click', () => { const us2 = byLv[u.lv] || []; go('stage', { unit: us2[us2.indexOf(u) + 1], mode: 'listen' }); });
      }
      render();
    }
    run();
  }

  /* ================= 声线 ================= */
  function voicesView() {
    const root = $('#view-voices'), DIST = D.dist;
    let html = '<div class="page-title"><h1>声线试听</h1><p>18 个角色 · 同一句话 · 全组语速已校准一致</p></div>';
    html += '<div class="card"><h2>① 逐个角色听<small>同一句话「Hello! My name is Ming…」。听两件事：声音自不自然；升降调之后像不像这个人物。</small></h2>';
    Object.keys(CAST).forEach(k => {
      const c = CAST[k];
      html += '<div class="vrow"><span class="av">' + c.emoji + '</span><span class="vname">' + esc(c.zh) + '<small>' + c.voice +
        (c.pitch && c.pitch !== 1 ? ' · ' + (c.pitch > 1 ? '升' : '降') + '调 ×' + c.pitch : '') + (c.id ? ' · 读书馆人物 ' + c.id : '') + '</small></span><button class="btn sm grape" data-v="' + k + '" type="button">▶ 试听</button></div>';
    });
    html += '</div>';
    const multi = [];
    D.units.forEach(x => x.tracks.forEach(t => { const sp = []; t.segs.forEach(g => { if (sp.indexOf(g.who) < 0) sp.push(g.who); }); if (sp.length >= 2) multi.push({ u: x, t: t, sp: sp }); }));
    html += '<div class="card"><h2>② 多人对话里听<small>不看文字，光听声音能不能听出「换人说话了」；再对照下面的表看哪两个角色偏像。</small></h2>' +
      multi.map(m => '<div class="vrow"><span class="av">' + m.u.icon + '</span><span class="vname">' + esc(m.u.zh) + '<small>' + m.u.id + ' · ' + m.sp.map(k => esc(CAST[k].zh)).join(' / ') + ' · 第 ' + m.u.lv + ' 站</small></span><button class="btn sm" data-d="' + m.u.id + '|' + m.t.id + '" type="button">▶ 熏听这段</button></div>').join('') + '</div>';
    if (DIST) {
      const judge = p => (p.mfcc < DIST.rule.err && p.st < DIST.rule.st) ? '<b style="color:#C0392B">不能同场</b>' : (p.mfcc < DIST.rule.warn && p.st < DIST.rule.st) ? '<span style="color:#B9770E">同场要提示谁在说</span>' : '可以同场';
      html += '<div class="card"><h2>③ 谁和谁比较像<small>机器量的：把每个声线合成同一句话，比较音色（距离越小越像）和音高差（半音）。同一个人换一句话的距离约 ' + DIST.floor + '；两个角色音色距离低于 ' + DIST.rule.err + ' 且音高差不到 ' + DIST.rule.st + ' 个半音，就不许出现在同一段对话里（校验器会报错）。</small></h2>' +
        '<p class="note">这一页只列出偏像的组合（音色距离 < ' + DIST.rule.warn + '）。人耳才是最终裁判：如果听了觉得某两个人分不清，告诉设计方换声线。</p>' +
        '<table class="dist"><tr><th>角色</th><th>音色距离</th><th>音高差</th><th>结论</th></tr>' +
        DIST.pairs.map(p => { const ab = p.k.split('|'); return '<tr><td>' + CAST[ab[0]].emoji + ' ' + esc(CAST[ab[0]].zh) + ' — ' + CAST[ab[1]].emoji + ' ' + esc(CAST[ab[1]].zh) + '</td><td class="num">' + p.mfcc.toFixed(2) + '</td><td class="num">' + p.st.toFixed(1) + ' 半音</td><td>' + judge(p) + '</td></tr>'; }).join('') + '</table></div>';
    }
    root.innerHTML = html;
    $$('[data-v]', root).forEach(b => b.addEventListener('click', () => { stopAudio(); tickFn = null; now.stopAt = 0; now.onend = null; AU.src = 'cast/' + b.getAttribute('data-v') + '.mp3'; AU.play(); }));
    $$('[data-d]', root).forEach(b => b.addEventListener('click', () => { const p = b.getAttribute('data-d').split('|'); go('stage', { unit: byId[p[0]], track: p[1], mode: 'listen' }); }));
    return {};
  }

  if (!D || !D.units || !D.units.length) { document.body.insertAdjacentHTML('afterbegin', '<div class="card" style="max-width:760px;margin:16px auto">没有读到样例数据（data.js）。先跑：node tools\\build-listen-data.js samples\\listen-samples-a.js samples\\listen-samples-b.js --cues <样音\\audio\\_cues.json> --out <目录> --demo <样音\\data.js></div>'); return; }
  go('home');
})();
