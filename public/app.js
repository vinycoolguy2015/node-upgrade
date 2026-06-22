/**
 * SPA client — vanilla JS, no build step needed
 */
(function () {
  'use strict';

  const container = document.getElementById('view-container');
  const versionBadge = document.getElementById('node-version-badge');

  // ── Router ──────────────────────────────────────────────────────────────────

  const views = { dashboard, users, crypto, utils, legacy, openssl };
  let currentView = 'dashboard';

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentView = btn.dataset.view;
      render(currentView);
    });
  });

  function render(view) {
    container.innerHTML = '';
    views[view]();
  }

  // ── API helper ───────────────────────────────────────────────────────────────

  async function api(method, path, body) {
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch('/api' + path, opts);
    return res.json();
  }

  function fmt(obj) {
    return JSON.stringify(obj, null, 2);
  }

  // ── Dashboard View ───────────────────────────────────────────────────────────

  async function dashboard() {
    container.innerHTML = `
      <div class="card">
        <h2>System Info</h2>
        <div class="stat-grid" id="stats">Loading...</div>
      </div>
      <div class="card">
        <h2>Compatibility Status</h2>
        <div id="compat-status">Checking...</div>
      </div>
    `;

    const [version, health] = await Promise.all([
      api('GET', '/version').catch(() => null),
      fetch('/health').then(r => r.json()).catch(() => null),
    ]);

    if (version) {
      const major = parseInt(version.node.replace('v', '').split('.')[0]);
      versionBadge.textContent = version.node;
      if (major < 20) { versionBadge.className = 'badge error'; }
      else if (major === 20) { versionBadge.className = 'badge'; }
      else { versionBadge.className = 'badge warn'; }

      document.getElementById('stats').innerHTML = `
        <div class="stat"><div class="label">Node</div><div class="value">${version.node}</div></div>
        <div class="stat"><div class="label">V8</div><div class="value">${version.v8.split('.').slice(0,2).join('.')}</div></div>
        <div class="stat"><div class="label">OpenSSL</div><div class="value">${version.openssl}</div></div>
        <div class="stat"><div class="label">Platform</div><div class="value">${version.platform}/${version.arch}</div></div>
        <div class="stat"><div class="label">Uptime</div><div class="value">${health ? Math.round(health.uptime) + 's' : 'N/A'}</div></div>
      `;

      const compatEl = document.getElementById('compat-status');
      if (major >= 22) {
        compatEl.innerHTML = `
          <div class="warning-banner">
            ⚠️ Running on Node ${version.node} — some legacy APIs used in this app are 
            <strong>removed in Node 22+</strong>.<br/>
            Endpoints <code>/api/crypto/encrypt</code>, <code>/api/crypto/decrypt</code>, 
            and <code>/api/utils/type-check</code> will fail until upgraded.<br/>
            See <strong>Crypto Test</strong> and <strong>Utils Test</strong> tabs.
          </div>`;
      } else {
        compatEl.innerHTML = `
          <div style="padding:12px;background:#d4edda;border-radius:8px;color:#155724;">
            ✅ Running on Node 20 — all features operational.
          </div>`;
      }
    }
  }

  // ── Users View ───────────────────────────────────────────────────────────────

  async function users() {
    container.innerHTML = `
      <div class="card">
        <h2>Add User</h2>
        <div class="form-row">
          <input type="text" id="u-name" placeholder="Name" />
          <input type="email" id="u-email" placeholder="Email" />
          <button class="btn btn-primary" id="add-user-btn">Add</button>
        </div>
      </div>
      <div class="card">
        <h2>Users</h2>
        <div id="user-table">Loading...</div>
      </div>
    `;

    document.getElementById('add-user-btn').addEventListener('click', async () => {
      const name = document.getElementById('u-name').value.trim();
      const email = document.getElementById('u-email').value.trim();
      if (!name || !email) return alert('Name and email required');
      await api('POST', '/users', { name, email });
      loadUsers();
    });

    loadUsers();
  }

  async function loadUsers() {
    const data = await api('GET', '/users');
    const el = document.getElementById('user-table');
    if (!el) return;
    if (!data.success) { el.textContent = 'Error loading users'; return; }

    el.innerHTML = `
      <table>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
        <tbody>
          ${data.data.map(u => `
            <tr>
              <td>${u.id.slice(0, 8)}…</td>
              <td>${u.name}</td>
              <td>${u.email}</td>
              <td>${u.role}</td>
              <td><button class="btn btn-danger" data-id="${u.id}">Delete</button></td>
            </tr>`).join('')}
        </tbody>
      </table>`;

    el.querySelectorAll('[data-id]').forEach(btn => {
      btn.addEventListener('click', async () => {
        await api('DELETE', '/users/' + btn.dataset.id);
        loadUsers();
      });
    });
  }

  // ── Crypto View ──────────────────────────────────────────────────────────────

  function crypto() {
    container.innerHTML = `
      <div class="card">
        <div class="warning-banner">
          ⚠️ <strong>Node 20 only.</strong> Uses <code>crypto.createCipher()</code> / 
          <code>crypto.createDecipher()</code> — <strong>removed in Node 22</strong>.
          This will error on Node 22+.
        </div>
        <h2>Encrypt</h2>
        <div class="form-row">
          <input type="text" id="plain-text" placeholder="Text to encrypt" />
          <button class="btn btn-primary" id="encrypt-btn">Encrypt</button>
        </div>
        <div class="result-box" id="encrypt-result">—</div>
      </div>
      <div class="card">
        <h2>Decrypt</h2>
        <div class="form-row">
          <input type="text" id="cipher-text" placeholder="Hex encrypted string" />
          <button class="btn btn-success" id="decrypt-btn">Decrypt</button>
        </div>
        <div class="result-box" id="decrypt-result">—</div>
      </div>
    `;

    document.getElementById('encrypt-btn').addEventListener('click', async () => {
      const text = document.getElementById('plain-text').value;
      const res = await api('POST', '/crypto/encrypt', { text });
      const el = document.getElementById('encrypt-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
      if (res.success) {
        document.getElementById('cipher-text').value = res.data.encrypted;
      }
    });

    document.getElementById('decrypt-btn').addEventListener('click', async () => {
      const encrypted = document.getElementById('cipher-text').value;
      const res = await api('POST', '/crypto/decrypt', { encrypted });
      const el = document.getElementById('decrypt-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });
  }

  // ── Utils View ───────────────────────────────────────────────────────────────

  function utils() {
    container.innerHTML = `
      <div class="card">
        <div class="warning-banner">
          ⚠️ <strong>Node 20 only.</strong> Uses <code>util.isArray()</code>, 
          <code>util.isString()</code>, <code>util.isNumber()</code> etc. — 
          <strong>removed in Node 22</strong>. This will error on Node 22+.
        </div>
        <h2>Legacy util Type Checks</h2>
        <button class="btn btn-primary" id="run-typecheck">Run Type Check</button>
        <div class="result-box" id="typecheck-result">—</div>
      </div>
    `;

    document.getElementById('run-typecheck').addEventListener('click', async () => {
      const res = await api('GET', '/utils/type-check');
      const el = document.getElementById('typecheck-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });
  }

  // ── OpenSSL View ──────────────────────────────────────────────────────────────

  async function openssl() {
    container.innerHTML = `
      <div class="card">
        <div class="warning-banner" style="background:#fde8e8;border-color:#c0392b;color:#7b1d1d;">
          🔴 <strong>Hard failure on Node 24.</strong>
          OpenSSL 3.5 (bundled in Node 24) enforces security level 2, which
          <strong>refuses RSA keys smaller than 2048 bits</strong> — no flags suppress this.
          Generating or signing with a 1024-bit key throws <code>ERR_OSSL_RSA_KEY_SIZE_TOO_SMALL</code>.
        </div>
      </div>

      <div class="card">
        <h2>OpenSSL Info</h2>
        <div class="result-box" id="openssl-info-result">Loading...</div>
      </div>

      <div class="card">
        <h2>Generate Weak RSA Key <span style="font-size:0.75rem;background:#c0392b;color:white;padding:2px 8px;border-radius:4px;margin-left:8px;">Hard fails Node 24</span></h2>
        <p style="margin-bottom:12px;color:#555;font-size:0.9rem;">
          Generates a 1024-bit RSA keypair using <code>crypto.generateKeyPairSync()</code>.<br/>
          Node 20/22: succeeds. Node 24+: throws <code>ERR_OSSL_RSA_KEY_SIZE_TOO_SMALL</code>.
        </p>
        <div class="form-row">
          <select id="key-bits" style="padding:8px 12px;border:1px solid #dde1e7;border-radius:6px;">
            <option value="512">512 bits (very weak)</option>
            <option value="1024" selected>1024 bits (weak)</option>
            <option value="2048">2048 bits (safe — should pass on all versions)</option>
          </select>
          <button class="btn btn-primary" id="gen-key-btn">Generate Key</button>
        </div>
        <div class="result-box" id="gen-key-result">—</div>
      </div>

      <div class="card">
        <h2>Sign with Weak Key <span style="font-size:0.75rem;background:#c0392b;color:white;padding:2px 8px;border-radius:4px;margin-left:8px;">Hard fails Node 24</span></h2>
        <p style="margin-bottom:12px;color:#555;font-size:0.9rem;">
          Generates a 1024-bit RSA keypair and signs a message with it.<br/>
          Fails at key generation on Node 24+ before even reaching the sign step.
        </p>
        <div class="form-row">
          <input type="text" id="sign-message" value="Hello Node upgrade!" />
          <button class="btn btn-primary" id="sign-btn">Sign</button>
        </div>
        <div class="result-box" id="sign-result">—</div>
      </div>
    `;

    // Load OpenSSL info immediately
    const info = await api('GET', '/openssl/info');
    const infoEl = document.getElementById('openssl-info-result');
    infoEl.className = info.success ? 'result-box' : 'result-box error-box';
    infoEl.textContent = fmt(info.data || info);

    document.getElementById('gen-key-btn').addEventListener('click', async () => {
      const bits = document.getElementById('key-bits').value;
      const res = await api('GET', `/openssl/weak-key?bits=${bits}`);
      const el = document.getElementById('gen-key-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });

    document.getElementById('sign-btn').addEventListener('click', async () => {
      const message = document.getElementById('sign-message').value;
      const res = await api('POST', '/openssl/sign', { message });
      const el = document.getElementById('sign-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });
  }

  // ── Legacy APIs View ─────────────────────────────────────────────────────────

  function legacy() {
    container.innerHTML = `
      <div class="card">
        <div class="warning-banner">
          ⚠️ <strong>Three additional Node 20-only patterns.</strong>
          Each will fail on Node 22 or 24 for different reasons.
        </div>
      </div>

      <!-- punycode -->
      <div class="card">
        <h2>1. Built-in <code>punycode</code> module <span style="font-size:0.75rem;background:#c0392b;color:white;padding:2px 8px;border-radius:4px;margin-left:8px;">Removed Node 22</span></h2>
        <p style="margin-bottom:12px;color:#555;font-size:0.9rem;">
          <code>require('punycode')</code> — built-in module removed in Node 22 (<code>DEP0040</code>).<br/>
          Fix: install and use the <code>punycode</code> npm package.
        </p>
        <button class="btn btn-primary" id="run-punycode">Run punycode check</button>
        <div class="result-box" id="punycode-result">—</div>
      </div>

      <!-- url.parse -->
      <div class="card">
        <h2>2. <code>url.parse()</code> <span style="font-size:0.75rem;background:#e07c00;color:white;padding:2px 8px;border-radius:4px;margin-left:8px;">Deprecated Node 22 / Removed Node 24</span></h2>
        <p style="margin-bottom:12px;color:#555;font-size:0.9rem;">
          <code>url.parse()</code> runtime-deprecated in Node 22 (<code>DEP0169</code>), removed in Node 24.<br/>
          Fix: replace with <code>new URL(input)</code>.
        </p>
        <div class="form-row">
          <input type="text" id="url-input" value="https://user:pass@example.com:8080/path?foo=bar#hash" />
          <button class="btn btn-primary" id="run-urlparse">Parse URL</button>
        </div>
        <div class="result-box" id="urlparse-result">—</div>
      </div>

      <!-- new Buffer() -->
      <div class="card">
        <h2>3. <code>new Buffer()</code> constructor <span style="font-size:0.75rem;background:#c0392b;color:white;padding:2px 8px;border-radius:4px;margin-left:8px;">Throws Node 22</span></h2>
        <p style="margin-bottom:12px;color:#555;font-size:0.9rem;">
          <code>new Buffer(string)</code> throws <code>ERR_INVALID_ARG_TYPE</code> on Node 22+ (<code>DEP0005</code>).<br/>
          Fix: use <code>Buffer.from(text, 'utf8')</code>.
        </p>
        <div class="form-row">
          <input type="text" id="buf-input" value="Hello Node upgrade!" />
          <button class="btn btn-primary" id="run-buffer">Create Buffer</button>
        </div>
        <div class="result-box" id="buffer-result">—</div>
      </div>
    `;

    document.getElementById('run-punycode').addEventListener('click', async () => {
      const res = await api('GET', '/legacy/punycode');
      const el = document.getElementById('punycode-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });

    document.getElementById('run-urlparse').addEventListener('click', async () => {
      const input = encodeURIComponent(document.getElementById('url-input').value);
      const res = await api('GET', '/legacy/url-parse?url=' + input);
      const el = document.getElementById('urlparse-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });

    document.getElementById('run-buffer').addEventListener('click', async () => {
      const text = document.getElementById('buf-input').value;
      const res = await api('POST', '/legacy/buffer-constructor', { text });
      const el = document.getElementById('buffer-result');
      el.className = res.success ? 'result-box' : 'result-box error-box';
      el.textContent = fmt(res);
    });
  }

  // ── Init ─────────────────────────────────────────────────────────────────────

  render(currentView);
})();
