(() => {
const version = "1.3.6";
const panelMarkup = "<style>\n  * {\n    box-sizing: border-box;\n  }\n  :host {\n    margin: 0;\n    background: #e8e9f1;\n    color: #232631;\n    font:\n      16px/1.55 'Roboto',\n      'Noto Sans TC',\n      'Microsoft JhengHei',\n      sans-serif;\n  }\n  .panel {\n    width: min(100%, 490px);\n    background: #fbf9ff;\n    border-radius: 28px;\n    box-shadow: 0 12px 32px #18172935;\n    padding: 24px;\n    color: #222330;\n  }\n  header {\n    display: flex;\n    align-items: center;\n    gap: 14px;\n  }\n  .icon {\n    width: 48px;\n    height: 48px;\n    border-radius: 16px;\n    background: #e0e5ff;\n    color: #344b9b;\n    display: grid;\n    place-items: center;\n    flex: none;\n  }\n  h1 {\n    font-size: 23px;\n    line-height: 1.3;\n    margin: 0;\n    font-weight: 600;\n  }\n  small {\n    color: #56596c;\n    font-size: 13px;\n  }\n  .close {\n    margin-left: auto;\n    align-self: flex-start;\n    background: none;\n    border: 0;\n    font-size: 25px;\n    color: #56596c;\n    width: 40px;\n    height: 40px;\n  }\n  button {\n    cursor: pointer;\n    font: inherit;\n  }\n  button:focus-visible {\n    outline: 3px solid #5269ba;\n    outline-offset: 3px;\n  }\n  .status {\n    margin: 22px 0 16px;\n    background: #e2e8ff;\n    border-radius: 18px;\n    padding: 14px 16px;\n    display: flex;\n    align-items: center;\n    gap: 12px;\n  }\n  #version {\n    margin-left: 0;\n    padding: 6px 10px;\n    min-height: 40px;\n    color: #304a99;\n    border: 0;\n    border-radius: 20px;\n    background: transparent;\n    font-weight: 600;\n    font-size: 14px;\n    overflow-wrap: anywhere;\n  }\n  #version:hover {\n    background: #cfdaff;\n  }\n  #switch {\n    flex: none;\n    margin-left: 0;\n  }\n  header {\n    flex-wrap: wrap;\n  }\n  header h1 {\n    flex: 1 1 160px;\n  }\n  #strength {\n    margin-left: auto;\n    max-width: 55%;\n    min-height: 40px;\n    border: 1px solid #a5a8b9;\n    border-radius: 12px;\n    padding: 6px 10px;\n    background: #fbf9ff;\n    color: #232631;\n    font: inherit;\n  }\n  #update-status {\n    color: #425080;\n    font-size: 13px;\n    overflow-wrap: anywhere;\n    margin: -6px 0 12px;\n  }\n  #update-status:empty {\n    display: none;\n  }\n  .status strong {\n    display: block;\n    font-size: 15px;\n  }\n  .switch {\n    margin-left: auto;\n    background: #4159a8;\n    border: 2px solid #4159a8;\n    border-radius: 30px;\n    width: 52px;\n    height: 32px;\n    padding: 3px;\n    display: flex;\n    justify-content: flex-end;\n    align-items: center;\n  }\n  .switch i {\n    background: white;\n    width: 22px;\n    height: 22px;\n    border-radius: 50%;\n  }\n  .switch[aria-checked='false'] {\n    background: #dddce7;\n    border-color: #757588;\n    justify-content: flex-start;\n  }\n  .switch[aria-checked='false'] i {\n    background: #66677a;\n  }\n  .section {\n    border-top: 1px solid #d8d7e3;\n    padding: 16px 0;\n  }\n  .label {\n    font-size: 14px;\n    color: #485b9a;\n    font-weight: 600;\n    margin-bottom: 12px;\n  }\n\n  .panel {\n    max-height: min(680px, 92vh);\n    overflow: auto;\n  }\n  .hit {\n    display: grid;\n    grid-template-columns: 1fr auto;\n    gap: 4px 12px;\n    align-items: center;\n    padding: 13px 14px;\n    border: 1px solid #d8d7e3;\n    border-radius: 16px;\n    margin-bottom: 8px;\n    background: #f4f2fa;\n  }\n  .hit .meta {\n    grid-column: 1/-1;\n    font-size: 12px;\n    color: #62647a;\n  }\n  .hit p {\n    margin: 0;\n    overflow-wrap: anywhere;\n    font-size: 15px;\n  }\n  .hit .pill {\n    padding: 7px 12px;\n    white-space: nowrap;\n  }\n  .hit.shown {\n    background: #e2e8ff;\n    border-color: #a4b1e2;\n  }\n  .visibility:disabled {\n    opacity: 0.45;\n  }\n  .status {\n    margin: 20px 0 16px;\n  }\n\n  .hit {\n    grid-template-columns: minmax(0, 1fr) auto;\n  }\n  .row-actions {\n    display: flex;\n    flex-direction: column;\n    align-items: flex-end;\n  }\n  .row-actions .switch {\n    width: 46px;\n    height: 28px;\n    padding: 2px;\n  }\n  .row-actions .switch i {\n    width: 19px;\n    height: 19px;\n  }\n  .evidence-btn {\n    border: 0;\n    background: none;\n    color: #344b9b;\n    font-size: 12px;\n    padding: 4px 0;\n  }\n  .evidence {\n    grid-column: 1/-1;\n    border-top: 1px solid #d8d7e3;\n    padding-top: 8px;\n    color: #56596c;\n    font-size: 13px;\n  }\n\n  dialog {\n    border: 0;\n    background: transparent;\n    padding: 0;\n    max-width: 100vw;\n    max-height: 100dvh;\n    width: min(490px, 94vw);\n    color-scheme: light;\n  }\n  dialog::backdrop {\n    background: #20233366;\n  }\n  .panel {\n    width: 100%;\n    max-height: 90dvh;\n    overflow: auto;\n  }\n  button {\n    min-height: 32px;\n  }\n  .evidence-btn {\n    min-height: 36px;\n  }\n  .hidden {\n    display: none !important;\n  }\n  @media (max-width: 520px) {\n    dialog {\n      width: 100vw;\n      margin: auto 0 0;\n    }\n    .panel {\n      padding: 18px;\n      border-radius: 24px 24px 0 0;\n    }\n    h1 {\n      font-size: clamp(16px, 5vw, 21px);\n    }\n    header {\n      gap: 8px;\n    }\n    .icon {\n      width: 38px;\n      height: 38px;\n    }\n    .hit {\n      padding: 10px;\n      gap: 4px 8px;\n    }\n  }\n</style>\n<dialog aria-labelledby=\"title\">\n  <section class=\"panel\">\n    <header>\n      <div class=\"icon\">\n        <svg\n          width=\"27\"\n          height=\"27\"\n          viewBox=\"0 0 24 24\"\n          fill=\"none\"\n          stroke=\"currentColor\"\n          stroke-width=\"1.8\"\n          stroke-linecap=\"round\"\n        >\n          <path d=\"M4 5h13M4 10h10M4 15h7M15 17l3-3 3 3-3 3z\" />\n        </svg>\n      </div>\n      <h1 id=\"title\">万事-正文自檢過濾</h1>\n      <button type=\"button\" id=\"version\" title=\"檢查更新\" aria-label=\"檢查更新\"></button>\n      <button class=\"switch\" role=\"switch\" aria-checked=\"true\" aria-label=\"啟用自動過濾\" id=\"switch\"><i></i></button>\n      <button class=\"close\" id=\"close\" aria-label=\"關閉\">×</button>\n    </header>\n    <div class=\"status\">\n      <strong>不發送命中內容給 AI</strong>\n      <button class=\"switch\" id=\"prompt-filter\" role=\"switch\" aria-checked=\"false\" aria-label=\"不發送命中內容給 AI\"><i></i></button>\n    </div>\n    <div class=\"status\">\n      <strong>過濾強度</strong>\n      <select id=\"strength\" aria-label=\"過濾強度\">\n        <option value=\"light\">輕度</option>\n        <option value=\"normal\">常規（推薦）</option>\n        <option value=\"strong\">強</option>\n      </select>\n    </div>\n    <div id=\"update-status\" role=\"status\"></div>\n    <div class=\"section\">\n      <div class=\"label\">最近命中</div>\n      <div\n        id=\"scan\"\n        role=\"status\"\n        style=\"font-size: 13px; color: #505979; margin: 0 0 12px; overflow-wrap: anywhere\"\n      ></div>\n      <div id=\"hits\"></div>\n    </div>\n  </section>\n</dialog>\n";
function parseManifest(x) {
    if (!x || typeof x.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(x.version) || typeof x.presetVersion !== 'string' || !x.presetVersion.trim() || x.presetVersion.length > 100 || typeof x.sha256 !== 'string' || !/^\w{64}$/.test(x.sha256) || !/^[a-f0-9]{64}$/.test(x.sha256))
        throw Error('版本信息无效');
    return { version: x.version, presetVersion: x.presetVersion, sha256: x.sha256 };
}
function isNewer(a, b) { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i])
        return x[i] > y[i];
} return false; }
function replaceScriptContent(trees, id, content) {
    let count = 0;
    const visit = (nodes) => nodes.map(node => { if (node.type === 'folder' && Array.isArray(node.scripts))
        return { ...node, scripts: visit(node.scripts) }; if (node.type === 'script' && node.id === id) {
        count++;
        return { ...node, content };
    } return node; });
    const result = visit(trees);
    if (count !== 1)
        throw Error('无法唯一定位当前脚本，未更新');
    return result;
}
function createUpdateChecker(load, now = Date.now, ttl = 300000) {
    let cached = null, checkedAt = 0, pending = null;
    return (force = false) => {
        if (pending)
            return pending;
        if (!force && cached && now() - checkedAt < ttl)
            return Promise.resolve(cached);
        pending = Promise.resolve().then(load).then(raw => { const value = parseManifest(raw); cached = value; checkedAt = now(); return value; }).finally(() => { pending = null; });
        return pending;
    };
}
// SHA-256 fallback for non-secure LAN origins where Web Crypto is unavailable.
const SHA256_K = new Uint32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
function sha256Fallback(input) {
    const size = Math.ceil((input.length + 9) / 64) * 64, bytes = new Uint8Array(size);
    bytes.set(input);
    bytes[input.length] = 0x80;
    const view = new DataView(bytes.buffer), bits = input.length * 8;
    view.setUint32(size - 8, Math.floor(bits / 0x100000000));
    view.setUint32(size - 4, bits >>> 0);
    const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]), w = new Uint32Array(64);
    const rotr = (v, n) => (v >>> n) | (v << (32 - n));
    for (let offset = 0; offset < size; offset += 64) {
        for (let i = 0; i < 16; i++)
            w[i] = view.getUint32(offset + i * 4);
        for (let i = 16; i < 64; i++) {
            const a = w[i - 15], b = w[i - 2], s0 = rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3), s1 = rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, x] = h;
        for (let i = 0; i < 64; i++) {
            const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25), choice = (e & f) ^ (~e & g), t1 = (x + s1 + choice + SHA256_K[i] + w[i]) >>> 0, s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), majority = (a & b) ^ (a & c) ^ (b & c), t2 = (s0 + majority) >>> 0;
            x = g;
            g = f;
            f = e;
            e = (d + t1) >>> 0;
            d = c;
            c = b;
            b = a;
            a = (t1 + t2) >>> 0;
        }
        for (const [i, v] of [a, b, c, d, e, f, g, x].entries())
            h[i] = (h[i] + v) >>> 0;
    }
    return Array.from(h, x => x.toString(16).padStart(8, '0')).join('');
}
async function sha256Hex(content, subtle = globalThis.crypto?.subtle ?? null) {
    const bytes = new TextEncoder().encode(content);
    if (!subtle)
        return sha256Fallback(bytes);
    const digest = await subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, '0')).join('');
}
const label = '万事-正文自檢過濾';
const openEvent = 'ws-purifier:open';
function installPanel(doc, refresh) {
    const mount = doc.createElement('div');
    doc.body.append(mount);
    const root = mount.attachShadow({ mode: 'open' });
    root.innerHTML = panelMarkup;
    const dialog = root.querySelector('dialog');
    const master = root.querySelector('#switch');
    const promptFilter = root.querySelector('#prompt-filter');
    const updatePromptSwitch = () => {
        promptFilter.setAttribute('aria-checked', String(getVariables({ type: 'script' }).promptFilter === true));
    };
    updatePromptSwitch();
    promptFilter.onclick = () => {
        const vars = getVariables({ type: 'script' });
        replaceVariables({ ...vars, promptFilter: vars.promptFilter !== true }, { type: 'script' });
        updatePromptSwitch();
    };
    const versionButton = root.querySelector('#version');
    const feedback = root.querySelector('#update-status');
    versionButton.textContent = 'v' + version;
    versionButton.setAttribute('aria-label', 'v' + version + ' 檢查更新');
    let busy = false;
    let pending = false;
    let lastCheck = 0;
    let retryTimer = 0;
    function autoCheck() {
        if (mount.isConnected)
            void checkUpdate(false);
    }
    const onVisible = () => {
        if (!doc.hidden && Date.now() - lastCheck > 300000)
            autoCheck();
    };
    doc.addEventListener('visibilitychange', onVisible);
    const interval = window.setInterval(autoCheck, 1800000);
    const updates = new MutationObserver(() => {
        if (!dialog.open && pending)
            autoCheck();
    });
    updates.observe(dialog, { attributes: true, attributeFilter: ['open'] });
    async function checkUpdate(manual) {
        if (busy)
            return;
        busy = true;
        lastCheck = Date.now();
        pending = false;
        versionButton.disabled = true;
        feedback.textContent = '檢查中…';
        try {
            const result = await upgrade(() => mount.isConnected, manual, dialog);
            pending = !manual && result.startsWith('可更新');
            feedback.textContent = pending ? result + ' · 關閉面板後自動安裝' : result;
            versionButton.textContent = pending ? '更新 ' + result.replace('可更新至 v', 'v') : 'v' + version;
            if (pending && !dialog.open)
                window.setTimeout(autoCheck, 1000);
        }
        catch (error) {
            feedback.textContent = '更新檢查失敗，稍後自動重試';
            if (manual)
                toastr.error(String(error));
            else {
                console.warn(label, error);
                window.clearTimeout(retryTimer);
                retryTimer = window.setTimeout(autoCheck, 60000);
            }
        }
        finally {
            busy = false;
            versionButton.disabled = false;
        }
    }
    versionButton.onclick = () => void checkUpdate(true);
    const list = root.querySelector('#hits');
    const strength = root.querySelector('#strength');
    const savedStrength = getVariables({ type: 'script' }).strength;
    strength.value = ['light', 'normal', 'strong'].includes(savedStrength) ? savedStrength : 'normal';
    strength.onchange = () => {
        replaceVariables({ ...getVariables({ type: 'script' }), strength: strength.value }, { type: 'script' });
        refresh();
    };
    let enabled = getVariables({ type: 'script' }).filterEnabled !== false;
    let entries = [];
    function paint() {
        master.setAttribute('aria-checked', String(enabled));
        for (const hit of entries) {
            const show = !enabled || hit.show || !hit.spans.length;
            hit.spans.forEach(span => show ? span.style.removeProperty('display') : span.style.setProperty('display', 'none', 'important'));
            hit.toggle.disabled = !enabled || !hit.spans.length;
            hit.toggle.setAttribute('aria-checked', String(!show));
            hit.toggle.title = show ? '未過濾' : '已過濾';
        }
    }
    master.onclick = () => {
        enabled = !enabled;
        paint();
        replaceVariables({ ...getVariables({ type: 'script' }), filterEnabled: enabled }, { type: 'script' });
    };
    function populate(next) {
        entries = next;
        list.replaceChildren();
        if (!entries.length)
            list.textContent = '暫無命中';
        for (const hit of entries) {
            const row = doc.createElement('div');
            row.className = 'hit';
            row.innerHTML =
                '<div class="meta"></div><p></p><div class="row-actions"><button class="switch visibility" role="switch"><i></i></button><button class="evidence-btn" aria-expanded="false">顯示依據</button></div><div class="evidence hidden"></div>';
            row.querySelector('.meta').textContent = '第 ' + hit.id + ' 樓' + (hit.spans.length ? '' : ' · 畫面未定位');
            row.querySelector('p').textContent = hit.raw;
            const toggle = row.querySelector('.visibility');
            hit.toggle = toggle;
            toggle.setAttribute('aria-label', '過濾 ' + hit.raw);
            toggle.onclick = () => {
                hit.show = !hit.show;
                paint();
                hit.save();
            };
            const why = row.querySelector('.evidence-btn');
            const reason = row.querySelector('.evidence');
            why.onclick = () => {
                const open = reason.classList.toggle('hidden') === false;
                reason.textContent = open ? hit.reason : '';
                why.textContent = open ? '收起依據' : '顯示依據';
                why.setAttribute('aria-expanded', String(open));
            };
            list.append(row);
        }
        paint();
    }
    function open() {
        refresh();
        if (!dialog.open)
            dialog.showModal();
        autoCheck();
    }
    root.querySelector('#close').onclick = () => dialog.close();
    dialog.onclick = e => {
        if (e.target === dialog)
            dialog.close();
    };
    return {
        open,
        checkUpdate,
        status(message) {
            root.querySelector('#scan').textContent = message;
        },
        populate,
        dispose() {
            window.clearInterval(interval);
            window.clearTimeout(retryTimer);
            doc.removeEventListener('visibilitychange', onVisible);
            updates.disconnect();
            dialog.close();
            mount.remove();
        },
    };
}
async function setupQR(api) {
    const name = '万事-正文自檢過濾｜QR';
    const command = '/event-emit event="' + openEvent + '"';
    if (!api || api.settings?.isEnabled === false)
        return;
    if (!api.getSetByName(name)) {
        await api.createSet(name, { disableSend: false, injectInput: false, placeBeforeInput: false });
        await api.createQuickReply(name, label, { message: command });
    }
    const button = api.getQrByLabel(name, label);
    if (button?.message !== command)
        return;
    if (!api.listGlobalSets().includes(name))
        await api.addGlobalSet(name, true);
}
async function upgrade(active, manual, dialog) {
    const repo = 'konggirljin/sillytavern-wspurifier';
    async function download(file, api = false) {
        const url = api
            ? 'https://api.github.com/repos/' + repo + '/contents/' + file + '?ref=main'
            : 'https://raw.githubusercontent.com/' + repo + '/main/' + file;
        const response = await fetch(url + (api ? '&' : '?') + 't=' + Date.now(), {
            credentials: 'omit',
            cache: 'no-store',
            signal: AbortSignal.timeout(12000),
            headers: { Accept: 'application/vnd.github.raw+json' },
        });
        if (!response.ok)
            throw Error('GitHub ' + response.status);
        return response.text();
    }
    async function read(file, validate) {
        for (const api of (file === 'manifest.json' ? [true, false] : [false, true])) {
            try {
                const value = await download(file, api);
                if (await validate(value))
                    return value;
            }
            catch { }
        }
        throw Error('更新檔案讀取或校驗失敗');
    }
    const manifest = JSON.parse(await read('manifest.json', async (s) => !!parseManifest(JSON.parse(s))));
    if (!isNewer(manifest.version, version))
        return manual ? '已是最新版' : '';
    const available = '可更新至 v' + manifest.version;
    if (!active() || (!manual && dialog.open))
        return available;
    if (manual && !window.parent.confirm('安裝 ' + label + ' v' + manifest.version + '？'))
        return available;
    const content = await read('releases/' + manifest.version + '.js', async (code) => code.length > 0 && code.length < 2000000 && (await sha256Hex(code)) === manifest.sha256);
    const id = getScriptId();
    const contains = (nodes) => nodes.some(n => (n.type === 'folder' ? contains(n.scripts) : n.id === id));
    const scopes = ['global', 'character', 'preset'].filter(type => {
        try {
            return contains(getScriptTrees({ type }));
        }
        catch {
            return false;
        }
    });
    if (scopes.length !== 1)
        throw Error('無法唯一定位腳本');
    if (!active() || (!manual && dialog.open))
        return available;
    await updateScriptTreesWith(nodes => replaceScriptContent(nodes, id, content), { type: scopes[0] });
    toastr.success(label + ' 已更新至 ' + manifest.version);
    return '已提交更新 v' + manifest.version;
}
(() => {
    const host = window.parent;
    const doc = host.document;
    host.wsCleanDispose?.();
    const mark = 'data-ws-clean-hit';
    const records = new Map();
    const ui = installPanel(doc, () => run(true));
    let disposed = false;
    let generating = typeof duringGenerating === 'function' && duringGenerating();
    let timer = 0;
    const listeners = [];
    const key = 'ws_clean_v12_revealed';
    function signature(m) {
        const id = Number(m.getAttribute('mesid'));
        if (!Number.isInteger(id))
            return '';
        const message = getChatMessages(id)[0];
        if (!message || message.role !== 'assistant')
            return '';
        const swipe = getChatMessages(id, { include_swipes: true })[0];
        return JSON.stringify([id, swipe?.swipe_id ?? 0, message.message]);
    }
    function memoryKey(sig, raw, index) {
        const text = JSON.stringify([sig, raw, index]);
        let h = 2166136261;
        for (let i = 0; i < text.length; i++)
            h = Math.imul(h ^ text.charCodeAt(i), 16777619);
        return h.toString(36) + '-' + text.length;
    }
    function remember(id, token, show, sig) {
        const vars = getVariables({ type: 'chat' });
        const ids = new Set(Array.isArray(vars.wsPurifierShown) ? vars.wsPurifierShown : []);
        if (vars[key]?.[id] === sig) {
            vars[key] = { ...vars[key] };
            delete vars[key][id];
            for (const record of records.values()) {
                if (record.sig === sig)
                    record.hits.forEach((hit, index) => {
                        if (hit.show)
                            ids.add(memoryKey(sig, hit.raw, index));
                    });
            }
        }
        if (show)
            ids.add(token);
        else
            ids.delete(token);
        replaceVariables({ ...vars, wsPurifierShown: [...ids].slice(-100) }, { type: 'chat' });
    }
    const rules = [
        [
            /禁用?[詞词]|禁用?字|禁[語语]|[違违]禁[詞词]|禁[詞词]表|[違违]禁|提示[詞词]|系[統统](指令|要求)|自[檢检]|明[喻喻](?:[連连]接)?[詞词]|滑手/,
            40,
            '禁詞或自檢',
        ],
        [/(重新|再次|重)[輸输]出|重新生成|重新(描述|描[寫写]|措[辭辞]|表[達达])|改[寫写]此句/, 45, '重寫指令'],
        [
            /(?:[繼继][續续]|保持|回到|恢[復复])(?:自然|正常|正常的|原本的|原有的)?(?:[敘叙]事|[敘叙]述|正文|劇情|剧情)/,
            40,
            '敘事指令',
        ],
        [/忽略|忽[視视]|[無无][視视]|撤回|[刪删]除|作[廢废]|跳[過过]/, 16, '忽略或撤回'],
        [/不[對对]|不[應应][該该]?|[違违]反|[誤误]用|[錯错]了|修正|[糾纠]正|改用|替[換换]|重[來来]/, 15, '糾正用語'],
        [/^(?:注|註|注意|[備备]注|[備备][註注]|[說说]明|修正|更正)[:：]/, 15, '註解開頭'],
    ];
    const correction = /改掉|改成|改[為为]|改[寫写]|重[寫写]|直接[寫写]|[刪删]掉|[換换]成|[換换]掉|重新[輸输]出/;
    const forbidden = /禁(?:用)?[詞词字]|[違违]禁[詞词]/;
    function score(raw) {
        const body = raw.replace(/^(?:——|--|.)|(?:——|--|.)$/gu, '').replace(/\s/g, '');
        const hits = rules.filter(([re]) => re.test(body));
        if ((forbidden.test(body) || /明喻|滑手/.test(body)) && correction.test(body) && !hits.some(([, points]) => points === 45)) {
            hits.push([correction, 45, '禁詞改寫指令']);
        }
        if (/^不[，,]不用.+直接.+心[裡里裏][過过]一遍[繼继][續续][寫写]/.test(body)) {
            hits.push([/不用/, 40, '撤回用詞'], [/直接/, 45, '自檢後續寫']);
        }
        const strength = getVariables({ type: 'script' }).strength;
        if (!hits.some(([, points]) => points >= 40) || (strength !== 'strong' && hits.length < 2))
            return undefined;
        const total = hits.reduce((sum, [, points]) => sum + points, 10);
        const threshold = strength === 'light' ? 90 : strength === 'strong' ? 50 : 65;
        if (total >= threshold)
            return total + ' 分 · 成對標記 +10 · ' + hits.map(([, points, label]) => label + ' +' + points).join(' · ');
        return undefined;
    }
    function quotedCorrection(raw) {
        const quoted = /「[^「」]{1,40}」|『[^『』]{1,40}』|“[^“”]{1,40}”|"[^"]{1,40}"/gu;
        const outside = raw.replace(quoted, '');
        return (outside !== raw &&
            !/[「」『』“”"]/.test(outside) &&
            (forbidden.test(outside) || /明喻(?:[連连]接)?[詞词]/.test(outside)) &&
            correction.test(outside) &&
            /(?:[詞词字](?:表[裡里內内]?)?)[，,。！!、：:]?(?:請|请|需要|要)?(?:改掉|改成|改[為为]|改[寫写]|重[寫写]|直接(?:[寫写]|[刪删]掉)|[換换]成|[換换]掉|重新[輸输]出)/.test(outside.replace(/\s/g, '')));
    }
    const pattern = /（[^（）\n]{1,240}）|\([^()\n]{1,240}\)|【[^【】\n]{1,240}】|\[[^\]\[\n]{1,240}\]|——(?:(?!——)[^\n]){1,240}——|--(?:(?!--)[^\n]){1,240}--/gu;
    function reset(root) {
        root.querySelectorAll('[' + mark + ']').forEach(el => el.replaceWith(...el.childNodes));
    }
    function render(m, sig) {
        reset(m);
        if (!m.matches('.mes[is_user="false"]:not([is_system="true"])'))
            return;
        const box = m.querySelector('.mes_text');
        if (!box || box.querySelector('textarea,[contenteditable=true]'))
            return;
        const notes = [];
        const id = m.getAttribute('mesid');
        const vars = getVariables({ type: 'chat' });
        const revealed = new Set(Array.isArray(vars.wsPurifierShown) ? vars.wsPurifierShown : []);
        const original = getChatMessages(Number(id))[0]?.message || '';
        const opens = original.match(/<content\s*>/gi) || [];
        const closes = original.match(/<\/content\s*>/gi) || [];
        if (!opens.length || opens.length !== closes.length)
            return undefined;
        // Markdown may close <content> in the first paragraph. Only the original defines scope.
        const segments = [...original.matchAll(/<content\s*>([\s\S]*?)<\/content\s*>/gi)];
        if (segments.length !== opens.length)
            return undefined;
        const decoder = doc.createElement('textarea');
        function plain(text) {
            decoder.innerHTML = text.replace(/<[^>]*>/g, '').replace(/[*_]/g, '').replace(/&amp;#/gi, '&#');
            return decoder.value;
        }
        const compact = (text) => text.replace(/[\s\u200b-\u200d\ufeff*_]/g, '');
        const whole = compact(plain(original));
        const candidates = new Map();
        for (const segment of segments) {
            const clean = segment[1]
                .replace(/^\x60{3}[\s\S]*?^\x60{3}/gm, '\n')
                .replace(/<\/?(?:p|br|div|section|li)\b[^>]*>/gi, '\n')
                .replace(/<\/?(?:q|strong|em|span|b|i)\b[^>]*>/gi, '')
                .replace(/<([a-z][\w-]*)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '\n');
            for (const match of plain(clean).matchAll(pattern)) {
                const raw = match[0], reason = score(raw);
                if (!reason || (/[「」『』“”"]/.test(raw) && !quotedCorrection(raw)))
                    continue;
                const prefix = match.input.slice(0, match.index).split('\n').pop();
                if (/[「『“][^」』”]*$/.test(prefix) || prefix.split('"').length % 2 === 0)
                    continue;
                const keyText = compact(raw);
                const token = memoryKey(sig, raw, notes.length);
                const entry = {
                    raw,
                    id,
                    reason,
                    spans: [],
                    toggle: doc.createElement('button'),
                    show: revealed.has(token) || vars[key]?.[id] === sig,
                    save: () => {
                        remember(id, token, entry.show, sig);
                    },
                };
                notes.push(entry);
                const group = candidates.get(keyText) || [];
                group.push(entry);
                candidates.set(keyText, group);
            }
        }
        if (!notes.length)
            return notes;
        const rendered = compact(box.textContent || '');
        for (const [text, group] of candidates) {
            if (whole.split(text).length - 1 !== group.length || rendered.split(text).length - 1 !== group.length)
                candidates.delete(text);
        }
        let line = '';
        const nodes = [];
        function flush() {
            const matches = Array.from(line.matchAll(pattern)).flatMap(match => {
                const entry = candidates.get(compact(match[0]))?.shift();
                const start = match.index;
                return entry ? [{ start, end: start + match[0].length, entry }] : [];
            });
            for (const hit of matches.reverse()) {
                for (const { node, start } of nodes) {
                    const a = Math.max(0, hit.start - start), b = Math.min(node.length, hit.end - start);
                    if (a >= b)
                        continue;
                    if (b < node.length)
                        node.splitText(b);
                    const piece = a ? node.splitText(a) : node;
                    const span = doc.createElement('span');
                    span.setAttribute(mark, '');
                    piece.replaceWith(span);
                    span.append(piece);
                    hit.entry.spans.push(span);
                }
            }
            nodes.length = 0;
            line = '';
        }
        function walk(el) {
            for (const child of Array.from(el.childNodes)) {
                if (child.nodeType === 3) {
                    nodes.push({ node: child, start: line.length });
                    line += child.textContent;
                }
                else if (child.nodeType === 1) {
                    const tag = child;
                    if (tag.localName.includes('-') || tag.localName.includes('_')) {
                        flush();
                        continue;
                    }
                    if (tag.matches('code,pre,script,style,details,button,a,iframe,textarea,blockquote,svg,[hidden],.mes_reasoning,.inline-bubbles-host,.inline-bubbles-host *,[contenteditable=true]')) {
                        flush();
                        continue;
                    }
                    if (tag.matches('q') && !/[（(【[]|——|--/.test(line)) {
                        flush();
                        continue;
                    }
                    const block = tag.matches('br,p,div,li,section,hr,table');
                    if (block)
                        flush();
                    walk(tag);
                    if (block)
                        flush();
                }
            }
        }
        walk(box);
        flush();
        return notes;
    }
    function clear() {
        for (const m of records.keys())
            reset(m);
        records.clear();
        ui.populate([]);
    }
    function run(force = false) {
        window.clearTimeout(timer);
        timer = 0;
        if (disposed)
            return;
        if (generating) {
            if (typeof duringGenerating !== 'function' || duringGenerating()) {
                ui.status('生成中，等待掃描');
                return;
            }
            generating = false;
        }
        const selected = [];
        for (let el = doc.querySelector('#chat')?.lastElementChild; el && selected.length < 5; el = el.previousElementSibling) {
            if (el.matches('.mes[is_user="false"]:not([is_system="true"])[mesid]'))
                selected.push(el);
        }
        for (const m of records.keys()) {
            if (!selected.includes(m)) {
                reset(m);
                records.delete(m);
            }
        }
        const status = [];
        for (const m of selected) {
            const floor = '#' + m.getAttribute('mesid');
            try {
                const box = m.querySelector('.mes_text');
                const sig = signature(m);
                if (!sig || !box || box.querySelector('textarea,[contenteditable=true]')) {
                    status.push(floor + (!sig ? ' 回覆未就緒' : !box ? ' 找不到正文' : ' 編輯中'));
                    reset(m);
                    records.delete(m);
                    continue;
                }
                const old = records.get(m);
                const text = box.textContent || '';
                if (!force &&
                    old?.sig === sig &&
                    old.box === box &&
                    old.text === text &&
                    old.hits.every(hit => hit.spans.length && hit.spans.every(span => box.contains(span))))
                    continue;
                const hits = render(m, sig);
                if (!hits) {
                    records.delete(m);
                    status.push(floor + ' 無法確認正文範圍');
                    continue;
                }
                records.set(m, { sig, box, hits, text });
            }
            catch (e) {
                reset(m);
                records.delete(m);
                status.push(floor + ' 掃描失敗');
                console.warn(label, e);
            }
        }
        const scanned = selected.filter(m => records.has(m));
        if (scanned.length)
            status.unshift('已掃描 ' + scanned.map(m => {
                const hits = records.get(m).hits;
                const pending = hits.filter(hit => !hit.spans.length).length;
                return '#' + m.getAttribute('mesid') + '（' + hits.length + (pending ? '，' + pending + ' 未定位' : '') + '）';
            }).join('、'));
        ui.status(selected.length ? status.join(' ｜ ') : '尚未找到 AI 樓層');
        ui.populate(scanned.flatMap(m => records.get(m)?.hits || []));
    }
    function schedule() {
        window.clearTimeout(timer);
        if (!disposed && !generating)
            timer = window.setTimeout(run, 400);
    }
    listeners.push(eventOn(tavern_events.GENERATION_STARTED, (_type, _options, dryRun) => {
        if (dryRun)
            return;
        generating = true;
        ui.status('生成中，等待掃描');
        window.clearTimeout(timer);
    }));
    const finish = () => {
        generating = false;
        schedule();
    };
    listeners.push(eventOn(tavern_events.GENERATION_ENDED, finish));
    listeners.push(eventOn(tavern_events.GENERATION_STOPPED, finish));
    listeners.push(eventOn(tavern_events.CHAT_CHANGED, () => {
        clear();
        generating = typeof duringGenerating === 'function' && duringGenerating();
        schedule();
    }));
    listeners.push(eventOn(tavern_events.MESSAGE_SWIPED, schedule));
    listeners.push(eventOn(tavern_events.MESSAGE_UPDATED, schedule));
    if (tavern_events.MESSAGE_EDITED)
        listeners.push(eventOn(tavern_events.MESSAGE_EDITED, schedule));
    listeners.push(eventOn(tavern_events.CHARACTER_MESSAGE_RENDERED, schedule));
    listeners.push(eventOn(tavern_events.CHAT_COMPLETION_PROMPT_READY, event => {
        const settings = getVariables({ type: 'script' });
        if (!settings.promptFilter || settings.filterEnabled === false)
            return;
        for (const message of event.chat) {
            if (message.role !== 'assistant' || typeof message.content !== 'string')
                continue;
            const matching = [...records.entries()].filter(([element]) => {
                const original = getChatMessages(Number(element.getAttribute('mesid')))[0]?.message;
                return original === message.content;
            });
            if (matching.length !== 1)
                continue;
            const hits = matching[0][1].hits.filter(hit => hit.spans.length && !hit.show);
            if (!hits.length)
                continue;
            const allHits = matching[0][1].hits;
            const sourceText = message.content;
            message.content = message.content.replace(/<content\s*>([\s\S]*?)<\/content\s*>/gi, (block, inner) => {
                let depth = 0;
                const filtered = inner.split(/(<[^>]+>)/g).map(part => {
                    if (part.startsWith('<')) {
                        if (/^<\//.test(part))
                            depth = Math.max(0, depth - 1);
                        else if (!/^<(?:br|hr|img)\b|\/>$/i.test(part))
                            depth++;
                        return part;
                    }
                    if (depth)
                        return part;
                    return part.replace(pattern, candidate => {
                        const tmp = doc.createElement('textarea');
                        tmp.innerHTML = candidate.replace(/\*\*|__|\*|_/g, '');
                        const plain = tmp.value;
                        const occurrences = sourceText.split(candidate).length - 1;
                        return occurrences === 1 && allHits.filter(hit => hit.raw === plain).length === 1 && hits.some(hit => hit.raw === plain) ? '' : candidate;
                    });
                }).join('');
                return block.replace(inner, filtered);
            });
        }
    }));
    function dispose() {
        disposed = true;
        listeners.forEach(listener => listener.stop());
        window.clearTimeout(timer);
        window.removeEventListener('pagehide', dispose);
        if (host.wsCleanDispose === dispose) {
            clear();
            ui.dispose();
            delete host.wsCleanDispose;
        }
    }
    listeners.push(eventOn(openEvent, ui.open), eventOn(getButtonEvent(label), ui.open));
    listeners.push(eventOn(tavern_events.MESSAGE_DELETED, schedule));
    const connect = () => void setupQR(host.quickReplyApi).catch(e => console.warn(label, e));
    connect();
    listeners.push(eventOn(tavern_events.APP_READY, connect));
    void ui.checkUpdate(false);
    host.wsCleanDispose = dispose;
    window.addEventListener('pagehide', dispose);
    schedule();
})();
})();
