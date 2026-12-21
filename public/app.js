const state = {
  presets: [],
  route: window.location.pathname === '/admin' ? 'admin' : 'home',
  platformFilter: 'all',
  categoryFilter: 'all',
  searchQuery: '',
  adminSearch: '',
  activePreset: null,
  inspectorFrame: 'mobile',
  inspectorLang: 'reactNative'
};

// Built-in interactive mini-UI renderers for seeded presets
function renderBuiltinPreview(key) {
  switch (key) {
    case 'signin-atlas':
      return `
        <div class="mini-ui-center" style="display:flex;flex-direction:column;height:100%;justify-content:center;">
          <div class="mini-ui-badge">A</div>
          <h4>Welcome to Atlas</h4>
          <p>Sign in to sync workspaces</p>
          <div class="mini-btn-stack">
            <div class="mini-btn solid">Continue with Apple</div>
            <div class="mini-btn">Continue with Google</div>
            <div class="mini-btn">Email &amp; Passkey</div>
          </div>
        </div>`;
    case 'revenue-overview':
      return `
        <div style="display:flex;flex-direction:column;gap:8px;height:100%;">
          <div style="font-size:11px;color:#a1a1aa;">Good evening, Aarav</div>
          <div style="display:flex;gap:4px;background:rgba(255,255,255,0.05);padding:3px;border-radius:8px;font-size:10px;">
            <span style="flex:1;text-align:center;padding:3px;color:#71717a;">Day</span>
            <span style="flex:1;text-align:center;padding:3px;color:#71717a;">Week</span>
            <span style="flex:1;text-align:center;padding:3px;background:#27272a;border-radius:6px;">Month</span>
          </div>
          <div style="padding:10px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);">
            <div style="font-size:10px;color:#a1a1aa;">Total revenue</div>
            <div style="font-size:18px;font-weight:700;margin-top:2px;">$57,880 <span style="font-size:10px;color:#10b981;">+12.4%</span></div>
            <svg viewBox="0 0 140 34" style="width:100%;height:30px;margin-top:6px;">
              <path d="M2 28 C 22 26, 32 14, 52 18 C 72 22, 88 8, 108 10 C 122 12, 130 4, 138 3" fill="none" stroke="#10b981" stroke-width="2.2" />
            </svg>
          </div>
          <div class="mini-kpi-grid">
            <div class="mini-kpi"><span>Orders</span><strong>1,482</strong></div>
            <div class="mini-kpi"><span>Avg. order</span><strong>$142</strong></div>
            <div class="mini-kpi"><span>Conversion</span><strong>4.8%</strong></div>
            <div class="mini-kpi"><span>Refunds</span><strong>0.4%</strong></div>
          </div>
        </div>`;
    case 'payment-wallet':
      return `
        <div style="display:flex;flex-direction:column;height:100%;">
          <div style="font-size:10px;color:#a1a1aa;">Available balance</div>
          <div style="font-size:19px;font-weight:700;letter-spacing:-0.02em;">$12,458.20</div>
          <div class="mini-wallet-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-weight:600;font-size:12px;">Forma</span>
              <small>PLATINUM</small>
            </div>
            <strong>•••• 4829</strong>
          </div>
          <div class="mini-action-row">
            <div class="mini-action-dot">Send</div>
            <div class="mini-action-dot">Request</div>
            <div class="mini-action-dot">Top up</div>
            <div class="mini-action-dot">More</div>
          </div>
          <div style="margin-top:6px;">
            <div class="mini-list-row"><span>Figma Pro</span><span style="color:#a1a1aa;">-$15.00</span></div>
            <div class="mini-list-row"><span>Stripe Payout</span><span style="color:#10b981;">+$1,420</span></div>
          </div>
        </div>`;
    case 'secure-checkout':
      return `
        <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;">
          <div>
            <span style="display:inline-block;padding:2px 8px;border-radius:999px;background:rgba(16,185,129,0.14);color:#10b981;font-size:10px;font-weight:600;">Secure</span>
            <h4 style="margin:8px 0 10px;font-size:13px;">Your bag (3 items)</h4>
            <div class="mini-list-row"><span>Studio Headphones</span><strong>$249</strong></div>
            <div class="mini-list-row"><span>USB-C DAC Cable</span><strong>$39</strong></div>
            <div class="mini-list-row"><span>Express Delivery</span><span style="color:#10b981;">Free</span></div>
          </div>
          <div style="padding:9px;border-radius:999px;background:#fafafa;color:#09090b;text-align:center;font-size:11px;font-weight:600;">
            Slide to Pay · $288.00
          </div>
        </div>`;
    case 'inbox-threads':
      return `
        <div style="display:flex;flex-direction:column;gap:8px;height:100%;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:14px;">Inbox</strong>
            <span style="padding:2px 7px;border-radius:999px;background:rgba(14,165,233,0.18);color:#38bdf8;font-size:10px;">2 new</span>
          </div>
          <div style="display:flex;gap:5px;font-size:10px;">
            <span style="padding:3px 8px;border-radius:999px;background:#fafafa;color:#09090b;font-weight:600;">All</span>
            <span style="padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.06);">Unread</span>
            <span style="padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.06);">Mentions</span>
          </div>
          <div class="mini-list-row"><div><strong>Maya Lin</strong><div style="font-size:10px;color:#71717a;">Shipped sheet tokens</div></div><span style="font-size:10px;color:#38bdf8;">2m</span></div>
          <div class="mini-list-row"><div><strong>Karan</strong><div style="font-size:10px;color:#71717a;">Updated CLI v2.4</div></div><span style="font-size:10px;color:#71717a;">1h</span></div>
          <div class="mini-list-row"><div><strong>Design Ops</strong><div style="font-size:10px;color:#71717a;">New Web presets live</div></div><span style="font-size:10px;color:#71717a;">3h</span></div>
        </div>`;
    case 'web-saas-analytics':
      return `
        <div style="display:flex;flex-direction:column;gap:10px;height:100%;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:12px;">Platform Telemetry</strong>
            <span style="font-size:10px;color:#10b981;">● 99.98% uptime</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            <div class="mini-kpi"><span>Req / min</span><strong>48.2k</strong></div>
            <div class="mini-kpi"><span>P95 Latency</span><strong>34 ms</strong></div>
            <div class="mini-kpi"><span>Active SDKs</span><strong>2,140</strong></div>
          </div>
          <div style="flex:1;display:flex;align-items:flex-end;gap:6px;padding-top:8px;">
            ${[42, 68, 54, 88, 76, 94, 82, 98].map(h => `<div style="flex:1;height:${h}%;border-radius:4px 4px 2px 2px;background:linear-gradient(180deg,#0ea5e9,#2563eb);"></div>`).join('')}
          </div>
        </div>`;
    case 'web-command-palette':
      return `
        <div style="display:flex;flex-direction:column;gap:8px;height:100%;">
          <div style="padding:7px 10px;border-radius:8px;border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.04);font-size:11px;color:#a1a1aa;display:flex;justify-content:space-between;">
            <span>Type a command…</span><kbd style="font-size:10px;">⌘K</kbd>
          </div>
          <div style="font-size:10px;color:#71717a;margin-top:2px;">SUGGESTED</div>
          <div class="mini-list-row"><span>Open Admin Studio</span><span style="color:#71717a;">G A</span></div>
          <div class="mini-list-row"><span>Filter Mobile Presets</span><span style="color:#71717a;">G M</span></div>
          <div class="mini-list-row"><span>Copy CLI Command</span><span style="color:#71717a;">⌘ C</span></div>
        </div>`;
    case 'focus-timer-ring':
      return `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;gap:8px;">
          <div style="position:relative;width:96px;height:96px;display:grid;place-items:center;">
            <svg viewBox="0 0 100 100" style="width:96px;height:96px;transform:rotate(-90deg);">
              <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.1)" stroke-width="7" fill="none" />
              <circle cx="50" cy="50" r="42" stroke="#f59e0b" stroke-width="7" fill="none" stroke-dasharray="264" stroke-dashoffset="66" stroke-linecap="round" />
            </svg>
            <strong style="position:absolute;font-size:17px;font-family:var(--font-mono);">25:00</strong>
          </div>
          <div style="display:flex;gap:6px;font-size:10px;">
            <span style="padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.06);">15m</span>
            <span style="padding:3px 8px;border-radius:999px;background:#f59e0b;color:#09090b;font-weight:600;">25m</span>
            <span style="padding:3px 8px;border-radius:999px;background:rgba(255,255,255,0.06);">45m</span>
          </div>
        </div>`;
    case 'traffic-stacked-chart':
      return `
        <div style="display:flex;flex-direction:column;justify-content:space-between;height:100%;">
          <div>
            <div style="font-size:11px;color:#a1a1aa;">Traffic</div>
            <div style="font-size:18px;font-weight:700;">213 <span style="font-size:11px;font-weight:400;color:#71717a;">sessions</span></div>
          </div>
          <div style="display:flex;align-items:flex-end;gap:8px;height:86px;padding:6px 0;">
            ${[[40,26],[52,32],[64,34],[48,28],[70,38],[56,30]].map(([a,b]) => `
              <div style="flex:1;display:flex;flex-direction:column;gap:3px;height:100%;justify-content:flex-end;">
                <div style="height:${b}%;border-radius:6px;background:#14b8a6;"></div>
                <div style="height:${a}%;border-radius:6px;background:#84cc16;"></div>
              </div>`).join('')}
          </div>
          <div style="display:flex;gap:12px;font-size:10px;color:#a1a1aa;">
            <span>● iOS 146</span>
            <span>● Android 67</span>
          </div>
        </div>`;
    default:
      return `<div style="display:grid;place-items:center;height:100%;color:#71717a;font-size:12px;">UI Preset</div>`;
  }
}

