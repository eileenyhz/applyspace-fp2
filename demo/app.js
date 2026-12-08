// src/ui.js
var stages = {
  draft: "Draft",
  submitted: "Submitted",
  screening: "R\xE9sum\xE9 screening",
  interviewing: "Interviewing",
  decision: "Awaiting decision",
  result: "Result"
};
var outcomes = {
  offer: "Offer received",
  rejected: "Rejected",
  withdrawn: "Withdrawn"
};
var confirmResumeSentLabel = "Confirm r\xE9sum\xE9 sent";
var addToResumeLibraryLabel = "Add to r\xE9sum\xE9 library";
var intakeLabels = {
  save: "Save a job for later",
  log: "Log a submitted application"
};
var modes = ["Unspecified", "Hybrid", "Remote", "On-site"];
var e = (value) => String(value ?? "").replace(
  /[&<>"']/g,
  (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]
);
var glyphs = {
  workspace: "M3 7V5h6l2 2h10v13H3z",
  recall: "M20 20l-5-5 M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0",
  resumes: "M5 2h9l5 5v15H5z M14 2v6h5 M8 13h8 M8 17h5",
  inbox: "M3 5h18v14H3z M3 5l9 7 9-7",
  calendar: "M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18",
  plus: "M12 5v14 M5 12h14",
  lock: "M5 11h14v10H5z M8 11V8a4 4 0 0 1 8 0v3",
  source: "M10 13a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2",
  time: "M12 7v6l4 2 M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0",
  close: "m6 6 12 12 M18 6 6 18",
  check: "m4 12 5 5 11-11",
  brief: "M3 7h18v13H3z M8 7V4h8v3 M3 12l9 3 9-3",
  filter: "M3 6h18 M6 12h12 M9 18h6",
  log: "M10 4H4v16h6 M14 8l4 4-4 4 M8 12h10",
  upload: "M12 16V3 M7 8l5-5 5 5 M4 15v5h16v-5",
  back: "m14 6-6 6 6 6",
  flag: "M5 21V3 M5 4c5-3 9 3 14 0v10c-5 3-9-3-14 0",
  download: "M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5",
  layers: "m3 8 9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5"
};
function icon(key2) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico"><path d="${glyphs[key2] || glyphs.resumes}"/></svg>`;
}
function link(label, route2, kind = "", glyph = "") {
  return `<a class="btn ${kind}" href="#${e(route2)}">${glyph ? icon(glyph) : ""}${e(label)}</a>`;
}
function button(label, action, kind = "", extra = "", glyph = "") {
  return `<button type="button" class="btn ${kind}" data-act="${action}" ${extra}>${glyph ? icon(glyph) : ""}${e(label)}</button>`;
}
function submit(label) {
  return `<button class="btn primary" type="submit">${e(label)}</button>`;
}
function idAttr(id) {
  return `data-id="${e(id)}"`;
}
function badge(row) {
  const stage = Object.hasOwn(stages, row.stage) ? row.stage : "draft";
  return `<span class="badge ${stage} ${e(row.outcome)}">${e(outcomes[row.outcome] || stages[stage])}</span>`;
}
function heading(title, meta = "", actions = "") {
  return `<header class="page-head"><div><h1>${e(title)}</h1>${meta ? "<p>" + e(meta) + "</p>" : ""}</div><div class="actions">${actions}</div></header>`;
}
function back(href, label) {
  return `<a class="back" href="#${e(href)}">${icon("back")}${e(label)}</a>`;
}
function options(obj, selected) {
  return Object.entries(obj).map(
    ([v, l]) => `<option value="${e(v)}" ${v === selected ? "selected" : ""}>${e(l)}</option>`
  ).join("");
}
function formatDay(x) {
  if (!x) return "-";
  const onlyDay = typeof x === "string" && x.length === 10;
  const d = new Date(onlyDay ? x + "T12:00:00" : x);
  return d.toLocaleDateString(void 0, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function formatTime(ms) {
  return new Date(Number(ms)).toLocaleTimeString(void 0, {
    hour: "numeric",
    minute: "2-digit"
  });
}
function localDay(date = /* @__PURE__ */ new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");
}
function dateTimeLocal(ms) {
  const d = new Date(ms);
  return localDay(d) + "T" + String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
}
function safeURL(value) {
  try {
    const u = new URL(value);
    return ["http:", "https:"].includes(u.protocol) ? u.href : "";
  } catch {
    return "";
  }
}
function empty(title, body, action = "", glyph = "workspace") {
  return `<div class="empty"><div class="empty-mark">${icon(glyph)}</div><h2>${e(title)}</h2><p>${e(body)}</p><div class="actions">${action}</div></div>`;
}
function paper(label, content, filename) {
  return `<article class="paper"><span class="paper-line"></span><span class="eyebrow">R\xE9sum\xE9</span><h2>${e(label)}</h2>${filename ? '<p class="file-name">' + e(filename) + "</p>" : ""}<div class="paper-body">${e(content || "Open the attached file to read this version.")}</div></article>`;
}
function packetStep(a, current) {
  const l = [
    ["Capture", "application"],
    ["Materials", "materials"],
    ["Your angle", "angle"],
    [a.packet ? "Review draft" : confirmResumeSentLabel, "review"]
  ];
  return `<nav class="stepper" aria-label="Application steps">${l.map(([name, route2], i) => `<a class="${i === current ? "active" : i < current ? "done" : ""}" href="#${route2}/${e(a.id)}" ${i === current ? 'aria-current="step"' : ""}><span>${i < current ? icon("check") : i + 1}</span>${name}</a>`).join("")}</nav>`;
}
function versionTools(data, query = "") {
  if (!data || !data.total && !query) return "";
  const pages = data.pages > 1 ? button(
    "Previous",
    "version-page",
    "",
    'data-page="' + (data.page - 1) + '" ' + (data.page === 1 ? "disabled" : "")
  ) + "<span>" + data.page + " / " + data.pages + "</span>" + button(
    "Next",
    "version-page",
    "",
    'data-page="' + (data.page + 1) + '" ' + (data.page === data.pages ? "disabled" : "")
  ) : "";
  return `<div class="toolbar"><label class="search">${icon("recall")}<input id="version-search" type="search" aria-label="Search r\xE9sum\xE9 versions" placeholder="Find a r\xE9sum\xE9 version" value="${e(query)}"></label>${pages}</div>`;
}
function apiPath(route2, params = {}) {
  const u = new URL("/api/" + route2, location.origin);
  Object.entries(params).forEach(([k, v]) => {
    if (v !== "" && v != null) u.searchParams.set(k, v);
  });
  return u.pathname + u.search;
}
var HttpError = class extends Error {
  constructor(status, message, overlapIds = []) {
    super(message);
    this.status = status;
    this.overlapIds = overlapIds;
  }
};
var pageWorkspace;
function bindWorkspace(key2) {
  if (pageWorkspace !== void 0 && pageWorkspace !== (key2 ?? null)) {
    window.dispatchEvent(new Event("applyspace-workspace-changed"));
    return false;
  }
  pageWorkspace = key2 ?? null;
  return true;
}
async function checkedFetch(route2, init, params) {
  const isAccountEntry = route2 === "session" || route2.startsWith("auth/") && route2 !== "auth/logout" || route2 === "guest" && init.method !== "DELETE";
  if (!isAccountEntry && pageWorkspace)
    init.headers["x-applyspace-workspace"] = pageWorkspace;
  const response = await fetch(apiPath(route2, params), init);
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    if (error?.code === "workspace_changed")
      window.dispatchEvent(new Event("applyspace-workspace-changed"));
    throw new HttpError(
      response.status,
      error?.error || "Session unavailable. Reload and sign in to ApplySpace.",
      error?.overlapIds
    );
  }
  return response;
}
async function resumePdf(id) {
  const response = await checkedFetch("resumes/" + encodeURIComponent(id) + "/file", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    headers: { accept: "*/*" }
  });
  return response.blob();
}
function saveDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link2 = document.createElement("a");
  link2.href = url;
  link2.download = filename;
  document.body.append(link2);
  link2.click();
  link2.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
async function downloadCalendar() {
  const response = await checkedFetch("calendar.ics", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    headers: { accept: "text/calendar" }
  });
  saveDownload(await response.blob(), "ApplySpace.ics");
}
async function api(route2, { method = "GET", data = null, params = {} } = {}) {
  const headers = { accept: "application/json" };
  const init = {
    method,
    headers,
    credentials: "same-origin",
    cache: "no-store"
  };
  if (method !== "GET") {
    headers["x-applyspace-request"] = "1";
    if (data instanceof FormData) init.body = data;
    else if (data) {
      headers["content-type"] = "application/json";
      init.body = JSON.stringify(data);
    }
  }
  const response = await checkedFetch(route2, init, params);
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new HttpError(
      response.status,
      "Session unavailable. Reload and sign in to ApplySpace."
    );
  }
  return payload;
}

