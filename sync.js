(function () {
  "use strict";

  const CFG_KEY = "bba_sync_cfg_v1";
  const RELOAD_TS_KEY = "bba_sync_reloaded_ts";
  const GIST_FILENAME = "bba3_revision_sync.json";
  const PWA_PUBLIC_URL = "https://c737lo-stack.github.io/bba3-revision/";
  const FIXED_KEYS = [
    "daily_coach_core12_v1",
    "arcade_3ybba_en_v1",
    "rev_3ybba_en_2026_v1",
    "bba_videos_tracker_v1",
    "bba_quiz_log_v1"
  ];

  const origSetItem = Storage.prototype.setItem;
  const origRemoveItem = Storage.prototype.removeItem;

  let isApplyingRemote = false;
  let pushTimer = null;
  let syncInFlight = false;
  let currentStatus = "unconfigured"; // unconfigured | ok | syncing | offline | error
  let lastErrorMsg = "";

  function isTrackedKey(key) {
    if (!key) return false;
    return FIXED_KEYS.indexOf(key) !== -1 || key.indexOf("chk_") === 0;
  }

  function safeParse(raw, fallback) {
    if (typeof raw !== "string" || !raw) return fallback;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function loadCfg() {
    const raw = localStorage.getItem(CFG_KEY);
    const cfg = safeParse(raw, {});
    return {
      gistId: typeof cfg.gistId === "string" ? cfg.gistId.trim() : "",
      token: typeof cfg.token === "string" ? cfg.token.trim() : "",
      lastSyncAt: typeof cfg.lastSyncAt === "string" ? cfg.lastSyncAt : "",
      dirty: Boolean(cfg.dirty)
    };
  }

  function saveCfg(cfg) {
    isApplyingRemote = true;
    try {
      origSetItem.call(window.localStorage, CFG_KEY, JSON.stringify(cfg));
    } finally {
      isApplyingRemote = false;
    }
  }

  function isConfigured(cfg) {
    return Boolean(cfg && cfg.gistId && cfg.token);
  }

  function readLocalTrackedData() {
    const data = {};
    for (let i = 0; i < FIXED_KEYS.length; i++) {
      const k = FIXED_KEYS[i];
      const v = localStorage.getItem(k);
      if (v !== null) {
        data[k] = safeParse(v, v);
      }
    }
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.indexOf("chk_") === 0) {
        const v = localStorage.getItem(k);
        if (v !== null) {
          data[k] = safeParse(v, v);
        }
      }
    }
    return data;
  }

  function writeLocalTrackedData(mergedData) {
    const localSnapshot = readLocalTrackedData();
    let changed = false;
    isApplyingRemote = true;
    try {
      const keys = Object.keys(mergedData);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        if (!isTrackedKey(k)) continue;
        const nextStr = JSON.stringify(mergedData[k]);
        const prevStr = localSnapshot.hasOwnProperty(k) ? JSON.stringify(localSnapshot[k]) : null;
        if (nextStr !== prevStr) {
          origSetItem.call(window.localStorage, k, nextStr);
          changed = true;
        }
      }
    } finally {
      isApplyingRemote = false;
    }
    return changed;
  }

  // --- Smart Merge Helpers ---

  function mergeBoolMap(a, b, remoteWinsWhenClean, isDirty) {
    const out = {};
    const keys = Object.keys(a || {}).concat(Object.keys(b || {}));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (!isDirty && remoteWinsWhenClean && b && Object.prototype.hasOwnProperty.call(b, k)) {
        out[k] = Boolean(b[k]);
      } else {
        out[k] = Boolean((a && a[k]) || (b && b[k]));
      }
    }
    return out;
  }

  function mergeFcStatus(a, b) {
    const out = Object.assign({}, a || {});
    const keys = Object.keys(b || {});
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const va = out[k];
      const vb = b[k];
      if (va === "known" || vb === "known") {
        out[k] = "known";
      } else if (vb) {
        out[k] = vb;
      }
    }
    return out;
  }

  function mergeArcade(a, b) {
    const la = a || {};
    const lb = b || {};
    const topics = {};
    const allTopics = Object.keys(la.statsByTopic || {}).concat(Object.keys(lb.statsByTopic || {}));
    for (let i = 0; i < allTopics.length; i++) {
      const t = allTopics[i];
      const ta = (la.statsByTopic && la.statsByTopic[t]) || {};
      const tb = (lb.statsByTopic && lb.statsByTopic[t]) || {};
      topics[t] = {
        ok: Math.max(Number(ta.ok) || 0, Number(tb.ok) || 0),
        total: Math.max(Number(ta.total) || 0, Number(tb.total) || 0)
      };
    }
    return {
      xp: Math.max(Number(la.xp) || 0, Number(lb.xp) || 0),
      streak: Math.max(Number(la.streak) || 0, Number(lb.streak) || 0),
      statsByTopic: topics,
      seenReflexIds: Object.assign({}, la.seenReflexIds || {}, lb.seenReflexIds || {}),
      seenMatchIds: Object.assign({}, la.seenMatchIds || {}, lb.seenMatchIds || {})
    };
  }

  function mergeRev(a, b, remoteNewer, isDirty) {
    const la = a || {};
    const lb = b || {};
    return {
      fcStatus: mergeFcStatus(la.fcStatus, lb.fcStatus),
      clDone: mergeBoolMap(la.clDone, lb.clDone, remoteNewer, isDirty),
      seenMcqIds: Object.assign({}, la.seenMcqIds || {}, lb.seenMcqIds || {}),
      mistakes: Object.assign({}, la.mistakes || {}, lb.mistakes || {})
    };
  }

  function mergeVideos(a, b) {
    const out = Object.assign({}, a || {});
    const keys = Object.keys(b || {});
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const va = out[k];
      const vb = b[k];
      if (!va) {
        out[k] = vb;
      } else if (vb) {
        out[k] = Object.assign({}, va, vb, {
          watched: Boolean((va && va.watched) || (vb && vb.watched))
        });
      }
    }
    return out;
  }

  function mergeQuizLog(a, b) {
    const list = (Array.isArray(a) ? a : []).concat(Array.isArray(b) ? b : []);
    const seen = {};
    const deduped = [];
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      if (!item) continue;
      const key = item.date ? String(item.date) : JSON.stringify(item);
      if (!seen[key]) {
        seen[key] = true;
        deduped.push(item);
      }
    }
    deduped.sort(function (x, y) {
      const dx = x && x.date ? Date.parse(x.date) || 0 : 0;
      const dy = y && y.date ? Date.parse(y.date) || 0 : 0;
      return dx - dy;
    });
    return deduped.slice(-100);
  }

  function latestMcqTs(mcqMap) {
    let maxTs = 0;
    const vals = Object.values(mcqMap || {});
    for (let i = 0; i < vals.length; i++) {
      if (vals[i] && vals[i].ts) {
        const t = Date.parse(vals[i].ts) || 0;
        if (t > maxTs) maxTs = t;
      }
    }
    return maxTs;
  }

  function mergeDailyCoach(a, b) {
    const da = (a && a.days) || {};
    const db = (b && b.days) || {};
    const outDays = {};
    const dayKeys = Object.keys(da).concat(Object.keys(db));
    for (let i = 0; i < dayKeys.length; i++) {
      const dk = dayKeys[i];
      if (outDays[dk]) continue;
      const xa = da[dk];
      const xb = db[dk];
      if (!xa) {
        outDays[dk] = xb;
        continue;
      }
      if (!xb) {
        outDays[dk] = xa;
        continue;
      }
      const tasks = mergeBoolMap(xa.tasks, xb.tasks, false, true);
      const videos = mergeVideos(xa.videos, xb.videos);
      const fc = mergeFcStatus(xa.fc, xb.fc);

      const mcq = Object.assign({}, xa.mcq || {});
      const mcqKeysB = Object.keys(xb.mcq || {});
      for (let j = 0; j < mcqKeysB.length; j++) {
        const qk = mcqKeysB[j];
        const qa = mcq[qk];
        const qb = xb.mcq[qk];
        if (!qa) {
          mcq[qk] = qb;
        } else if (qb) {
          const ta = qa.ts ? Date.parse(qa.ts) || 0 : 0;
          const tb = qb.ts ? Date.parse(qb.ts) || 0 : 0;
          if (tb >= ta) mcq[qk] = qb;
        }
      }

      const cntA = Object.keys(xa.mcq || {}).length;
      const cntB = Object.keys(xb.mcq || {}).length;
      let lastScore20 = xa.lastScore20;
      if (typeof xb.lastScore20 === "number") {
        if (typeof xa.lastScore20 !== "number" || cntB > cntA || (cntB === cntA && latestMcqTs(xb.mcq) >= latestMcqTs(xa.mcq))) {
          lastScore20 = xb.lastScore20;
        }
      }

      const mergedDay = Object.assign({}, xa, xb, {
        tasks: tasks,
        videos: videos,
        fc: fc,
        mcq: mcq
      });
      if (typeof lastScore20 === "number") {
        mergedDay.lastScore20 = lastScore20;
      }
      outDays[dk] = mergedDay;
    }
    return { days: outDays };
  }

  function mergeAllData(localData, remoteData, remoteNewer, isDirty) {
    const out = {};
    const allKeys = {};
    Object.keys(localData || {}).forEach(function (k) { allKeys[k] = true; });
    Object.keys(remoteData || {}).forEach(function (k) { allKeys[k] = true; });

    Object.keys(allKeys).forEach(function (k) {
      const hasL = Object.prototype.hasOwnProperty.call(localData || {}, k);
      const hasR = Object.prototype.hasOwnProperty.call(remoteData || {}, k);
      const lv = hasL ? localData[k] : undefined;
      const rv = hasR ? remoteData[k] : undefined;

      if (!hasL) {
        out[k] = rv;
        return;
      }
      if (!hasR) {
        out[k] = lv;
        return;
      }

      if (k === "arcade_3ybba_en_v1") {
        out[k] = mergeArcade(lv, rv);
      } else if (k === "rev_3ybba_en_2026_v1") {
        out[k] = mergeRev(lv, rv, remoteNewer, isDirty);
      } else if (k === "bba_videos_tracker_v1") {
        out[k] = mergeVideos(lv, rv);
      } else if (k === "bba_quiz_log_v1") {
        out[k] = mergeQuizLog(lv, rv);
      } else if (k === "daily_coach_core12_v1") {
        out[k] = mergeDailyCoach(lv, rv);
      } else if (k.indexOf("chk_") === 0) {
        if (typeof lv === "object" && lv && typeof rv === "object" && rv) {
          out[k] = mergeBoolMap(lv, rv, remoteNewer, isDirty);
        } else {
          out[k] = (!isDirty && remoteNewer) ? rv : lv;
        }
      } else {
        out[k] = (!isDirty && remoteNewer) ? rv : lv;
      }
    });

    return out;
  }

  // --- Network Sync ---

  async function fetchRemoteGist(cfg) {
    const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(cfg.gistId), {
      method: "GET",
      cache: "no-store",
      headers: {
        "Authorization": "Bearer " + cfg.token,
        "Accept": "application/vnd.github+json"
      }
    });
    if (!res.ok) {
      throw new Error("GitHub GET " + res.status);
    }
    const gist = await res.json();
    const file = gist.files && gist.files[GIST_FILENAME];
    if (!file || typeof file.content !== "string") {
      return { schemaVersion: 1, updatedAt: "", data: {} };
    }
    const parsed = safeParse(file.content, { schemaVersion: 1, updatedAt: "", data: {} });
    return {
      schemaVersion: parsed.schemaVersion || 1,
      updatedAt: parsed.updatedAt || "",
      data: parsed.data && typeof parsed.data === "object" ? parsed.data : {}
    };
  }

  async function patchRemoteGist(cfg, payload) {
    const body = {
      files: {}
    };
    body.files[GIST_FILENAME] = {
      content: JSON.stringify(payload, null, 2)
    };
    const res = await fetch("https://api.github.com/gists/" + encodeURIComponent(cfg.gistId), {
      method: "PATCH",
      cache: "no-store",
      headers: {
        "Authorization": "Bearer " + cfg.token,
        "Accept": "application/vnd.github+json",
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });
    if (!res.ok) {
      throw new Error("GitHub PATCH " + res.status);
    }
    return await res.json();
  }

  async function syncNow(options) {
    const opts = options || {};
    const cfg = loadCfg();
    if (!isConfigured(cfg)) {
      setStatus("unconfigured", "");
      return false;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setStatus("offline", "Hors ligne");
      return false;
    }
    if (syncInFlight) return false;

    syncInFlight = true;
    setStatus("syncing", "");

    try {
      const remote = await fetchRemoteGist(cfg);
      const localData = readLocalTrackedData();
      const remoteTs = remote.updatedAt ? Date.parse(remote.updatedAt) || 0 : 0;
      const lastSyncTs = cfg.lastSyncAt ? Date.parse(cfg.lastSyncAt) || 0 : 0;
      const remoteNewer = remoteTs > lastSyncTs;

      const merged = mergeAllData(localData, remote.data, remoteNewer, cfg.dirty);
      const localChanged = writeLocalTrackedData(merged);

      const mergedStr = JSON.stringify(merged);
      const remoteStr = JSON.stringify(remote.data);
      const needPush = cfg.dirty || opts.forcePush || (mergedStr !== remoteStr);

      let finalUpdatedAt = remote.updatedAt || new Date().toISOString();
      if (needPush) {
        finalUpdatedAt = new Date().toISOString();
        await patchRemoteGist(cfg, {
          schemaVersion: 1,
          updatedAt: finalUpdatedAt,
          data: merged
        });
      }

      const nextCfg = loadCfg();
      nextCfg.lastSyncAt = finalUpdatedAt;
      nextCfg.dirty = false;
      saveCfg(nextCfg);

      setStatus("ok", "");

      if (localChanged && !opts.noReload) {
        const marker = remote.updatedAt || finalUpdatedAt;
        if (sessionStorage.getItem(RELOAD_TS_KEY) !== marker) {
          sessionStorage.setItem(RELOAD_TS_KEY, marker);
          location.reload();
        }
      }
      return true;
    } catch (err) {
      setStatus("error", err && err.message ? err.message : "Erreur réseau");
      return false;
    } finally {
      syncInFlight = false;
    }
  }

  function schedulePush() {
    if (pushTimer) clearTimeout(pushTimer);
    pushTimer = setTimeout(function () {
      pushTimer = null;
      syncNow({ forcePush: true, noReload: true });
    }, 2000);
  }

  // --- Monkey-patch localStorage ---

  Storage.prototype.setItem = function (key, value) {
    origSetItem.call(this, key, value);
    if (this === window.localStorage && !isApplyingRemote && isTrackedKey(key)) {
      const cfg = loadCfg();
      if (!cfg.dirty) {
        cfg.dirty = true;
        saveCfg(cfg);
      }
      if (isConfigured(cfg)) {
        schedulePush();
      }
    }
  };

  Storage.prototype.removeItem = function (key) {
    origRemoveItem.call(this, key);
    if (this === window.localStorage && !isApplyingRemote && isTrackedKey(key)) {
      const cfg = loadCfg();
      if (!cfg.dirty) {
        cfg.dirty = true;
        saveCfg(cfg);
      }
      if (isConfigured(cfg)) {
        schedulePush();
      }
    }
  };

  // --- 1-tap pairing via #sync=<gistId>:<token> ---

  function checkPairingHash() {
    const h = window.location.hash || "";
    if (h.indexOf("#sync=") !== 0) return false;
    const rawPayload = h.slice(6);
    const sep = rawPayload.indexOf(":");
    if (sep <= 0) return false;
    const gistId = decodeURIComponent(rawPayload.slice(0, sep)).trim();
    const token = decodeURIComponent(rawPayload.slice(sep + 1)).trim();
    if (!gistId || !token) return false;

    const cfg = loadCfg();
    cfg.gistId = gistId;
    cfg.token = token;
    saveCfg(cfg);

    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    return true;
  }

  // --- UI: Floating Pill & Modal ---

  let pillEl = null;
  let modalEl = null;

  function setStatus(status, errMsg) {
    currentStatus = status;
    lastErrorMsg = errMsg || "";
    updatePillUI();
  }

  function updatePillUI() {
    if (!pillEl) return;
    let label = "Sync Cloud";
    let color = "#94a3b8";
    let border = "rgba(148,163,184,0.45)";
    let bg = "rgba(17,27,46,0.94)";

    if (currentStatus === "ok") {
      label = "Sync OK";
      color = "#86efac";
      border = "rgba(16,185,129,0.6)";
    } else if (currentStatus === "syncing") {
      label = "Sync...";
      color = "#67e8f9";
      border = "rgba(34,211,238,0.65)";
    } else if (currentStatus === "offline") {
      label = "Hors ligne";
      color = "#fcd34d";
      border = "rgba(245,158,11,0.6)";
    } else if (currentStatus === "error") {
      label = "Erreur sync";
      color = "#fca5a5";
      border = "rgba(239,68,68,0.65)";
    }

    pillEl.textContent = label;
    pillEl.style.color = color;
    pillEl.style.borderColor = border;
    pillEl.style.background = bg;
  }

  function openModal() {
    if (!modalEl) buildModal();
    const cfg = loadCfg();
    const gistInput = modalEl.querySelector("#bba-sync-gist");
    const tokenInput = modalEl.querySelector("#bba-sync-token");
    const infoEl = modalEl.querySelector("#bba-sync-info");

    gistInput.value = cfg.gistId || "";
    tokenInput.value = cfg.token || "";

    if (isConfigured(cfg)) {
      const when = cfg.lastSyncAt ? new Date(cfg.lastSyncAt).toLocaleString("fr-FR") : "Jamais";
      infoEl.textContent = "Dernière synchro : " + when + (lastErrorMsg ? " | Erreur : " + lastErrorMsg : "");
    } else {
      infoEl.textContent = "Non configuré. Colle ton Gist ID et ton token GitHub (droit gist uniquement).";
    }

    modalEl.style.display = "flex";
  }

  function closeModal() {
    if (modalEl) modalEl.style.display = "none";
  }

  function buildModal() {
    modalEl = document.createElement("div");
    modalEl.id = "bba-sync-modal";
    modalEl.style.cssText = [
      "position:fixed", "inset:0", "z-index:10000",
      "background:rgba(7,13,25,0.82)", "backdrop-filter:blur(4px)",
      "display:none", "align-items:center", "justify-content:center", "padding:16px",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,sans-serif"
    ].join(";");

    const box = document.createElement("div");
    box.style.cssText = [
      "background:#111b2e", "border:1px solid #24334d", "border-radius:18px",
      "max-width:460px", "width:100%", "padding:22px", "color:#f1f5f9",
      "box-shadow:0 20px 50px rgba(0,0,0,0.55)"
    ].join(";");

    box.innerHTML = [
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">',
      '  <h2 style="font-size:1.1rem;font-weight:800;margin:0;color:#22d3ee">Sync PC & Téléphone (Gist Privé)</h2>',
      '  <button id="bba-sync-close" type="button" style="background:none;border:none;color:#94a3b8;font-size:1.2rem;cursor:pointer;padding:4px 8px">✕</button>',
      '</div>',
      '<p id="bba-sync-info" style="font-size:0.82rem;color:#94a3b8;margin:0 0 14px;line-height:1.45"></p>',
      '<label style="display:block;font-size:0.78rem;color:#cbd5e1;font-weight:700;margin-bottom:4px">Gist ID</label>',
      '<input id="bba-sync-gist" type="text" placeholder="ex: 003be1e7d7d206bac1475f522e180deb" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #24334d;background:#070d19;color:#f1f5f9;font-size:0.88rem;margin-bottom:12px">',
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">',
      '  <label style="font-size:0.78rem;color:#cbd5e1;font-weight:700">Token GitHub (scope gist)</label>',
      '  <a href="https://github.com/settings/tokens/new?scopes=gist&description=BBA3-Revision-Sync" target="_blank" rel="noopener" style="font-size:0.75rem;color:#22d3ee;text-decoration:none">Créer un token →</a>',
      '</div>',
      '<input id="bba-sync-token" type="password" placeholder="ghp_..." style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:10px;border:1px solid #24334d;background:#070d19;color:#f1f5f9;font-size:0.88rem;margin-bottom:16px">',
      '<div style="display:flex;flex-wrap:wrap;gap:8px">',
      '  <button id="bba-sync-save" type="button" style="flex:1;min-width:170px;padding:10px 14px;border-radius:10px;border:1px solid #22d3ee;background:rgba(34,211,238,0.16);color:#a5f3fc;font-weight:700;font-size:0.84rem;cursor:pointer">Enregistrer & Synchroniser</button>',
      '  <button id="bba-sync-now" type="button" style="padding:10px 14px;border-radius:10px;border:1px solid #10b981;background:rgba(16,185,129,0.14);color:#86efac;font-weight:700;font-size:0.84rem;cursor:pointer">Synchroniser maintenant</button>',
      '  <button id="bba-sync-pair" type="button" style="width:100%;padding:10px 14px;border-radius:10px;border:1px solid #818cf8;background:rgba(129,140,248,0.14);color:#c7d2fe;font-weight:700;font-size:0.84rem;cursor:pointer">Copier lien 1-clic (téléphone)</button>',
      '  <button id="bba-sync-disconnect" type="button" style="padding:8px 12px;border-radius:10px;border:1px solid rgba(239,68,68,0.45);background:rgba(239,68,68,0.10);color:#fca5a5;font-weight:600;font-size:0.8rem;cursor:pointer">Déconnecter</button>',
      '  <button id="bba-sync-cancel" type="button" style="margin-left:auto;padding:8px 14px;border-radius:10px;border:1px solid #24334d;background:#0b1120;color:#94a3b8;font-weight:600;font-size:0.8rem;cursor:pointer">Fermer</button>',
      '</div>'
    ].join("");

    modalEl.appendChild(box);
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", function (e) {
      if (e.target === modalEl) closeModal();
    });
    modalEl.querySelector("#bba-sync-close").onclick = closeModal;
    modalEl.querySelector("#bba-sync-cancel").onclick = closeModal;

    modalEl.querySelector("#bba-sync-save").onclick = async function () {
      const gistId = modalEl.querySelector("#bba-sync-gist").value.trim();
      const token = modalEl.querySelector("#bba-sync-token").value.trim();
      if (!gistId || !token) {
        alert("Renseigne le Gist ID et le Token GitHub.");
        return;
      }
      const cfg = loadCfg();
      cfg.gistId = gistId;
      cfg.token = token;
      saveCfg(cfg);
      closeModal();
      await syncNow({ forcePush: false });
    };

    modalEl.querySelector("#bba-sync-now").onclick = async function () {
      closeModal();
      await syncNow({ forcePush: true });
    };

    modalEl.querySelector("#bba-sync-pair").onclick = function () {
      const gistId = modalEl.querySelector("#bba-sync-gist").value.trim();
      const token = modalEl.querySelector("#bba-sync-token").value.trim();
      if (!gistId || !token) {
        alert("Renseigne d'abord le Gist ID et le Token GitHub.");
        return;
      }
      const pairUrl = PWA_PUBLIC_URL + "#sync=" + encodeURIComponent(gistId) + ":" + encodeURIComponent(token);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(pairUrl).then(function () {
          alert("Lien 1-clic copié ! Envoie-le sur ton iPhone (ex: Notes / Messages) et ouvre-le dans Safari.");
        }, function () {
          window.prompt("Copie ce lien 1-clic et ouvre-le sur ton téléphone :", pairUrl);
        });
      } else {
        window.prompt("Copie ce lien 1-clic et ouvre-le sur ton téléphone :", pairUrl);
      }
    };

    modalEl.querySelector("#bba-sync-disconnect").onclick = function () {
      isApplyingRemote = true;
      try {
        origRemoveItem.call(window.localStorage, CFG_KEY);
      } finally {
        isApplyingRemote = false;
      }
      setStatus("unconfigured", "");
      closeModal();
    };
  }

  function mountPill() {
    if (pillEl || !document.body) return;
    pillEl = document.createElement("button");
    pillEl.type = "button";
    pillEl.id = "bba-sync-pill";
    pillEl.style.cssText = [
      "position:fixed", "right:14px", "bottom:14px", "z-index:9999",
      "padding:8px 13px", "border-radius:999px",
      "border:1px solid rgba(148,163,184,0.45)",
      "background:rgba(17,27,46,0.94)", "color:#94a3b8",
      "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,sans-serif",
      "font-size:0.76rem", "font-weight:700", "letter-spacing:0.02em",
      "cursor:pointer", "box-shadow:0 6px 20px rgba(0,0,0,0.42)",
      "backdrop-filter:blur(6px)"
    ].join(";");
    pillEl.onclick = openModal;
    document.body.appendChild(pillEl);
    updatePillUI();
  }

  // --- Bootstrap ---

  const pairedNow = checkPairingHash();
  const initialCfg = loadCfg();
  if (isConfigured(initialCfg)) {
    currentStatus = (typeof navigator !== "undefined" && navigator.onLine === false) ? "offline" : "syncing";
  }

  function onReady() {
    mountPill();
    if (isConfigured(loadCfg())) {
      syncNow({ forcePush: pairedNow ? false : false });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible" && isConfigured(loadCfg())) {
      syncNow({ noReload: false });
    }
  });

  window.addEventListener("online", function () {
    if (isConfigured(loadCfg())) {
      syncNow({ forcePush: loadCfg().dirty, noReload: false });
    }
  });

  window.addEventListener("offline", function () {
    if (isConfigured(loadCfg())) {
      setStatus("offline", "Hors ligne");
    }
  });
})();