function renderPresetInnerContent(preset) {
  if (preset.imageUrl) {
    return `<img src="${escapeHtml(preset.imageUrl)}" alt="${escapeHtml(preset.title)}" />`;
  }
  if (preset.previewType === 'builtin' && preset.builtinKey) {
    return renderBuiltinPreview(preset.builtinKey);
  }
  if (preset.customHtml || (preset.code && preset.code.html)) {
    return preset.customHtml || preset.code.html;
  }
  return `<div style="display:grid;place-items:center;height:100%;text-align:center;padding:12px;color:#a1a1aa;font-size:12px;">${escapeHtml(preset.title)}</div>`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

async function copyText(text, label = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    showToast('Copy failed — please copy manually');
  }
}

async function fetchPresets() {
  const res = await fetch('/api/presets');
  state.presets = await res.json();
  renderAll();
}

function renderAll() {
  renderStats();
  renderHeroFan();
  renderShowcaseGrid();
  renderAdminList();
}

function renderStats() {
  const mobileCount = state.presets.filter(p => p.platform === 'mobile' || p.platform === 'both').length;
  const webCount = state.presets.filter(p => p.platform === 'web' || p.platform === 'both').length;
  const compCount = state.presets.filter(p => p.category === 'components' || p.category === 'charts').length;
  document.getElementById('stat-mobile').textContent = mobileCount;
  document.getElementById('stat-web').textContent = webCount;
  document.getElementById('stat-components').textContent = compCount;
  document.getElementById('stat-total').textContent = state.presets.length;
}