// src/intake.js
var memory = /* @__PURE__ */ new Map();
function key(account, view) {
  return account && "applyspace:intake:" + account + ":" + (view === "log-applied" ? "applied" : "capture");
}
function readIntake(account, view) {
  const k = key(account, view);
  if (!k) return null;
  if (memory.has(k)) return memory.get(k);
  try {
    return JSON.parse(sessionStorage.getItem(k));
  } catch {
    return null;
  }
}
function writeIntake(account, view, draft) {
  const k = key(account, view);
  if (!k) return;
  if (draft) memory.set(k, draft);
  else memory.delete(k);
  try {
    if (draft) sessionStorage.setItem(k, JSON.stringify(draft));
    else sessionStorage.removeItem(k);
  } catch {
  }
}
function applyImport(draft = {}, imported) {
  const typed = !!draft.posting?.trim() && draft.posting !== draft.originalPosting;
  return {
    ...draft,
    source: imported.source,
    company: imported.company || draft.company || "",
    role: imported.role || draft.role || "",
    posting: typed ? draft.posting : imported.posting,
    originalPosting: imported.posting,
    importNote: "Read from the link: " + imported.role + (imported.company ? " at " + imported.company : "") + "."
  };
}
var postingSummary = (draft = {}) => draft.importNote && draft.posting ? "See the job description we saved" : "Paste the job description instead";
function appliedForm(draft = {}, versions2 = []) {
  const selected = draft.stage || "submitted";
  const stageChoices = Object.fromEntries(
    Object.entries(stages).filter(([value]) => value !== "draft")
  );
  const sent = draft.resumeId || "";
  const pick = (value, label, extra = "") => `<option value="${e(value)}"${extra}${value && value === sent ? " selected" : ""}>${e(label)}</option>`;
  const resume = versions2.length ? `<label>R\xE9sum\xE9 you sent<select name="resumeId" required>${pick("", "Choose the r\xE9sum\xE9 you sent", sent ? " disabled" : " disabled selected")}${versions2.map((v) => pick(v.id, v.label)).join("")}${pick("later", "I\u2019ll add it later")}</select></label>` : "";
  return back("applications", "Applications") + heading(
    intakeLabels.log,
    "Paste the link. We keep the posting and the r\xE9sum\xE9 you sent."
  ) + `<form class="panel form" data-form="log-applied">
      <label>Job posting link<input name="source" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://\u2026" value="${e(draft.source)}" maxlength="1200"><small class="muted" role="status" data-import-status>${e(draft.importNote)}</small></label>
      <div class="form-pair">
      <label>Company<input name="company" value="${e(draft.company)}" required maxlength="100"></label>
      <label>Role<input name="role" value="${e(draft.role)}" required maxlength="150"></label></div>
      ${resume}
      <div class="form-pair"><label>Date submitted<input type="date" name="applied" value="${e(draft.applied ?? localDay())}" max="${localDay()}" required></label>
      <label>Hiring stage<select name="stage" id="intake-stage">${options(stageChoices, selected)}</select></label></div>
      <label id="intake-outcome" ${selected === "result" ? "" : "hidden"}>Outcome<select name="outcome" required ${selected === "result" ? "" : "disabled"}>${options({ "": "Choose an outcome", ...outcomes }, draft.outcome || "")}</select></label>
      <details data-posting><summary>${postingSummary(draft)}</summary><textarea name="posting" maxlength="24000" rows="6" aria-label="Job description">${e(draft.posting)}</textarea></details>
      <div data-intake-matches></div><div class="actions">${submit("Save application")}${button("Clear draft", "discard-intake", "quiet")}</div></form>`;
}
function showCaptureMatches(form, matches) {
  const host = form?.querySelector("[data-intake-matches]");
  if (!host) return;
  host.innerHTML = matches.length ? `<section class="notice" role="status"><h3>This link is already in your workspace</h3>
    ${matches.map((row) => `<div>${link(row.company + " \xB7 " + row.role, "application/" + row.id)} <small>${e(outcomes[row.outcome] || stages[row.stage])}${row.submitted ? " \xB7 " + formatDay(row.submitted) : ""} \xB7 #${e(row.code)}</small></div>`).join("")}
    <label class="check"><input type="checkbox" name="allowDuplicate" value="1"> Save a separate application</label></section>` : "";
}
async function checkCaptureMatches(form, source) {
  if (!form?.isConnected) return;
  const host = form.querySelector("[data-intake-matches]");
  if (!host) return;
  const url = String(source || "").trim();
  host.dataset.source = url;
  showCaptureMatches(form, []);
  if (!url) return;
  try {
    const result = await api("capture-matches", { params: { source: url } });
    if (form.isConnected && host.dataset.source === url)
      showCaptureMatches(form, result.matches);
  } catch {
  }
}
var postingSupplementForm = (app) => `<form class="form" data-form="supplement-posting"><label>Job description<textarea name="posting" maxlength="24000" rows="10" required></textarea></label>
    <label>Source link or name<input name="source" maxlength="1200" value="${e(app.source)}" ${app.source ? "readonly" : ""}></label>
    ${app.packet ? '<p class="muted">This copy will be marked as added after you confirmed the r\xE9sum\xE9 you sent.</p>' : ""}
    ${submit("Save posting")}</form>`;

// src/interview-pack.js
function interviewPackButton(applicationId, invitationId = "", lead = true) {
  return button(
    "Interview prep pack",
    "interview-pack",
    lead ? "primary prep-pack" : "prep-pack",
    'aria-haspopup="dialog" data-app="' + e(applicationId) + '" data-invite="' + e(invitationId) + '"',
    "download"
  );
}
function sourcesMarkup(sections) {
  return sections.map((section) => {
    const url = section.id === "LINK" && section.availability === "available" && safeURL(section.text);
    const source = url ? `<p class="source-text"><a href="${e(url)}" target="_blank" rel="noreferrer">Open saved job posting</a><br>${e(url)}</p>` : `<p class="source-text">${e(section.text)}</p>`;
    return `<details><summary>${e(section.title)}</summary>${source}</details>`;
  }).join("");
}
function packDocuments(pack) {
  const resume = pack.resumeFile ? [{ ...pack.resumeFile, kind: "resume", sourceId: "RESUME" }] : [];
  return resume.concat((pack.supportingFiles || []).map((file) => ({ ...file, kind: "support" })));
}
function documentChoices(files) {
  const supporting = files.filter((file) => file.kind === "support");
  const resume = files.find((file) => file.kind === "resume");
  return `${resume ? `<label class="check"><input type="checkbox" name="includeResume" data-pack-file value="${e(resume.id)}" checked><span>Submitted r\xE9sum\xE9 <strong>${e(resume.filename)}</strong><small>Saved r\xE9sum\xE9 text is always included.</small></span></label>` : ""}
    ${supporting.length ? `<fieldset><legend>Supporting documents</legend>
      <p>These files are attached to this role. Their submission status is unconfirmed.</p>
      ${supporting.map((file) => `<label class="check"><input type="checkbox" name="includeSupport" data-pack-file value="${e(file.id)}" checked><span>${e(file.filename)}</span></label>`).join("")}</fieldset>` : ""}`;
}
function packContents(pack, invitationId, files) {
  const missing = pack.sections.filter((section) => section.availability === "missing");
  return `<p class="pack-role"><strong>${e(pack.company)}</strong> \xB7 ${e(pack.role)} \xB7 #${e(pack.code)}</p>
    <p>Download one PDF, attach it to your AI chat, and paste the interview prompt.</p>
    <label>Interview prompt<textarea readonly rows="3" data-pack-prompt>${e(pack.prompt)}</textarea></label>
    ${missing.length ? `<p class="notice"><strong>Missing from this record</strong><br>${e(missing.map((section) => section.title).join(", "))}</p>` : ""}
    <div class="pack-controls">
      ${files.some((f) => f.format === "docx") ? "<small>Word files are included as document text. Download the original for images and formatting.</small>" : ""}
      ${documentChoices(files)}
      ${invitationId ? '<label class="check"><input type="checkbox" name="includeInvitation"><span>Include full invitation message<small>May include contact details or meeting links.</small></span></label>' : ""}
    </div>
    <details class="pack-sources"><summary>Review saved evidence</summary>
      <div data-pack-sources>${sourcesMarkup(pack.sections)}</div>
    </details>
    <div class="actions">${button("Download PDF", "pack-download", "primary", "", "download")}${button("Copy prompt", "pack-copy")}</div>
    <p class="pack-status" role="status" aria-live="polite"></p>`;
}
async function openInterviewPack(openModal2, modal2, applicationId, invitationId = "") {
  const path = "applications/" + encodeURIComponent(applicationId) + "/interview-pack";
  openModal2(
    "Interview prep pack",
    '<section class="export-pack"><p role="status">Loading your submission record\u2026</p></section>'
  );
  const panel = modal2.querySelector(".export-pack");
  const visible = () => panel.isConnected && modal2.open;
  const load = (full = false) => api(path, {
    params: { invitationId, includeInvitation: full ? "1" : "" }
  });
  let pack;
  try {
    pack = await load();
  } catch (error) {
    if (!visible()) return;
    const message = error instanceof HttpError ? error.message : "Could not load your submission record.";
    panel.innerHTML = '<p role="alert">' + e(message) + '</p><div class="actions">' + interviewPackButton(applicationId, invitationId) + "</div>";
    panel.querySelector("button").textContent = "Try again";
    return;
  }
  if (!visible()) return;
  const files = packDocuments(pack);
  panel.innerHTML = packContents(pack, invitationId, files);
  const status = panel.querySelector(".pack-status");
  const controls = Array.from(panel.querySelectorAll("input, button"));
  const fileChoices = Array.from(panel.querySelectorAll("[data-pack-file]"));
  const includeInvitation = panel.querySelector('[name="includeInvitation"]');
  const prompt = panel.querySelector("[data-pack-prompt]");
  const download = panel.querySelector('[data-act="pack-download"]');
  const copy = panel.querySelector('[data-act="pack-copy"]');
  function busy(value) {
    for (const control of controls) control.disabled = value;
    panel.setAttribute("aria-busy", String(value));
  }
  function setStatus(message, isError = false) {
    status.classList.toggle("inline-error", isError);
    status.textContent = message;
  }
  includeInvitation?.addEventListener("change", async () => {
    busy(true);
    setStatus("Updating invitation details\u2026");
    try {
      const updated = await load(includeInvitation.checked);
      if (!visible()) return;
      pack.sections = updated.sections;
      const sourceList = panel.querySelector("[data-pack-sources]");
      sourceList.innerHTML = sourcesMarkup(pack.sections);
      prompt.value = pack.prompt;
      setStatus(includeInvitation.checked ? "Full invitation included." : "Invitation summary included.");
    } catch (error) {
      if (!visible()) return;
      includeInvitation.checked = !includeInvitation.checked;
      setStatus(error instanceof HttpError ? error.message : "Could not update invitation details. Try again.", true);
    } finally {
      busy(false);
    }
  });
  copy.addEventListener("click", async (event) => {
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(pack.prompt);
      if (visible()) setStatus("Prompt copied. Attach the downloaded PDF in your AI chat.");
    } catch {
      if (!visible()) return;
      prompt.focus();
      prompt.select();
      setStatus("Prompt selected. Use your device\u2019s Copy command.");
    }
  });
  download.addEventListener("click", async (event) => {
    event.stopPropagation();
    busy(true);
    setStatus("Preparing your PDF\u2026");
    try {
      const { renderInterviewPack } = await import("./pack-pdf.js");
      if (!visible()) return;
      const selected = new Set(fileChoices.filter((choice) => choice.checked).map((choice) => choice.value));
      async function* selectedPages() {
        for (const file of files) {
          if (!visible()) return;
          if (!selected.has(file.id)) continue;
          setStatus("Adding " + file.filename + "\u2026");
          try {
            const blob = await resumePdf(file.id);
            yield { ...file, bytes: new Uint8Array(await blob.arrayBuffer()) };
          } catch (error) {
            const failure = new Error("Could not read " + file.filename + ". " + (error instanceof HttpError ? error.message : "Try again or leave this file out."));
            failure.fileId = file.id;
            throw failure;
          }
        }
      }
      const bytes = await renderInterviewPack(pack, selectedPages());
      if (!visible()) return;
      saveDownload(new Blob([bytes], { type: "application/pdf" }), pack.filename);
      setStatus("Download started. You can now attach the PDF to your AI chat.");
    } catch (error) {
      if (!visible()) return;
      setStatus(error instanceof Error && error.message ? error.message : "Could not build the PDF. Try again.", true);
      const failedFile = files.find((file) => file.id === error?.fileId);
      if (failedFile) {
        status.append(" ");
        const skip = document.createElement("button");
        skip.type = "button";
        skip.className = "text-link";
        skip.textContent = "Retry without this file";
        skip.addEventListener("click", () => {
          fileChoices.find((choice) => choice.value === failedFile.id).checked = false;
          download.click();
        });
        status.append(skip, " ");
        const separate = document.createElement("button");
        separate.type = "button";
        separate.className = "text-link";
        separate.textContent = "Download original separately";
        separate.addEventListener("click", async () => {
          separate.disabled = true;
          try {
            const file = await resumePdf(failedFile.id);
            if (visible()) saveDownload(file, failedFile.filename);
          } catch (problem) {
            if (visible()) setStatus(problem instanceof HttpError ? problem.message : "Could not download the original file.", true);
          } finally {
            separate.disabled = false;
          }
        });
        status.append(separate);
      }
    } finally {
      busy(false);
    }
  });
}

// src/interview.js
function eventEditButton(ev, appId) {
  return button(
    ev.status === "cancelled" ? "Schedule again" : ev.status === "completed" ? "Edit details" : "Edit / reschedule",
    "reschedule",
    "quiet",
    idAttr(ev.id) + ' data-app="' + e(appId) + '"'
  );
}
function inboxInvitationActions(invite) {
  if (!invite.application_id)
    return button("Match application", "match", "primary", idAttr(invite.id));
  const schedule = !invite.event_id && invite.application_stage !== "result" ? button("Schedule interview", "schedule-invite", "", idAttr(invite.id)) : "";
  return interviewPackButton(invite.application_id, invite.id) + (invite.event_status === "cancelled" && invite.application_stage !== "result" ? eventEditButton({ id: invite.event_id, status: "cancelled" }, invite.application_id) : schedule) + link("Open #" + invite.code, "application/" + invite.application_id);
}
function pendingRoleInvitations(app) {
  const pending2 = (app.invitations || []).filter((invite) => !invite.event_id);
  return pending2.map(
    (invite) => '<div class="line"><div><b>' + e(invite.subject) + "</b><small>" + e(invite.sender) + ' \xB7 Time pending</small><details><summary>Read invitation</summary><p class="source-text">' + e(invite.body) + "</p></details></div>" + (app.stage === "result" ? "" : button(
      "Schedule interview",
      "schedule-invite",
      "",
      idAttr(invite.id) + ' data-app="' + e(app.id) + '"'
    )) + "</div>"
  ).join("");
}
function eventPolicyField(app) {
  const events = (app.events || []).filter(
    (ev) => ev.status === "scheduled" && ev.ends > Date.now()
  );
  if (!events.length || app.stage === "result") return "";
  return '<label>Upcoming events<select name="eventPolicy"><option value="">Choose what happens to ' + events.length + " upcoming event" + (events.length === 1 ? "" : "s") + '</option><option value="cancel">Cancel upcoming events</option><option value="keep">Keep upcoming events</option><option value="custom">Choose for each event</option></select></label><div class="stack" id="event-policy-details" hidden>' + events.map(
    (ev) => '<label class="check"><input type="checkbox" name="keepEventIds" value="' + e(ev.id) + '" checked> Keep ' + e(ev.title) + " \xB7 " + e(formatDay(ev.starts)) + " \xB7 " + e(formatTime(ev.starts)) + "</label>"
  ).join("") + "</div>";
}
function eventForm(app, kind, invite = null, event = null) {
  const editing = !!event, interview = kind === "interview";
  const next = (app.events || []).find(
    (ev) => ev.kind === "interview" && ev.status === "scheduled" && ev.starts > Date.now()
  );
  let start = event?.starts;
  if (!editing && !interview) {
    const earliest = Date.now() + 6e4;
    start = next ? Math.min(Date.now() + 864e5, next.starts - 31 * 6e4) : Date.now() + 864e5;
    if (start < earliest) start = next.ends;
  }
  const context = '<p class="context">' + e(app.company) + " \xB7 " + e(app.role) + " \xB7 #" + e(app.code) + "</p>";
  const source = invite ? '<section class="notice"><b>Original invitation \xB7 ' + e(invite.sender) + "</b><p>" + e(invite.subject) + '</p><p class="source-text">' + e(invite.body) + "</p></section>" : "";
  const title = "<label>" + (interview ? "Interview round" : "Session title") + '<input name="title" required maxlength="160" value="' + e(
    (event?.title || invite?.subject || (interview ? "" : "Interview preparation")).slice(
      0,
      160
    )
  ) + '"></label>';
  const limits = '<div class="form-pair"><label>Start time<input type="datetime-local" name="starts" required value="' + (start ? dateTimeLocal(start) : "") + '"></label><label>Minutes<input type="number" name="minutes" min="5" max="480" step="1" required value="' + (editing ? (event.ends - event.starts) / 6e4 : 30) + '"></label></div><p class="muted">' + e(Intl.DateTimeFormat().resolvedOptions().timeZone) + "</p>";
  const extra = (interview ? '<label>Contact<input name="contact" maxlength="160" value="' + e((event?.contact ?? invite?.sender ?? "").slice(0, 160)) + '"></label><label class="check"><input type="checkbox" name="finalRound"' + (event?.final_round ? " checked" : "") + "> Final interview round</label>" : "") + '<label>Notes <span class="muted">Optional</span><textarea name="note" maxlength="5000" rows="3">' + e(event?.note || "") + "</textarea></label>";
  const later = invite && !editing && !invite.application_id ? button("Link now, schedule later", "link-invite-only") : "";
  const save = editing ? "Save changes" : !interview ? "Save prep session" : later ? "Link invitation & save round" : "Save interview";
  const before = !interview && next ? '<p class="muted">Next scheduled interview \xB7 ' + e(formatDay(next.starts)) + " \xB7 " + e(formatTime(next.starts)) + ". You can also schedule prep for a later round.</p>" : "";
  return '<form class="form" data-form="event">' + context + source + title + before + (interview && !editing ? "<small>Past interviews are saved as completed once their end time has passed.</small>" : "") + limits + extra + '<div class="actions">' + submit(save) + later + "</div></form>";
}

// src/workspace.js
function shell(content, view, session2) {
  const nav = [
    ["applications", "Applications", "workspace"],
    ["recall", "Quick Recall", "recall"],
    ["resumes", "R\xE9sum\xE9 library", "resumes"],
    ["inbox", "Interview inbox", "inbox"],
    ["calendar", "Prep calendar", "calendar"]
  ];
  const active2 = ["record", "brief"].includes(view) ? "recall" : nav.some((n) => n[0] === view) ? view : "applications";
  const profile = session2.profile, initials = profile.name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const accountAction = (mobile = false) => {
    const style = mobile ? "mobile-account quiet" : "quiet";
    const switchAccount = `<a href="#account" class="${style}">Switch account</a>`;
    const leave = session2.guest ? `<button type="button" class="guest-exit ${style}" data-act="guest-leave">Exit guest</button>` : ["google", "password"].includes(session2.accountProvider) ? `<button type="button" class="${style}" data-act="account-logout">Sign out</button>` : `<a href="${e(session2.signOut)}" target="_top" class="${style}">Sign out</a>`;
    return switchAccount + leave;
  };
  return `<div class="layout"><aside class="rail"><a class="brand" href="#applications">ApplySpace</a><nav aria-label="Main navigation"><span class="eyebrow">My workspace</span>${nav.map(([route2, label, g]) => `<a href="#${route2}" class="nav-item ${route2 === active2 ? "active" : ""}" ${route2 === active2 ? 'aria-current="page"' : ""}>${icon(g)}${label}</a>`).join("")}</nav><div class="rail-bottom"><div class="avatar">${e(initials)}</div><div class="profile-name">${e(profile.name)}</div>${accountAction()}<div class="project-links"><a href="https://www.figma.com/design/voc9ZipphFTPIiZNM5AyG3/Team8_IDSN523_Final-Project?node-id=119-3208" target="_blank" rel="noreferrer">Design</a><a href="https://github.com/eileenyhz/applyspace" target="_blank" rel="noreferrer">GitHub</a></div></div></aside>
    <main id="main" tabindex="-1"><div class="top"><span class="eyebrow ${session2.guest ? "guest-badge" : ""}">${session2.guest ? "Guest workspace" : "Personal workspace"}</span><div>${accountAction(true)}<span class="today">${e((/* @__PURE__ */ new Date()).toLocaleDateString(void 0, { weekday: "short", month: "short", day: "numeric" }))}</span><a class="top-inbox" href="#inbox" aria-label="Interview inbox">${icon("inbox")}<span>Inbox</span></a></div></div>${content}</main></div>`;
}
function accountPage(session2, registering) {
  const mode = registering ? "register" : "login";
  const title = registering ? "Create your account" : "Sign in to ApplySpace";
  const currentWorkspace = session2.signedIn ? `<a class="account-back" href="#applications" title="${session2.guest ? "Guest workspace" : e(session2.profile.name) + "\u2019s workspace"}">${icon("back")}Return to Applications</a>` : "";
  const platformLink = session2.signIn && !session2.signedIn ? `<a class="quiet" href="${e(session2.signIn)}" target="_top">${session2.local ? "Open local account" : "Sign in with ChatGPT"}</a>` : "";
  return `<main class="welcome" id="main" tabindex="-1">
    <header class="welcome-header"><span class="welcome-mark" aria-hidden="true">${icon("workspace")}</span><span class="brand">ApplySpace</span>${currentWorkspace}</header>
    <div class="welcome-layout"><section class="welcome-intro" aria-labelledby="welcome-title">
      <h1 id="welcome-title" tabindex="-1">${title}</h1>
      <p>${session2.guest ? "Your guest files stay in a separate, temporary workspace." : registering ? "Keep your postings, submitted r\xE9sum\xE9s and interview notes together." : "Open your applications and pick up where you left off."}</p>
      <div class="welcome-actions">
        <form class="form account-form" data-form="account-${mode}" method="post" action="/api/auth/${mode}">
          <div><label for="account-username">Username</label><input id="account-username" name="username" autocomplete="username" autocapitalize="none" spellcheck="false" required maxlength="40" ${registering ? 'minlength="3" pattern="[A-Za-z0-9_.\\-]{3,40}" aria-describedby="username-hint"' : ""}>
          ${registering ? '<small id="username-hint">3\u201340 letters, numbers, dots, dashes or underscores.</small>' : ""}</div>
          <div><label for="account-password">Password</label><input id="account-password" name="password" type="password" autocomplete="${registering ? "new-password" : "current-password"}" required maxlength="256" ${registering ? 'minlength="15" aria-describedby="password-hint"' : ""}>
          ${registering ? '<small id="password-hint">Use at least 15 characters. A few words work well.</small>' : ""}</div>
          ${submit(registering ? "Create account" : "Sign in")}
        </form>
        <p class="account-alternate">${registering ? 'Already have an account? <a href="#account">Sign in</a>' : 'New to ApplySpace? <a href="#account/register">Create an account</a>'}</p>
        ${session2.googleAvailable ? '<div class="google-entry" data-google-entry><div data-google-button></div><p role="status">Loading Google sign-in\u2026</p></div>' : ""}
        ${platformLink || !session2.signedIn && session2.guestAvailable ? `<div class="account-options">${platformLink}${!session2.signedIn && session2.guestAvailable ? '<button class="quiet" type="button" data-act="guest-enter">Continue as guest</button>' : ""}</div>` : ""}
        ${!session2.signedIn && session2.guestAvailable ? "<small>Guest access lasts up to 7 days on this browser.</small>" : ""}
      </div>
    </section>
    <div class="welcome-art" aria-hidden="true"><div class="welcome-art-canvas">
      <div class="welcome-paper-back"></div>
      <article class="welcome-file"><div class="welcome-file-head"><span class="eyebrow">Example application file</span>${icon("workspace")}</div>
        <h2>Product Manager</h2><p>Northline Studio</p>
        <div class="welcome-file-row"><span class="welcome-icon">${icon("resumes")}</span><div><small>Submitted r\xE9sum\xE9</small><b>Product \xB7 Version 4</b></div></div>
        <div class="welcome-file-row"><span class="welcome-icon">${icon("calendar")}</span><div><small>Next interview</small><b>Portfolio conversation</b></div></div>
      </article><div class="welcome-slip">${icon("lock")}<span>As submitted</span></div>
    </div></div></div>
  </main>`;
}
function pager(result) {
  if (!result.total) return "";
  return `<div class="pager"><span>${(result.page - 1) * result.limit + 1}\u2013${Math.min(result.page * result.limit, result.total)} of ${result.total}</span><div>${button("Previous", "page", "", 'id="list-prev" data-page="' + (result.page - 1) + '" ' + (result.page === 1 ? "disabled" : ""))}<span>${result.page} / ${result.pages}</span>${button("Next", "page", "", 'id="list-next" data-page="' + (result.page + 1) + '" ' + (result.page === result.pages ? "disabled" : ""))}</div></div>`;
}
function stageControl(app) {
  if (!app.submitted) return badge(app);
  const label = outcomes[app.outcome] || stages[app.stage];
  return `<button type="button" class="stage-edit" id="edit-stage-${e(app.id)}" data-act="change-stage" ${idAttr(app.id)} aria-haspopup="dialog" aria-label="${e(label)}: update hiring stage for ${e(app.company)}, ${e(app.role)} (#${e(app.code)})">${badge(app)}</button>`;
}
function applications(result, filter, recall = false) {
  const total = Object.values(result.counts).reduce((x, n) => x + n, 0);
  const title = recall ? "Quick Recall" : "Applications";
  const filtered = Boolean(filter.q || filter.stage !== "all" || filter.due);
  const actions = link(intakeLabels.save, "capture", "primary", "plus") + link(intakeLabels.log, "log-applied");
  if (!recall && !filtered && !result.items.length) {
    return heading(title) + empty(
      "Start your application list",
      "Keep each posting together with its r\xE9sum\xE9 and notes.",
      actions
    );
  }
  const html = heading(
    title,
    recall ? "Find the original file while the recruiter is on the line." : filtered ? `${result.total} matching application${result.total === 1 ? "" : "s"}` : `${total} application${total === 1 ? "" : "s"} in your workspace`,
    recall ? "" : actions
  );
  let controls = recall ? "" : `<div class="stage-tabs" aria-label="Hiring stages">${Object.entries({
    all: "All applications",
    ...stages
  }).map(
    ([s, l]) => `<button id="stage-${s}" class="tab ${filter.stage === s ? "selected" : ""}" data-act="filter-stage" data-stage="${s}" aria-pressed="${filter.stage === s}">${e(l)} <small>${s === "all" ? total : result.counts[s] || 0}</small></button>`
  ).join("")}</div>`;
  controls += `<div class="toolbar"><label class="search">${icon("recall")}<input id="workspace-search" maxlength="180" type="search" aria-label="Search company, role or ID" value="${e(filter.q)}" placeholder="Search company, role or application ID"></label>${recall ? "" : `<label class="check"><input id="due" type="checkbox" ${filter.due ? "checked" : ""}>Next 4 days</label>`}<select id="sort" aria-label="Sort applications">${options({ updated: "Recently updated", company: "Company A\u2013Z", applied: "Date submitted", next: "Next scheduled" }, filter.sort)}</select></div>`;
  if (!result.items.length) {
    return html + controls + empty(
      filtered ? "No matching applications" : "No submitted records yet",
      filtered ? "Try another company, role or stage." : "Confirm a submission to make its original files available here.",
      filtered ? button("Clear filters", "clear") : link("Open Applications", "applications", "primary"),
      recall ? "recall" : "workspace"
    );
  }
  const body = recall ? `<div class="results">${result.items.map((a) => `<a class="result" href="#${a.version ? "record" : "application"}/${e(a.id)}"><span class="company-mark">${e(a.company[0])}</span><div><strong>${e(a.role)}</strong><p>${e(a.company)} \xB7 #${e(a.code)}</p></div><div class="result-end"><b>${e(a.version || "R\xE9sum\xE9 pending")}</b><p>Submitted ${formatDay(a.submitted)}</p></div></a>`).join("")}</div>` : `<div class="table-wrap application-table"><table role="table" aria-label="Applications"><thead><tr><th>Role / company</th><th>Stage</th><th>Submitted r\xE9sum\xE9</th><th>Next action</th><th>Updated</th></tr></thead><tbody>${result.items.map((a) => `<tr data-route="application/${e(a.id)}"><td><a class="company-cell" href="#application/${e(a.id)}"><span class="company-mark">${e(a.company[0])}</span><div><strong>${e(a.role)}</strong><small>${e(a.company)}</small></div></a></td><td>${stageControl(a)}</td><td class="file-cell">${e(a.version || (a.submitted ? "R\xE9sum\xE9 pending" : "\u2014"))}<small>#${e(a.code)}</small></td><td class="next-action"><span class="mobile-next-label" aria-hidden="true">Next</span>${e(a.next_title || { draft: "Prepare materials", submitted: "Await response", screening: "Await screening update", interviewing: "Await next round", decision: "Await decision", result: "View outcome" }[a.stage])}${a.next_starts ? "<small>" + formatDay(a.next_starts) + " \xB7 " + formatTime(a.next_starts) + "</small>" : ""}</td><td>${formatDay(a.updated)}</td></tr>`).join("")}</tbody></table></div>`;
  return html + controls + body + pager(result);
}
function library(versions2, data, query, kind = "resume") {
  return heading(
    "R\xE9sum\xE9 library",
    `${data.total} ${kind === "support" ? "supporting document" : kind === "all" ? "file" : "r\xE9sum\xE9 version"}${data.total === 1 ? "" : "s"}`,
    kind !== "support" && (data.total || query) ? button(addToResumeLibraryLabel, "upload", "primary") : ""
  ) + `<label class="library-kind">File type <select id="library-kind">${options({ resume: "R\xE9sum\xE9s", support: "Supporting documents", all: "All files" }, kind)}</select></label>` + versionTools(data, query) + (versions2.length ? `<div class="version-grid">${versions2.map((v) => `<section class="panel version"><div class="version-top"><span class="eyebrow">${v.kind === "support" ? "Supporting document" : v.filename ? v.format === "docx" ? "DOCX version" : "PDF version" : "Text version"}</span>${icon("resumes")}</div>${paper(v.label, v.content, v.filename)}<div class="version-foot"><small>Saved ${formatDay(v.created)}</small><div class="actions">${button("View version", "resume", "", idAttr(v.id))}${button("Delete", "delete-resume", "quiet", idAttr(v.id))}</div></div></section>`).join("")}</div>` : empty(
    query ? "No matching files" : kind === "support" ? "No supporting documents" : "Add your first r\xE9sum\xE9 version",
    query ? "Try another name." : kind === "support" ? "Attach a supporting document to a role to find it here." : "Upload a PDF or DOCX, or save the r\xE9sum\xE9 text. Give each version a name you\u2019ll recognize.",
    query || kind === "support" ? "" : button(addToResumeLibraryLabel, "upload", "primary"),
    "resumes"
  ));
}
function inbox(items) {
  return heading(
    "Interview inbox",
    "Save an invitation and match it to the right submitted file.",
    items.length ? button("Add invitation", "invite", "primary") : ""
  ) + (items.length ? `<div class="stack">${items.map((i) => `<section class="panel invitation"><div><span class="badge ${i.application_id ? "submitted" : "decision"}">${!i.application_id ? "Needs a match" : !i.event_id ? "Linked \xB7 time pending" : i.event_status === "cancelled" ? "Linked \xB7 cancelled" : i.event_status === "completed" ? "Linked \xB7 completed" : "Linked \xB7 scheduled"}</span><h2>${e(i.subject)}</h2><p class="muted">${e(i.sender)} \xB7 ${formatDay(i.created)}</p><details><summary>Read invitation</summary><p class="source-text">${e(i.body)}</p></details></div><div class="actions">${inboxInvitationActions(i)}${button("Remove", "remove-invite", "quiet", idAttr(i.id))}</div></section>`).join("")}</div>` : empty(
    "No invitations yet",
    "Paste a recruiter\u2019s message here to link the interview to the exact role.",
    button("Add invitation", "invite", "primary"),
    "inbox"
  ));
}
function monday(ms = Date.now()) {
  const d = new Date(ms);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return +d;
}
function shiftDays(ms, n) {
  const d = new Date(ms);
  d.setDate(d.getDate() + n);
  return +d;
}
function calendar(events, week2) {
  const days = Array.from({ length: 7 }, (_, i) => shiftDays(week2, i)), active2 = events.filter((i) => i.status === "scheduled");
  const actions = `<a class="btn" href="/api/calendar.ics" download data-act="export-calendar">Export .ics</a>` + button("Schedule prep", "calendar-add", "primary");
  return heading(
    "Prep calendar",
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    actions
  ) + `<div class="calendar-nav"><h2>${formatDay(week2)} \u2013 ${new Date(days[6]).getDate()}</h2><div class="actions">${button("Previous week", "week", "", 'data-delta="-1"')}${button("Today", "week-today")}${button("Next week", "week", "", 'data-delta="1"')}</div></div><div class="calendar-grid">${days.map((day, i) => {
    const end = shiftDays(day, 1);
    return `<section class="day ${Date.now() >= day && Date.now() < end ? "today" : ""}"><span class="eyebrow">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}</span><strong>${new Date(day).getDate()}</strong>${active2.filter((ev) => ev.starts < end && ev.ends > day).map(
      (ev) => `<a class="slot ${ev.kind}" href="#${ev.kind === "prep" && ev.has_packet ? "brief" : "application"}/${e(ev.application_id)}"><small>${formatTime(ev.starts)}</small><b>${e(ev.company)}</b><small>${e(ev.title)}</small></a>`
    ).join("")}</section>`;
  }).join("")}</div>` + (active2.length ? `<div class="panel"><h2>This week</h2>${active2.map((ev) => `<div class="line"><div><b>${e(ev.title)}</b><small>${e(ev.company)} \xB7 ${formatDay(ev.starts)} \xB7 ${formatTime(ev.starts)}</small></div><div class="actions">${link("Open file", "application/" + ev.application_id)}${eventEditButton(ev, ev.application_id)}${button("Cancel event", "cancel-event", "quiet", idAttr(ev.id))}</div></div>`).join("")}</div>` : `<p class="notice">No interviews or preparation sessions scheduled this week.</p>`);
}

// shared/submission-names.js
function submissionNameChanges({ company, role, packet }) {
  const changes = [];
  if (packet?.company && packet.company !== company)
    changes.push("Company at submission: " + packet.company);
  if (packet?.role && packet.role !== role)
    changes.push("Role at submission: " + packet.role);
  return changes;
}

// src/record.js
function capture(draft, review2) {
  if (review2 && draft) {
    return back("capture", "Edit posting") + heading(
      "Review the captured role",
      "Confirm the details before saving this role."
    ) + `<div class="split"><form class="panel form" id="capture-confirm" data-form="capture-confirm"><div class="eyebrow">Application file</div><label>Company<input name="company" required maxlength="100" value="${e(draft.company)}" ${draft.companyInferred ? 'aria-describedby="company-hint"' : ""}></label>${draft.companyInferred ? '<small id="company-hint">Company name comes from the job board. Check the spelling against the posting.</small>' : ""}<label>Role<input name="role" required maxlength="150" value="${e(draft.role)}"></label><label>Location<input name="location" maxlength="180" value="${e(draft.location)}"></label><label>Work arrangement<select name="workMode">${options(Object.fromEntries(modes.map((m) => [m, m])), draft.workMode)}</select></label><p class="notice check-note">Choose \u201CUnspecified\u201D if the posting leaves the work arrangement open.</p><div data-intake-matches></div>${submit("Save opportunity")}</form><section class="panel original"><span class="eyebrow">${draft.originalPosting ? "Imported posting" : "Saved posting"}</span><h2>Job description</h2><p class="file-name">${safeURL(draft.source) ? '<a class="source-link" target="_blank" rel="noreferrer" href="' + e(safeURL(draft.source)) + '">Open original source</a>' : e(draft.source || "Pasted posting")}</p><label class="field-label">Posting text<textarea name="posting" form="capture-confirm" required maxlength="24000" rows="14">${e(draft.posting)}</textarea></label>${draft.originalPosting ? '<details><summary>Original imported posting</summary><p class="source-text">' + e(draft.originalPosting) + "</p></details>" : ""}</section></div>`;
  }
  const v = draft || {};
  return back("applications", "Applications") + heading(
    intakeLabels.save,
    "Save the posting as it reads today.",
    link(intakeLabels.log, "log-applied")
  ) + `<div class="split"><div class="stack"><form class="panel form import-panel" data-form="import-job"><label>Job posting URL<input name="url" type="text" inputmode="url" autocomplete="url" spellcheck="false" required maxlength="1200" placeholder="https://\u2026" value="${e(v.importUrl ?? safeURL(v.source))}"></label><div class="actions">${submit("Import from link")}<span role="status" class="muted"></span></div></form><form class="panel form" data-form="capture"><h2>Enter manually</h2><label>Job posting<textarea name="posting" rows="8" required maxlength="24000" placeholder="Paste the job description">${e(v.posting)}</textarea></label><label>Source link or name<input name="source" ${v.originalPosting ? "readonly" : ""} maxlength="1200" value="${e(v.source)}" placeholder="Company careers page"></label><div class="form-pair"><label>Company<input name="company" maxlength="100" value="${e(v.company)}"></label><label>Role<input name="role" maxlength="150" value="${e(v.role)}"></label></div><div class="actions">${submit("Review details")}${button("Clear draft", "discard-intake", "quiet")}</div></form></div><aside class="panel soft"><span class="eyebrow">Application folder</span><div class="folder-art" aria-hidden="true"><span></span><i></i></div><h2>What you\u2019ll keep</h2><ul class="clean-list"><li>${icon("source")}The original posting</li><li>${icon("resumes")}The r\xE9sum\xE9 you send</li><li>${icon("flag")}Your reason for choosing it</li></ul></aside></div>`;
}
function extractCapture(data) {
  const lines = data.posting.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  const labeled = (re) => lines.find((s) => re.test(s))?.replace(re, "").trim() || "";
  return {
    ...data,
    requestId: data.requestId || crypto.randomUUID(),
    company: data.company || labeled(/^company\s*:\s*/i),
    role: data.role || labeled(/^(?:role|job title|title|position)\s*:\s*/i),
    location: data.location || labeled(/^location\s*:\s*/i),
    workMode: modes.includes(data.workMode) ? data.workMode : "Unspecified"
  };
}
var fileHeader = (a, title, step) => back("application/" + a.id, "Application file") + heading(title, a.company + " \xB7 " + a.role + " \xB7 #" + a.code) + packetStep(a, step);
var fileDownload = (v) => v?.filename ? `<a class="btn" href="/api/resumes/${encodeURIComponent(v.id)}/file" download>Download ${v.format === "docx" ? "DOCX" : "PDF"}</a>` : "";
function eventList(a) {
  const pending2 = pendingRoleInvitations(a);
  return pending2 + (a.events.length ? a.events.map(
    (ev) => `<div class="event-line"><span class="event-glyph ${ev.kind}">${icon(ev.kind === "prep" ? "calendar" : "inbox")}</span><div><b>${e(ev.title)}</b><small>${formatDay(ev.starts)} \xB7 ${formatTime(ev.starts)} \xB7 ${e(ev.status)}</small>${ev.contact ? "<small>" + e(ev.contact) + "</small>" : ""}${ev.note ? '<details><summary>Notes</summary><p class="source-text">' + e(ev.note) + "</p></details>" : ""}</div>${eventActions(ev, a)}</div>`
  ).join("") : pending2 ? "" : '<p class="muted">No rounds or prep sessions scheduled.</p>');
}
function eventActions(ev, app) {
  const actions = [];
  if (ev.status !== "cancelled" || app.stage !== "result") actions.push(eventEditButton(ev, app.id));
  if (ev.status === "scheduled") {
    if (ev.ends <= Date.now()) actions.push(button("Complete", "complete-event", "quiet", idAttr(ev.id)));
    actions.push(button("Cancel", "cancel-event", "quiet", idAttr(ev.id)));
  } else if (ev.status === "completed" && app.stage !== "result") {
    actions.push(button("Undo completion", "undo-event", "quiet", idAttr(ev.id)));
  }
  actions.push(button("Delete", "delete-event", "quiet danger", idAttr(ev.id)));
  return '<div class="actions">' + actions.join("") + "</div>";
}
function roleFileRow(a, file) {
  const download = "/api/resumes/" + encodeURIComponent(file.id) + "/file";
  const current = file.id === a.packet?.resume?.id ? "Submitted r\xE9sum\xE9" : file.id === a.draft_resume ? "Selected r\xE9sum\xE9" : "";
  const canSelect = file.kind !== "support" && !a.packet && a.draft_resume !== file.id;
  return `<li><div class="role-document">${icon("resumes")}<div><a href="${download}" download>${e(file.label || file.filename)}</a><small>${e(file.filename)} \xB7 ${current ? current + " \xB7 " : ""}${formatDay(file.created)} \xB7 ${Math.max(1, Math.round(file.bytes / 1024))} KB</small></div></div>
    <div class="actions">${button("Preview", "resume", "quiet", idAttr(file.id))}${canSelect ? button("Use in draft", "choose-resume", "quiet", idAttr(file.id)) : ""}${button("Remove", "unlink-file", "quiet", idAttr(file.id))}</div></li>`;
}
function roleFilePanel(a, kind) {
  const support = kind === "support";
  const title = support ? "Supporting documents" : "R\xE9sum\xE9";
  const picker2 = support ? "Choose supporting files" : "Choose r\xE9sum\xE9 file";
  const files = (a.files || []).filter((file) => (file.kind || "resume") === kind);
  const selection = !support && !a.packet && !a.draft_resume ? '<label class="check"><input type="checkbox" name="select-draft-file" checked> Use this r\xE9sum\xE9 in my draft</label>' : "";
  const hint = !support && a.packet ? '<p class="muted">Uploading a new version keeps the submitted r\xE9sum\xE9 on file.</p>' : "";
  return `<section class="panel role-file-group" data-file-kind="${kind}" aria-labelledby="role-files-${kind}">
    <h2 id="role-files-${kind}">${title}</h2>${hint}
    <label class="pdf-drop">${icon("upload")}<span><strong>${support ? "Attach supporting files to this role" : "Attach a r\xE9sum\xE9 to this role"}</strong><small>${support ? "PDF or DOCX \xB7 8 MB each" : "PDF or DOCX \xB7 Up to 8 MB"}</small></span>
    <span class="btn">${picker2}</span><input id="role-upload-${kind}" class="drop-input" type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" ${support ? "multiple " : ""}aria-label="${picker2}" data-role-file="${kind}"></label>
    ${selection}<p role="status" aria-live="polite" class="file-progress"></p>
    ${files.length ? '<ul class="role-file-list">' + files.map((file) => roleFileRow(a, file)).join("") + "</ul>" : ""}
    </section>`;
}
function roleFiles(a) {
  return `<div class="stack role-files" data-files-for="${e(a.id)}">${roleFilePanel(a, "resume")}${roleFilePanel(a, "support")}</div>`;
}
function overview(a) {
  const packAction = a.submitted || a.packet ? interviewPackButton(a.id, "", false) : "";
  const recordAction = a.packet ? link("Quick Recall", "record/" + a.id, "primary", "recall") : link(
    a.submitted ? confirmResumeSentLabel : "Choose materials",
    "materials/" + a.id,
    "primary",
    "resumes"
  );
  return back("applications", "Applications") + heading(a.role, a.company + " \xB7 #" + a.code, recordAction + packAction) + `<div class="split"><div class="stack"><section class="panel"><div class="panel-title"><h2>Application file</h2>${badge(a)}</div><dl class="facts"><div><dt>Captured</dt><dd>${formatDay(a.created)}</dd></div><div><dt>Work arrangement</dt><dd>${e(a.work_mode)}</dd></div>${a.location ? "<div><dt>Location</dt><dd>" + e(a.location) + "</dd></div>" : ""}${a.submitted ? "<div><dt>Submitted</dt><dd>" + formatDay(a.submitted) + "</dd></div>" : ""}</dl><div class="actions">${a.posting ? a.packet && !a.packet.posting ? button("View added posting", "read-supplemental") : button("View posting", "current-posting") : button("Add saved posting", "supplement-posting")}${a.packet ? link("Edit working draft", "materials/" + a.id) : ""}</div></section>
 ${roleFiles(a)}<section class="panel"><div class="panel-title"><h2>Interview rounds & prep</h2>${a.submitted && a.stage !== "result" ? button("Add round", "add-interview") + (!a.packet ? button("Schedule prep", "add-prep") : "") : ""}</div>${eventList(a)}</section></div>
 <aside class="stack"><section class="panel ${a.packet ? "archive" : "draft"}"><span class="eyebrow">${a.packet ? "Confirmed submission" : a.submitted ? "Submission logged \xB7 r\xE9sum\xE9 pending" : "Working draft"}</span><h2>${e(a.packet?.resume.label || (a.submitted ? "Submitted r\xE9sum\xE9 unconfirmed" : "Application materials"))}</h2><p>${e(a.packet?.note || a.draft_note || "No application note saved.")}</p><div class="actions">${link(a.packet ? "Open submission" : "Choose r\xE9sum\xE9", (a.packet ? "record/" : "materials/") + a.id)}</div></section>
 <div class="panel"><h2>Manage application</h2><div class="actions">${button("Edit application details", "edit-application")}${a.submitted ? button("Update stage", "change-stage") : ""}${button("Delete file", "delete-app", "quiet danger")}</div></div></aside></div>`;
}
function materials(a, versions2, data = null, query = "") {
  const selected = versions2.find((v) => v.id === a.draft_resume);
  let selectionHint = "Select a version or drop it here.";
  if (selected) {
    selectionHint = a.packet ? "Selected for this working draft. The submitted copy is on file." : "Selected for this application.";
  }
  return fileHeader(
    a,
    a.submitted && !a.packet ? "Which r\xE9sum\xE9 did you send?" : "Application materials",
    1
  ) + versionTools(data, query) + `<div class="split"><section><div class="section-head"><h2>R\xE9sum\xE9 library</h2>${button(addToResumeLibraryLabel, "upload")}</div>${versions2.length ? `<div class="version-grid compact">${versions2.map((v) => `<article class="version panel ${selected?.id === v.id ? "chosen" : ""}" draggable="true" data-drag-version="${e(v.id)}"><div class="version-top"><span class="eyebrow">${v.filename ? v.format === "docx" ? "DOCX" : "PDF" : "Text"} version</span>${icon("resumes")}</div><h3>${e(v.label)}</h3><p class="excerpt">${e(v.content || v.filename)}</p><div class="actions">${button("Preview", "resume", "", idAttr(v.id))}${button(selected?.id === v.id ? "Selected" : "Use version", "choose-resume", selected?.id === v.id ? "soft" : "", idAttr(v.id))}</div></article>`).join("")}</div>` : empty(query ? "No matching versions" : "Choose a r\xE9sum\xE9 to send", query ? "Try another version name." : "Add a PDF, DOCX or text version to your library.", "", "resumes")}</section><div class="stack"><aside class="panel draft" id="drop-resume"><span class="eyebrow">Application folder \xB7 #${e(a.code)}</span><h2>${e(selected?.label || "Choose a version")}</h2><p class="muted">${selectionHint}</p><div class="actions">${data?.total > 1 || query || versions2.length > 1 ? link("Compare versions", "compare/" + a.id) : ""}${selected ? link("Continue to your angle", "angle/" + a.id, "primary") : ""}</div></aside>${roleFiles(a)}</div></div>`;
}
function angle(a, versions2) {
  const v = versions2.find((x) => x.id === a.draft_resume);
  if (!v) return materials(a, versions2);
  return fileHeader(a, "Your angle", 2) + `<div class="split"><form class="panel form" data-form="angle" data-angle-id="${e(a.id)}"><label>Why this version for this role? <span class="muted">Optional</span><textarea name="note" maxlength="3500" rows="6" placeholder="Write a sentence you\u2019ll want to remember when they call.">${e(a.draft_note)}</textarea></label>${submit("Save & review")}</form><aside class="panel draft"><span class="eyebrow">In your folder</span><h2>${e(v.label)}</h2>${button("Preview version", "resume", "", idAttr(v.id))}</aside></div>`;
}
function review(a, versions2) {
  const v = versions2.find((x) => x.id === a.draft_resume);
  if (!v) return materials(a, versions2);
  const url = safeURL(a.source);
  return fileHeader(a, a.packet ? "Review working draft" : "Review r\xE9sum\xE9", 3) + `<div class="split"><section class="panel"><span class="eyebrow">${a.packet ? "Working r\xE9sum\xE9" : "Selected r\xE9sum\xE9"}</span>${paper(v.label, v.content, v.filename)}<div class="actions">${button("Preview r\xE9sum\xE9", "resume", "", idAttr(v.id))}${fileDownload(v)}${a.posting ? button("Saved posting", "posting") : ""}</div><hr><span class="eyebrow">Your note</span><p class="quote">${e(a.draft_note || "No note saved.")}</p></section><aside class="panel">${a.packet ? `<h2>R\xE9sum\xE9 sent</h2><p>${e(a.packet.resume.label)} was submitted on ${formatDay(a.submitted)}.</p><div class="actions">${link("View submitted r\xE9sum\xE9 record", "record/" + a.id, "primary")}</div>` : `<h2>Record what you sent</h2><p class="muted">After you apply with the employer, confirm the r\xE9sum\xE9 you sent. ApplySpace keeps this version even if you upload a newer one.</p>${url ? '<a class="source-link" target="_blank" rel="noreferrer" href="' + e(url) + '">Open original posting</a>' : ""}<form class="form" data-form="lock"><label>Date submitted<input type="date" name="applied" value="${e(a.submitted || localDay())}" ${a.submitted ? "readonly" : ""} max="${localDay()}" required></label><label class="check"><input type="checkbox" name="confirm" required> I submitted this r\xE9sum\xE9 for this role.</label>${submit(confirmResumeSentLabel)}</form>`}</aside></div>`;
}
function recallRecord(a) {
  if (!a.packet) return overview(a);
  const previousNames = submissionNameChanges(a).map((line) => `<p class="faint">${e(line)}</p>`).join("");
  const p = a.packet, next = a.stage !== "result" && a.events.find((x) => x.status === "scheduled" && x.ends >= Date.now());
  return back("recall", "Quick Recall") + `<div class="record-bar"><div>${icon("recall")} <strong>${e(a.role)}</strong><span>${e(a.company)} \xB7 #${e(a.code)}</span></div><div class="actions">${interviewPackButton(a.id)}${link("Switch role", "recall")}</div></div><div class="recall-layout"><section class="panel archive reading"><div class="archive-row"><span class="eyebrow">The role</span><div><h2>${e(a.role)}</h2><p>${e(a.company)} \xB7 #${e(a.code)} \xB7 Submitted ${formatDay(p.applied)}</p>${previousNames}</div></div><div class="archive-row"><span class="eyebrow">What you sent</span><div><span class="lock-label">${icon("lock")} As submitted</span><h2>${e(p.resume.label)}</h2><p>${e(p.resume.content.split("\n").find(Boolean)?.slice(0, 220) || p.resume.filename)}</p>${a.draft_resume !== p.resume.id ? '<p class="faint">Your working draft uses a different version.</p>' : ""}</div></div><div class="archive-row"><span class="eyebrow">Why, in your words</span><blockquote>${e(p.note || "No note saved for this application.")}</blockquote></div></section><aside class="panel soft"><span class="eyebrow">Next step</span>${badge(a)}<h2>${e(next?.title || "Application status")}</h2><p>${next ? formatDay(next.starts) + " \xB7 " + formatTime(next.starts) : e(outcomes[a.outcome] || stages[a.stage])}</p><div class="actions">${link("Interview brief", "brief/" + a.id)}</div></aside></div><section class="posting"><span class="eyebrow">${p.originalPosting ? "From your reviewed posting" : "From the saved posting"} \xB7 ${formatDay(p.captured)}</span><p>${e(p.posting.slice(0, 320) || "No job description was on file when you confirmed the r\xE9sum\xE9 you sent.")}${p.posting.length > 320 ? "\u2026" : ""}</p></section><div class="actions">${button("View submitted r\xE9sum\xE9", "submitted-resume", "primary")}${p.posting ? button("View saved posting", "posting") : a.posting ? button("View added posting", "read-supplemental") : button("Add saved posting", "supplement-posting")}${link("Application file", "application/" + a.id)}</div>${roleFiles(a)}`;
}
var sourceLabels = {
  resume: "Submitted r\xE9sum\xE9",
  posting: "Saved job posting",
  note: "Original note",
  transcript: "Verified PDF text",
  personal: "Your observation"
};
function brief(a, session2) {
  if (!a.packet) return overview(a);
  const postingLabel = a.packet.originalPosting ? "Reviewed posting" : "Saved posting";
  function card(p) {
    const sourceLabel = p.source === "posting" ? postingLabel : sourceLabels[p.source] || "Your point";
    return `<article class="point"><div class="point-meta"><span class="tag">${e(p.origin === "ai" ? "AI draft" : sourceLabel)}</span><small>${e(p.status)}</small></div><p>${e(p.text)}</p><div class="actions">${p.quote ? button("Check source", "point-source", "quiet", idAttr(p.id)) : ""}${button("Edit", "edit-point", "quiet", idAttr(p.id))}${p.status !== "added" ? button("Add to brief", "accept-point", "", idAttr(p.id)) : ""}${p.status !== "dismissed" ? button(p.status === "added" ? "Remove from brief" : "Dismiss", "dismiss-point", "quiet", idAttr(p.id)) : ""}</div></article>`;
  }
  const included = a.points.filter((p) => p.status === "added"), rest = a.points.filter((p) => p.status !== "added");
  return back("record/" + a.id, "Submitted record") + heading(
    "Interview brief",
    a.company + " \xB7 " + a.role + " \xB7 #" + a.code,
    interviewPackButton(a.id) + (a.stage !== "result" ? button("Schedule prep", "add-prep") : "")
  ) + `<div class="split"><div class="stack"><section class="panel"><div class="panel-title"><h2>My talking points</h2>${button("Add talking point", "add-point")}</div>${included.map(card).join("") || '<p class="muted">Choose a line from the posting or r\xE9sum\xE9 to build your first talking point.</p>'}</section>${session2.aiEnabled || rest.length ? `<section class="panel draft"><h2>Draft points</h2>${session2.aiEnabled ? button("Draft from submitted sources", "generate") : ""}${rest.map(card).join("")}</section>` : ""}</div><aside class="stack"><div class="panel archive"><span class="eyebrow">Note at submission</span><p class="quote">${e(a.packet.note || "No note saved.")}</p></div><div class="panel"><h2>Source materials</h2><div class="actions">${button("Submitted r\xE9sum\xE9", "submitted-resume")}${button(postingLabel, "posting")}</div></div></aside></div>`;
}

