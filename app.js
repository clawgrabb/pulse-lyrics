"use strict";
const $ = (s) => document.querySelector(s);
const paths = {
  library: "M4 4v16M9 4v16M14 5l6 14",
  check: "M20 12a8 8 0 1 1-8-8h3M9 11l3 3 9-10",
  gear: "M9 3l1-1h4l1 3 3 1 2 0 2 4-2 2v2l1 2-2 4-3-1-2 1-1 2H9l-1-3-3-1-2-1-1-4 2-2V9L3 7l3-3 2 1z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  filter: "M3 6h18M6 12h12M9 18h6",
  sort: "M7 20V4l-4 4m4-4 4 4m6-4v16l-4-4m4 4 4-4",
  down: "M6 9l6 6 6-6",
  open: "M10 5H4v15h15v-6M14 4h6v6m0-6L10 14",
  people:
    "M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-1a8 6 0 0 1 16 0v1M17 5q6 3 0 6m2 3q4 2 3 6",
  word: "M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4",
  line: "M3 6h18M3 12h13M3 18h8",
  text: "M5 8V5h14v3m-7-3v15m-4 0h8",
  none: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M6 6l12 12",
};
function icon(k, n = 18) {
  let body = `<path d="${paths[k]}"/>`;
  if (k === "spotify")
    body =
      '<circle cx="12" cy="12" r="11" fill="currentColor" stroke="none"/><path stroke="white" d="M5 9q7-2 14 1M6 12q6-2 12 1m-11 2q5-1.5 10 1"/>';
  if (k === "apple")
    body =
      '<rect x="1" y="1" width="22" height="22" rx="5" stroke="none" fill="#fa425c"/><path stroke="white" d="M10 17V8l8-2v9M10 10l8-2"/><path stroke="white" stroke-width="4" d="M8 17h-.5m9-2h-1"/>';
  return `<svg aria-hidden="true" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none">${body}</svg>`;
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) =>
    el.insertAdjacentHTML(
      "afterbegin",
      icon(el.dataset.icon, el.id === "connect" ? 22 : 18),
    ),
  );