function renderHeroFan() {
  const fan = document.getElementById('hero-fan');
  let featured = state.presets.filter(p => p.featured).slice(0, 5);
  if (featured.length < 5) {
    const rest = state.presets.filter(p => !featured.includes(p)).slice(0, 5 - featured.length);
    featured = [...featured, ...rest];
  }

  fan.innerHTML = featured
    .map(preset => `
      <button class="hero-phone" type="button" data-inspect-id="${escapeHtml(preset.id)}" aria-label="Inspect ${escapeHtml(preset.title)}">
        <div class="phone-screen">
          <div class="phone-notch"></div>
          <div class="phone-screen-body">
            ${renderPresetInnerContent(preset)}
          </div>
          <div class="hero-phone-caption">
            <span>${escapeHtml(preset.title)}</span>
            <span>↗</span>
          </div>
        </div>
      </button>
    `)
    .join('');
}

function getFilteredPresets() {
  return state.presets.filter(p => {
    const matchPlatform =
      state.platformFilter === 'all' ||
      p.platform === state.platformFilter ||
      p.platform === 'both';
    const matchCat =
      state.categoryFilter === 'all' || p.category === state.categoryFilter;
    const q = state.searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.description || '').toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.toLowerCase().includes(q));
    return matchPlatform && matchCat && matchQuery;
  });
}