// src/documents.js
var base = (id) => "resumes/" + encodeURIComponent(id);
var fileUrl = (id) => "/api/" + base(id) + "/file";
function wordPreview(v) {
  return `<h3>Word text preview</h3>
    <div data-word-preview="pending">
      <p class="muted" role="status" data-word-status>Loading preview\u2026</p>
      <p class="source-text" data-word-text hidden></p>
      <button class="btn" type="button" data-word-retry hidden>Retry preview</button>
    </div>
    <div class="actions"><a class="btn" href="${fileUrl(v.id)}" download>Download DOCX</a><span class="muted">${e(v.filename)}</span></div>`;
}
async function loadWordPreview(panel) {
  const doc = panel.closest("[data-document]");
  const status = panel.querySelector("[data-word-status]");
  const retry = panel.querySelector("[data-word-retry]");
  panel.dataset.wordPreview = "loading";
  retry.hidden = true;
  status.textContent = "Loading preview\u2026";
  try {
    const result = await api(base(doc.dataset.document) + "/preview-text");
    if (!panel.isConnected) return;
    const text = panel.querySelector("[data-word-text]");
    text.textContent = result.content;
    text.hidden = !result.content;
    const input = doc.querySelector("[data-doc-text]");
    if (input) input.defaultValue = result.content;
    if (!result.content) {
      status.textContent = "No readable body text. Download the original to view images and layout.";
    } else if (result.truncated) {
      status.textContent = "Preview shows the first 24,000 characters. Download the original for the full document.";
    } else {
      status.textContent = "Text from the original DOCX.";
    }
    panel.dataset.wordPreview = "ready";
  } catch {
    if (!panel.isConnected) return;
    status.textContent = "Preview unavailable. Retry or download the original.";
    retry.hidden = false;
    panel.dataset.wordPreview = "failed";
  }
}
function loadWordPreviews(container) {
  for (const panel of container.querySelectorAll('[data-word-preview="pending"]'))
    void loadWordPreview(panel);
}
function documentView(v, { locked = false, transcribedLater = false, showType = true } = {}) {
  if (!v) return '<p class="notice">No r\xE9sum\xE9 recorded.</p>';
  const kind = v.kind || "resume";
  const title = e(v.label || v.filename);
  const word = v.format === "docx";
  const preview = word ? wordPreview(v) : v.filename ? `<iframe width="100%" height="380" title="PDF preview: ${title}" src="${fileUrl(v.id)}?preview=1"></iframe>
    <div class="actions"><a class="btn" href="${fileUrl(v.id)}?preview=1" target="_blank" rel="noopener">Open PDF</a><a class="btn" href="${fileUrl(v.id)}" download>Download PDF</a></div>` : "";
  const verifiedText = v.content ? `<p class="source-text">${e(v.content)}</p>` : "";
  const content = verifiedText ? word && !locked ? `<details><summary>Verified text for interview quotes</summary>${verifiedText}</details>` : `<h3>${transcribedLater ? "Document text verified after submission" : v.filename ? "Verified r\xE9sum\xE9 text" : "R\xE9sum\xE9 text"}</h3>${verifiedText}` : v.filename && kind === "resume" ? `<details data-doc-text-panel><summary>${word ? "Verify text for interview quotes" : "Add verified document text"}</summary><p>Check the wording against the original file before confirming it for interview quotes.</p>${word ? "" : '<button class="btn" type="button" data-doc-extract>Read text from file</button>'}<label class="field-label">Document text<textarea data-doc-text maxlength="24000" rows="6" placeholder="Read or paste text from the file"></textarea></label><label class="check"><input type="checkbox" data-doc-verified> I checked this wording against the file.</label><button type="button" class="btn primary" data-doc-confirm>Confirm text</button></details>` : "";
  const typeAction = !locked && showType && v.filename ? `<details><summary>File type</summary><p>${kind === "support" ? "Supporting document" : "R\xE9sum\xE9"}</p><button class="btn" type="button" data-doc-kind="${kind === "support" ? "resume" : "support"}">${kind === "support" ? "Move to r\xE9sum\xE9s" : "Move to supporting documents"}</button></details>` : "";
  return `<section class="stack document-reader" data-document="${e(v.id)}" data-locked="${locked ? 1 : 0}" data-label="${title}" data-filename="${e(v.filename || "")}" data-format="${word ? "docx" : "pdf"}" data-kind="${e(kind)}" data-show-type="${showType ? 1 : 0}"><h2>${title}</h2>${preview}${content}${typeAction}${!locked && showType ? `<details><summary>Rename version</summary><label>Version name<input data-doc-name maxlength="120" value="${title}"></label><button class="btn" type="button" data-doc-rename>Save name</button></details>` : ""}<p class="muted file-progress" role="status" data-doc-status></p></section>`;
}
function choices(side) {
  return `<label class="field-label">Search ${side} r\xE9sum\xE9<input type="search" data-doc-search></label>
    <label class="field-label">${side === "left" ? "First r\xE9sum\xE9" : "Second r\xE9sum\xE9"}<select data-doc-options></select></label>
    <div class="actions" data-doc-pages></div><span role="status" class="muted" data-doc-search-status></span>`;
}
function sideHtml(side, v) {
  return `<section class="panel stack" data-doc-side="${side}" data-version="${e(v.id)}" data-current-label="${e(v.label)}">${choices(side)}<div data-doc-read>${documentView(v, { showType: false })}</div><button type="button" class="btn primary" data-doc-use>Use this version</button></section>`;
}
function showOptions(side, data, otherId) {
  const select = side.querySelector("[data-doc-options]"), results = data.items.filter((v) => v.id !== otherId);
  const opts = new Map([
    [side.dataset.version, side.dataset.currentLabel],
    ...results.map((v) => [v.id, v.label])
  ]);
  select.innerHTML = Array.from(
    opts,
    ([id, label]) => `<option value="${e(id)}">${e(label)}</option>`
  ).join("");
  select.value = side.dataset.version;
  const pages = side.querySelector("[data-doc-pages]");
  pages.innerHTML = data.pages > 1 ? `<button type="button" class="btn" data-doc-page="${data.page - 1}" ${data.page <= 1 ? "disabled" : ""}>Previous</button><span>${data.page} / ${data.pages}</span><button type="button" class="btn" data-doc-page="${data.page + 1}" ${data.page >= data.pages ? "disabled" : ""}>Next</button>` : "";
  side.querySelector("[data-doc-search-status]").textContent = data.total === 0 ? "No matching versions." : "";
  side.dataset.page = String(data.page);
}
async function documentCompare(a, initialVersions = []) {
  const firstPage = await api("resumes", {
    params: { limit: 12, kind: "resume" }
  });
  const available = new Map(
    [...initialVersions, ...firstPage.items].filter((v) => v.kind !== "support").map((v) => [v.id, v])
  );
  const first = available.get(a.draft_resume) || firstPage.items[0];
  const second = firstPage.items.find((v) => v.id !== first?.id) || Array.from(available.values()).find((v) => v.id !== first?.id);
  const header = back("materials/" + a.id, "Application materials") + heading("Compare r\xE9sum\xE9s", a.company + " \xB7 " + a.role);
  if (!first || !second)
    return header + '<p class="notice">Add two r\xE9sum\xE9 versions to compare them.</p>';
  const holder = document.createElement("div");
  holder.className = "columns";
  holder.setAttribute("data-doc-compare", a.id);
  holder.innerHTML = sideHtml("left", first) + sideHtml("right", second);
  for (const side of holder.children) {
    showOptions(
      side,
      firstPage,
      side.dataset.version === first.id ? second.id : first.id
    );
    for (const opt of side.querySelectorAll("option"))
      opt.toggleAttribute("selected", opt.value === side.dataset.version);
  }
  return header + holder.outerHTML;
}
function mountDocumentTools({ onChoose, onChanged, onError }) {
  const requestSequence = /* @__PURE__ */ new WeakMap(), timers = /* @__PURE__ */ new WeakMap();
  const counterpart = (s) => Array.from(s.parentElement.querySelectorAll("[data-doc-side]")).find(
    (v) => v !== s
  );
  async function refreshOptions(side, page = 1) {
    const token = /* @__PURE__ */ Symbol();
    requestSequence.set(side, token);
    const data = await api("resumes", {
      params: {
        q: side.querySelector("[data-doc-search]").value,
        kind: "resume",
        page,
        limit: 12
      }
    });
    if (side.isConnected && requestSequence.get(side) === token)
      showOptions(side, data, counterpart(side).dataset.version);
  }
  document.addEventListener("input", (ev) => {
    if (!ev.target.matches("[data-doc-search]")) return;
    const side = ev.target.closest("[data-doc-side]");
    requestSequence.set(side, /* @__PURE__ */ Symbol());
    clearTimeout(timers.get(side));
    timers.set(
      side,
      setTimeout(
        () => refreshOptions(side).catch((err) => onError(err, side)),
        180
      )
    );
  });
  document.addEventListener("change", async (ev) => {
    if (!ev.target.matches("[data-doc-options]")) return;
    const side = ev.target.closest("[data-doc-side]"), selected = ev.target.value, other = counterpart(side);
    try {
      const v = await api(base(selected));
      if (!side.isConnected || ev.target.value !== selected) return;
      side.dataset.version = v.id;
      side.dataset.currentLabel = v.label;
      side.querySelector("[data-doc-read]").innerHTML = documentView(v, {
        showType: false
      });
      loadWordPreviews(side);
      if (other) await refreshOptions(other, Number(other.dataset.page) || 1);
    } catch (err) {
      onError(err, side);
    }
  });
  document.addEventListener("click", async (ev) => {
    const retry = ev.target.closest("[data-word-retry]");
    if (retry) {
      void loadWordPreview(retry.closest("[data-word-preview]"));
      return;
    }
    const control = ev.target.closest(
      "[data-doc-use],[data-doc-page],[data-doc-extract],[data-doc-confirm],[data-doc-kind],[data-doc-rename]"
    );
    if (!control || control.disabled) return;
    const side = control.closest("[data-doc-side]"), doc = control.closest("[data-document]"), host = doc || side;
    host.querySelector(".inline-error")?.remove();
    control.disabled = true;
    try {
      if (control.hasAttribute("data-doc-use")) {
        await onChoose(side.dataset.version);
        return;
      }
      if (control.hasAttribute("data-doc-page")) {
        await refreshOptions(side, Number(control.dataset.docPage));
        return;
      }
      const id = doc.dataset.document, status = doc.querySelector("[data-doc-status]");
      if (control.hasAttribute("data-doc-rename")) {
        await api(base(id), { method: "PATCH", data: { label: doc.querySelector("[data-doc-name]").value, previousLabel: doc.dataset.label } });
        await onChanged("rename");
      } else if (control.hasAttribute("data-doc-extract")) {
        const input = doc.querySelector("[data-doc-text]");
        if (input.value.trim()) {
          status.textContent = "Clear the existing text before reading from the file again.";
          return;
        }
        status.textContent = "Reading document\u2026";
        const result = await api(base(id) + "/extract", {
          method: "POST",
          data: {}
        });
        if (!input.value.trim()) input.value = result.content;
        input.focus();
        status.textContent = result.content ? result.truncated ? "The available text exceeds the size limit. Check the included excerpt." : "Check the extracted wording before confirming." : "No selectable text was found. Paste the text from your original document.";
      } else if (control.hasAttribute("data-doc-confirm")) {
        const input = doc.querySelector("[data-doc-text]");
        if (!input.value.trim() || !doc.querySelector("[data-doc-verified]").checked) {
          status.textContent = "Enter the text and confirm you checked it against the file.";
          return;
        }
        const result = await api(base(id) + "/transcript", {
          method: "PATCH",
          data: { content: input.value, confirmed: true }
        });
        const locked = doc.dataset.locked === "1";
        const container = doc.parentElement;
        doc.outerHTML = documentView(
          {
            id,
            label: doc.dataset.label,
            filename: doc.dataset.filename,
            format: doc.dataset.format,
            kind: doc.dataset.kind,
            content: result.content
          },
          {
            locked,
            transcribedLater: locked,
            showType: doc.dataset.showType === "1"
          }
        );
        loadWordPreviews(container);
        await onChanged("transcript");
      } else {
        await api(base(id) + "/kind", {
          method: "PATCH",
          data: { kind: control.dataset.docKind }
        });
        await onChanged("kind");
      }
    } catch (err) {
      if (host.isConnected) onError(err, host);
    } finally {
      control.disabled = false;
    }
  });
}

