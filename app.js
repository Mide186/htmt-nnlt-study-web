/* ==========================================================================
   HTMT & NNLT Study Web — Application Logic (Vanilla JS, 100% Vietnamese)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'htmt_nnlt_study_state_v1';

  // Assemble merged datasets from loaded global bundles
  const DATA = {
    chapters: [
      ...(window.CHAPTERS_PART1 || []),
      ...(window.CHAPTERS_PART2 || []),
    ],
    exams: [
      ...(window.EXAMS_PART1 || []),
      ...(window.EXAMS_PART2 || []),
    ],
    cspMcqs: [
      ...(window.CSP_PART1 || []),
      ...((window.CSP_PART2 && window.CSP_PART2.mcqs) || []),
    ],
    cspEssays: (window.CSP_PART2 && window.CSP_PART2.essays) || [],
  };

  // Persistent state
  function loadState() {
    const fallback = {
      theme: 'light',
      completedChapters: {}, // { ch01: true }
      examRecords: {},       // { ck2512: { bestScore, lastScore, totalMcq, attempts, lastDate } }
      cspAnswers: {},        // { "1": 1, "2": 2 }
      cspFlags: {},          // { "1": true }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return { ...fallback, ...parsed };
    } catch {
      return fallback;
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Không thể lưu tiến độ vào localStorage:', e);
    }
    updateSidebarStats();
  }

  // Ephemeral runtime state for exams & CSP mock tests
  let activeExamSession = null; // { examId, mode: 'study'|'mock', answers: {}, flags: {}, submitted: false, timeLeftSec, timerId, onlyWrong: false }
  let activeCspState = {
    tab: 'practice', // 'practice' | 'mock' | 'essays'
    topic: 'all',
    statusFilter: 'all', // 'all' | 'unanswered' | 'wrong' | 'flagged'
    search: '',
    page: 1,
    perPage: 15,
    mock: null, // { questions, answers, flags, submitted, timeLeftSec, timerId, onlyWrong }
  };
  let chapterFilter = { group: 'all', search: '' };

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escHtml(str) {
    if (str == null) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Render plain text safely: escape HTML first, then convert inline `code` and **bold**
  function formatPlainText(str) {
    if (str == null) return '';
    return escHtml(str)
      .replace(/`([^`\n]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  }

  // Render HTML-capable fields safely: preserve allowed HTML tags, escape stray < like <stdio.h>
  function formatRichHtml(str) {
    if (str == null) return '';
    const s = String(str);
    const hasAllowedTag = /<\/?(?:p|ul|ol|li|strong|em|code|br|pre|table|thead|tbody|tr|th|td|sub|sup)\b/i.test(s);
    if (!hasAllowedTag) {
      return `<div style="white-space:pre-line;">${formatPlainText(s)}</div>`;
    }
    // Temporarily protect allowed tags, escape stray '<', then restore allowed tags
    const saved = [];
    const masked = s.replace(/<\/?(?:p|ul|ol|li|strong|em|code|br|pre|table|thead|tbody|tr|th|td|sub|sup)\b[^>]*>/gi, m => {
      const idx = saved.length;
      saved.push(m);
      return `\u0000TAG${idx}\u0000`;
    });
    const safe = masked
      .replace(/</g, '&lt;')
      .replace(/`([^`\n]+)`/g, '<code>$1</code>')
      .replace(/\u0000TAG(\d+)\u0000/g, (_, idx) => saved[Number(idx)]);
    return safe;
  }

  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // Lightweight C / LC-3 Syntax Highlighter (works 100% offline)
  function highlightCode(code) {
    if (!code) return '';
    const escaped = escHtml(code);
    // Tokenize comments and strings first so keywords inside them are not colored
    const tokens = [];
    const placeholder = (cls, text) => {
      const idx = tokens.length;
      tokens.push(`<span class="${cls}">${text}</span>`);
      return `\u0000TOK${idx}\u0000`;
    };

    let out = escaped
      // Block comments
      .replace(/\/\*[\s\S]*?\*\//g, m => placeholder('tok-com', m))
      // Line comments (C // or LC-3 ;)
      .replace(/\/\/[^\n]*/g, m => placeholder('tok-com', m))
      .replace(/(^|\s);[^\n]*/g, m => placeholder('tok-com', m))
      // Strings and char literals
      .replace(/&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;/g, m => placeholder('tok-str', m))
      .replace(/'(?:\\.|[^'\n])*?'/g, m => placeholder('tok-str', m))
      // Preprocessor directives
      .replace(/^(\s*#\s*\w+[^\n]*)/gm, m => placeholder('tok-prep', m));

    // C types & keywords + LC-3 opcodes
    out = out
      .replace(/\b(int|float|double|char|void|long|short|unsigned|signed|size_t|FILE|bool|struct|union|enum|typedef|const|static|extern|auto|register)\b/g, '<span class="tok-type">$1</span>')
      .replace(/\b(if|else|switch|case|default|for|while|do|break|continue|return|goto|sizeof|NULL|EOF|true|false|ADD|AND|NOT|LD|LDI|LDR|LEA|ST|STI|STR|BR|BRn|BRz|BRp|BRnz|BRnp|BRzp|BRnzp|JMP|JSR|JSRR|RET|TRAP|HALT|GETC|OUT|PUTS|IN|\.ORIG|\.END|\.FILL|\.BLKW|\.STRINGZ)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(0x[0-9a-fA-F]+|x[0-9a-fA-F]{4}|\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');

    // Restore placeholders
    out = out.replace(/\u0000TOK(\d+)\u0000/g, (_, idx) => tokens[Number(idx)]);
    return out;
  }

  function renderCodeBlock(code, label = 'Ngôn ngữ C') {
    if (!code || !code.trim()) return '';
    const id = 'code_' + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-wrapper">
        <div class="code-header">
          <span>${escHtml(label)}</span>
          <button class="copy-btn" data-copy-target="${id}">Sao chép</button>
        </div>
        <pre class="code-block" id="${id}"><code>${highlightCode(code.trim())}</code></pre>
      </div>
    `;
  }

  function formatTime(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function stopTimers() {
    if (activeExamSession && activeExamSession.timerId) {
      clearInterval(activeExamSession.timerId);
      activeExamSession.timerId = null;
    }
    if (activeCspState.mock && activeCspState.mock.timerId) {
      clearInterval(activeCspState.mock.timerId);
      activeCspState.mock.timerId = null;
    }
  }

  // Theme management
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const icon = state.theme === 'dark' ? '☀️' : '🌙';
    $$('.theme-icon').forEach(el => (el.textContent = icon));
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  }

  // Sidebar & global progress
  function computeProgress() {
    const chTotal = DATA.chapters.length;
    const chDone = DATA.chapters.filter(c => state.completedChapters[c.id]).length;
    const cspTotal = DATA.cspMcqs.length;
    const cspAnswered = Object.keys(state.cspAnswers).length;
    const cspCorrect = DATA.cspMcqs.filter(q => state.cspAnswers[String(q.id)] === q.answer).length;
    const examTotal = DATA.exams.length;
    const examDone = DATA.exams.filter(e => state.examRecords[e.id] && state.examRecords[e.id].attempts > 0).length;

    const overallPct = Math.round(
      ((chTotal ? chDone / chTotal : 0) * 0.4 +
        (cspTotal ? cspAnswered / cspTotal : 0) * 0.35 +
        (examTotal ? examDone / examTotal : 0) * 0.25) * 100
    );
    return { chTotal, chDone, cspTotal, cspAnswered, cspCorrect, examTotal, examDone, overallPct };
  }

  function updateSidebarStats() {
    const p = computeProgress();
    const chBadge = $('#navChapterBadge');
    const examBadge = $('#navExamBadge');
    const cspBadge = $('#navCspBadge');
    if (chBadge) chBadge.textContent = `${p.chDone}/${p.chTotal}`;
    if (examBadge) examBadge.textContent = `${p.examDone}/${p.examTotal} đề`;
    if (cspBadge) cspBadge.textContent = `${p.cspAnswered}/${p.cspTotal}`;

    const pctEl = $('#sidebarProgressPct');
    const barEl = $('#sidebarProgressBar');
    if (pctEl) pctEl.textContent = `${p.overallPct}%`;
    if (barEl) barEl.style.width = `${p.overallPct}%`;

    const examList = $('#sidebarExamList');
    if (examList) {
      examList.innerHTML = DATA.exams.map(e => {
        const done = state.examRecords[e.id] && state.examRecords[e.id].attempts > 0;
        const hash = `#/exams/${e.id}`;
        const active = location.hash === hash ? 'active' : '';
        return `
          <a href="${hash}" class="nav-item ${active}" title="${escHtml(e.title)}">
            <span class="exam-dot ${done ? 'done' : ''}"></span>
            <span style="overflow:hidden;text-overflow:ellipsis;">${escHtml(e.title)}</span>
          </a>
        `;
      }).join('');
    }
  }

  function highlightActiveNav(routeKey) {
    $$('.sidebar-nav .nav-item[data-route]').forEach(a => {
      a.classList.toggle('active', a.dataset.route === routeKey);
    });
    updateSidebarStats();
  }

  function closeMobileSidebar() {
    $('#sidebar')?.classList.remove('open');
    $('#sidebarOverlay')?.classList.remove('open');
  }

  // =========================================================================
  // VIEW 1: HOME DASHBOARD
  // =========================================================================
  function renderHome() {
    highlightActiveNav('home');
    const p = computeProgress();
    const totalExamMcqs = DATA.exams.reduce((s, e) => s + (e.mcqs?.length || 0), 0);
    const totalExamEssays = DATA.exams.reduce((s, e) => s + (e.essays?.length || 0), 0);
    const cspAcc = p.cspAnswered ? Math.round((p.cspCorrect / p.cspAnswered) * 100) : 0;

    // Pick next recommended chapter
    const nextCh = DATA.chapters.find(c => !state.completedChapters[c.id]) || DATA.chapters[0];

    $('#mainContent').innerHTML = `
      <div class="container">
        <section class="page-hero">
          <h1>Cổng Ôn Thi Hệ Thống Máy Tính &amp; Ngôn Ngữ Lập Trình</h1>
          <p>Tổng hợp trọn bộ kiến thức chi tiết 18 chương Lập trình C + 2 chuyên đề Hệ thống máy tính (IEEE 754, CMOS, LC-3), ${DATA.exams.length} đề thi cuối kỳ các năm và ${DATA.cspMcqs.length} câu hỏi kiểm tra + ${DATA.cspEssays.length} bài tự luận từ tài liệu EE2415 – tất cả hoàn toàn bằng tiếng Việt.</p>
          <div class="hero-actions">
            ${nextCh ? `<a href="#/chapters/${nextCh.id}" class="btn btn-white">📘 Tiếp tục học: ${escHtml(nextCh.number)}</a>` : ''}
            <a href="#/exams" class="btn btn-white-outline">📝 Luyện đề thi các năm</a>
            <a href="#/csp" class="btn btn-white-outline">🎯 Luyện 150 câu kiểm tra CSP</a>
          </div>
        </section>

        <section class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">KIẾN THỨC THEO CHƯƠNG</div>
            <div class="stat-value">${p.chDone} / ${p.chTotal}</div>
            <div class="progress-bar small"><div class="progress-fill" style="width:${p.chTotal ? Math.round(p.chDone/p.chTotal*100) : 0}%"></div></div>
            <div class="stat-sub" style="margin-top:6px;">18 chương Slide C + 2 chuyên đề HTMT</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">ĐỀ THI CÁC NĂM</div>
            <div class="stat-value">${p.examDone} / ${p.examTotal} đề</div>
            <div class="progress-bar small"><div class="progress-fill" style="width:${p.examTotal ? Math.round(p.examDone/p.examTotal*100) : 0}%"></div></div>
            <div class="stat-sub" style="margin-top:6px;">${totalExamMcqs} câu trắc nghiệm · ${totalExamEssays} bài tự luận</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">FILE KIỂM TRA (CSP)</div>
            <div class="stat-value">${p.cspAnswered} / ${p.cspTotal}</div>
            <div class="progress-bar small"><div class="progress-fill" style="width:${p.cspTotal ? Math.round(p.cspAnswered/p.cspTotal*100) : 0}%"></div></div>
            <div class="stat-sub" style="margin-top:6px;">Độ chính xác: <strong>${cspAcc}%</strong> · +${DATA.cspEssays.length} bài tự luận C</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">TIẾN ĐỘ TỔNG THỂ</div>
            <div class="stat-value">${p.overallPct}%</div>
            <div class="progress-bar small"><div class="progress-fill" style="width:${p.overallPct}%"></div></div>
            <div class="stat-sub" style="margin-top:6px;">Tự động lưu trên trình duyệt của bạn</div>
          </div>
        </section>

        <h2 style="margin: 0 0 14px; font-size: 19px;">Lộ trình ôn thi đề xuất</h2>
        <div class="grid-3" style="margin-bottom: 28px;">
          <div class="card">
            <span class="badge badge-blue">Giai đoạn 1</span>
            <h3 style="margin: 10px 0 6px;">Nắm chắc lý thuyết theo chương</h3>
            <p style="font-size: 13.8px; color: var(--text-secondary); margin: 0 0 14px;">
              Ôn kỹ 18 chương slide C (đặc biệt Con trỏ, Mảng/Chuỗi, Struct, File, Danh sách liên kết, Big-O) và 2 chuyên đề HTMT (IEEE 754, CMOS, LC-3).
            </p>
            <a href="#/chapters" class="btn btn-primary btn-sm">Mở trang Kiến thức →</a>
          </div>
          <div class="card">
            <span class="badge badge-purple">Giai đoạn 2</span>
            <h3 style="margin: 10px 0 6px;">Cày 150 câu kiểm tra CSP</h3>
            <p style="font-size: 13.8px; color: var(--text-secondary); margin: 0 0 14px;">
              Luyện sâu 4 chủ đề trọng tâm dễ mất điểm nhất: Con trỏ, Mảng &amp; Chuỗi, Struct/Enum/Typedef, Cấp phát động + 10 bài code C mẫu.
            </p>
            <a href="#/csp" class="btn btn-primary btn-sm">Mở ngân hàng CSP →</a>
          </div>
          <div class="card">
            <span class="badge badge-green">Giai đoạn 3</span>
            <h3 style="margin: 10px 0 6px;">Thực chiến 6 đề thi các năm</h3>
            <p style="font-size: 13.8px; color: var(--text-secondary); margin: 0 0 14px;">
              Làm bài bấm giờ 90 phút trên các đề thi thật (2018, 2021–2022, Exam 132, HTMT-2, EE và đề mới nhất 2025–2026 mã 2512).
            </p>
            <a href="#/exams" class="btn btn-primary btn-sm">Vào phòng thi thử →</a>
          </div>
        </div>

        <h2 style="margin: 0 0 14px; font-size: 19px;">Truy cập nhanh 6 đề thi các năm</h2>
        <div class="grid-3">
          ${DATA.exams.map(e => {
            const rec = state.examRecords[e.id];
            return `
              <a href="#/exams/${e.id}" class="chapter-card ${rec && rec.attempts ? 'completed' : ''}">
                <div class="chapter-card-top">
                  <span class="badge badge-blue">${escHtml(e.year)}</span>
                  ${rec && rec.bestScore != null ? `<span class="badge badge-green">Cao nhất: ${rec.bestScore}/10</span>` : `<span class="badge badge-amber">Chưa làm</span>`}
                </div>
                <h3>${escHtml(e.title)}</h3>
                <p>${escHtml(e.description)}</p>
                <div class="chapter-card-foot">
                  <span>⏱ ${e.durationMinutes} phút</span>
                  <span>Mở đề thi →</span>
                </div>
              </a>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // =========================================================================
  // VIEW 2: CHAPTERS LIST & DETAIL
  // =========================================================================
  function renderChaptersList() {
    highlightActiveNav('chapters');
    const groups = ['all', ...Array.from(new Set(DATA.chapters.map(c => c.group)))];
    const q = chapterFilter.search.trim().toLowerCase();

    const filtered = DATA.chapters.filter(c => {
      if (chapterFilter.group !== 'all' && c.group !== chapterFilter.group) return false;
      if (!q) return true;
      const hay = [
        c.number, c.title, c.subtitle, c.summary,
        ...(c.objectives || []),
        ...(c.sections || []).map(s => s.heading + ' ' + s.content),
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    $('#mainContent').innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <h1>Ôn Tập Kiến Thức Theo Chương</h1>
            <p>Chi tiết 18 chương từ Slide Lập trình C (HCMUT) + 2 Chuyên đề Hệ Thống Máy Tính cốt lõi.</p>
          </div>
          <a href="#/reference" class="btn btn-secondary btn-sm">📋 Bảng tra cứu nhanh</a>
        </div>

        <div class="toolbar">
          <div class="search-box">
            <input id="chapterSearchInput" type="search" placeholder="Tìm kiếm kiến thức (VD: malloc, con trỏ, IEEE 754, LC-3, switch, Big-O...)" value="${escHtml(chapterFilter.search)}" />
          </div>
        </div>

        <div class="pill-row">
          ${groups.map(g => `
            <button class="pill ${chapterFilter.group === g ? 'active' : ''}" data-ch-group="${escHtml(g)}">
              ${g === 'all' ? `Tất cả (${DATA.chapters.length})` : escHtml(g)}
            </button>
          `).join('')}
        </div>

        ${filtered.length === 0 ? `
          <div class="card" style="text-align:center; padding: 40px;">
            <p style="margin:0; color:var(--text-muted);">Không tìm thấy chương nào khớp với từ khóa "<strong>${escHtml(chapterFilter.search)}</strong>".</p>
          </div>
        ` : `
          <div class="grid-3">
            ${filtered.map(c => {
              const done = !!state.completedChapters[c.id];
              const isHtmt = c.id.startsWith('htmt');
              return `
                <a href="#/chapters/${c.id}" class="chapter-card ${done ? 'completed' : ''}">
                  <div class="chapter-card-top">
                    <span class="badge ${isHtmt ? 'badge-purple' : 'badge-blue'}">${escHtml(c.number)}</span>
                    ${done ? '<span class="badge badge-green">✓ Đã ôn</span>' : `<span style="font-size:11.5px;color:var(--text-muted);">${escHtml(c.group)}</span>`}
                  </div>
                  <h3>${escHtml(c.title)}</h3>
                  <p>${escHtml(c.subtitle || c.summary)}</p>
                  <div class="chapter-card-foot">
                    <span>${(c.sections || []).length} mục · ${(c.exercises || []).length} bài tập</span>
                    <span style="color:var(--primary); font-weight:600;">Học ngay →</span>
                  </div>
                </a>
              `;
            }).join('')}
          </div>
        `}
      </div>
    `;

    const input = $('#chapterSearchInput');
    if (input) {
      input.addEventListener('input', e => {
        chapterFilter.search = e.target.value;
        renderChaptersList();
        const fresh = $('#chapterSearchInput');
        if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
      });
    }
    $$('[data-ch-group]').forEach(btn => {
      btn.addEventListener('click', () => {
        chapterFilter.group = btn.dataset.chGroup;
        renderChaptersList();
      });
    });
  }

  function renderChapterDetail(id) {
    highlightActiveNav('chapters');
    const idx = DATA.chapters.findIndex(c => c.id === id);
    if (idx === -1) {
      $('#mainContent').innerHTML = `<div class="container"><div class="card"><p>Không tìm thấy chương này.</p><a href="#/chapters" class="btn btn-primary btn-sm">← Quay lại danh sách chương</a></div></div>`;
      return;
    }
    const ch = DATA.chapters[idx];
    const prevCh = idx > 0 ? DATA.chapters[idx - 1] : null;
    const nextCh = idx < DATA.chapters.length - 1 ? DATA.chapters[idx + 1] : null;
    const done = !!state.completedChapters[ch.id];

    $('#mainContent').innerHTML = `
      <div class="chapter-reader">
        <div class="breadcrumb">
          <a href="#/chapters">📘 Kiến thức theo chương</a>
          <span>/</span>
          <span>${escHtml(ch.number)}</span>
        </div>

        <div class="chapter-banner">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
            <div style="display:flex; gap:8px; align-items:center;">
              <span class="badge ${ch.id.startsWith('htmt') ? 'badge-purple' : 'badge-blue'}">${escHtml(ch.number)}</span>
              <span class="badge badge-amber">${escHtml(ch.group)}</span>
            </div>
            <button id="toggleCompleteBtn" class="btn btn-sm ${done ? 'btn-success' : 'btn-secondary'}">
              ${done ? '✓ Đã hoàn thành chương này' : '○ Đánh dấu đã ôn xong'}
            </button>
          </div>
          <h1>${escHtml(ch.title)}</h1>
          <p class="subtitle">${escHtml(ch.summary || ch.subtitle)}</p>
        </div>

        ${ch.objectives && ch.objectives.length ? `
          <div class="objectives-box">
            <h3>🎯 Mục tiêu cần nắm vững</h3>
            <ul>${ch.objectives.map(o => `<li>${escHtml(o)}</li>`).join('')}</ul>
          </div>
        ` : ''}

        ${ch.sections && ch.sections.length > 1 ? `
          <div class="toc-box">
            <strong>Mục lục nhanh trong chương</strong>
            <div class="toc-links">
              ${ch.sections.map((s, i) => `<a href="javascript:void(0)" data-scroll-sec="sec_${i}">${escHtml(s.heading)}</a>`).join('')}
              ${ch.pitfalls?.length ? `<a href="javascript:void(0)" data-scroll-sec="sec_pitfalls">⚠️ Bẫy hay gặp</a>` : ''}
              ${ch.exercises?.length ? `<a href="javascript:void(0)" data-scroll-sec="sec_exercises">💻 Bài tập thực hành</a>` : ''}
            </div>
          </div>
        ` : ''}

        ${(ch.sections || []).map((s, i) => `
          <section class="lesson-section" id="sec_${i}">
            <h2>${escHtml(s.heading)}</h2>
            <div class="lesson-body">${formatRichHtml(s.content || '')}</div>
            ${s.code ? renderCodeBlock(s.code, s.codeCaption || 'Ví dụ minh họa') : ''}
          </section>
        `).join('')}

        ${ch.pitfalls && ch.pitfalls.length ? `
          <section class="pitfalls-box" id="sec_pitfalls">
            <h3>⚠️ Những bẫy hay gặp trong đề thi</h3>
            <ul>${ch.pitfalls.map(p => `<li>${formatPlainText(p)}</li>`).join('')}</ul>
          </section>
        ` : ''}

        ${ch.exercises && ch.exercises.length ? `
          <section id="sec_exercises" style="margin-top: 24px;">
            <h2 style="margin: 0 0 12px; font-size: 20px;">💻 Bài tập tự luyện chương này</h2>
            ${ch.exercises.map((ex, i) => `
              <div class="exercise-card">
                <h4>Bài ${i + 1}: ${formatPlainText(ex.prompt)}</h4>
                <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
                  ${ex.hint ? `<button class="btn btn-secondary btn-sm" data-toggle-el="hint_${i}">💡 Xem gợi ý</button>` : ''}
                  ${ex.solutionCode ? `<button class="btn btn-primary btn-sm" data-toggle-el="sol_${i}">👁 Xem lời giải mẫu</button>` : ''}
                </div>
                ${ex.hint ? `<div id="hint_${i}" class="reveal-box hidden"><strong>Gợi ý:</strong> ${formatPlainText(ex.hint)}</div>` : ''}
                ${ex.solutionCode ? `<div id="sol_${i}" class="reveal-box hidden">${renderCodeBlock(ex.solutionCode, 'Lời giải tham khảo')}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-top: 28px; padding-top: 18px; border-top: 1px solid var(--border);">
          ${prevCh ? `<a href="#/chapters/${prevCh.id}" class="btn btn-secondary">← ${escHtml(prevCh.number)}: ${escHtml(prevCh.title)}</a>` : '<span></span>'}
          ${nextCh ? `<a href="#/chapters/${nextCh.id}" class="btn btn-primary">${escHtml(nextCh.number)}: ${escHtml(nextCh.title)} →</a>` : `<a href="#/exams" class="btn btn-success">Chuyển sang Luyện đề thi →</a>`}
        </div>
      </div>
    `;

    $('#toggleCompleteBtn')?.addEventListener('click', () => {
      state.completedChapters[ch.id] = !state.completedChapters[ch.id];
      saveState();
      showToast(state.completedChapters[ch.id] ? `Đã đánh dấu hoàn thành ${ch.number}!` : `Đã bỏ đánh dấu ${ch.number}.`);
      renderChapterDetail(ch.id);
    });

    $$('[data-scroll-sec]').forEach(a => {
      a.addEventListener('click', () => {
        document.getElementById(a.dataset.scrollSec)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // =========================================================================
  // VIEW 3: PAST EXAMS LIST & DEDICATED EXAM PAGES
  // =========================================================================
  function renderExamsList() {
    highlightActiveNav('exams');
    $('#mainContent').innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <h1>Ôn Đề Thi Các Năm</h1>
            <p>Trọn bộ ${DATA.exams.length} đề thi cuối kỳ môn Hệ thống máy tính &amp; Ngôn ngữ lập trình kèm đáp án và lời giải chi tiết.</p>
          </div>
        </div>

        <div class="grid-2">
          ${DATA.exams.map(e => {
            const rec = state.examRecords[e.id];
            const mcqCount = (e.mcqs || []).length;
            const essayCount = (e.essays || []).length;
            return `
              <div class="card" style="display:flex; flex-direction:column; gap:10px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
                  <span class="badge badge-blue">${escHtml(e.courseCode)}</span>
                  <span class="badge badge-purple">Năm ${escHtml(e.year)}</span>
                </div>
                <h2 style="margin:0; font-size:18px;">${escHtml(e.title)}</h2>
                <p style="margin:0; font-size:13.8px; color:var(--text-secondary);">${escHtml(e.description)}</p>
                <div style="display:flex; flex-wrap:wrap; gap:14px; font-size:12.8px; color:var(--text-muted);">
                  <span>⏱ Thời lượng: <strong>${e.durationMinutes} phút</strong></span>
                  <span>☑ Trắc nghiệm: <strong>${mcqCount} câu</strong></span>
                  <span>✍️ Tự luận: <strong>${essayCount} câu</strong></span>
                </div>
                ${rec && rec.attempts ? `
                  <div style="background:var(--success-soft); border:1px solid var(--success-border); border-radius:8px; padding:8px 12px; font-size:12.8px; color:var(--success);">
                    Đã làm <strong>${rec.attempts}</strong> lần · Điểm cao nhất: <strong>${rec.bestScore}/10</strong> (lần gần nhất: ${rec.lastScore}/10)
                  </div>
                ` : ''}
                <div style="margin-top:auto; padding-top:8px; display:flex; gap:10px; flex-wrap:wrap;">
                  <a href="#/exams/${e.id}" class="btn btn-primary btn-sm">Vào ôn đề này →</a>
                  ${mcqCount > 0 ? `<a href="#/exams/${e.id}?mode=mock" class="btn btn-secondary btn-sm">⏱ Thi thử bấm giờ</a>` : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function startExamSession(exam, mode) {
    stopTimers();
    activeExamSession = {
      examId: exam.id,
      mode: exam.mcqs.length === 0 ? 'study' : (mode || 'study'),
      answers: {},
      flags: {},
      submitted: false,
      onlyWrong: false,
      timeLeftSec: (exam.durationMinutes || 90) * 60,
      timerId: null,
    };

    if (activeExamSession.mode === 'mock' && exam.mcqs.length > 0) {
      activeExamSession.timerId = setInterval(() => {
        if (!activeExamSession || activeExamSession.submitted) return;
        activeExamSession.timeLeftSec--;
        const tEl = $('#examTimerDisplay');
        if (tEl) {
          tEl.textContent = '⏱ ' + formatTime(activeExamSession.timeLeftSec);
          if (activeExamSession.timeLeftSec <= 300) tEl.classList.add('urgent');
        }
        if (activeExamSession.timeLeftSec <= 0) {
          submitExamSession(exam);
          showToast('Đã hết giờ làm bài! Hệ thống tự động chấm điểm.');
        }
      }, 1000);
    }
  }

  function submitExamSession(exam) {
    if (!activeExamSession || activeExamSession.submitted) return;
    activeExamSession.submitted = true;
    stopTimers();
    const total = exam.mcqs.length;
    if (total > 0) {
      const correct = exam.mcqs.filter(q => activeExamSession.answers[q.num] === q.answer).length;
      const score10 = Number(((correct / total) * 10).toFixed(2));
      const prev = state.examRecords[exam.id] || { bestScore: 0, attempts: 0 };
      state.examRecords[exam.id] = {
        bestScore: Math.max(prev.bestScore || 0, score10),
        lastScore: score10,
        totalMcq: total,
        attempts: (prev.attempts || 0) + 1,
        lastDate: new Date().toLocaleDateString('vi-VN'),
      };
      saveState();
    }
    renderExamPage(exam.id, true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderMcqCard(q, opts) {
    const { keyPrefix, userAns, isFlagged, showFeedback, disableOptions, topicBadge } = opts;
    const letters = ['A', 'B', 'C', 'D'];
    const isAnswered = userAns !== undefined;
    const isCorrect = isAnswered && userAns === q.answer;
    const cardCls = showFeedback && isAnswered ? (isCorrect ? 'is-correct' : 'is-wrong') : '';

    return `
      <article class="question-card ${cardCls}" id="${keyPrefix}_q_${q.num ?? q.id}">
        <div class="question-meta">
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span class="q-num-pill">Câu ${q.num ?? q.id}</span>
            ${q.lo ? `<span class="badge badge-purple">${escHtml(q.lo)}</span>` : ''}
            ${topicBadge ? `<span class="badge badge-blue">${escHtml(topicBadge)}</span>` : ''}
            ${showFeedback && isAnswered ? (isCorrect ? `<span class="badge badge-green">✓ Đúng</span>` : `<span class="badge badge-red">✕ Sai (Đáp án: ${letters[q.answer]})</span>`) : ''}
          </div>
          <button class="flag-btn ${isFlagged ? 'flagged' : ''}" data-flag-q="${q.num ?? q.id}">
            ${isFlagged ? '🚩 Đã gắn cờ' : '⚐ Gắn cờ'}
          </button>
        </div>

        <div class="question-text">${formatPlainText(q.question)}</div>
        ${q.code ? renderCodeBlock(q.code, 'Đoạn chương trình') : ''}
        ${q.image ? `
          <div class="question-img-wrap" data-lightbox-src="${escHtml(q.image)}" data-lightbox-cap="Hình minh họa Câu ${q.num ?? q.id}">
            <img src="${escHtml(q.image)}" alt="Hình minh họa Câu ${q.num ?? q.id}" />
            <div class="question-img-hint">🔍 Nhấn vào hình để phóng to</div>
          </div>
        ` : ''}

        <div class="options-list">
          ${(q.options || []).map((opt, idx) => {
            let cls = '';
            if (showFeedback) {
              if (idx === q.answer) cls = 'correct';
              else if (idx === userAns && userAns !== q.answer) cls = 'wrong';
            } else if (idx === userAns) {
              cls = 'selected';
            }
            return `
              <button class="option-btn ${cls}" data-ans-q="${q.num ?? q.id}" data-ans-idx="${idx}" ${disableOptions ? 'disabled' : ''}>
                <span class="option-letter">${letters[idx]}</span>
                <span class="option-text" style="white-space:pre-line;">${formatPlainText(opt)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${showFeedback && q.explanation ? `
          <div class="explanation-box ${isAnswered ? (isCorrect ? 'exp-correct' : 'exp-wrong') : ''}">
            <strong>Giải thích (Đáp án ${letters[q.answer]}):</strong>\n${formatPlainText(q.explanation)}
          </div>
        ` : ''}
      </article>
    `;
  }

  function renderExamPage(examId, keepSession = false, forcedMode = null) {
    highlightActiveNav('exams');
    const exam = DATA.exams.find(e => e.id === examId);
    if (!exam) {
      $('#mainContent').innerHTML = `<div class="container"><div class="card"><p>Không tìm thấy đề thi.</p><a href="#/exams" class="btn btn-primary btn-sm">← Quay lại danh sách đề thi</a></div></div>`;
      return;
    }

    if (!keepSession || !activeExamSession || activeExamSession.examId !== exam.id) {
      startExamSession(exam, forcedMode || 'study');
    }

    const s = activeExamSession;
    const mcqs = exam.mcqs || [];
    const essays = exam.essays || [];
    const answeredCount = Object.keys(s.answers).length;
    const correctCount = mcqs.filter(q => s.answers[q.num] === q.answer).length;
    const score10 = mcqs.length ? ((correctCount / mcqs.length) * 10).toFixed(2) : null;
    const score6 = mcqs.length ? ((correctCount / mcqs.length) * 6).toFixed(2) : null;

    const displayedMcqs = s.onlyWrong && (s.submitted || s.mode === 'study')
      ? mcqs.filter(q => s.answers[q.num] !== undefined && s.answers[q.num] !== q.answer)
      : mcqs;

    $('#mainContent').innerHTML = `
      <div class="container">
        <div class="breadcrumb">
          <a href="#/exams">📝 Đề thi các năm</a>
          <span>/</span>
          <span>${escHtml(exam.title)}</span>
        </div>

        <div class="page-header" style="margin-bottom: 14px;">
          <div>
            <h1>${escHtml(exam.title)}</h1>
            <p>${escHtml(exam.courseCode)} · ${escHtml(exam.description)}</p>
          </div>
          ${mcqs.length > 0 ? `
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <button id="switchStudyMode" class="btn btn-sm ${s.mode === 'study' ? 'btn-primary' : 'btn-secondary'}">📖 Chế độ Ôn tập</button>
              <button id="switchMockMode" class="btn btn-sm ${s.mode === 'mock' ? 'btn-primary' : 'btn-secondary'}">⏱ Chế độ Thi thử (${exam.durationMinutes}p)</button>
            </div>
          ` : ''}
        </div>

        ${mcqs.length > 0 ? `
          <div class="exam-top-bar">
            <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
              ${s.mode === 'mock' ? `<div id="examTimerDisplay" class="timer-badge ${s.timeLeftSec <= 300 ? 'urgent' : ''}">⏱ ${formatTime(s.timeLeftSec)}</div>` : `<span class="badge badge-blue">Ôn tập: Chọn để xem đáp án ngay</span>`}
              <span style="font-size:13.8px;">Đã chọn: <strong>${answeredCount}/${mcqs.length}</strong> câu</span>
              ${s.mode === 'study' && answeredCount > 0 ? `<span style="font-size:13.8px; color:var(--success);">Đúng: <strong>${correctCount}/${answeredCount}</strong></span>` : ''}
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              ${s.mode === 'mock' && !s.submitted ? `<button id="submitExamBtn" class="btn btn-success btn-sm">✓ Nộp bài &amp; Chấm điểm</button>` : ''}
              ${(s.submitted || (s.mode === 'study' && answeredCount > 0)) ? `
                <button id="toggleOnlyWrongBtn" class="btn btn-sm ${s.onlyWrong ? 'btn-danger' : 'btn-secondary'}">
                  ${s.onlyWrong ? 'Hiện tất cả câu' : 'Lọc câu làm sai'}
                </button>
              ` : ''}
              <button id="resetExamBtn" class="btn btn-secondary btn-sm">↺ Làm lại</button>
            </div>
          </div>
        ` : ''}

        ${s.submitted && mcqs.length > 0 ? `
          <div class="result-banner">
            <div>
              <div style="font-size:13px; opacity:0.9;">KẾT QUẢ BÀI THI THỬ</div>
              <div style="font-size:18px; font-weight:700; margin-top:2px;">Đúng ${correctCount} / ${mcqs.length} câu trắc nghiệm</div>
              ${essays.length ? `<div style="font-size:13px; opacity:0.9;">Quy đổi phần trắc nghiệm (6,0 điểm): <strong>${score6} / 6,0 điểm</strong></div>` : ''}
            </div>
            <div style="text-align:right;">
              <div class="result-score-big">${score10}<span style="font-size:18px; font-weight:500;">/10</span></div>
              <div style="font-size:12px; opacity:0.9;">Thang điểm 10 (phần TN)</div>
            </div>
          </div>
        ` : ''}

        ${mcqs.length > 0 ? `
          <div class="exam-workspace">
            <div class="exam-questions-col">
              <h2 style="margin:0 0 12px; font-size:18px;">Phần I. Trắc nghiệm (${mcqs.length} câu)</h2>
              ${displayedMcqs.length === 0 ? `
                <div class="card"><p style="margin:0; color:var(--success); font-weight:600;">Tuyệt vời! Hiện không có câu trắc nghiệm nào làm sai.</p></div>
              ` : displayedMcqs.map(q => renderMcqCard(q, {
                keyPrefix: 'exam',
                userAns: s.answers[q.num],
                isFlagged: !!s.flags[q.num],
                showFeedback: s.mode === 'study' ? (s.answers[q.num] !== undefined) : s.submitted,
                disableOptions: s.mode === 'mock' && s.submitted,
              })).join('')}
            </div>

            <aside class="exam-sidebar-sticky">
              <strong style="font-size:13.5px;">Bảng điều hướng câu hỏi</strong>
              <div class="q-grid">
                ${mcqs.map(q => {
                  const ans = s.answers[q.num];
                  const showState = s.mode === 'study' ? (ans !== undefined) : s.submitted;
                  let cls = '';
                  if (showState && ans !== undefined) cls = ans === q.answer ? 'correct' : 'wrong';
                  else if (ans !== undefined) cls = 'answered';
                  if (s.flags[q.num]) cls += ' flagged';
                  return `<button class="q-nav-btn ${cls}" data-jump-q="exam_q_${q.num}">${q.num}</button>`;
                }).join('')}
              </div>
              <div style="font-size:11.8px; color:var(--text-muted); display:flex; flex-direction:column; gap:4px;">
                <span>🟦 Đã chọn · 🟩 Đúng · 🟥 Sai · 🟠 Gắn cờ</span>
                ${essays.length ? `<a href="javascript:void(0)" id="jumpToEssays" style="margin-top:6px; font-weight:600;">↓ Chuyển xuống Phần Tự luận (${essays.length} câu)</a>` : ''}
              </div>
            </aside>
          </div>
        ` : ''}

        ${essays.length > 0 ? `
          <section id="examEssaysSection" style="margin-top: 30px;">
            <h2 style="margin: 0 0 14px; font-size: 20px;">${mcqs.length ? 'Phần II. Tự luận' : 'Đề thi Tự luận'} (${essays.length} câu)</h2>
            ${essays.map((es, i) => `
              <div class="essay-card">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                  <span class="badge badge-blue">Câu tự luận ${es.num}</span>
                  ${es.points ? `<span class="badge badge-amber">${escHtml(es.points)}</span>` : ''}
                </div>
                <h3>${escHtml(es.title)}</h3>
                <div class="essay-prompt lesson-body">${formatRichHtml(es.prompt)}</div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
                  ${es.approach ? `<button class="btn btn-secondary btn-sm" data-toggle-el="es_app_${i}">💡 Phân tích hướng giải</button>` : ''}
                  ${es.solutionCode ? `<button class="btn btn-primary btn-sm" data-toggle-el="es_sol_${i}">👁 Xem lời giải &amp; Code mẫu</button>` : ''}
                </div>
                ${es.approach ? `<div id="es_app_${i}" class="reveal-box hidden"><strong>Hướng dẫn phân tích:</strong><div class="lesson-body" style="margin-top:6px;">${formatRichHtml(es.approach)}</div></div>` : ''}
                ${es.solutionCode ? `<div id="es_sol_${i}" class="reveal-box hidden">${renderCodeBlock(es.solutionCode, 'Lời giải mẫu')}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;

    // Bind events
    $('#switchStudyMode')?.addEventListener('click', () => {
      if (s.mode === 'study') return;
      startExamSession(exam, 'study');
      renderExamPage(exam.id, true);
    });
    $('#switchMockMode')?.addEventListener('click', () => {
      if (s.mode === 'mock' && !s.submitted) return;
      startExamSession(exam, 'mock');
      renderExamPage(exam.id, true);
      showToast('Đã bắt đầu chế độ Thi thử bấm giờ!');
    });
    $('#submitExamBtn')?.addEventListener('click', () => {
      if (answeredCount < mcqs.length) {
        if (!confirm(`Bạn mới trả lời ${answeredCount}/${mcqs.length} câu. Vẫn nộp bài ngay?`)) return;
      }
      submitExamSession(exam);
    });
    $('#toggleOnlyWrongBtn')?.addEventListener('click', () => {
      s.onlyWrong = !s.onlyWrong;
      renderExamPage(exam.id, true);
    });
    $('#resetExamBtn')?.addEventListener('click', () => {
      startExamSession(exam, s.mode);
      renderExamPage(exam.id, true);
      showToast('Đã đặt lại bài làm đề này.');
    });
    $('#jumpToEssays')?.addEventListener('click', () => {
      $('#examEssaysSection')?.scrollIntoView({ behavior: 'smooth' });
    });

    $$('[data-ans-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qNum = Number(btn.dataset.ansQ);
        const idx = Number(btn.dataset.ansIdx);
        s.answers[qNum] = idx;
        renderExamPage(exam.id, true);
      });
    });
    $$('[data-flag-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qNum = Number(btn.dataset.flagQ);
        s.flags[qNum] = !s.flags[qNum];
        renderExamPage(exam.id, true);
      });
    });
    $$('[data-jump-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        document.getElementById(btn.dataset.jumpQ)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // =========================================================================
  // VIEW 4: CSP QUIZ BANK (150 MCQs + RANDOM MOCK + 10 ESSAYS)
  // =========================================================================
  const CSP_TOPICS = [
    { id: 'all', name: 'Tất cả 4 chủ đề' },
    { id: 'pointers', name: '1.1 Con trỏ (Pointers)' },
    { id: 'arrays_strings', name: '1.2 Mảng & Chuỗi' },
    { id: 'struct_enum', name: '1.3 Struct, Enum & Typedef' },
    { id: 'dynamic_mem', name: '1.4 Cấp phát bộ nhớ động' },
  ];

  function renderCspPage() {
    highlightActiveNav('csp');
    const st = activeCspState;
    const total = DATA.cspMcqs.length;
    const answered = Object.keys(state.cspAnswers).length;
    const correct = DATA.cspMcqs.filter(q => state.cspAnswers[String(q.id)] === q.answer).length;
    const wrongCount = DATA.cspMcqs.filter(q => state.cspAnswers[String(q.id)] !== undefined && state.cspAnswers[String(q.id)] !== q.answer).length;

    // Topic stats
    const topicCards = CSP_TOPICS.slice(1).map(t => {
      const qs = DATA.cspMcqs.filter(q => q.topicId === t.id);
      const ans = qs.filter(q => state.cspAnswers[String(q.id)] !== undefined).length;
      const cor = qs.filter(q => state.cspAnswers[String(q.id)] === q.answer).length;
      return `
        <div class="stat-card" style="padding:14px;">
          <div class="stat-label">${escHtml(t.name)}</div>
          <div class="stat-value" style="font-size:20px;">${cor}/${qs.length} <span style="font-size:12px; font-weight:500; color:var(--text-muted);">đúng</span></div>
          <div class="progress-bar small"><div class="progress-fill" style="width:${qs.length ? Math.round(ans/qs.length*100) : 0}%"></div></div>
          <div class="stat-sub" style="margin-top:4px;">Đã làm ${ans}/${qs.length} câu</div>
        </div>
      `;
    }).join('');

    let tabBody = '';
    if (st.tab === 'practice') {
      tabBody = buildCspPracticeHtml(wrongCount);
    } else if (st.tab === 'mock') {
      tabBody = buildCspMockHtml();
    } else {
      tabBody = buildCspEssaysHtml();
    }

    $('#mainContent').innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <h1>Ôn File Kiểm Tra – Computer Systems &amp; Programming (EE2415)</h1>
            <p>Trọn bộ ${total} câu trắc nghiệm (4 chủ đề) và ${DATA.cspEssays.length} bài tự luận lập trình C đã Việt hóa đầy đủ kèm đáp án &amp; giải thích.</p>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <span class="badge badge-green">Đúng ${correct}/${answered} câu đã làm</span>
          </div>
        </div>

        <div class="stats-grid">${topicCards}</div>

        <div class="tabs">
          <button class="tab-btn ${st.tab === 'practice' ? 'active' : ''}" data-csp-tab="practice">📘 Luyện tập ${total} câu theo chủ đề</button>
          <button class="tab-btn ${st.tab === 'mock' ? 'active' : ''}" data-csp-tab="mock">⏱ Tạo đề kiểm tra ngẫu nhiên</button>
          <button class="tab-btn ${st.tab === 'essays' ? 'active' : ''}" data-csp-tab="essays">💻 ${DATA.cspEssays.length} Bài tự luận lập trình C</button>
        </div>

        ${tabBody}
      </div>
    `;

    $$('[data-csp-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        st.tab = btn.dataset.cspTab;
        renderCspPage();
      });
    });

    bindCspEvents();
  }

  function buildCspPracticeHtml(wrongCount) {
    const st = activeCspState;
    const qText = st.search.trim().toLowerCase();

    const filtered = DATA.cspMcqs.filter(q => {
      if (st.topic !== 'all' && q.topicId !== st.topic) return false;
      const ans = state.cspAnswers[String(q.id)];
      if (st.statusFilter === 'unanswered' && ans !== undefined) return false;
      if (st.statusFilter === 'wrong' && !(ans !== undefined && ans !== q.answer)) return false;
      if (st.statusFilter === 'flagged' && !state.cspFlags[String(q.id)]) return false;
      if (qText) {
        const hay = `${q.id} ${q.question} ${q.code || ''} ${(q.options || []).join(' ')} ${q.explanation || ''}`.toLowerCase();
        if (!hay.includes(qText)) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / st.perPage));
    if (st.page > totalPages) st.page = totalPages;
    const slice = filtered.slice((st.page - 1) * st.perPage, st.page * st.perPage);

    return `
      <div class="toolbar">
        <div class="search-box">
          <input id="cspSearchInput" type="search" placeholder="Tìm trong 150 câu (VD: malloc, free, sizeof, strlen, struct, NULL...)" value="${escHtml(st.search)}" />
        </div>
        <button id="resetCspPracticeBtn" class="btn btn-secondary btn-sm">↺ Xóa lịch sử 150 câu</button>
      </div>

      <div class="pill-row">
        ${CSP_TOPICS.map(t => `
          <button class="pill ${st.topic === t.id ? 'active' : ''}" data-csp-topic="${t.id}">${escHtml(t.name)}</button>
        `).join('')}
      </div>

      <div class="pill-row" style="margin-top:-8px;">
        <button class="pill ${st.statusFilter === 'all' ? 'active' : ''}" data-csp-status="all">Tất cả (${filtered.length})</button>
        <button class="pill ${st.statusFilter === 'unanswered' ? 'active' : ''}" data-csp-status="unanswered">Chưa làm</button>
        <button class="pill ${st.statusFilter === 'wrong' ? 'active' : ''}" data-csp-status="wrong">Làm sai (${wrongCount})</button>
        <button class="pill ${st.statusFilter === 'flagged' ? 'active' : ''}" data-csp-status="flagged">Đã gắn cờ 🚩</button>
      </div>

      ${slice.length === 0 ? `
        <div class="card" style="text-align:center; padding:36px;">
          <p style="margin:0; color:var(--text-muted);">Không có câu hỏi nào khớp với bộ lọc hiện tại.</p>
        </div>
      ` : slice.map(q => renderMcqCard(q, {
        keyPrefix: 'csp',
        userAns: state.cspAnswers[String(q.id)],
        isFlagged: !!state.cspFlags[String(q.id)],
        showFeedback: state.cspAnswers[String(q.id)] !== undefined,
        disableOptions: false,
        topicBadge: q.topicName,
      })).join('')}

      ${totalPages > 1 ? `
        <div class="pagination">
          <button class="btn btn-secondary btn-sm" id="cspPrevPage" ${st.page <= 1 ? 'disabled' : ''}>← Trang trước</button>
          <span style="font-size:13.5px; font-weight:600;">Trang ${st.page} / ${totalPages} (${filtered.length} câu)</span>
          <button class="btn btn-secondary btn-sm" id="cspNextPage" ${st.page >= totalPages ? 'disabled' : ''}>Trang sau →</button>
        </div>
      ` : ''}
    `;
  }

  function buildCspMockHtml() {
    const m = activeCspState.mock;
    if (!m) {
      return `
        <div class="card">
          <h2 style="margin:0 0 8px; font-size:19px;">Tạo đề kiểm tra trắc nghiệm ngẫu nhiên từ ngân hàng 150 câu</h2>
          <p style="margin:0 0 18px; color:var(--text-secondary); font-size:14px;">Hệ thống sẽ trộn ngẫu nhiên các câu hỏi để bạn luyện tốc độ và kiểm tra kiến thức thực tế trước khi thi.</p>
          <div class="form-row">
            <div class="form-group">
              <label for="mockTopicSelect">Chọn phạm vi chủ đề</label>
              <select id="mockTopicSelect">
                ${CSP_TOPICS.map(t => `<option value="${t.id}">${escHtml(t.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="mockCountSelect">Số lượng câu hỏi</label>
              <select id="mockCountSelect">
                <option value="20">20 câu (Kiểm tra nhanh)</option>
                <option value="40" selected>40 câu (Chuẩn đề thi cuối kỳ)</option>
                <option value="60">60 câu (Luyện tập sâu)</option>
                <option value="150">Tất cả câu trong chủ đề</option>
              </select>
            </div>
            <div class="form-group">
              <label for="mockTimeSelect">Thời gian làm bài</label>
              <select id="mockTimeSelect">
                <option value="20">20 phút</option>
                <option value="45" selected>45 phút</option>
                <option value="60">60 phút</option>
                <option value="90">90 phút</option>
              </select>
            </div>
            <button id="startCspMockBtn" class="btn btn-primary">🚀 Bắt đầu làm bài</button>
          </div>
        </div>
      `;
    }

    const total = m.questions.length;
    const answered = Object.keys(m.answers).length;
    const correct = m.questions.filter(q => m.answers[q.id] === q.answer).length;
    const score10 = total ? ((correct / total) * 10).toFixed(2) : '0.00';
    const list = m.onlyWrong && m.submitted
      ? m.questions.filter(q => m.answers[q.id] !== q.answer)
      : m.questions;

    return `
      <div class="exam-top-bar">
        <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
          <div id="cspMockTimer" class="timer-badge ${m.timeLeftSec <= 180 ? 'urgent' : ''}">⏱ ${formatTime(m.timeLeftSec)}</div>
          <span style="font-size:13.8px;">Đã làm: <strong>${answered}/${total}</strong> câu</span>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${!m.submitted ? `<button id="submitCspMockBtn" class="btn btn-success btn-sm">✓ Nộp bài &amp; Chấm điểm</button>` : `
            <button id="toggleCspMockWrong" class="btn btn-sm ${m.onlyWrong ? 'btn-danger' : 'btn-secondary'}">${m.onlyWrong ? 'Hiện tất cả' : 'Chỉ xem câu sai'}</button>
          `}
          <button id="exitCspMockBtn" class="btn btn-secondary btn-sm">↺ Tạo đề khác</button>
        </div>
      </div>

      ${m.submitted ? `
        <div class="result-banner">
          <div>
            <div style="font-size:13px; opacity:0.9;">KẾT QUẢ ĐỀ KIỂM TRA CSP</div>
            <div style="font-size:18px; font-weight:700;">Bạn trả lời đúng ${correct} / ${total} câu (${Math.round(correct/total*100)}%)</div>
          </div>
          <div class="result-score-big">${score10}<span style="font-size:18px;">/10</span></div>
        </div>
      ` : ''}

      <div class="exam-workspace">
        <div>
          ${list.map((q, idx) => renderMcqCard({ ...q, num: idx + 1 }, {
            keyPrefix: 'cmock',
            userAns: m.answers[q.id],
            isFlagged: !!m.flags[q.id],
            showFeedback: m.submitted,
            disableOptions: m.submitted,
            topicBadge: `Câu gốc #${q.id} · ${q.topicName}`,
          })).join('')}
        </div>
        <aside class="exam-sidebar-sticky">
          <strong style="font-size:13.5px;">Điều hướng (${total} câu)</strong>
          <div class="q-grid">
            ${m.questions.map((q, idx) => {
              const ans = m.answers[q.id];
              let cls = '';
              if (m.submitted) cls = ans === q.answer ? 'correct' : 'wrong';
              else if (ans !== undefined) cls = 'answered';
              if (m.flags[q.id]) cls += ' flagged';
              return `<button class="q-nav-btn ${cls}" data-jump-q="cmock_q_${idx + 1}">${idx + 1}</button>`;
            }).join('')}
          </div>
        </aside>
      </div>
    `;
  }

  function buildCspEssaysHtml() {
    return `
      <div style="margin-bottom:14px; color:var(--text-secondary); font-size:14px;">
        Gồm ${DATA.cspEssays.length} bài lập trình C kinh điển (quản lý Struct, mảng 1 chiều, tính thống kê và sắp xếp) từ Phần 2 tài liệu EE2415. Hãy tự thử viết code trước rồi nhấn xem lời giải chuẩn!
      </div>
      ${DATA.cspEssays.map((es, i) => `
        <div class="essay-card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <span class="badge badge-blue">Bài tự luận ${es.num}</span>
            <div style="display:flex; gap:6px;">
              ${es.lo ? `<span class="badge badge-purple">${escHtml(es.lo)}</span>` : ''}
              ${es.points ? `<span class="badge badge-amber">${escHtml(es.points)}</span>` : ''}
            </div>
          </div>
          <h3>${escHtml(es.title)}</h3>
          <div class="essay-prompt lesson-body">${formatRichHtml(es.prompt)}</div>
          ${es.sampleIO ? renderCodeBlock(es.sampleIO, 'Ví dụ Input / Output') : ''}
          <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
            ${es.approach ? `<button class="btn btn-secondary btn-sm" data-toggle-el="csp_es_app_${i}">💡 Phân tích cách giải</button>` : ''}
            ${es.solutionCode ? `<button class="btn btn-primary btn-sm" data-toggle-el="csp_es_sol_${i}">👁 Xem chương trình C chuẩn</button>` : ''}
          </div>
          ${es.approach ? `<div id="csp_es_app_${i}" class="reveal-box hidden"><strong>Phân tích thiết kế:</strong><div class="lesson-body" style="margin-top:6px;">${formatRichHtml(es.approach)}</div></div>` : ''}
          ${es.solutionCode ? `<div id="csp_es_sol_${i}" class="reveal-box hidden">${renderCodeBlock(es.solutionCode, 'Chương trình C hoàn chỉnh')}</div>` : ''}
        </div>
      `).join('')}
    `;
  }

  function bindCspEvents() {
    const st = activeCspState;
    if (st.tab === 'practice') {
      const inp = $('#cspSearchInput');
      if (inp) {
        inp.addEventListener('input', e => {
          st.search = e.target.value;
          st.page = 1;
          renderCspPage();
          const fresh = $('#cspSearchInput');
          if (fresh) { fresh.focus(); fresh.setSelectionRange(fresh.value.length, fresh.value.length); }
        });
      }
      $$('[data-csp-topic]').forEach(b => b.addEventListener('click', () => {
        st.topic = b.dataset.cspTopic;
        st.page = 1;
        renderCspPage();
      }));
      $$('[data-csp-status]').forEach(b => b.addEventListener('click', () => {
        st.statusFilter = b.dataset.cspStatus;
        st.page = 1;
        renderCspPage();
      }));
      $('#cspPrevPage')?.addEventListener('click', () => { st.page--; renderCspPage(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      $('#cspNextPage')?.addEventListener('click', () => { st.page++; renderCspPage(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
      $('#resetCspPracticeBtn')?.addEventListener('click', () => {
        if (!confirm('Xóa toàn bộ câu trả lời đã chọn trong ngân hàng 150 câu CSP?')) return;
        state.cspAnswers = {};
        state.cspFlags = {};
        saveState();
        renderCspPage();
        showToast('Đã đặt lại lịch sử 150 câu CSP.');
      });
      $$('[data-ans-q]').forEach(btn => btn.addEventListener('click', () => {
        const qid = String(btn.dataset.ansQ);
        state.cspAnswers[qid] = Number(btn.dataset.ansIdx);
        saveState();
        renderCspPage();
      }));
      $$('[data-flag-q]').forEach(btn => btn.addEventListener('click', () => {
        const qid = String(btn.dataset.flagQ);
        state.cspFlags[qid] = !state.cspFlags[qid];
        saveState();
        renderCspPage();
      }));
    } else if (st.tab === 'mock') {
      $('#startCspMockBtn')?.addEventListener('click', () => {
        const topic = $('#mockTopicSelect').value;
        const count = Number($('#mockCountSelect').value);
        const mins = Number($('#mockTimeSelect').value);
        let pool = DATA.cspMcqs.filter(q => topic === 'all' || q.topicId === topic);
        // Fisher-Yates shuffle
        pool = pool.slice();
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [pool[i], pool[j]] = [pool[j], pool[i]];
        }
        const chosen = pool.slice(0, Math.min(count, pool.length));
        stopTimers();
        st.mock = {
          questions: chosen,
          answers: {},
          flags: {},
          submitted: false,
          onlyWrong: false,
          timeLeftSec: mins * 60,
          timerId: null,
        };
        st.mock.timerId = setInterval(() => {
          if (!st.mock || st.mock.submitted) return;
          st.mock.timeLeftSec--;
          const el = $('#cspMockTimer');
          if (el) {
            el.textContent = '⏱ ' + formatTime(st.mock.timeLeftSec);
            if (st.mock.timeLeftSec <= 180) el.classList.add('urgent');
          }
          if (st.mock.timeLeftSec <= 0) {
            st.mock.submitted = true;
            stopTimers();
            renderCspPage();
            showToast('Hết giờ! Đã tự động chấm điểm bài kiểm tra CSP.');
          }
        }, 1000);
        renderCspPage();
      });

      if (st.mock) {
        const m = st.mock;
        $('#submitCspMockBtn')?.addEventListener('click', () => {
          m.submitted = true;
          stopTimers();
          renderCspPage();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
        $('#toggleCspMockWrong')?.addEventListener('click', () => {
          m.onlyWrong = !m.onlyWrong;
          renderCspPage();
        });
        $('#exitCspMockBtn')?.addEventListener('click', () => {
          stopTimers();
          st.mock = null;
          renderCspPage();
        });
        $$('[data-ans-q]').forEach(btn => btn.addEventListener('click', () => {
          const displayNum = Number(btn.dataset.ansQ);
          const qObj = m.questions[displayNum - 1];
          if (qObj) {
            m.answers[qObj.id] = Number(btn.dataset.ansIdx);
            renderCspPage();
          }
        }));
        $$('[data-flag-q]').forEach(btn => btn.addEventListener('click', () => {
          const displayNum = Number(btn.dataset.flagQ);
          const qObj = m.questions[displayNum - 1];
          if (qObj) {
            m.flags[qObj.id] = !m.flags[qObj.id];
            renderCspPage();
          }
        }));
        $$('[data-jump-q]').forEach(btn => btn.addEventListener('click', () => {
          document.getElementById(btn.dataset.jumpQ)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }));
      }
    }
  }

  // =========================================================================
  // VIEW 5: QUICK REFERENCE APPENDIX (ASCII, LC-3 ISA, C CHEATSHEET)
  // =========================================================================
  function renderReferencePage() {
    highlightActiveNav('reference');
    $('#mainContent').innerHTML = `
      <div class="container">
        <div class="page-header">
          <div>
            <h1>Phụ Lục Tra Cứu Nhanh</h1>
            <p>Các bảng chuẩn xuất hiện trong đề thi cuối kỳ Bách Khoa (ASCII, Tập lệnh LC-3, Đặc tả printf/scanf, Toán tử C &amp; Big-O).</p>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom: 22px;">
          <div class="card">
            <h2 style="margin:0 0 10px; font-size:17px;">Phụ lục 1: Bảng mã ASCII chuẩn</h2>
            <div class="ref-img-card" data-lightbox-src="assets/exam-images/exam_ee2122_p3_x4.png" data-lightbox-cap="Bảng mã ASCII chuẩn (Phụ lục đề thi)">
              <img src="assets/exam-images/exam_ee2122_p3_x4.png" alt="Bảng mã ASCII" />
              <div class="question-img-hint">🔍 Nhấn để phóng to toàn màn hình</div>
            </div>
          </div>

          <div class="card">
            <h2 style="margin:0 0 10px; font-size:17px;">Phụ lục 2: Bảng tập lệnh LC-3 (ISA)</h2>
            <div class="ref-img-card" data-lightbox-src="assets/exam-images/exam_ee2122_p4_x11.png" data-lightbox-cap="Bảng tập lệnh LC-3 ISA (Phụ lục đề thi)">
              <img src="assets/exam-images/exam_ee2122_p4_x11.png" alt="Bảng tập lệnh LC-3" />
              <div class="question-img-hint">🔍 Nhấn để phóng to toàn màn hình</div>
            </div>
          </div>
        </div>

        <div class="grid-2">
          <div class="card">
            <h2 style="margin:0 0 10px; font-size:17px;">Đặc tả định dạng <code>printf</code> / <code>scanf</code></h2>
            <table class="ref-table">
              <thead><tr><th>Đặc tả</th><th>Kiểu dữ liệu</th><th>Ghi chú hay bẫy</th></tr></thead>
              <tbody>
                <tr><td><code>%d</code>, <code>%i</code></td><td><code>int</code></td><td>Số nguyên thập phân có dấu</td></tr>
                <tr><td><code>%u</code></td><td><code>unsigned int</code></td><td>Số nguyên không dấu</td></tr>
                <tr><td><code>%ld</code> / <code>%lld</code></td><td><code>long</code> / <code>long long</code></td><td>Số nguyên dài</td></tr>
                <tr><td><code>%f</code></td><td><code>float</code> (<code>scanf</code>), <code>float/double</code> (<code>printf</code>)</td><td><code>scanf</code> đọc <code>double</code> phải dùng <code>%lf</code>!</td></tr>
                <tr><td><code>%lf</code></td><td><code>double</code></td><td>Bắt buộc khi dùng <code>scanf</code> cho <code>double</code></td></tr>
                <tr><td><code>%c</code></td><td><code>char</code></td><td>Dùng <code>" %c"</code> (có dấu cách) để bỏ qua <code>\n</code> thừa</td></tr>
                <tr><td><code>%s</code></td><td><code>char*</code> (chuỗi)</td><td><code>scanf</code> dừng ở khoảng trắng; KHÔNG dùng <code>&amp;</code> với mảng</td></tr>
                <tr><td><code>%p</code></td><td><code>void*</code> (địa chỉ)</td><td>In địa chỉ dạng thập lục phân (hex)</td></tr>
                <tr><td><code>%x</code> / <code>%X</code></td><td><code>unsigned int</code></td><td>In hệ 16 (chữ thường / chữ hoa)</td></tr>
                <tr><td><code>%zu</code></td><td><code>size_t</code></td><td>Dùng để in kết quả của <code>sizeof</code> và <code>strlen</code></td></tr>
              </tbody>
            </table>
          </div>

          <div class="card">
            <h2 style="margin:0 0 10px; font-size:17px;">Tóm tắt Thứ tự ưu tiên Toán tử C &amp; Big-O</h2>
            <table class="ref-table">
              <thead><tr><th>Mức</th><th>Toán tử</th><th>Kết hợp</th></tr></thead>
              <tbody>
                <tr><td>1 (Cao nhất)</td><td><code>()</code> <code>[]</code> <code>.</code> <code>-&gt;</code> <code>++</code>/<code>--</code> (hậu tố)</td><td>Trái → Phải</td></tr>
                <tr><td>2</td><td><code>++</code>/<code>--</code> (tiền tố) <code>!</code> <code>~</code> <code>*</code>(giải tham chiếu) <code>&amp;</code>(địa chỉ) <code>sizeof</code> <code>(type)</code></td><td>Phải → Trái</td></tr>
                <tr><td>3</td><td><code>*</code> <code>/</code> <code>%</code></td><td>Trái → Phải</td></tr>
                <tr><td>4</td><td><code>+</code> <code>-</code></td><td>Trái → Phải</td></tr>
                <tr><td>5</td><td><code>&lt;&lt;</code> <code>&gt;&gt;</code> (dịch bit)</td><td>Trái → Phải</td></tr>
                <tr><td>6</td><td><code>&lt;</code> <code>&lt;=</code> <code>&gt;</code> <code>&gt;=</code></td><td>Trái → Phải</td></tr>
                <tr><td>7</td><td><code>==</code> <code>!=</code></td><td>Trái → Phải</td></tr>
                <tr><td>8–10</td><td><code>&amp;</code> → <code>^</code> → <code>|</code> (bitwise)</td><td>Trái → Phải</td></tr>
                <tr><td>11–12</td><td><code>&amp;&amp;</code> → <code>||</code> (logic, có short-circuit)</td><td>Trái → Phải</td></tr>
                <tr><td>13</td><td><code>?:</code> (ba ngôi)</td><td>Phải → Trái</td></tr>
                <tr><td>14 (Thấp)</td><td><code>=</code> <code>+=</code> <code>-=</code> <code>*=</code> <code>/=</code> <code>%=</code></td><td>Phải → Trái</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // GLOBAL DELEGATED HANDLERS (Copy Code, Toggle Reveal, Lightbox)
  // =========================================================================
  document.addEventListener('click', e => {
    // Copy button
    const copyBtn = e.target.closest('[data-copy-target]');
    if (copyBtn) {
      const target = document.getElementById(copyBtn.dataset.copyTarget);
      if (target) {
        const text = target.innerText;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast('Đã sao chép đoạn code!'));
        } else {
          const ta = document.createElement('textarea');
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          showToast('Đã sao chép đoạn code!');
        }
      }
      return;
    }

    // Toggle reveal box
    const togBtn = e.target.closest('[data-toggle-el]');
    if (togBtn) {
      const el = document.getElementById(togBtn.dataset.toggleEl);
      if (el) el.classList.toggle('hidden');
      return;
    }

    // Lightbox open
    const lbTrigger = e.target.closest('[data-lightbox-src]');
    if (lbTrigger) {
      $('#lightboxImg').src = lbTrigger.dataset.lightboxSrc;
      $('#lightboxCaption').textContent = lbTrigger.dataset.lightboxCap || '';
      $('#lightbox').classList.remove('hidden');
      return;
    }
  });

  $('#lightboxClose')?.addEventListener('click', () => $('#lightbox').classList.add('hidden'));
  $('#lightbox')?.addEventListener('click', e => {
    if (e.target.id === 'lightbox') $('#lightbox').classList.add('hidden');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') $('#lightbox')?.classList.add('hidden');
  });

  // Mobile sidebar & theme buttons
  $('#mobileMenuBtn')?.addEventListener('click', () => {
    $('#sidebar')?.classList.toggle('open');
    $('#sidebarOverlay')?.classList.toggle('open');
  });
  $('#sidebarOverlay')?.addEventListener('click', closeMobileSidebar);
  $('#themeToggle')?.addEventListener('click', toggleTheme);
  $('#themeToggleMobile')?.addEventListener('click', toggleTheme);

  $('#resetProgressBtn')?.addEventListener('click', () => {
    if (!confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học tập (các chương đã ôn, điểm thi, lịch sử 150 câu CSP)?')) return;
    state.completedChapters = {};
    state.examRecords = {};
    state.cspAnswers = {};
    state.cspFlags = {};
    saveState();
    route();
    showToast('Đã đặt lại toàn bộ tiến độ ôn tập.');
  });

  // =========================================================================
  // HASH ROUTER
  // =========================================================================
  function route() {
    closeMobileSidebar();
    const raw = (location.hash || '#/home').replace(/^#\/?/, '');
    const [pathPart, queryPart] = raw.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const params = new URLSearchParams(queryPart || '');

    const section = parts[0] || 'home';
    const subId = parts[1] || null;

    // Stop timers if navigating away from an active exam/mock
    if (section !== 'exams') {
      if (activeExamSession && activeExamSession.timerId) {
        clearInterval(activeExamSession.timerId);
        activeExamSession.timerId = null;
      }
    }

    if (section === 'home') {
      renderHome();
    } else if (section === 'chapters') {
      if (subId) renderChapterDetail(subId);
      else renderChaptersList();
    } else if (section === 'exams') {
      if (subId) renderExamPage(subId, false, params.get('mode'));
      else renderExamsList();
    } else if (section === 'csp') {
      renderCspPage();
    } else if (section === 'reference') {
      renderReferencePage();
    } else {
      renderHome();
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', route);

  // Boot
  applyTheme();
  updateSidebarStats();
  route();
})();