function renderShowcaseGrid() {
  const grid = document.getElementById('preset-grid');
  const items = getFilteredPresets();

  if (!items.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px;border:1px dashed var(--border);border-radius:16px;color:var(--text-secondary);">No presets match your current filters.</div>`;
    return;
  }

  grid.innerHTML = items
    .map(preset => {
      const isWeb = preset.platform === 'web';
      const frameHtml = isWeb
        ? `
          <div class="card-frame-web">
            <div class="web-chrome-bar">
              <span class="web-dot"></span><span class="web-dot"></span><span class="web-dot"></span>
              <span class="web-url-pill">${escapeHtml(preset.slug)}.tsx</span>
            </div>
            <div class="frame-inner">${renderPresetInnerContent(preset)}</div>
          </div>`
        : `
          <div class="card-frame-mobile">
            <div class="mini-notch"></div>
            <div class="frame-inner">${renderPresetInnerContent(preset)}</div>
          </div>`;

      return `
        <article class="preset-card">
          <div class="preset-card-head">
            <div class="preset-card-title">
              <h3>${escapeHtml(preset.title)}</h3>
              <span class="badge">${escapeHtml(preset.platform)}</span>
              ${preset.tier === 'pro' ? '<span class="badge badge-pro">Pro</span>' : ''}
            </div>
            <button class="inspect-arrow-btn" type="button" data-inspect-id="${escapeHtml(preset.id)}" title="Inspect preset">↗</button>
          </div>
          <div class="preset-card-stage" data-inspect-id="${escapeHtml(preset.id)}">
            ${frameHtml}
          </div>
          <div class="preset-card-foot">
            <code class="cli-snippet">${escapeHtml(preset.cliCommand)}</code>
            <button class="copy-mini-btn" type="button" data-copy="${escapeHtml(preset.cliCommand)}">Copy</button>
          </div>
        </article>`;
    })
    .join('');
}

function renderAdminList() {
  const list = document.getElementById('admin-preset-list');
  const countEl = document.getElementById('admin-count');
  const q = state.adminSearch.trim().toLowerCase();
  const filtered = state.presets.filter(
    p => !q || p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q)
  );
  countEl.textContent = filtered.length;

  list.innerHTML = filtered
    .map(p => `
      <div class="admin-item">
        <div class="admin-item-info">
          <strong>${escapeHtml(p.title)}</strong>
          <div class="admin-item-meta">
            <span class="badge">${escapeHtml(p.platform)}</span>
            <span class="badge">${escapeHtml(p.category)}</span>
            ${p.featured ? '<span class="badge" style="color:var(--accent-sky);border-color:rgba(14,165,233,0.3);">Hero</span>' : ''}
          </div>
        </div>
        <div class="admin-item-actions">
          <button class="copy-mini-btn" type="button" data-inspect-id="${escapeHtml(p.id)}">Preview</button>
          <button class="copy-mini-btn" type="button" data-edit-id="${escapeHtml(p.id)}">Edit</button>
          <button class="copy-mini-btn" type="button" data-delete-id="${escapeHtml(p.id)}" style="color:#f87171;">Delete</button>
        </div>
      </div>
    `)
    .join('');
}