// src/angle-note.js
var pending = /* @__PURE__ */ new WeakMap();
function persistAngle(form, application, write, accept) {
  if (!form || !application || form.dataset.angleId !== application.id)
    return Promise.resolve();
  if (pending.has(form)) return pending.get(form);
  const note = form.elements.note;
  const job = (async () => {
    let current = application;
    while (note.value.trim() !== (current.draft_note || "")) {
      const value = note.value;
      current = await write(current, value);
      accept(current);
      if (note.value === value) break;
    }
  })().finally(() => pending.delete(form));
  pending.set(form, job);
  return job;
}

// src/list-state.js
function listFilter(view, query = "") {
  const params = new URLSearchParams(query);
  const stage = params.get("stage");
  const sort = params.get("sort");
  const page = Number(params.get("page"));
  return {
    q: (params.get("q") || "").slice(0, 180),
    stage: view === "applications" && Object.hasOwn(stages, stage) ? stage : "all",
    due: view === "applications" && params.get("due") === "1",
    sort: ["company", "applied", "next"].includes(sort) ? sort : "updated",
    page: Number.isSafeInteger(page) && page > 0 ? page : 1
  };
}
function listHash(view, filter) {
  const params = new URLSearchParams();
  if (filter.q) params.set("q", filter.q);
  if (filter.stage !== "all") params.set("stage", filter.stage);
  if (filter.due) params.set("due", "1");
  if (filter.sort !== "updated") params.set("sort", filter.sort);
  if (filter.page !== 1) params.set("page", String(filter.page));
  return "#" + view + (params.size ? "?" + params : "");
}