for (const [id, key] of [
  ["find", "search"],
  ["sourceBox", "filter"],
  ["sortBox", "sort"],
]) {
  $("#" + id).insertAdjacentHTML("afterbegin", icon(key));
  if (id !== "find")
    $("#" + id).insertAdjacentHTML("beforeend", icon("down", 15));
}
function paint() {
  const c = $("#wave"),
    g = c.getContext("2d"),
    w = (c.width = c.clientWidth * 2),
    h = (c.height = c.clientHeight * 2);
  const grad = g.createLinearGradient(w * 0.28, 0, w, 0);
  ["#ff552200", "#ff5e3250", "#ff653a", "#ffae88", "#ff4927"].forEach((v, i) =>
    grad.addColorStop(i / 4, v),
  );
  g.strokeStyle = grad;
  for (let j = 0; j < 70; j++) {
    const z = j / 69;
    g.beginPath();
    for (let x = w * 0.28; x <= w; x += 2) {
      const t = x / w,
        f = Math.sin(t * 17 + 1.6 + z * 2.5),
        a = Math.exp(-((t - 0.79) ** 2) * 18);
      g.lineTo(
        x,
        h *
          (0.51 +
            a *
              (0.34 * f + 0.14 * Math.sin(t * 32 - z * 3) + 0.38 * (z - 0.5))),
      );
    }
    g.globalAlpha = 0.32 + 0.4 * z;
    g.lineWidth = 1.25;
    g.stroke();
  }
}
new ResizeObserver(paint).observe($("#hero"));
const states = [
  "Word sync",
  "Line sync",
  "Text only",
  "No lyrics",
  "Unchecked",
  "Error",
];
const colors = [
  "#58d9aa",
  "#ffba64",
  "#bc9afa",
  "#ff8285",
  "#a7afc2",
  "#ff8285",
];
const providers = ["Apple Music", "Community", "None", "Unknown", "Local TTML"];
const demo = [
  [
    "Blinding Lights",
    "The Weeknd",
    "After Hours",
    2020,
    "0VjIjW4GlUZAMYd2vXMi3b",
    98,
    0,
    0,
    "#e73224",
  ],
  [
    "BIRDS OF A FEATHER",
    "Billie Eilish",
    "HIT ME HARD AND SOFT",
    2024,
    "6dOtVTDdiauQNBQEDOtlAB",
    96,
    1,
    1,
    "#357aa5",
  ],
  [
    "Die With A Smile",
    "Lady Gaga, Bruno Mars",
    "Die With A Smile",
    2024,
    "2plbrEY59IikOBgBGLjaoe",
    95,
    0,
    1,
    "#efb06c",
  ],
  ["Snooze", "SZA", "SOS", 2022, "4iZ4pt7kvcaH6Yo8UoZ4s2", 93, 2, 0, "#3b61b9"],
  [
    "Starboy",
    "The Weeknd, Daft Punk",
    "Starboy",
    2016,
    "7MXVkk9YMctZqd1Srtv4MB",
    92,
    3,
    2,
    "#c82040",
  ],
  [
    "As It Was",
    "Harry Styles",
    "Harry’s House",
    2022,
    "4Dvkj6JhhA12EX05fT7y2e",
    91,
    1,
    0,
    "#d29862",
  ],
  [
    "Heat Waves",
    "Glass Animals",
    "Dreamland",
    2020,
    "3USxtqRwSYz57Ewm6wWRMp",
    89,
    0,
    1,
    "#cf74d9",
  ],
  [
    "Sweater Weather",
    "The Neighbourhood",
    "I Love You.",
    2013,
    "2QjOHCTQ1Jl3zawyYOpxh6",
    88,
    1,
    1,
    "#bfbfbc",
  ],
  [
    "Cruel Summer",
    "Taylor Swift",
    "Lover",
    2019,
    "1BxfuPKGuaTgP7aM0Bbdwr",
    87,
    0,
    0,
    "#ffacca",
  ],
  [
    "Nights",
    "Frank Ocean",
    "Blonde",
    2016,
    "7eqoqGkKwgOaWNNHx90uEZ",
    86,
    3,
    2,
    "#84b889",
  ],
  [
    "Levitating",
    "Dua Lipa",
    "Future Nostalgia",
    2020,
    "39LLxExYz6ewLAcYrzQQyP",
    85,
    2,
    1,
    "#4357de",
  ],
  [
    "Yellow",
    "Coldplay",
    "Parachutes",
    2000,
    "3AJwUDP919kvQ9QcozQPxg",
    84,
    0,
    0,
    "#ffaa24",
  ],
].map(([title, artist, album, year, id, pop, status, source, c], i) => {
  const artwork = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="a" x2=".2" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="#101018"/></linearGradient></defs><rect width="80" height="80" fill="url(#a)"/><g transform="rotate(${i * 37} 40 40)"><circle cx="40" cy="32" r="${18 + (i % 4) * 4}" fill="${i % 2 ? "#fff9df" : "#191420"}"/>${Array.from({ length: 16 }, (_, j) => `<path stroke="${c}" stroke-width="2" d="M0 ${33 + j * 3}q20 ${-j * 3} 40 0t40 0"/>`).join("")}</g></svg>`;
  return {
    title,
    artist,
    album,
    year,
    id,
    pop,
    status,
    source,
    img: "data:image/svg+xml," + encodeURIComponent(artwork),
    added: (i * 7) % 13,
  };
});
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
let tracks = demo,
  personal = false,
  filter = -1,
  page = 0,
  view = [],
  revision = 0,
  client = localStorage.client || "";
const query = $("#find input"),
  source = $("#source"),
  sort = $("#sort"),
  modal = $("dialog"),
  notice = $("#notice");