// Routing between Home and Admin Studio
function setRoute(route, push = true) {
  state.route = route;
  const homeView = document.getElementById('home-view');
  const adminView = document.getElementById('admin-view');
  if (route === 'admin') {
    homeView.classList.add('view-hidden');
    adminView.classList.remove('view-hidden');
    if (push) history.pushState({ route: 'admin' }, '', '/admin');
  } else {
    adminView.classList.add('view-hidden');
    homeView.classList.remove('view-hidden');
    if (push) history.pushState({ route: 'home' }, '', '/');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Inspector Modal
function openInspector(id) {
  const preset = state.presets.find(p => p.id === id);
  if (!preset) return;
  state.activePreset = preset;
  state.inspectorFrame = preset.platform === 'web' ? 'web' : 'mobile';

  document.getElementById('inspector-title').textContent = preset.title;
  document.getElementById('inspector-platform-badge').textContent = preset.platform;
  const tierBadge = document.getElementById('inspector-tier-badge');
  tierBadge.textContent = preset.tier === 'pro' ? 'Pro' : 'Free';
  tierBadge.className = preset.tier === 'pro' ? 'badge badge-pro' : 'badge';

  document.getElementById('inspector-desc').textContent = preset.description;
  document.getElementById('inspector-cli').textContent = preset.cliCommand;
  document.getElementById('inspector-tags').innerHTML = (preset.tags || [])
    .map(t => `<span class="badge">#${escapeHtml(t)}</span>`)
    .join('');

  if (preset.code && preset.code.reactNative) state.inspectorLang = 'reactNative';
  else if (preset.code && preset.code.react) state.inspectorLang = 'react';
  else state.inspectorLang = 'html';

  renderInspectorPreview();
  renderInspectorCode();
  document.getElementById('inspector-modal').hidden = false;
}

function renderInspectorPreview() {
  const pane = document.getElementById('inspector-preview-pane');
  const preset = state.activePreset;
  if (!preset) return;

  document.querySelectorAll('#inspector-frame-switcher .frame-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.frame === state.inspectorFrame);
  });

  if (state.inspectorFrame === 'web') {
    pane.innerHTML = `
      <div class="card-frame-web" style="height:340px;max-width:440px;">
        <div class="web-chrome-bar">
          <span class="web-dot"></span><span class="web-dot"></span><span class="web-dot"></span>
          <span class="web-url-pill">localhost:3000/presets/${escapeHtml(preset.slug)}</span>
        </div>
        <div class="frame-inner" style="padding:16px;">${renderPresetInnerContent(preset)}</div>
      </div>`;
  } else {
    pane.innerHTML = `
      <div class="card-frame-mobile" style="width:230px;height:420px;border-radius:32px;padding:10px;">
        <div class="mini-notch" style="width:68px;height:16px;"></div>
        <div class="frame-inner" style="border-radius:22px;padding:12px;">${renderPresetInnerContent(preset)}</div>
      </div>`;
  }
}

function renderInspectorCode() {
  const preset = state.activePreset;
  if (!preset) return;
  document.querySelectorAll('#inspector-code-tabs .code-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.lang === state.inspectorLang);
  });
  const codeObj = preset.code || {};
  const text =
    codeObj[state.inspectorLang] ||
    preset.customHtml ||
    '// No snippet attached for this language.\n// Use the CLI or preview frame on the left.';
  document.getElementById('inspector-code-content').textContent = text;
}