// src/account.js
var googleSetup;
var activeEntry;
function loadGoogleScript() {
  if (window.google?.accounts?.id) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    const timeout = window.setTimeout(() => reject(new Error("Google timed out")), 12e3);
    script.onload = () => {
      clearTimeout(timeout);
      resolve();
    };
    script.onerror = () => {
      clearTimeout(timeout);
      reject(new Error("Google unavailable"));
    };
    document.head.append(script);
  });
}
function googleError(container, error) {
  const status = container.querySelector('[role="status"]');
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "quiet";
  retry.dataset.act = "google-retry";
  retry.textContent = "Reload Google sign-in";
  container.querySelector("[data-google-button]").replaceChildren();
  status.hidden = false;
  status.textContent = error instanceof HttpError ? error.message + " " : "Google sign-in could not connect. ";
  status.append(retry);
}
async function prepareGoogle() {
  await loadGoogleScript();
  const { clientId, nonce } = await api("auth/google/challenge", { method: "POST" });
  const identity = window.google.accounts.id;
  identity.initialize({
    client_id: clientId,
    nonce,
    auto_select: false,
    callback: async ({ credential }) => {
      const entry = activeEntry;
      if (!entry?.container.isConnected || !credential) return;
      try {
        await entry.onCredential(credential);
      } catch (error) {
        googleError(entry.container, error);
      }
    }
  });
  return identity;
}
async function mountGoogleSignIn(container, onCredential) {
  activeEntry = { container, onCredential };
  try {
    googleSetup ??= prepareGoogle();
    const identity = await googleSetup;
    if (!container.isConnected) return;
    const button2 = container.querySelector("[data-google-button]");
    identity.renderButton(button2, {
      type: "standard",
      theme: "outline",
      size: "large",
      text: "continue_with",
      width: Math.min(400, Math.floor(button2.getBoundingClientRect().width))
    });
    container.querySelector('[role="status"]').hidden = true;
  } catch (error) {
    if (container.isConnected) googleError(container, error);
  }
}