const key = (t) => (tracks === demo ? "sample:" : "track:") + t.id;
const done = (t) => localStorage[key(t)] === "yes";
const link = (t) => "https://open.spotify.com/track/" + t.id;
function render() {
  let list = tracks.filter((t) => !personal || done(t));
  $("h1").textContent = personal ? "My timings" : "Liked Songs";
  $("#library").classList.toggle("active", !personal);
  $("#mine").classList.toggle("active", personal);
  $("#eyebrow").innerHTML =
    "<span></span>" + (tracks === demo ? "Demo library" : "Spotify library");
  $("#connect").innerHTML =
    icon("spotify", 22) + (tracks === demo ? "Connect Spotify" : "Disconnect");
  $("#connect").ariaLabel = $("#connect").textContent;
  $("#summary").textContent =
    `${tracks.length} songs   ·   ${tracks.filter(done).length} timed by me   ·   ${tracks.filter((t) => [1, 2, 3].includes(t.status) && !done(t)).length} need timing`;
  $("#filters").innerHTML = [-1, 0, 1, 2, 3, 4, 5]
    .filter((k) => k < 4 || list.some((t) => t.status === k) || filter === k)
    .map(
      (k) =>
        `<button data-filter="${k}" class="${filter === k ? "selected" : ""}">${k < 0 ? "All songs" : `<span class="dot" style="color:${colors[k]}"></span>${states[k]}`} <small>${k < 0 ? list.length : list.filter((t) => t.status === k).length}</small></button>`,
    )
    .join("");
  view = list.filter(
    (t) =>
      (filter < 0 || t.status === filter) &&
      (!source.value || source.value === providers[t.source]) &&
      [t.title, t.artist, t.album]
        .join(" ")
        .toLowerCase()
        .includes(query.value.trim().toLowerCase()),
  );
  const by = sort.value;
  view.sort((a, b) =>
    by === "pop"
      ? (b.pop ?? -1) - (a.pop ?? -1)
      : by === "recent"
        ? b.added - a.added
        : a[by].localeCompare(b[by]),
  );
  page = Math.max(0, Math.min(page, Math.ceil(view.length / 50) - 1));
  $("#rows").innerHTML =
    view
      .slice(page * 50, page * 50 + 50)
      .map((t, i) => {
        const s = t.status,
          p = t.source,
          n = i + page * 50;
        return `<div class="row"><span>${n + 1}</span>
<button class="song" data-item="${n}" title="Inspect timing · ${esc(t.album)}"><img alt="" src="${esc(t.img || "mark.svg")}"><span><b>${esc(t.title)}</b><em>${esc(t.artist)}</em></span></button>
<div class="album"><span>${esc(t.album)}</span><em>${esc(t.year)}</em></div>
<div class="score">${t.pop == null ? "—" : `<i style="--p:${t.pop}%"></i>${t.pop}`}</div>
<span class="pill" style="--c:${colors[s]}">${icon(["word", "line", "text", "none", "search", "none"][s], 14)}${states[s]}</span>
<div class="provider">${p < 2 ? icon(p ? "people" : "apple", 16) : ""}${p === 2 ? "—" : providers[p]}</div>
<a class="open" href="${link(t)}" target="_blank" rel="noreferrer" aria-label="Open ${esc(t.title)} in Spotify">Open ${icon("open", 15)}</a>
<input type="checkbox" data-item="${n}" aria-label="Timed ${esc(t.title)}" ${done(t) ? "checked" : ""}></div>`;
      })
      .join("") ||
    `<div class="empty">${personal && !list.length ? "Tick Done beside a song in Library to add it here." : "No matches. Try a different search or filter."}</div>`;
  $("#count").textContent =
    `${view.length} songs • ${tracks === demo ? "Sample scores and lyric statuses" : "Spotify"}`;
  $("#pages").innerHTML =
    view.length > 50
      ? `<button ${page ? "" : "disabled"}>Previous</button>${page + 1} / ${Math.ceil(view.length / 50)}<button ${page * 50 + 50 >= view.length ? "disabled" : ""}>Next</button>`
      : "";
  $("#exportBtn").disabled = !view.length;
}
function reset(m = false) {
  personal = m;
  filter = -1;
  page = 0;
  source.value = query.value = "";
  render();
}
$("#pages").onclick = (e) => {
  if (e.target.matches("button")) {
    page += e.target.textContent === "Next" ? 1 : -1;
    render();
    $("#tools").scrollIntoView();
  }
};
$("#library").onclick = () => reset();
$("#mine").onclick = () => reset(true);
$("#filters").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    filter = +b.dataset.filter;
    page = 0;
    render();
  }
};
query.oninput =
  source.onchange =
  sort.onchange =
    () => {
      page = 0;
      render();
    };