// Command Palette
function openSearchModal() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('cmd-search-input');
  modal.hidden = false;
  input.value = '';
  renderCmdResults('');
  setTimeout(() => input.focus(), 20);
}

function renderCmdResults(query) {
  const q = query.trim().toLowerCase();
  const matches = state.presets.filter(
    p =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.platform.toLowerCase().includes(q) ||
      (p.tags || []).some(t => t.toLowerCase().includes(q))
  );
  const el = document.getElementById('cmd-results');
  el.innerHTML = matches
    .slice(0, 8)
    .map(
      p => `
      <button type="button" class="cmd-item" data-cmd-inspect="${escapeHtml(p.id)}">
        <span><strong>${escapeHtml(p.title)}</strong> <span style="color:var(--text-muted);font-size:12px;">· ${escapeHtml(p.platform)}</span></span>
        <span class="badge">${escapeHtml(p.category)}</span>
      </button>`
    )
    .join('');
}

// Admin Dropzone & Form
async function handleImageFile(file) {
  if (!file) return;
  const formData = new FormData();
  formData.append('design', file);
  showToast('Uploading design…');
  const res = await fetch('/api/upload', { method: 'POST', body: formData });
  const data = await res.json();
  if (!res.ok) {
    showToast(data.error || 'Upload failed');
    return;
  }
  document.getElementById('uploaded-image-url').value = data.url;
  document.getElementById('dropzone-preview-img').src = data.url;
  document.getElementById('dropzone-empty').hidden = true;
  document.getElementById('dropzone-preview').hidden = false;
  showToast('Design uploaded!');
}

function resetAdminForm() {
  document.getElementById('preset-form').reset();
  document.getElementById('edit-preset-id').value = '';
  document.getElementById('uploaded-image-url').value = '';
  document.getElementById('dropzone-empty').hidden = false;
  document.getElementById('dropzone-preview').hidden = true;
  document.getElementById('form-mode-title').textContent = 'Upload New UI Design';
  document.getElementById('submit-preset-btn').textContent = 'Publish Preset to Registry';
  document.getElementById('reset-form-btn').hidden = true;
}