// src/app.js
var root = document.querySelector("#app");
var modal = document.querySelector("#modal");
var discardDialog = document.querySelector("#discard-dialog");
var toast = document.querySelector("#toast");
var filters = {
  applications: listFilter("applications"),
  recall: listFilter("recall")
};
var session;
var active;
var versions = [];
var invitations = [];
var captureDraft = null;
var week = monday();
var sequence = 0;
var searchTimer;
var toastTimer;
var pickerSequence = 0;
var pendingEvent = null;
var conflictRecord = null;
var accountDestination = "";
var accountPending = false;
var switchingWorkspace = false;
var identitySignal = "applyspace:identity-change";
var accountChannel;
try {
  accountChannel = new BroadcastChannel(identitySignal);
  accountChannel.onmessage = ({ data }) => reloadWorkspace(data === "signed-out" ? "#account" : "#applications");
} catch {
  window.addEventListener("storage", (event) => {
    if (event.key === identitySignal && event.newValue)
      reloadWorkspace(event.newValue.startsWith("signed-out/") ? "#account" : "#applications");
  });
}
window.addEventListener("applyspace-workspace-changed", () => reloadWorkspace("#account"));
function reloadWorkspace(hash, signal) {
  if (switchingWorkspace) return;
  switchingWorkspace = true;
  if (signal) {
    try {
      if (accountChannel) accountChannel.postMessage(signal);
      else {
        localStorage.setItem(identitySignal, signal + "/" + Date.now());
        localStorage.removeItem(identitySignal);
      }
    } catch {
    }
  }
  sequence++;
  clearTimeout(searchTimer);
  if (modal.open) modal.close();
  root.replaceChildren();
  history.replaceState(null, "", hash);
  location.reload();
}
var libraryFilter = { q: "", page: 1, kind: "resume" };
var versionFilter = { q: "", page: 1 };
var route = () => {
  const [path, query = ""] = location.hash.slice(1).split("?");
  const [view, id] = path.split("/");
  return { view: view || "applications", id: id || "", query };
};
function rememberList(view) {
  const hash = listHash(view, filters[view]);
  if (location.hash !== hash) history.replaceState(history.state, "", hash);
}
var go = (path) => {
  if (location.hash === "#" + path) render();
  else location.hash = path;
};
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3800);
}
var initialModalValues = "";
var modalOpener;
var discardOpener;
function modalValues() {
  const form = modal.querySelector("form");
  return form ? JSON.stringify(Array.from(new FormData(form), ([key2, value]) => [key2, typeof value === "string" ? value : value.name ? [value.name, value.size, value.lastModified] : null])) : "";
}
function dismissModal(trigger = document.activeElement) {
  if (modalValues() === initialModalValues) {
    modal.close();
    return;
  }
  discardOpener = trigger;
  discardDialog.showModal();
}
modal.addEventListener("cancel", (ev) => {
  ev.preventDefault();
  dismissModal();
});
discardDialog.addEventListener("submit", (ev) => {
  ev.preventDefault();
  discardDialog.close();
  if (ev.submitter?.value === "discard") modal.close();
});
discardDialog.addEventListener("close", () => {
  if (discardDialog.open) return;
  if (modal.open && modal.contains(discardOpener)) discardOpener.focus();
  discardOpener = null;
});
modal.addEventListener("close", () => {
  if (modal.open) return;
  if (discardDialog.open) discardDialog.close();
  if (document.activeElement === document.body && modalOpener?.isConnected)
    modalOpener.focus();
  modalOpener = null;
});
function openModal(title, html) {
  if (discardDialog.open) discardDialog.close();
  if (modal.open) modal.close();
  modal.innerHTML = `<header><h2 id="dialog-title">${e(title)}</h2><button type="button" class="icon-btn" data-act="close" aria-label="Close dialog">${icon("close")}</button></header><div class="dialog-body">${html}</div>`;
  initialModalValues = modalValues();
  modal.showModal();
  loadWordPreviews(modal);
}
function showError(err, form) {
  const message = err instanceof HttpError ? err.message : "Connection interrupted. Check your connection and try again.";
  const host = form || (modal.open ? modal.querySelector(".dialog-body") : null);
  if (host) {
    let node = host.querySelector(".inline-error");
    if (!node) {
      node = document.createElement("div");
      node.className = "inline-error";
      node.setAttribute("role", "alert");
      host.prepend(node);
    }
    node.textContent = message;
    if (err.status === 409 && !host.dataset.form?.startsWith("account-")) {
      const reload = document.createElement("button");
      reload.type = "button";
      reload.className = "text-link";
      const isNote = host.dataset.form === "angle";
      reload.dataset.act = isNote ? "resolve-note" : "reload";
      reload.textContent = isNote ? "Review saved note" : "Reload record";
      node.append(" ", reload);
    }
  } else notify(message);
}
function setTitle(view) {
  const names = {
    applications: "Applications",
    record: "Quick Recall",
    recall: "Quick Recall",
    inbox: "Interview inbox",
    resumes: "R\xE9sum\xE9 library",
    calendar: "Prep calendar",
    brief: "Interview brief",
    capture: intakeLabels.save,
    "log-applied": intakeLabels.log
  };
  document.title = (names[view] || "Application file") + " \xB7 ApplySpace";
}
async function render({ preserveSearch = false, focusControl = "" } = {}) {
  const ticket = ++sequence, { view, id, query } = route();
  const focusId = preserveSearch ? document.activeElement?.id : null;
  const hadSearch = ["workspace-search", "version-search"].includes(focusId), cursor = hadSearch ? document.activeElement.selectionStart : 0;
  try {
    const noteForm = root.querySelector('form[data-form="angle"]');
    if (noteForm) {
      noteForm.elements.note.readOnly = true;
      try {
        await flushAngle(noteForm);
      } catch (error) {
        if (ticket !== sequence) return;
        noteForm.elements.note.readOnly = false;
        history.replaceState(
          history.state,
          "",
          "#angle/" + encodeURIComponent(noteForm.dataset.angleId)
        );
        showError(error, noteForm);
        return;
      }
    }
    const nextSession = await api("session");
    if (ticket !== sequence) return;
    if (!bindWorkspace(nextSession.workspaceKey)) return;
    session = nextSession;
    if (!session.signedIn || view === "account") {
      if (view !== "account") accountDestination = location.hash;
      if (session.signedIn) accountDestination = "";
      const registering = view === "account" && id === "register";
      const switchingForm = Boolean(root.querySelector(".account-form"));
      root.innerHTML = accountPage(session, registering);
      document.title = (registering ? "Create account" : "Sign in") + " \xB7 ApplySpace";
      if (switchingForm) document.querySelector("#welcome-title").focus();
      if (session.googleAvailable)
        void mountGoogleSignIn(
          root.querySelector("[data-google-entry]"),
          (credential) => signInToWorkspace("google", { credential })
        );
      return;
    }
    let html;
    if (view === "applications" || view === "recall") {
      const f = filters[view] = listFilter(view, query), r = await api("applications", {
        params: {
          ...f,
          due: f.due ? "1" : "",
          submitted: view === "recall" ? "1" : ""
        }
      });
      if (ticket !== sequence) return;
      if (f.page !== r.page) {
        f.page = r.page;
        rememberList(view);
      }
      html = applications(r, f, view === "recall");
    } else if (["capture", "capture-review", "log-applied"].includes(view)) {
      captureDraft = readIntake(session.workspaceKey, view);
      if (view === "log-applied") {
        const library2 = await api("resumes", { params: { limit: 36 } });
        if (ticket !== sequence) return;
        html = appliedForm(captureDraft || {}, library2.items);
      } else html = capture(captureDraft, view === "capture-review");
    } else if (view === "resumes") {
      const data = await api("resumes", { params: libraryFilter });
      if (ticket !== sequence) return;
      versions = data.items;
      html = library(versions, data, libraryFilter.q, libraryFilter.kind);
    } else if (view === "inbox") {
      const data = await api("invitations");
      if (ticket !== sequence) return;
      invitations = data.items;
      html = inbox(invitations);
    } else if (view === "calendar") {
      const data = await api("events", {
        params: { from: week, to: shiftDays(week, 7) }
      });
      if (ticket !== sequence) return;
      html = calendar(data.items, week);
    } else if (id && [
      "application",
      "materials",
      "angle",
      "compare",
      "review",
      "record",
      "brief"
    ].includes(view)) {
      const needsVersions = [
        "materials",
        "angle",
        "compare",
        "review"
      ].includes(view);
      const [a, v] = await Promise.all([
        api("applications/" + encodeURIComponent(id)),
        needsVersions ? api("resumes", { params: versionFilter }) : null
      ]);
      if (ticket !== sequence) return;
      if (v && a.draft_resume && !v.items.some((r) => r.id === a.draft_resume))
        v.items.push(await api("resumes/" + a.draft_resume));
      if (ticket !== sequence) return;
      active = a;
      if (v) versions = v.items;
      const views = {
        application: () => overview(a),
        materials: () => materials(a, versions, v, versionFilter.q),
        angle: () => angle(a, versions),
        compare: () => documentCompare(a, versions),
        review: () => review(a, versions),
        record: () => recallRecord(a),
        brief: () => brief(a, session)
      };
      html = await views[view]();
    } else
      html = heading(
        "Page not found",
        "Choose a workspace section to continue.",
        link("Applications", "applications")
      );
    if (ticket !== sequence) return;
    root.innerHTML = shell(html, view, session);
    loadWordPreviews(root);
    if (view === "capture-review" || view === "log-applied")
      void checkCaptureMatches(
        root.querySelector(
          'form[data-form="capture-confirm"],form[data-form="log-applied"]'
        ),
        captureDraft?.source
      );
    for (const a of root.querySelectorAll(
      'a[href="#applications"], a[href="#recall"]'
    )) {
      const targetView = a.hash.slice(1);
      a.hash = listHash(targetView, filters[targetView]);
    }
    setTitle(view);
    if (hadSearch) {
      const input = document.getElementById(focusId);
      if (input) {
        input.focus();
        input.setSelectionRange(cursor, cursor);
      }
    } else if (focusControl) {
      const control = document.getElementById(focusControl);
      const fallback = root.querySelector(".pager button:not(:disabled)") || document.getElementById("workspace-search");
      (control && !control.disabled ? control : fallback)?.focus({
        preventScroll: true
      });
    }
  } catch (err) {
    if (ticket !== sequence) return;
    const message = err instanceof HttpError ? err.message : "Could not reach your workspace.";
    root.innerHTML = (session?.signedIn ? (content) => shell(content, view, session) : (content) => '<main class="auth-wrap">' + content + "</main>")(
      heading(
        "Unable to open workspace",
        message,
        button("Retry", "reload") + link("Applications", "applications")
      )
    );
  }
}
async function saveDraft(resumeId, note) {
  active = await api("applications/" + active.id + "/draft", {
    method: "POST",
    data: { resumeId, note, revision: active.revision }
  });
}
function flushAngle(form) {
  return persistAngle(
    form,
    active,
    (app, note) => api("applications/" + encodeURIComponent(app.id) + "/draft", {
      method: "POST",
      data: { resumeId: app.draft_resume, note, revision: app.revision }
    }),
    (updated) => {
      if (active?.id === updated.id) active = { ...active, ...updated };
    }
  );
}
function uploadModal() {
  openModal(
    addToResumeLibraryLabel,
    `<form class="form" data-form="upload"><label>Version name<input name="label" required maxlength="120" placeholder="e.g. Product r\xE9sum\xE9 \xB7 v2"></label><label>PDF or DOCX <span class="muted">Up to 8 MB</span><input type="file" name="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></label><label>R\xE9sum\xE9 text<textarea name="content" maxlength="24000" rows="6" placeholder="Paste your r\xE9sum\xE9 or its key project descriptions"></textarea></label><p class="muted">Save a reusable version to your library. Choose \u201CUse version\u201D in Materials to select it for this application.</p>${submit("Save version")}</form>`
  );
}
async function attachRoleFile(zone, files) {
  const section = zone.closest("[data-files-for]");
  const group = zone.closest("[data-file-kind]");
  const kind = group.dataset.fileKind;
  const app = active;
  if (!files.length || !app || section.dataset.filesFor !== app.id || route().id !== app.id)
    return;
  if (section.hasAttribute("aria-busy")) {
    notify("An upload is in progress. Try again when it finishes.");
    return;
  }
  group.querySelector(".inline-error")?.remove();
  const status = group.querySelector(".file-progress");
  const inputs = section.querySelectorAll("[data-role-file]");
  const selectDraft = kind === "resume" && !app.packet && !app.draft_resume && group.querySelector('[name="select-draft-file"]')?.checked;
  let attached = 0;
  let failure;
  section.setAttribute("aria-busy", "true");
  for (const input of inputs) input.disabled = true;
  try {
    if (kind === "resume" && files.length !== 1)
      throw new HttpError(400, "Choose one r\xE9sum\xE9 file at a time.");
    for (const file of files) {
      if (!file.size || file.size > 8 * 1024 * 1024)
        throw new HttpError(400, file.name + " must be a nonempty PDF or DOCX up to 8 MB.");
      const body = new FormData();
      body.set("file", file);
      body.set("kind", kind);
      if (selectDraft) {
        body.set("selectDraft", "1");
        body.set("revision", String(app.revision));
      }
      status.textContent = `Attaching ${file.name} (${attached + 1}/${files.length}).`;
      await api("applications/" + encodeURIComponent(app.id) + "/files", {
        method: "POST",
        data: body
      });
      attached++;
    }
  } catch (error) {
    failure = error;
  } finally {
    section.removeAttribute("aria-busy");
    status.textContent = "";
    for (const input of inputs) {
      input.disabled = false;
      input.value = "";
    }
  }
  if (!section.isConnected || route().id !== app.id) return;
  if (attached) {
    await render({ focusControl: "role-upload-" + kind });
    notify(attached === 1 ? files[0].name + " attached" : attached + " documents attached");
  }
  if (failure && route().id === app.id) {
    const host = root.querySelector('[data-file-kind="' + kind + '"]');
    if (kind === "support" && files.length > 1) {
      const reason = failure instanceof HttpError ? failure.message : "Check the connection and try again.";
      failure = new HttpError(
        failure.status || 500,
        `${attached} of ${files.length} attached. Upload stopped at ${files[attached].name}. ${reason}`
      );
    }
    showError(failure, host);
  }
}
function stageModal(app) {
  openModal(
    "Update hiring stage",
    `<form class="form" data-form="stage" data-application-id="${e(app.id)}" data-revision="${app.revision}"><p class="context">${e(app.company)} \xB7 ${e(app.role)} \xB7 #${e(app.code)}</p><label>Stage<select name="stage" id="stage-select">${options(Object.fromEntries(Object.entries(stages).filter(([s]) => s !== "draft")), app.stage)}</select></label><div id="outcome" ${app.stage === "result" ? "" : "hidden"}><label>Outcome<select name="outcome">${options(outcomes, app.outcome)}</select></label>${eventPolicyField(app)}</div>${submit("Save stage")}</form>`
  );
}
function pointModal(p) {
  const sources = {
    personal: "Personal observation",
    ...!active.packet.resume.content && active.resumeTranscript ? { transcript: "Verified PDF text" } : {},
    ...active.packet.posting ? {
      posting: active.packet.originalPosting ? "Reviewed posting" : "Saved posting"
    } : {},
    ...active.packet.resume.content ? { resume: "Submitted r\xE9sum\xE9" } : {},
    ...active.packet.note ? { note: "Original note" } : {}
  };
  openModal(
    p ? "Edit talking point" : "Add talking point",
    `<form class="form" data-form="point" data-id="${e(p?.id || "")}">${p ? "" : `<label>Source<select name="source" id="point-origin">${options(sources, "personal")}</select></label><div id="point-reference" hidden><label>Exact source excerpt<textarea name="quote" maxlength="2500" rows="3"></textarea></label><details><summary>Read source</summary><p id="source-original" class="source-text"></p></details></div>`}<label>Your talking point<textarea name="text" rows="5" required maxlength="2500">${e(p?.text || "")}</textarea></label>${submit("Save talking point")}</form>`
  );
}
function eventModal(app, kind, invite = null, event = null) {
  pendingEvent = { app, kind, invite, event };
  openModal(
    event ? event.status === "cancelled" ? "Schedule interview again" : "Edit event" : kind === "prep" ? "Schedule prep" : "Add interview round",
    eventForm(app, kind, invite, event)
  );
}
var pickerKind = "prep";
var pickerInvite = null;
async function pickerResults(query, page = 1, focusControl = "") {
  const version = ++pickerSequence;
  const data = await api("applications", {
    params: { q: query, active: "1", page, limit: 10 }
  });
  const node = document.querySelector("#pick-results");
  if (!node || version !== pickerSequence) return;
  const choices2 = data.items;
  node.innerHTML = choices2.length ? choices2.map(
    (x) => `<button type="button" class="pick" data-act="picked" data-id="${e(x.id)}"><strong>${e(x.company)} \xB7 ${e(x.role)}</strong><small>#${e(x.code)} \xB7 ${e(x.version || "R\xE9sum\xE9 pending")}</small></button>`
  ).join("") : '<p class="notice">No matching active submissions. Search for another role or record an application first.</p>';
  if (data.pages > 1) {
    node.insertAdjacentHTML(
      "beforeend",
      `<div class="pager"><span>Page ${data.page} of ${data.pages}</span><div>${button("Previous", "pick-page", "", 'id="pick-prev" data-page="' + (data.page - 1) + '" ' + (data.page === 1 ? "disabled" : ""))}${button("Next", "pick-page", "", 'id="pick-next" data-page="' + (data.page + 1) + '" ' + (data.page === data.pages ? "disabled" : ""))}</div></div>`
    );
  }
  if (focusControl) {
    const control = document.getElementById(focusControl);
    (control && !control.disabled ? control : node.querySelector(".pager button:not(:disabled)"))?.focus();
  }
}
async function picker(kind, invite = null) {
  pickerKind = kind;
  pickerInvite = invite;
  openModal(
    "Choose the submitted application",
    `${invite ? '<div class="notice"><b>' + e(invite.subject) + "</b><p>" + e(invite.body) + "</p></div>" : ""}<label class="field-label">Company, role or ID<input id="app-picker" type="search" autocomplete="off"></label><div id="pick-results" class="pick-results"></div>`
  );
  await pickerResults("");
}
function pointBy(id) {
  return active.points.find((p) => p.id === id);
}
async function changePoint(p, status, text = p.text) {
  await api("points/" + p.id, {
    method: "PATCH",
    data: { status, text, revision: p.revision }
  });
}
function inviteModal() {
  openModal(
    "Save an interview invitation",
    `<form class="form" data-form="invite"><label>Sender<input name="sender" required maxlength="180"></label><label>Subject<input name="subject" required maxlength="240"></label><label>Original message<textarea name="body" required maxlength="16000" rows="7"></textarea></label>${submit("Save invitation")}</form>`
  );
}
async function act(target) {
  const name = target.dataset.act, id = target.dataset.id, { view } = route();
  switch (name) {
    case "account-logout":
      await api("auth/logout", { method: "POST" });
      reloadWorkspace("#account", "signed-out");
      return;
    case "export-calendar":
      await downloadCalendar();
      return;
    case "interview-pack":
      await openInterviewPack(openModal, modal, target.dataset.app, target.dataset.invite);
      return;
    case "google-retry":
      location.reload();
      return;
    case "guest-enter":
      await api("guest", { method: "POST" });
      reloadWorkspace("#applications", "signed-in");
      return;
    case "guest-leave":
      openModal(
        "Exit your guest workspace?",
        '<p>You\u2019ll lose access to this temporary workspace and its files when you exit.</p><div class="actions">' + button("Keep working", "close", "primary") + button("Exit guest workspace", "guest-exit-confirm") + "</div>"
      );
      return;
    case "guest-exit-confirm":
      await api("guest", { method: "DELETE" });
      writeIntake(session.workspaceKey, "capture", null);
      writeIntake(session.workspaceKey, "log-applied", null);
      reloadWorkspace("#account", "signed-out");
      return;
    case "discard-intake":
      writeIntake(session.workspaceKey, view, null);
      captureDraft = null;
      await render();
      return;
    case "supplement-posting":
      openModal("Add saved posting", postingSupplementForm(active));
      return;
    case "edit-application":
      openModal("Edit application details", `<form class="form" data-form="edit-application">
        <label>Company<input required name="company" maxlength="100" value="${e(active.company)}"></label>
        <label>Role<input required name="role" maxlength="150" value="${e(active.role)}"></label>
        <label>Location<input name="location" maxlength="180" value="${e(active.location)}"></label>
        <label>Work arrangement<select name="workMode">${options(Object.fromEntries(modes.map((m) => [m, m])), active.work_mode)}</select></label>
        <label>Posting source<input name="source" maxlength="1200" value="${e(active.source)}"></label>
        <label>Job description<textarea name="posting" maxlength="24000" rows="6" ${active.submitted ? "" : "required"}>${e(active.posting)}</textarea></label>
        ${active.packet ? "<small>Company and role corrections appear in Quick Recall and interview prep. The submitted r\xE9sum\xE9 and job description stay on file.</small>" : ""}${submit("Save changes")}</form>`);
      return;
    case "read-supplemental":
      openModal(
        "Job description added after confirmation",
        `<p class="source-text">${e(active.posting)}</p>${safeURL(active.source) ? '<a class="btn" target="_blank" rel="noreferrer" href="' + e(safeURL(active.source)) + '">Open source</a>' : "<p>" + e(active.source) + "</p>"}`
      );
      return;
    case "close":
      dismissModal(target);
      return;
    case "reload":
      if (modal.open) modal.close();
      await render();
      return;
    case "filter-stage":
      filters.applications.stage = target.dataset.stage;
      filters.applications.page = 1;
      rememberList(view);
      await render({ focusControl: target.id });
      return;
    case "clear":
      filters[view] = listFilter(view);
      rememberList(view);
      await render({ focusControl: "workspace-search" });
      return;
    case "page":
      filters[view].page = Number(target.dataset.page);
      rememberList(view);
      await render({ focusControl: target.id });
      return;
    case "pick-page":
      await pickerResults(
        document.getElementById("app-picker").value,
        Number(target.dataset.page),
        target.id
      );
      return;
    case "version-page":
      (view === "resumes" ? libraryFilter : versionFilter).page = Number(
        target.dataset.page
      );
      await render();
      return;
    case "upload":
      uploadModal();
      return;
    case "unlink-file": {
      const file = active.files.find((item) => item.id === id);
      if (!file) return;
      openModal(
        "Remove role attachment?",
        "<p>" + e(file.filename) + ' will remain in your r\xE9sum\xE9 library.</p><div class="actions">' + button(
          "Remove attachment",
          "unlink-confirm",
          "danger",
          'data-id="' + e(id) + '"'
        ) + button("Keep attachment", "close") + "</div>"
      );
      return;
    }
    case "unlink-confirm":
      await api(
        "applications/" + encodeURIComponent(active.id) + "/files/" + encodeURIComponent(id),
        { method: "DELETE" }
      );
      modal.close();
      await render();
      return;
    case "resume": {
      const v = await api("resumes/" + encodeURIComponent(id));
      openModal(
        v.kind === "support" ? "Supporting document" : "R\xE9sum\xE9 version",
        documentView(v)
      );
      return;
    }
    case "submitted-resume": {
      const v = active.packet.resume;
      openModal(
        "Submitted r\xE9sum\xE9",
        documentView(
          { ...v, content: v.content || active.resumeTranscript || "" },
          {
            locked: true,
            transcribedLater: !!(!v.content && active.resumeTranscript)
          }
        )
      );
      return;
    }
    case "resolve-note": {
      const current = await api(
        "applications/" + encodeURIComponent(active.id)
      );
      const form = root.querySelector('form[data-form="angle"]');
      if (!form || form.dataset.angleId !== current.id) return;
      const oldNote = form.elements.note.value;
      conflictRecord = current;
      openModal(
        "Review the saved note",
        '<div class="stack"><section><h3>Your unsaved note</h3><p class="source-text">' + e(oldNote) + '</p></section><section><h3>Latest saved note</h3><p class="source-text">' + e(current.draft_note || "No note") + '</p></section><div class="actions">' + button("Save my note", "keep-note", "primary") + button("Use saved note", "discard-note") + "</div></div>"
      );
      return;
    }
    case "keep-note":
      if (!conflictRecord || conflictRecord.id !== active.id) return;
      active = conflictRecord;
      await flushAngle(root.querySelector('form[data-form="angle"]'));
      modal.close();
      await render();
      return;
    case "discard-note":
      if (!conflictRecord || conflictRecord.id !== active.id) return;
      active = conflictRecord;
      root.querySelector('form[data-form="angle"]').elements.note.value = active.draft_note || "";
      modal.close();
      await render();
      return;
    case "delete-resume":
      openModal(
        "Delete this r\xE9sum\xE9 version?",
        `<p>Versions referenced by an application must stay in the library.</p><div class="actions">${button("Delete version", "delete-resume-confirm", "danger", 'data-id="' + e(id) + '"')}${button("Keep version", "close")}</div>`
      );
      return;
    case "delete-resume-confirm":
      await api("resumes/" + id, { method: "DELETE" });
      modal.close();
      await render();
      return;
    case "choose-resume":
    case "compare-use":
      await saveDraft(id, active.draft_note);
      notify("Version selected");
      if (name === "compare-use") go("angle/" + active.id);
      else await render();
      return;
    case "current-posting":
    case "posting": {
      const p = name === "current-posting" ? active : active.packet || active;
      const url = safeURL(p.source);
      const original = p.originalPosting || p.original_posting;
      const edited = original && original !== p.posting;
      openModal(
        p === active.packet ? "Job posting at submission" : "Saved job posting",
        `<span class="eyebrow">#${e(active.code)} \xB7 ${formatDay(p.captured || active.created)}</span><h3>${e(p.company)} \xB7 ${e(p.role)}</h3>${edited ? "<h3>Reviewed posting</h3>" : ""}<p class="source-text">${e(p.posting)}</p>${edited ? '<details><summary>Original imported posting</summary><p class="source-text">' + e(original) + "</p></details>" : ""}<hr><p>${e(p.workMode || active.work_mode)} \xB7 ${e(p.location || "Location unspecified")}</p>${url ? '<a class="source-link" target="_blank" rel="noreferrer" href="' + e(url) + '">Open original source</a>' : '<p class="muted">' + e(p.source) + "</p>"}`
      );
      return;
    }
    case "change-stage": {
      const app = id ? await api("applications/" + encodeURIComponent(id)) : active;
      if (id && (!target.isConnected || modalOpener !== target || route().view !== view)) return;
      stageModal(app);
      return;
    }
    case "delete-app":
      openModal(
        "Delete application file?",
        `<form class="form" data-form="delete-app"><p>This removes this role's packet, interviews and brief. Your r\xE9sum\xE9 library is kept.</p><label>Type ${e(active.code)} to confirm<input required name="code" autocomplete="off"></label>${submit("Delete application")}</form>`
      );
      return;
    case "add-interview":
    case "add-prep":
      eventModal(active, name === "add-prep" ? "prep" : "interview");
      return;
    case "calendar-add":
      await picker("prep");
      return;
    case "invite":
      inviteModal();
      return;
    case "match":
      await picker(
        "interview",
        invitations.find((i) => i.id === id)
      );
      return;
    case "picked":
      eventModal(await api("applications/" + id), pickerKind, pickerInvite);
      return;
    case "link-invite-only": {
      const { app, invite } = pendingEvent;
      await api("invitations/" + invite.id, {
        method: "PATCH",
        data: { applicationId: app.id }
      });
      modal.close();
      await render();
      notify("Invitation linked \xB7 time pending");
      return;
    }
    case "schedule-invite": {
      const appId = target.dataset.app || invitations.find((i) => i.id === id)?.application_id;
      if (!appId) {
        await render();
        return;
      }
      const app = await api("applications/" + encodeURIComponent(appId));
      const invite = app.invitations.find((i) => i.id === id);
      if (!invite || invite.event_id) {
        await render();
        notify("This invitation has changed.");
        return;
      }
      eventModal(app, "interview", invite);
      return;
    }
    case "reschedule": {
      const app = await api(
        "applications/" + encodeURIComponent(target.dataset.app)
      );
      const event = app.events.find((ev) => ev.id === id);
      if (!event || event.status === "cancelled" && app.stage === "result") {
        await render();
        notify("This event is no longer scheduled.");
        return;
      }
      const invite = app.invitations.find((i) => i.event_id === id);
      eventModal(app, event.kind, invite, event);
      return;
    }
    case "remove-invite":
      openModal(
        "Remove invitation?",
        `<p>The original message will be removed from your inbox.</p><div class="actions">${button("Remove message", "remove-invite-confirm", "danger", 'data-id="' + e(id) + '"')}${button("Keep message", "close")}</div>`
      );
      return;
    case "remove-invite-confirm":
      await api("invitations/" + id, { method: "DELETE" });
      modal.close();
      await render();
      return;
    case "cancel-event":
      openModal(
        "Cancel this event?",
        `<p>The event will be marked cancelled in the application file.</p><div class="actions">${button("Cancel event", "cancel-confirm", "danger", 'data-id="' + e(id) + '"')}${button("Keep event", "close")}</div>`
      );
      return;
    case "complete-event":
    case "delete-event": {
      const event = active.events.find((ev) => ev.id === id);
      if (!event) return;
      const removing = name === "delete-event";
      openModal(
        removing ? "Delete this event?" : "Mark event complete?",
        "<p>" + e(event.title) + " \xB7 " + e(formatDay(event.starts)) + "</p><div class='actions'>" + button(
          removing ? "Delete event" : "Confirm completion",
          removing ? "delete-event-confirm" : "complete-confirm",
          removing ? "danger" : "primary",
          'data-id="' + e(id) + '"'
        ) + button("Go back", "close") + "</div>"
      );
      return;
    }
    case "delete-event-confirm": {
      const { starts, ends, status } = active.events.find((ev) => ev.id === id);
      await api("events/" + id, { method: "DELETE", data: { starts, ends, status } });
      modal.close();
      await render();
      return;
    }
    case "undo-event":
    case "cancel-confirm":
    case "complete-confirm":
      await api("events/" + id, {
        method: "PATCH",
        data: { status: name === "undo-event" ? "scheduled" : name === "cancel-confirm" ? "cancelled" : "completed" }
      });
      if (modal.open) modal.close();
      await render();
      return;
    case "week":
      week = shiftDays(week, Number(target.dataset.delta) * 7);
      await render();
      return;
    case "week-today":
      week = monday();
      await render();
      return;
    case "add-point":
      pointModal(null);
      return;
    case "edit-point":
      pointModal(pointBy(id));
      return;
    case "point-source": {
      const p = pointBy(id);
      openModal(
        "Source excerpt",
        `<span class="eyebrow">#${e(active.code)} \xB7 ${e(p.source === "posting" && active.packet.originalPosting ? "Reviewed posting" : p.source === "transcript" ? "Verified PDF text" : p.source)}</span><p class="quote">${e(p.quote)}</p><div class="actions">${["resume", "transcript"].includes(p.source) ? button("Open submitted r\xE9sum\xE9", "submitted-resume") : p.source === "posting" ? button(active.packet.originalPosting ? "Read reviewed posting" : "Read saved posting", "posting") : ""}</div>`
      );
      return;
    }
    case "accept-point":
    case "dismiss-point":
      await changePoint(
        pointBy(id),
        name === "accept-point" ? "added" : "dismissed"
      );
      await render();
      return;
    case "generate":
      openModal(
        "Draft from this submission?",
        `<p>Send the saved r\xE9sum\xE9 text, posting and application note to OpenAI to generate cited interview prompts.</p><div class="actions">${button("Generate draft", "generate-confirm", "primary")}${button("Cancel", "close")}</div>`
      );
      return;
    case "generate-confirm":
      await api("applications/" + active.id + "/generate", {
        method: "POST",
        data: { consent: true }
      });
      modal.close();
      await render();
      return;
  }
}
var busyForms = /* @__PURE__ */ new WeakSet();
async function signInToWorkspace(method, data) {
  if (accountPending) return;
  accountPending = true;
  const actions = root.querySelector(".welcome-actions");
  actions.inert = true;
  actions.setAttribute("aria-busy", "true");
  try {
    await api("auth/" + method, { method: "POST", data });
    reloadWorkspace(accountDestination || "#applications", "signed-in");
  } catch (error) {
    accountPending = false;
    actions.inert = false;
    actions.removeAttribute("aria-busy");
    throw error;
  }
}
async function submitted(form) {
  const fd = new FormData(form), data = Object.fromEntries(fd);
  switch (form.dataset.form) {
    case "account-login":
    case "account-register":
      await signInToWorkspace(form.dataset.form.slice("account-".length), data);
      return;
    case "edit-application":
      await api("applications/" + active.id, { method: "PATCH", data: { ...data, revision: active.revision } });
      modal.close();
      await render();
      notify("Application details updated");
      return;
    case "supplement-posting":
      await api("applications/" + active.id + "/posting", {
        method: "POST",
        data: { ...data, revision: active.revision }
      });
      modal.close();
      await render();
      return;
    case "import-job": {
      const progress = form.querySelector('[role="status"]');
      const raw = data.url.trim();
      const url = /^[a-z][a-z\d+.\x2d]*:/i.test(raw) ? raw : "https://" + raw;
      progress.textContent = "Reading posting\u2026";
      try {
        const imported = await api("import-job", {
          method: "POST",
          data: { url }
        });
        if (!form.isConnected || route().view !== "capture") return;
        captureDraft = extractCapture({
          ...imported,
          originalPosting: imported.posting
        });
        writeIntake(session.workspaceKey, "capture", captureDraft);
        go("capture-review");
      } catch (error) {
        const manual = document.querySelector('form[data-form="capture"]');
        if (form.isConnected && manual && !manual.elements.source.value) {
          manual.elements.source.value = url;
          captureDraft = { ...captureDraft, source: url, importUrl: url };
          writeIntake(session.workspaceKey, "capture", captureDraft);
        }
        throw error;
      } finally {
        progress.textContent = "";
      }
      return;
    }
    case "capture":
      captureDraft = extractCapture({ ...captureDraft, ...data });
      writeIntake(session.workspaceKey, "capture", captureDraft);
      go("capture-review");
      return;
    case "capture-confirm":
    case "log-applied": {
      const logged = form.dataset.form === "log-applied";
      const captureView = logged ? "log-applied" : "capture";
      const choice = form.elements.allowDuplicate;
      if (choice && !choice.checked) {
        choice.focus();
        notify("Open the existing role or confirm a separate application.");
        return;
      }
      const account = session.workspaceKey;
      const pending2 = {
        ...captureDraft,
        ...data,
        requestId: captureDraft?.requestId || crypto.randomUUID(),
        alreadyApplied: logged
      };
      delete pending2.allowDuplicate;
      writeIntake(account, captureView, pending2);
      captureDraft = pending2;
      const { resumeId: sent, importNote, ...fields } = pending2;
      const a = await api("applications", {
        method: "POST",
        data: { ...fields, allowDuplicate: choice?.checked === true }
      });
      if (a.duplicate) {
        if (form.isConnected) {
          showCaptureMatches(form, a.matches);
          form.elements.allowDuplicate?.focus();
        }
        return;
      }
      writeIntake(account, captureView, null);
      if (!form.isConnected || account !== session.workspaceKey) return;
      captureDraft = null;
      if (logged && sent && sent !== "later") {
        try {
          const chosen = await api("applications/" + a.id + "/draft", {
            method: "POST",
            data: { resumeId: sent, note: "", revision: a.revision }
          });
          await api("applications/" + a.id + "/lock", {
            method: "POST",
            data: { confirm: true, applied: fields.applied, revision: chosen.revision }
          });
          notify("Saved with the r\xE9sum\xE9 you sent.");
          go("application/" + a.id);
        } catch {
          notify("Application saved. Choose the r\xE9sum\xE9 you sent.");
          go("materials/" + a.id);
        }
        return;
      }
      if (logged && sent === "later") {
        notify("Application saved. R\xE9sum\xE9 pending.");
        go("application/" + a.id);
        return;
      }
      if (logged) notify("Application saved. Now choose the r\xE9sum\xE9 you sent.");
      go("materials/" + a.id);
      return;
    }
    case "upload": {
      const origin = route();
      await api("resumes", { method: "POST", data: fd });
      Object.assign(origin.view === "resumes" ? libraryFilter : versionFilter, {
        q: "",
        page: 1
      });
      modal.close();
      notify("Version saved to the r\xE9sum\xE9 library");
      await render();
      return;
    }
    case "angle":
      await flushAngle(form);
      go("review/" + active.id);
      return;
    case "lock":
      await api("applications/" + active.id + "/lock", {
        method: "POST",
        data: {
          confirm: fd.has("confirm"),
          applied: data.applied,
          revision: active.revision
        }
      });
      notify("Submitted r\xE9sum\xE9 confirmed");
      go("record/" + active.id);
      return;
    case "stage": {
      const appId = form.dataset.applicationId;
      if (data.eventPolicy === "custom")
        data.keepEventIds = fd.getAll("keepEventIds");
      else delete data.keepEventIds;
      await api("applications/" + encodeURIComponent(appId) + "/stage", {
        method: "POST",
        data: { ...data, revision: Number(form.dataset.revision) }
      });
      if (modal.contains(form)) modal.close();
      notify("Hiring stage updated");
      await render({ focusControl: route().view === "applications" ? "edit-stage-" + appId : "" });
      return;
    }
    case "delete-app":
      await api("applications/" + active.id, {
        method: "DELETE",
        data: { code: data.code, revision: active.revision }
      });
      modal.close();
      go("applications");
      return;
    case "invite":
      await api("invitations", { method: "POST", data });
      modal.close();
      await render();
      return;
    case "event": {
      const { app, kind, invite, event } = pendingEvent;
      const starts = +new Date(data.starts), minutes = Number(data.minutes);
      if (event) {
        await api("events/" + event.id, {
          method: "PATCH",
          data: {
            ...data,
            starts,
            minutes,
            finalRound: fd.has("finalRound"),
            overlapIds: fd.has("confirmOverlap") ? pendingEvent.overlapIds : [],
            revision: app.revision,
            previousStatus: event.status,
            previousStarts: event.starts,
            previousEnds: event.ends
          }
        });
      } else {
        await api("applications/" + app.id + "/events", {
          method: "POST",
          data: {
            ...data,
            kind,
            starts,
            minutes,
            finalRound: fd.has("finalRound"),
            overlapIds: fd.has("confirmOverlap") ? pendingEvent.overlapIds : [],
            inviteId: invite?.id
          }
        });
      }
      modal.close();
      notify(
        event ? "Event rescheduled" : kind === "interview" && starts + minutes * 6e4 <= Date.now() ? "Past interview saved as completed" : kind === "prep" ? "Prep session saved" : "Interview linked to " + app.company
      );
      if (event && route().view === "calendar" || !event && kind === "prep") {
        week = monday(starts);
        go("calendar");
      } else go("application/" + app.id);
      return;
    }
    case "point": {
      if (form.dataset.id) {
        const p = pointBy(form.dataset.id);
        await changePoint(p, p.status, data.text);
      } else
        await api("applications/" + active.id + "/points", {
          method: "POST",
          data
        });
      modal.close();
      await render();
      return;
    }
  }
}
document.addEventListener("click", async (ev) => {
  const linkEl = ev.target.closest("a");
  if (linkEl?.classList.contains("skip")) {
    ev.preventDefault();
    document.querySelector("#main")?.focus();
    return;
  }
  const target = ev.target.closest("[data-act]");
  if (!target) {
    const row = ev.target.closest("tr[data-route]");
    if (row && !linkEl) go(row.dataset.route);
    return;
  }
  if (target.tagName === "A") ev.preventDefault();
  if (target.disabled) return;
  if (!modal.open && root.contains(target)) modalOpener = target;
  target.disabled = true;
  try {
    await act(target);
  } catch (error) {
    showError(error);
  } finally {
    target.disabled = false;
  }
});
document.addEventListener("submit", async (ev) => {
  const form = ev.target.closest("[data-form]");
  if (!form) return;
  ev.preventDefault();
  if (busyForms.has(form)) return;
  form.querySelector(".inline-error")?.remove();
  busyForms.add(form);
  const control = form.querySelector('[type="submit"]');
  if (control) control.disabled = true;
  try {
    await submitted(form);
  } catch (error) {
    form.querySelector("[data-overlap]")?.remove();
    if (form.dataset.form === "event" && error.overlapIds?.length) {
      pendingEvent.overlapIds = error.overlapIds;
      form.querySelector(".actions").insertAdjacentHTML("beforebegin", '<label class="check" data-overlap><input type="checkbox" name="confirmOverlap"> Keep the existing calendar entries and save this interview at this time</label>');
    }
    showError(error, form);
  } finally {
    busyForms.delete(form);
    if (control) control.disabled = false;
  }
});
document.addEventListener("input", (ev) => {
  const field = ev.target;
  if (field.form?.dataset.form === "event" && ["starts", "minutes"].includes(field.name)) field.form.querySelector("[data-overlap]")?.remove();
  const intakeForm = field.form?.dataset.form;
  if (["capture", "capture-confirm", "import-job", "log-applied"].includes(
    intakeForm
  ) && field.name && field.name !== "allowDuplicate") {
    captureDraft = {
      ...captureDraft,
      [intakeForm === "import-job" ? "importUrl" : field.name]: field.value
    };
    writeIntake(session.workspaceKey, route().view, captureDraft);
    if (intakeForm === "log-applied" && field.name === "source") {
      const host = field.form.querySelector("[data-intake-matches]");
      host.dataset.source = "";
      showCaptureMatches(field.form, []);
    }
  }
  if (ev.target.id === "workspace-search") {
    const f = filters[route().view];
    if (!f) return;
    f.q = ev.target.value;
    f.page = 1;
    rememberList(route().view);
    sequence++;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => render({ preserveSearch: true }), 180);
  }
  if (ev.target.id === "version-search") {
    const filter = route().view === "resumes" ? libraryFilter : versionFilter;
    filter.q = ev.target.value;
    filter.page = 1;
    sequence++;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => render({ preserveSearch: true }), 180);
  }
  if (ev.target.id === "app-picker")
    pickerResults(ev.target.value).catch(showError);
});
async function readPostingLink(form, raw) {
  const status = form.querySelector("[data-import-status]");
  const value = String(raw || "").trim();
  if (!status || status.dataset.url === value) return;
  status.dataset.url = value;
  if (!/^(?:https?:\/\/)?[\w-]+(?:\.[\w-]+)+\/\S+$/i.test(value)) return;
  status.textContent = "Reading the posting\u2026";
  try {
    const imported = await api("import-job", {
      method: "POST",
      data: { url: /^https?:/i.test(value) ? value : "https://" + value }
    });
    if (!form.isConnected || status.dataset.url !== value) return;
    captureDraft = applyImport(captureDraft || {}, imported);
    for (const name of ["source", "company", "role", "posting"])
      form.elements[name].value = captureDraft[name];
    status.dataset.url = captureDraft.source;
    status.textContent = captureDraft.importNote;
    form.querySelector("details[data-posting] summary").textContent = postingSummary(captureDraft);
  } catch {
    if (!form.isConnected || status.dataset.url !== value) return;
    captureDraft = { ...captureDraft, importNote: "" };
    status.textContent = "Couldn\u2019t read this link. Paste the job description below.";
    form.querySelector("details[data-posting]").open = true;
  }
  writeIntake(session.workspaceKey, "log-applied", captureDraft);
}
document.addEventListener("paste", (ev) => {
  const field = ev.target;
  if (field.form?.dataset.form === "log-applied" && field.name === "source")
    setTimeout(() => void readPostingLink(field.form, field.value));
});
document.addEventListener("change", (ev) => {
  const el = ev.target, { view } = route();
  if (el.form?.dataset.form === "log-applied" && el.name === "source") {
    void checkCaptureMatches(el.form, el.value);
    void readPostingLink(el.form, el.value);
  }
  if (el.id === "intake-stage") {
    const outcome = document.getElementById("intake-outcome");
    outcome.hidden = el.value !== "result";
    outcome.querySelector("select").disabled = outcome.hidden;
  }
  if (el.matches("[data-role-file]")) {
    attachRoleFile(el.closest(".pdf-drop"), Array.from(el.files));
    return;
  }
  if (el.id === "sort" || el.id === "due") {
    const f = filters[view];
    if (el.id === "sort") f.sort = el.value;
    else f.due = el.checked;
    f.page = 1;
    rememberList(view);
    render({ focusControl: el.id });
  }
  if (el.id === "library-kind") {
    Object.assign(libraryFilter, { kind: el.value, q: "", page: 1 });
    render({ focusControl: el.id });
    return;
  }
  if (el.name === "eventPolicy")
    document.querySelector("#event-policy-details").hidden = el.value !== "custom";
  if (el.id === "stage-select")
    document.querySelector("#outcome").hidden = el.value !== "result";
  if (el.id === "point-origin") {
    const area = document.querySelector("#point-reference");
    area.hidden = el.value === "personal";
    area.querySelector("textarea").required = !area.hidden;
    document.querySelector("#source-original").textContent = {
      resume: active.packet.resume.content,
      transcript: active.resumeTranscript || "",
      posting: active.packet.posting,
      note: active.packet.note
    }[el.value] || "";
  }
});
mountDocumentTools({
  onChoose: async (id) => {
    await saveDraft(id, active.draft_note);
    go("angle/" + active.id);
  },
  onChanged: async (kind) => {
    if (kind === "transcript" && route().view === "compare") return;
    if (["kind", "rename"].includes(kind) && modal.open) modal.close();
    await render();
  },
  onError: showError
});
window.addEventListener("beforeunload", (event) => {
  const form = root.querySelector('form[data-form="angle"]');
  if (form && form.elements.note.value.trim() !== (active?.draft_note || "")) {
    event.preventDefault();
    event.returnValue = "";
  }
});
document.addEventListener("dragstart", (ev) => {
  const el = ev.target.closest("[data-drag-version]");
  if (el) ev.dataTransfer.setData("text/plain", el.dataset.dragVersion);
});
document.addEventListener("dragover", (ev) => {
  const zone = ev.target.closest(".pdf-drop");
  if (zone && ev.dataTransfer.types.includes("Files")) {
    ev.preventDefault();
    ev.dataTransfer.dropEffect = "copy";
    zone.classList.add("drag-over");
    return;
  }
  if (ev.target.closest("#drop-resume")) ev.preventDefault();
});
document.addEventListener("dragleave", (ev) => {
  const zone = ev.target.closest(".pdf-drop");
  if (zone && !zone.contains(ev.relatedTarget))
    zone.classList.remove("drag-over");
});
document.addEventListener("drop", async (ev) => {
  const folder = ev.target.closest("#drop-resume");
  const zone = ev.target.closest(".pdf-drop") || folder?.parentElement.querySelector('[data-file-kind="resume"] .pdf-drop');
  if (zone && ev.dataTransfer.files.length) {
    ev.preventDefault();
    zone.classList.remove("drag-over");
    await attachRoleFile(zone, Array.from(ev.dataTransfer.files));
    return;
  }
  if (!folder) return;
  ev.preventDefault();
  const id = ev.dataTransfer.getData("text/plain");
  if (versions.some((v) => v.id === id)) {
    try {
      await saveDraft(id, active.draft_note);
      await render();
    } catch (error) {
      showError(error);
    }
  }
});
window.addEventListener("hashchange", () => {
  if (modal.open) modal.close();
  clearTimeout(searchTimer);
  window.scrollTo(0, 0);
  render();
});
async function checkWorkspace() {
  if (!session || switchingWorkspace || accountPending) return;
  try {
    const current = await api("session");
    bindWorkspace(current.workspaceKey);
  } catch {
  }
}
window.addEventListener("pageshow", (event) => {
  if (event.persisted) void checkWorkspace();
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") void checkWorkspace();
});
render();