$("#rows").onchange = (e) => {
  localStorage[key(view[e.target.dataset.item])] = e.target.checked
    ? "yes"
    : "no";
  render();
};
$("#exportBtn").onclick = () => {
  const csv = [
    [
      "Song",
      "Artist",
      "Album",
      "Year",
      "Popularity",
      "Status",
      "Provider",
      "Done",
      "Spotify",
      "Mode",
    ],
    ...view.map((t) => [
      t.title,
      t.artist,
      t.album,
      t.year,
      t.pop,
      states[t.status],
      providers[t.source],
      done(t),
      link(t),
      tracks === demo ? "Sample" : "Live",
    ]),
  ]
    .map((row) =>
      row
        .map(
          (v) =>
            '"' +
            String(v ?? "")
              .replace(/^[\s]*[=+\-@]/, "'$&")
              .replaceAll('"', '""') +
            '"',
        )
        .join(","),
    )
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv" }));
  a.download = "pulse.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};
function show(html) {
  $("article").innerHTML = html;
  modal.showModal();
}
$("#close").onclick = () => modal.close();
function classify(xml) {
  if (!xml || /<!DOCTYPE/i.test(xml))
    throw Error("Expected TTML without a document type.");
  const doc = new DOMParser().parseFromString(xml, "application/xml");
  const elements = (node, name) =>
    Array.from(node.getElementsByTagNameNS("*", name));
  if (
    doc.documentElement.localName !== "tt" ||
    !elements(doc, "body").length ||
    elements(doc, "parsererror").length
  )
    throw Error("Invalid TTML. Select a file with a tt root and body.");
  const lines = elements(elements(doc, "body")[0], "p").filter((p) =>
    p.textContent.trim(),
  );
  const timed = (x) =>
    /^(?:\d+(?::\d{2}){1,2}(?:\.\d+)?|\d+(?:\.\d+)?(?:ms|s|m|h|f|t))$/.test(
      x.getAttribute("begin")?.trim(),
    );
  if (!lines.length) return 3;
  if (
    lines.some(
      (p) =>
        new Set(
          elements(p, "span")
            .filter(
              (s) =>
                s.textContent.trim() && timed(s) && !elements(s, "span").length,
            )
            .map((s) => s.getAttribute("begin")),
        ).size > 1,
    )
  )
    return 0;
  return lines.some((p) => timed(p) || elements(p, "span").some(timed)) ? 1 : 2;
}
$("#rows").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const t = view[b.dataset.item];
  show(`<h2>${esc(t.title)}</h2><p>${esc(t.artist)} · ${esc(t.album)} (${esc(t.year)})</p>
<p>${states[t.status]} · ${providers[t.source]} · Popularity ${t.pop ?? "unavailable"}</p>
<a href="${link(t)}" target="_blank" rel="noreferrer">Open in Spotify ↗</a>
<h3>Inspect a TTML file</h3>
<p>Check timing on this device. Only the status is saved. Word sync indicates multiple timed segments in a line. Listen separately to verify accuracy.</p>
<input type="file" accept=".ttml,.xml" aria-label="Inspect TTML"><p id="result" role="status"></p>
<button class="primary" id="save" disabled>Use local result</button>
${t.source === 4 ? '<button class="secondary" id="undo">Remove local result</button>' : ""}
<a href="https://tool.spicylyrics.org/" target="_blank" rel="noreferrer">Open Spicy Lyrics TTML Tool ↗</a>`);
  const save = $("#save"),
    result = $("#result");
  $("article input").onchange = async (e) => {
    save.disabled = true;
    try {
      const file = e.target.files[0];
      if (!file) return;
      if (file.size > 5000000) throw Error("File exceeds 5 MB.");
      const status = classify(await file.text());
      result.textContent = "Detected " + states[status];
      save.disabled = false;
      save.onclick = () => {
        localStorage["xml:" + key(t)] = status;
        applyLocal(t);
        render();
        modal.close();
      };
    } catch (err) {
      result.textContent = err.message;
    }
  };
  if ($("#undo"))
    $("#undo").onclick = () => {
      localStorage.removeItem("xml:" + key(t));
      Object.assign(t, t.original);
      render();
      modal.close();
    };
};
function applyLocal(t) {
  if (t.source !== 4) t.original = { status: t.status, source: t.source };
  const v = localStorage.getItem("xml:" + key(t));
  if (v !== null) {
    t.status = Number(v);
    t.source = 4;
  }
}
const base = "http://127.0.0.1:8787/",
  local = location.origin + "/" === base;