function loadPresetIntoAdminForm(id) {
  const p = state.presets.find(x => x.id === id);
  if (!p) return;
  document.getElementById('edit-preset-id').value = p.id;
  document.getElementById('field-title').value = p.title;
  document.getElementById('field-slug').value = p.slug;
  document.getElementById('field-platform').value = p.platform;
  document.getElementById('field-category').value = p.category;
  document.getElementById('field-tier').value = p.tier;
  document.getElementById('field-description').value = p.description || '';
  document.getElementById('field-tags').value = (p.tags || []).join(', ');
  document.getElementById('field-cli').value = p.cliCommand || '';
  document.getElementById('field-featured').checked = Boolean(p.featured);
  document.getElementById('field-html-code').value = p.customHtml || (p.code && p.code.html) || '';
  document.getElementById('field-rn-code').value = (p.code && p.code.reactNative) || '';
  document.getElementById('field-react-code').value = (p.code && p.code.react) || '';

  if (p.imageUrl) {
    document.getElementById('uploaded-image-url').value = p.imageUrl;
    document.getElementById('dropzone-preview-img').src = p.imageUrl;
    document.getElementById('dropzone-empty').hidden = true;
    document.getElementById('dropzone-preview').hidden = false;
  } else {
    document.getElementById('uploaded-image-url').value = '';
    document.getElementById('dropzone-empty').hidden = false;
    document.getElementById('dropzone-preview').hidden = true;
  }

  document.getElementById('form-mode-title').textContent = `Editing: ${p.title}`;
  document.getElementById('submit-preset-btn').textContent = 'Save Changes';
  document.getElementById('reset-form-btn').hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Animated Hero Stickers
function startStickerAnimation() {
  const left = document.getElementById('sticker-left');
  const right = document.getElementById('sticker-right');
  const leftIcons = [
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/></svg>`,
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)"/></svg>`
  ];
  const rightIcons = [
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/></svg>`,
    `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  ];
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % 2;
    if (left) left.innerHTML = leftIcons[idx];
    if (right) right.innerHTML = rightIcons[idx];
  }, 2600);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('pk-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (state.route === 'admin') setRoute('admin', false);
  fetchPresets();
  startStickerAnimation();

  // Theme Toggle
  document.getElementById('theme-toggle-btn').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('pk-theme', next);
  });

  // Global Click Delegation
  document.addEventListener('click', async e => {
    const routeEl = e.target.closest('[data-route]');
    if (routeEl) {
      e.preventDefault();
      setRoute(routeEl.dataset.route);
      if (routeEl.dataset.filterPlatform) {
        state.platformFilter = routeEl.dataset.filterPlatform;
        document.querySelectorAll('[data-platform]').forEach(b =>
          b.classList.toggle('active', b.dataset.platform === state.platformFilter)
        );
        renderShowcaseGrid();
      }
      return;
    }

    const scrollEl = e.target.closest('[data-scroll-to]');
    if (scrollEl) {
      setRoute('home');
      document.getElementById(scrollEl.dataset.scrollTo)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    const inspectEl = e.target.closest('[data-inspect-id]');
    if (inspectEl) {
      openInspector(inspectEl.dataset.inspectId);
      return;
    }

    const cmdInspect = e.target.closest('[data-cmd-inspect]');
    if (cmdInspect) {
      document.getElementById('search-modal').hidden = true;
      openInspector(cmdInspect.dataset.cmdInspect);
      return;
    }

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, `Copied: ${copyBtn.dataset.copy}`);
      return;
    }

    const editBtn = e.target.closest('[data-edit-id]');
    if (editBtn) {
      loadPresetIntoAdminForm(editBtn.dataset.editId);
      return;
    }

    const delBtn = e.target.closest('[data-delete-id]');
    if (delBtn) {
      const id = delBtn.dataset.deleteId;
      await fetch(`/api/presets/${id}`, { method: 'DELETE' });
      showToast('Preset deleted');
      fetchPresets();
      return;
    }
  });

  // Hero Browse & CLI Copy
  document.getElementById('hero-browse-btn').addEventListener('click', () => {
    document.getElementById('showcase-section').scrollIntoView({ behavior: 'smooth' });
  });

  document.querySelector('.cli-copy-btn').addEventListener('click', e => {
    copyText(e.currentTarget.dataset.cli, 'Copied init command!');
  });

  // Platform & Category Filters
  document.querySelectorAll('[data-platform]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.platformFilter = btn.dataset.platform;
      document.querySelectorAll('[data-platform]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderShowcaseGrid();
    });
  });

  document.querySelectorAll('[data-category]').forEach(btn => {
    btn.addEventListener('click', () => {
      state.categoryFilter = btn.dataset.category;
      document.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderShowcaseGrid();
    });
  });

  document.getElementById('inline-search-input').addEventListener('input', e => {
    state.searchQuery = e.target.value;
    renderShowcaseGrid();
  });

  // Editor CLI Switcher
  document.querySelectorAll('#editor-pills .editor-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#editor-pills .editor-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('active-editor-label').textContent = btn.dataset.editor;
    });
  });

  document.querySelectorAll('#terminal-example-tabs .t-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('#terminal-example-tabs .t-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('terminal-prompt-text').textContent = tab.dataset.prompt;
      document.getElementById('terminal-cli-output').textContent = `npx presetkit@latest add ${tab.dataset.slug}`;
    });
  });

  document.getElementById('copy-terminal-cli').addEventListener('click', () => {
    copyText(document.getElementById('terminal-cli-output').textContent, 'Copied CLI command!');
  });

  // Inspector Modal Controls
  document.getElementById('close-inspector-btn').addEventListener('click', () => {
    document.getElementById('inspector-modal').hidden = true;
  });

  document.getElementById('inspector-modal').addEventListener('click', e => {
    if (e.target.id === 'inspector-modal') e.currentTarget.hidden = true;
  });

  document.querySelectorAll('#inspector-frame-switcher .frame-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.inspectorFrame = btn.dataset.frame;
      renderInspectorPreview();
    });
  });

  document.querySelectorAll('#inspector-code-tabs .code-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.inspectorLang = tab.dataset.lang;
      renderInspectorCode();
    });
  });

  document.getElementById('inspector-copy-cli').addEventListener('click', () => {
    copyText(document.getElementById('inspector-cli').textContent, 'Copied CLI command!');
  });

  document.getElementById('inspector-copy-code').addEventListener('click', () => {
    copyText(document.getElementById('inspector-code-content').textContent, 'Copied preset code!');
  });

  // Search Modal
  document.getElementById('open-search-btn').addEventListener('click', openSearchModal);
  document.getElementById('footer-search-btn').addEventListener('click', openSearchModal);
  document.getElementById('search-modal').addEventListener('click', e => {
    if (e.target.id === 'search-modal') e.currentTarget.hidden = true;
  });
  document.getElementById('cmd-search-input').addEventListener('input', e => {
    renderCmdResults(e.target.value);
  });

  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchModal();
    }
    if (e.key === 'Escape') {
      document.getElementById('search-modal').hidden = true;
      document.getElementById('inspector-modal').hidden = true;
    }
  });

  // Admin Dropzone
  const dropzone = document.getElementById('design-dropzone');
  const fileInput = document.getElementById('design-file-input');

  dropzone.addEventListener('click', e => {
    if (e.target.id === 'remove-image-btn') return;
    fileInput.click();
  });

  dropzone.addEventListener('dragover', e => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  });

  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', e => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    if (e.dataTransfer.files[0]) handleImageFile(e.dataTransfer.files[0]);
  });

  fileInput.addEventListener('change', e => {
    if (e.target.files[0]) handleImageFile(e.target.files[0]);
  });

  document.getElementById('remove-image-btn').addEventListener('click', e => {
    e.stopPropagation();
    document.getElementById('uploaded-image-url').value = '';
    document.getElementById('dropzone-empty').hidden = false;
    document.getElementById('dropzone-preview').hidden = true;
    fileInput.value = '';
  });

  document.getElementById('reset-form-btn').addEventListener('click', resetAdminForm);
  document.getElementById('admin-search').addEventListener('input', e => {
    state.adminSearch = e.target.value;
    renderAdminList();
  });

  // Admin Form Submit
  document.getElementById('preset-form').addEventListener('submit', async e => {
    e.preventDefault();
    const editId = document.getElementById('edit-preset-id').value;
    const payload = {
      title: document.getElementById('field-title').value,
      slug: document.getElementById('field-slug').value,
      platform: document.getElementById('field-platform').value,
      category: document.getElementById('field-category').value,
      tier: document.getElementById('field-tier').value,
      description: document.getElementById('field-description').value,
      tags: document.getElementById('field-tags').value,
      cliCommand: document.getElementById('field-cli').value,
      featured: document.getElementById('field-featured').checked,
      imageUrl: document.getElementById('uploaded-image-url').value,
      htmlCode: document.getElementById('field-html-code').value,
      reactNativeCode: document.getElementById('field-rn-code').value,
      reactCode: document.getElementById('field-react-code').value
    };

    const url = editId ? `/api/presets/${editId}` : '/api/presets';
    const method = editId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const err = await res.json();
      showToast(err.error || 'Failed to save preset');
      return;
    }

    showToast(editId ? 'Preset updated!' : 'Preset published to registry!');
    resetAdminForm();
    fetchPresets();
  });

  window.addEventListener('popstate', () => {
    setRoute(window.location.pathname === '/admin' ? 'admin' : 'home', false);
  });
});