let configured = false;
function settings() {
  show(`<h2>Connections</h2>
<h3>Spotify</h3>
${
  local
    ? `<p>Register <b>${base}</b> as a redirect URI in your <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noreferrer">Spotify dashboard ↗</a>. Enter the public client ID only. Pulse requests read access to Liked Songs.</p>
<label>Spotify client ID<input id="cid" placeholder="32-character client ID" value="${esc(client)}" maxlength="32"></label>
<button id="login" class="primary">Continue with Spotify</button><p id="warning"></p>`
    : `<p>To connect, run Start Pulse.cmd from the project folder or use node server.mjs, then open <a href="${base}">${base}</a>.</p>`
}
<h3>Spicy Lyrics</h3><p>${configured ? "Configured. Scan sends Spotify track IDs to the configured service." : "Awaiting API access. Keep your key in the server’s .env file. You can inspect local TTML by clicking a song."}</p>
${configured && tracks !== demo ? '<button class="secondary" id="scan">Scan library</button>' : ""}
<p>Demo scores and sync labels are examples. Done checkmarks are stored in this browser.</p>`);
  if ($("#login"))
    $("#login").onclick = () => {
      const id = $("#cid").value.trim();
      if (!/^[a-z0-9]{32}$/i.test(id))
        return ($("#warning").textContent = "Check your Spotify client ID.");
      client = localStorage.client = id;
      login();
    };
  if ($("#scan"))
    $("#scan").onclick = () => {
      modal.close();
      scan();
    };
}
$("#settings").onclick = settings;
$("#connect").onclick = () => {
  if (tracks === demo) return settings();
  revision++;
  sessionStorage.removeItem("token");
  tracks = demo;
  notice.textContent = "";
  sort.options[0].disabled = false;
  sort.value = "pop";
  reset();
};
const encode = (bytes) =>
  btoa(String.fromCharCode(...bytes))
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
async function login() {
  const verifier = (sessionStorage.verifier = encode(
    crypto.getRandomValues(new Uint8Array(48)),
  ));
  const state = (sessionStorage.state = crypto.randomUUID());
  const challenge = encode(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)),
    ),
  );
  location.href =
    "https://accounts.spotify.com/authorize?" +
    new URLSearchParams({
      client_id: client,
      response_type: "code",
      redirect_uri: base,
      scope: "user-library-read",
      state,
      code_challenge_method: "S256",
      code_challenge: challenge,
    });
}
async function load() {
  if (!local) return;
  configured = (await (await fetch("/config")).json()).enabled;
  const url = new URLSearchParams(location.search);
  if (url.has("code") || url.has("error")) {
    history.replaceState({}, "", base);
    if (
      url.has("error") ||
      !sessionStorage.state ||
      url.get("state") !== sessionStorage.state
    )
      throw Error("Authorization cancelled or expired. Connect again.");
    sessionStorage.removeItem("state");
    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      body: new URLSearchParams({
        grant_type: "authorization_code",
        client_id: client,
        code: url.get("code"),
        redirect_uri: base,
        code_verifier: sessionStorage.verifier,
      }),
    });
    sessionStorage.removeItem("verifier");
    if (!response.ok)
      throw Error("Could not sign in. Check the client ID and redirect URI.");
    sessionStorage.token = (await response.json()).access_token;
  }
  if (!sessionStorage.token) return;
  const songs = new Map();
  let offset = 0;
  do {
    notice.textContent = "Reading Liked Songs… " + offset;
    const res = await fetch(
      "https://api.spotify.com/v1/me/tracks?limit=50&offset=" + offset,
      { headers: { Authorization: "Bearer " + sessionStorage.token } },
    );
    if (!res.ok)
      throw Error(
        res.status === 429
          ? "Spotify rate limit reached. Try again in " +
              (res.headers.get("Retry-After") || 60) +
              " seconds."
          : "Spotify returned " +
              res.status +
              ". Reconnect and check app access.",
      );
    const data = await res.json();
    for (const item of data.items) {
      const t = item.track;
      if (!t?.id || t.is_local) continue;
      songs.set(t.id, {
        id: t.id,
        title: t.name,
        album: t.album.name,
        artist: t.artists.map((a) => a.name).join(", "),
        img: t.album.images.at(-1)?.url,
        year: t.album.release_date?.slice(0, 4),
        pop: Number.isFinite(t.popularity) ? t.popularity : null,
        added: Date.parse(item.added_at),
        status: 4,
        source: 3,
      });
    }
    offset += data.items.length;
    if (!data.next || !data.items.length) break;
  } while (true);
  tracks = [...songs.values()];
  tracks.forEach(applyLocal);
  const available = tracks.some((t) => t.pop !== null);
  sort.options[0].disabled = !available;
  sort.value = available ? "pop" : "recent";
  notice.textContent =
    (available
      ? ""
      : "Spotify omitted popularity scores. Showing recently liked first. ") +
    (configured
      ? "Open Settings to scan for lyrics."
      : "Lyrics API offline. Click a song to check a local TTML file.");
  reset();
}
async function scan() {
  const run = ++revision;
  let failed = 0;
  for (const [i, t] of tracks.entries()) {
    if (run !== revision) return;
    if (t.source === 4) continue;
    notice.textContent = "Checking lyrics… " + (i + 1) + " / " + tracks.length;
    try {
      const res = await fetch("/lyrics/" + t.id, {
        headers: { "X-Pulse": "scan" },
      });
      if (run !== revision) return;
      if ([401, 403, 429].includes(res.status)) {
        notice.textContent =
          "Scan paused. Check API access and rate limits (" + res.status + ").";
        return;
      }
      if (!res.ok) throw Error();
      const data = await res.json();
      const status = data.ttml
        ? classify(data.ttml)
        : ["word", "line", "text", "none"].indexOf(data.status);
      if (status < 0) throw Error();
      if (t.source !== 4) {
        t.status = status;
        t.source =
          status === 3 ? 2 : ({ apple: 0, community: 1 }[data.source] ?? 3);
        applyLocal(t);
      }
    } catch {
      if (t.source !== 4) {
        t.status = 5;
        t.source = 3;
        failed++;
      }
    }
    if (run !== revision) return;
    if (i % 5 === 0) render();
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  if (run === revision) {
    render();
    notice.textContent = "Scan finished. " + failed + " errors.";
  }
}
demo.forEach(applyLocal);
render();
load().catch((e) => {
  sessionStorage.removeItem("token");
  notice.textContent = e.message;
});
