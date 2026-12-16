// Hackers Box - everything runs in the browser against simulated targets. No real system is touched.
const DATA = {"H": {"view-source": "ac13c25ac50aeb2290688e7ec10ddd52640e35e7fd6f413bea6ecc4c135b3d7f", "base64": "3d61992d6227c13d12726c6f0f96544ec46504d9406f9fe856ca7b191565db04", "caesar": "3b2222a4ea2c089346a5aabaa4ac1be6849528feddb9db5f684228af66a61cd9", "hex": "7a0a48c0dd4b6b30368aa02c904a0f52b22a9a27349ce46f6245bc7cf5311514", "chain": "96773acb40cce1b48bf3c45a7d1fc12842a51b808c6260985e1fe555dc45bad1", "cookie": "aec0c94328403b8d209b97571e1b98f37665478a6d1566d255b7777b7c4f4b6c", "storage": "f2f7f319ee21b87d62371868e0438e431dadcb99a333b78f5d53cbe60e26dffa", "console": "f5434f4b03f282f0ae46d348e338581f29089e4ac2cc32aa44677e836d644019", "jwt": "46e1efee357e39803c5c863669e3d72be93923faa320492778d1112f66a6d039", "hash": "2fe480f445efeb87d59da07182f90f74e6d0e50495720c95c5a8086d9b205551", "logs": "a616745d56e5e540d63d89358951c9a42810483d35dd1e07814479324680211e", "term1": "f70dc0aa496ca58ca009f9268c456f653ae633bd876834ae3f5d2f6303570da2", "term2": "250ae9419ee27ebb9fff59417b59aceef684a9f0ba61e2c88b463276f1e4761c"}, "D": {"base64": "SEJ7YmFzZTY0X2lzX25vdF9lbmNyeXB0aW9ufQ==", "caesar": "MG{hfjxfw_btzqi_gj_uwtzi}", "hex": "48427b6865785f69735f6a7573745f616e6f746865725f616c7068616265747d", "chain": "VU97eW5scmVmX3l2eHJfbmFfYmF2YmF9", "cookie": "SEJ7Y29va2llc19hcmVfbm90X2FfdmF1bHR9", "storage": "48427b646576746f6f6c735f6170706c69636174696f6e5f7461627d", "console": "SEJ7dGhlX2NvbnNvbGVfcmVtZW1iZXJzfQ==", "jwt": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJndWVzdCIsInJvbGUiOiJ2aWV3ZXIiLCJub3RlIjoiSEJ7and0c19hcmVfZW5jb2RlZF9ub3RfZW5jcnlwdGVkfSJ9.c2lnbmF0dXJlLW5vdC12ZXJpZmllZA"}, "LOG": ["Dec 08 03:10:05 srv sshd[2200]: Accepted publickey for deploy from 192.0.2.10 port 50122 ssh2", "Dec 08 03:10:11 srv sshd[2201]: Failed password for root from 203.0.113.5 port 54209 ssh2", "Dec 08 03:10:20 srv sshd[2202]: Failed password for admin from 198.51.100.23 port 50611 ssh2", "Dec 08 03:10:23 srv sshd[2203]: Failed password for admin from 198.51.100.23 port 44943 ssh2", "Dec 08 03:10:26 srv sshd[2204]: Failed password for admin from 198.51.100.23 port 52937 ssh2", "Dec 08 03:10:29 srv sshd[2205]: Failed password for admin from 198.51.100.23 port 41582 ssh2", "Dec 08 03:10:32 srv sshd[2206]: Failed password for admin from 198.51.100.23 port 42373 ssh2", "Dec 08 03:10:35 srv sshd[2207]: Failed password for admin from 198.51.100.23 port 57559 ssh2", "Dec 08 03:10:38 srv sshd[2208]: Failed password for admin from 198.51.100.23 port 43084 ssh2", "Dec 08 03:10:41 srv sshd[2209]: Failed password for admin from 198.51.100.23 port 51982 ssh2", "Dec 08 03:10:44 srv sshd[2210]: Failed password for admin from 198.51.100.23 port 59096 ssh2", "Dec 08 03:10:47 srv sshd[2211]: Failed password for admin from 198.51.100.23 port 41900 ssh2", "Dec 08 03:10:50 srv sshd[2212]: Failed password for admin from 198.51.100.23 port 56627 ssh2", "Dec 08 03:10:53 srv sshd[2213]: Failed password for admin from 198.51.100.23 port 47035 ssh2", "Dec 08 03:10:56 srv sshd[2214]: Failed password for admin from 198.51.100.23 port 41228 ssh2", "Dec 08 03:10:59 srv sshd[2215]: Failed password for admin from 198.51.100.23 port 42816 ssh2", "Dec 08 03:11:10 srv sshd[2216]: Failed password for root from 203.0.113.5 port 53702 ssh2", "Dec 08 03:11:30 srv sshd[2217]: Accepted password for julius from 192.0.2.44 port 49988 ssh2", "Dec 08 03:12:18 srv sshd[2218]: Failed password for root from 203.0.113.5 port 42289 ssh2", "Dec 08 03:12:30 srv sshd[2219]: Accepted publickey for deploy from 192.0.2.10 port 50171 ssh2"], "AUTH": ["Dec 08 04:00:00 hackersbox dhclient[986]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:00:17 hackersbox ntpd[977]: adjusting local clock by 0.899 s", "Dec 08 04:01:34 hackersbox dhclient[562]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:01:51 hackersbox ntpd[975]: adjusting local clock by 0.701 s", "Dec 08 04:02:08 hackersbox sshd[289]: Connection closed by 192.0.2.10 port 923 [preauth]", "Dec 08 04:02:25 hackersbox ntpd[587]: adjusting local clock by 0.744 s", "Dec 08 04:03:42 hackersbox CRON[196]: (root) CMD (run-parts /etc/cron.hourly)", "Dec 08 04:03:59 hackersbox dhclient[410]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:04:16 hackersbox CRON[192]: (root) CMD (run-parts /etc/cron.hourly)", "Dec 08 04:04:33 hackersbox ntpd[929]: adjusting local clock by 0.810 s", "Dec 08 04:05:50 hackersbox kernel: eth0: link up", "Dec 08 04:05:07 hackersbox systemd-logind[563]: New session 769 of user hacker.", "Dec 08 04:06:24 hackersbox CRON[738]: (root) CMD (run-parts /etc/cron.hourly)", "Dec 08 04:06:41 hackersbox kernel: eth0: link up", "Dec 08 04:07:58 hackersbox ntpd[164]: adjusting local clock by 0.160 s", "Dec 08 04:07:15 hackersbox kernel: eth0: link up", "Dec 08 04:08:32 hackersbox sshd[347]: Connection closed by 192.0.2.10 port 714 [preauth]", "Dec 08 04:08:49 hackersbox kernel: eth0: link up", "Dec 08 04:09:06 hackersbox dhclient[434]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:09:23 hackersbox dhclient[705]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:10:40 hackersbox sshd[631]: Connection closed by 192.0.2.10 port 339 [preauth]", "Dec 08 04:10:57 hackersbox systemd[1]: Reloading.", "Dec 08 04:11:14 hackersbox dhclient[104]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:11:31 hackersbox systemd[1]: Started Daily apt download activities.", "Dec 08 04:12:48 hackersbox dhclient[770]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:12:05 hackersbox systemd[1]: Reloading.", "Dec 08 04:13:22 hackersbox systemd-logind[664]: New session 960 of user hacker.", "Dec 08 04:13:39 hackersbox systemd[1]: Started Daily apt download activities.", "Dec 08 04:14:56 hackersbox systemd[1]: Reloading.", "Dec 08 04:14:33 hackersbox cron[884]: (root) CMD (/usr/local/bin/backup.sh --note \"HB{grep_finds_needles_in_haystacks}\")", "Dec 08 04:14:13 hackersbox kernel: [UFW BLOCK] IN=eth0 SRC=203.0.113.99 DST=10.0.0.5", "Dec 08 04:15:30 hackersbox sshd[625]: Connection closed by 192.0.2.10 port 395 [preauth]", "Dec 08 04:15:47 hackersbox kernel: eth0: link up", "Dec 08 04:16:04 hackersbox systemd[1]: Started Daily apt download activities.", "Dec 08 04:16:21 hackersbox systemd[1]: Started Daily apt download activities.", "Dec 08 04:17:38 hackersbox systemd-logind[210]: New session 966 of user hacker.", "Dec 08 04:17:55 hackersbox systemd[1]: Reloading.", "Dec 08 04:18:12 hackersbox systemd-logind[168]: New session 117 of user hacker.", "Dec 08 04:18:29 hackersbox kernel: eth0: link up", "Dec 08 04:19:46 hackersbox sshd[314]: Connection closed by 192.0.2.10 port 153 [preauth]", "Dec 08 04:19:03 hackersbox dhclient[484]: DHCPREQUEST for 10.0.0.5 on eth0", "Dec 08 04:20:20 hackersbox systemd-logind[529]: New session 174 of user hacker.", "Dec 08 04:20:37 hackersbox sshd[897]: Connection closed by 192.0.2.10 port 791 [preauth]", "Dec 08 04:21:54 hackersbox systemd[1]: Reloading.", "Dec 08 04:21:11 hackersbox kernel: [UFW BLOCK] IN=eth0 SRC=203.0.113.99 DST=10.0.0.5", "Dec 08 04:22:28 hackersbox systemd[1]: Started Daily apt download activities.", "Dec 08 04:22:45 hackersbox systemd[1]: Reloading."]};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const SUPABASE_URL = "https://sklwiwhlzjwaydwhppnf.supabase.co", SUPABASE_KEY = "sb_publishable_ZN8OmEX99eZtf_GeUs5dZg_PLVd1hUG";

// ------------------------------------------------------------------ sha-256 (WebCrypto, with a plain fallback)
function sha256js(str) {
  const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  const b = [...new TextEncoder().encode(str)], l = b.length * 8; b.push(0x80); while (b.length % 64 !== 56) b.push(0);
  for (let i = 7; i >= 0; i--) b.push(i > 3 ? 0 : (l >>> (i * 8)) & 255);
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19], rr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < b.length; o += 64) {
    const w = []; for (let i = 0; i < 16; i++) w[i] = (b[o+i*4] << 24) | (b[o+i*4+1] << 16) | (b[o+i*4+2] << 8) | b[o+i*4+3];
    for (let i = 16; i < 64; i++) { const s0 = rr(w[i-15],7) ^ rr(w[i-15],18) ^ (w[i-15] >>> 3), s1 = rr(w[i-2],17) ^ rr(w[i-2],19) ^ (w[i-2] >>> 10); w[i] = (w[i-16] + s0 + w[i-7] + s1) | 0; }
    let [a, bb, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) { const S1 = rr(e,6) ^ rr(e,11) ^ rr(e,25), ch = (e & f) ^ (~e & g), t1 = (h + S1 + ch + K[i] + w[i]) | 0, S0 = rr(a,2) ^ rr(a,13) ^ rr(a,22), mj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (S0 + mj) | 0; h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0; }
    [a, bb, c, d, e, f, g, h].forEach((v, i) => (H[i] = (H[i] + v) | 0));
  }
  return H.map((x) => (x >>> 0).toString(16).padStart(8, "0")).join("");
}
async function digest(algo, str) {
  if (globalThis.crypto?.subtle) { const d = await crypto.subtle.digest(algo, new TextEncoder().encode(str)); return [...new Uint8Array(d)].map((x) => x.toString(16).padStart(2, "0")).join(""); }
  if (algo === "SHA-256") return sha256js(str);
  return "(needs a secure https page)";
}
const sha256 = (s) => digest("SHA-256", s);

// ------------------------------------------------------------------ encoders
const enc = {
  b64e: (s) => { const u = new TextEncoder().encode(s); let t = ""; u.forEach((c) => (t += String.fromCharCode(c))); return btoa(t); },
  b64d: (s) => new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(atob(s.trim()), (c) => c.charCodeAt(0))),
  hexe: (s) => [...new TextEncoder().encode(s)].map((x) => x.toString(16).padStart(2, "0")).join(""),
  hexd: (s) => { const h = s.replace(/\s+/g, ""); if (h.length % 2 || /[^0-9a-f]/i.test(h)) throw 0; return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(h.match(/../g) || [], (x) => parseInt(x, 16))); },
  rot13: (s) => s.replace(/[a-z]/gi, (c) => { const b = c <= "Z" ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + 13) % 26) + b); }),
  bine: (s) => [...new TextEncoder().encode(s)].map((x) => x.toString(2).padStart(8, "0")).join(" "),
  bind: (s) => { const p = s.trim().split(/\s+/); if (p.some((x) => !/^[01]{8}$/.test(x))) throw 0; return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(p, (x) => parseInt(x, 2))); },
};

// ------------------------------------------------------------------ challenges
const D = DATA.D, FLAGHASH = DATA.H;
const CH = [
  { id: "view-source", cat: "Web", title: "Read the Room", pts: 50, desc: "Every web page is a conversation your browser can read. A flag is hiding in the page source of this very page, near the challenge arena. Press Ctrl+U (or right-click, View page source).", hint: "Press Ctrl+F in the source and search for HB{" },
  { id: "base64", cat: "Crypto", title: "Not Encryption", pts: 50, desc: "Someone 'protected' this secret. It looks scrambled, but it is only encoded.", pre: D.base64, hint: "The = signs at the end are a famous clue. Use the Toolbox." },
  { id: "hex", cat: "Crypto", title: "Hex Appeal", pts: 50, desc: "Computers love hexadecimal. Can you read it?", pre: D.hex, hint: "Every two hex characters make one letter. The Toolbox decodes hex." },
  { id: "caesar", cat: "Crypto", title: "Hail Caesar", pts: 75, desc: "A classic shift cipher. Flags always start with HB{ so compare the first letters of the ciphertext with that.", pre: D.caesar, hint: "H became M. How many steps is that? Shift every letter back." },
  { id: "chain", cat: "Crypto", title: "Layers", pts: 150, desc: "Two layers of obfuscation were applied: first ROT13 on the flag, then Base64 on the result. Peel them off in reverse order.", pre: D.chain, hint: "Decode Base64 first, then apply ROT13 to the result." },
  { id: "cookie", cat: "Web", title: "Cookie Monster", pts: 100, desc: "When you opened this page, a cookie called hb_snack was set in your browser. Find it with your browser's developer tools (F12, then Application, then Cookies), then decode the value.", hint: "The value is Base64. Cookies are visible to whoever owns the browser, so never keep secrets in them." },
  { id: "storage", cat: "Web", title: "Local Vault", pts: 100, desc: "This page stored an item called hb_vault in your browser's Local Storage. Find it in developer tools (F12, Application, Local Storage) and decode it.", hint: "The value is hexadecimal text." },
  { id: "console", cat: "Web", title: "Console Whisper", pts: 100, desc: "Developers often leave messages in the browser console. Open it (F12, then Console) and read what this page said when it loaded. Reload the page if the console was empty.", hint: "The message ends with Base64 text." },
  { id: "jwt", cat: "Web", title: "Token Peek", pts: 175, desc: "Login systems often use JSON Web Tokens (JWT). This one was issued to a guest. Read what is inside it. You do not need to break anything: look closely.", pre: D.jwt, hint: "A JWT has 3 parts separated by dots. The middle part is Base64URL. Try the JWT decoder in the Toolbox." },
  { id: "hash", cat: "Crypto", title: "Weak Link", pts: 100, desc: "This is an MD5 hash of a famously weak password. Work out the original word. The flag is HB{that_word}.", pre: "5f4dcc3b5aa765d61d8327deb882cf99", hint: "Hashes cannot be reversed, but common passwords have been hashed millions of times. Think of the most common password in the world." },
  { id: "logs", cat: "Blue Team", title: "Who Is Knocking?", pts: 200, desc: "You are a defender reading a server's SSH log. One address is guessing passwords again and again. Find it. The flag is HB{ip_address}.", pre: DATA.LOG.join("\n"), hint: "Count the 'Failed password' lines per address. The attacker has the most." },
  { id: "term1", cat: "Linux", title: "Dotfiles", pts: 150, desc: "Open the practice terminal below. Mission 1: there is a secret flag in your home directory, but ls does not show it by default.", hint: "Try ls -a. Files and folders whose name starts with a dot are hidden." },
  { id: "term2", cat: "Linux", title: "Needle in a Haystack", pts: 200, desc: "In the practice terminal, mission 2: the system log in /var/log/auth.log has a line with a flag among dozens of lines. Do not read them all.", hint: "Try: grep HB /var/log/auth.log" },
];
const RANKS = [[0, "Rookie"], [100, "Packet Sniffer"], [300, "Port Scanner"], [600, "Pentester"], [1000, "Red Teamer"], [1400, "Root"]];
let state = store.get("hb_state", { solved: {}, hints: {} });
const award = (c) => Math.round(c.pts * (state.hints[c.id] ? 0.75 : 1));
const total = () => Object.values(state.solved).reduce((a, b) => a + b, 0);
let catFilter = "All";

function renderScore() {
  const p = total(), solved = Object.keys(state.solved).length;
  let ri = 0; RANKS.forEach((r, i) => { if (p >= r[0]) ri = i; });
  const next = RANKS[ri + 1], from = RANKS[ri][0];
  $("#rank").textContent = RANKS[ri][1]; $("#pts").textContent = p; $("#solvedN").textContent = solved;
  $("#bar").style.width = (next ? ((p - from) / (next[0] - from)) * 100 : 100) + "%";
}
function renderChallenges() {
  const cats = ["All", ...new Set(CH.map((c) => c.cat))];
  const bar = $("#catBar"); bar.replaceChildren();
  cats.forEach((c) => { const b = document.createElement("button"); b.type = "button"; b.className = "chip" + (c === catFilter ? " on" : ""); b.textContent = c; b.onclick = () => { catFilter = c; renderChallenges(); }; bar.append(b); });
  const grid = $("#chGrid"); grid.replaceChildren();
  CH.filter((c) => catFilter === "All" || c.cat === catFilter).forEach((c) => {
    const done = c.id in state.solved, el = document.createElement("article");
    el.className = "card ch" + (done ? " done" : ""); el.tabIndex = 0;
    el.innerHTML = `<div class="top"><span>${esc(c.cat.toUpperCase())}</span><span class="pts">${done ? "+" + state.solved[c.id] : c.pts} pts</span></div><h3>${esc(c.title)}</h3>
      <div class="st ${done ? "good" : ""}">${done ? "✔ solved" : "unsolved"}</div>
      <div class="detail"><p>${esc(c.desc)}</p>${c.pre ? `<pre>${esc(c.pre)}</pre>` : ""}
        ${state.hints[c.id] ? `<p class="hint">Hint: ${esc(c.hint)}</p>` : done ? "" : `<button class="btn small" type="button" data-hint>Reveal hint (-25% points)</button>`}</div>`;
    el.addEventListener("click", (e) => {
      if (e.target.closest("[data-hint]")) { state.hints[c.id] = true; store.set("hb_state", state); renderChallenges(); $$(".ch").find((x) => x.querySelector("h3").textContent === c.title)?.classList.add("open"); return; }
      if (e.target.closest(".detail")) return; el.classList.toggle("open");
    });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target === el) el.classList.toggle("open"); });
    grid.append(el);
  });
}
async function submitFlag(raw) {
  const flag = String(raw || "").trim();
  if (!/^HB\{.+\}$/.test(flag)) return { ok: false, msg: "Flags look like HB{something}." };
  const h = await sha256(flag);
  const c = CH.find((x) => FLAGHASH[x.id] === h);
  if (!c) return { ok: false, msg: "Not quite. Keep trying." };
  if (c.id in state.solved) return { ok: true, msg: `Already solved: ${c.title}.` };
  state.solved[c.id] = award(c); store.set("hb_state", state); renderScore(); renderChallenges();
  return { ok: true, msg: `Correct! "${c.title}" solved. +${state.solved[c.id]} points.`, fresh: true };
}
$("#flagForm").addEventListener("submit", async (e) => {
  e.preventDefault(); const r = await submitFlag($("#flagIn").value), m = $("#flagMsg");
  m.className = r.ok ? "good" : "bad"; m.textContent = r.msg; if (r.fresh) $("#flagIn").value = "";
});
$("#reset").addEventListener("click", () => { if (!confirm("Reset all your points and hints?")) return; state = { solved: {}, hints: {} }; store.set("hb_state", state); renderScore(); renderChallenges(); });

// bait for the web challenges: a cookie, a localStorage item and a console message
try { document.cookie = `hb_snack=${D.cookie}; path=/; max-age=604800; SameSite=Lax`; } catch {}
try { localStorage.setItem("hb_vault", D.storage); } catch {}
console.log("%cHACKERS_BOX", "color:#00ff9c;font-size:22px;font-weight:bold;text-shadow:0 0 8px #00ff9c");
console.log("%cPsst... curious people find things. Here is something for you: " + D.console, "color:#22d3ee;font-size:13px");

// ------------------------------------------------------------------ practice terminal (simulated)
const f = (t) => ({ type: "file", t }), d = (c) => ({ type: "dir", c });
const FS = d({
  home: d({ hacker: d({
    "readme.txt": f("Welcome to the Hackers Box training machine.\n\nMission 1: there is a secret flag hidden in your home directory.\nMission 2: the system log /var/log/auth.log holds another flag.\n\nUseful commands: ls, cd, cat, grep, pwd, help, hint\nWhen you find a flag, type:  submit HB{...}"),
    "notes.txt": f("The flag is NOT in this file.\nReal secrets often hide where ls does not look by default."),
    "todo.txt": f("- update the server\n- change the default password\n- stop leaving flags lying around"),
    ".bashrc": f("# ~/.bashrc: nothing interesting here, keep looking\nalias ll='ls -la'"),
    ".secret": d({ "flag.txt": f("HB{hidden_files_start_with_a_dot}") }),
  }) }),
  var: d({ log: d({ "auth.log": f(DATA.AUTH.join("\n")), "boot.log": f("[ OK ] Started Hackers Box training services.\n[ OK ] Reached target Multi-User System.") }) }),
  etc: d({ hostname: f("hackersbox"), passwd: f("root:x:0:0:root:/root:/bin/bash\nhacker:x:1000:1000:Hacker:/home/hacker:/bin/bash") }),
  tmp: d({}),
});
const HOME = ["home", "hacker"]; let cwd = [...HOME]; const hist = []; let hi = 0;
const nodeAt = (parts) => parts.reduce((n, p) => (n && n.type === "dir" ? n.c[p] : undefined), FS);
function resolve(p) {
  const base = !p || p === "~" ? [...HOME] : p.startsWith("~/") ? [...HOME, ...p.slice(2).split("/")] : p.startsWith("/") ? [] : [...cwd];
  p.replace(/^~\/?/, "").split("/").forEach((s) => {}); // (kept simple)
  const segs = (p.startsWith("~/") ? p.slice(2) : p === "~" ? "" : p).split("/").filter(Boolean);
  segs.forEach((s) => { if (s === "..") base.pop(); else if (s !== ".") base.push(s); });
  return base;
}
const pathStr = (parts) => "/" + parts.join("/");
const promptStr = () => "hacker@hackersbox:" + (cwd.join("/") === HOME.join("/") ? "~" : pathStr(cwd)) + "$";
const out = $("#termOut");
function say(t, cls = "") { const div = document.createElement("div"); if (cls) div.className = cls; div.textContent = t; out.append(div); $("#termBody").scrollTop = 1e9; }
function args(line) { const m = line.match(/"[^"]*"|'[^']*'|\S+/g) || []; return m.map((x) => x.replace(/^["']|["']$/g, "")); }
const HELP = "Commands: help, ls [-a] [-l] [path], cd [path], pwd, cat <file>, grep [-i] [-n] <text> <file>, whoami, id, uname -a, date, echo, clear, hint, submit HB{...}";
async function run(line) {
  say(promptStr() + " " + line, "cmd"); if (!line.trim()) return; hist.push(line); hi = hist.length;
  const [cmd, ...a] = args(line);
  switch (cmd) {
    case "help": say(HELP); break;
    case "clear": out.replaceChildren(); break;
    case "pwd": say(pathStr(cwd)); break;
    case "whoami": say("hacker"); break;
    case "id": say("uid=1000(hacker) gid=1000(hacker) groups=1000(hacker)"); break;
    case "uname": say("Linux hackersbox 6.1.0-training #1 SMP x86_64 GNU/Linux"); break;
    case "date": say(new Date().toString()); break;
    case "echo": say(a.join(" ")); break;
    case "sudo": say("hacker is not in the sudoers file. This incident will be reported. (Just kidding. Nothing here is real.)", "err"); break;
    case "hint": say("Mission 1: ls shows files, but some are hidden. Mission 2: grep searches inside files for text.", "ok"); break;
    case "submit": { const r = await submitFlag(a.join(" ")); say(r.msg, r.ok ? "ok" : "err"); break; }
    case "cd": { const p = resolve(a[0] || "~"), n = nodeAt(p); if (!n) say(`cd: ${a[0]}: No such file or directory`, "err"); else if (n.type !== "dir") say(`cd: ${a[0]}: Not a directory`, "err"); else { cwd = p; $("#termPs").textContent = promptStr(); $("#termTitle").textContent = promptStr().replace("$", ""); } break; }
    case "ls": {
      const flags = a.filter((x) => x.startsWith("-")).join(""), p = a.find((x) => !x.startsWith("-")), parts = p ? resolve(p) : cwd, n = nodeAt(parts);
      if (!n) { say(`ls: cannot access '${p}': No such file or directory`, "err"); break; }
      if (n.type === "file") { say(p); break; }
      let names = Object.keys(n.c).sort(); if (!flags.includes("a")) names = names.filter((x) => !x.startsWith("."));
      if (flags.includes("a")) names = [".", "..", ...names];
      if (flags.includes("l")) names.forEach((nm) => { const t = n.c[nm]; const isD = !t || t.type === "dir"; say(`${isD ? "drwxr-xr-x" : "-rw-r--r--"} hacker hacker ${String(t?.t ? t.t.length : 4096).padStart(5)} ${nm}`, isD ? "dir" : ""); });
      else say(names.join("  ") || "(empty)");
      break;
    }
    case "cat": { if (!a.length) { say("cat: missing file", "err"); break; } a.forEach((x) => { const n = nodeAt(resolve(x)); if (!n) say(`cat: ${x}: No such file or directory`, "err"); else if (n.type === "dir") say(`cat: ${x}: Is a directory`, "err"); else say(n.t); }); break; }
    case "grep": {
      const fl = a.filter((x) => x.startsWith("-")).join(""), rest = a.filter((x) => !x.startsWith("-")), pat = rest[0], files = rest.slice(1);
      if (!pat || !files.length) { say("usage: grep [-i] [-n] <text> <file>", "err"); break; }
      files.forEach((x) => { const n = nodeAt(resolve(x)); if (!n || n.type !== "file") return say(`grep: ${x}: No such file`, "err"); n.t.split("\n").forEach((ln, i) => { if (fl.includes("i") ? ln.toLowerCase().includes(pat.toLowerCase()) : ln.includes(pat)) say((files.length > 1 ? x + ":" : "") + (fl.includes("n") ? i + 1 + ":" : "") + ln); }); });
      break;
    }
    default: say(`bash: ${cmd}: command not found. Try 'help'.`, "err");
  }
}
function banner() { say("Hackers Box training machine. Nothing here is real, so experiment freely."); say("Type 'help' for commands. Read readme.txt to begin.\n"); }
banner();
const tin = $("#termIn");
tin.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { const v = tin.value; tin.value = ""; run(v); }
  else if (e.key === "ArrowUp") { e.preventDefault(); if (hi > 0) tin.value = hist[--hi]; }
  else if (e.key === "ArrowDown") { e.preventDefault(); tin.value = hi < hist.length - 1 ? hist[++hi] : ((hi = hist.length), ""); }
  else if (e.key === "Tab") { e.preventDefault(); const parts = tin.value.split(" "), last = parts.pop(), dir = nodeAt(last.includes("/") ? resolve(last.replace(/[^/]*$/, "") || "/") : cwd); if (dir?.type === "dir") { const base = last.replace(/[^/]*$/, ""), want = last.slice(base.length), m = Object.keys(dir.c).filter((x) => x.startsWith(want)); if (m.length === 1) tin.value = [...parts, base + m[0] + (dir.c[m[0]].type === "dir" ? "/" : "")].join(" "); } }
});
$("#termBody").addEventListener("click", () => tin.focus());

// ------------------------------------------------------------------ learning paths
const PATHS = [
  { id: "foundations", tag: "Beginner", title: "Foundations: Linux & Networking", blurb: "Everything else sits on top of this. Learn how computers talk and how to drive a Linux shell.", mods: ["The Linux command line", "Files, users and permissions", "How TCP/IP works", "DNS and HTTP in plain words", "Reading packets with Wireshark", "Building a safe home lab with virtual machines"], res: [["TryHackMe", "https://tryhackme.com"], ["OverTheWire", "https://overthewire.org/wargames/"]] },
  { id: "web", tag: "Beginner to Intermediate", title: "Web Application Security", blurb: "Understand how websites break and, more importantly, how developers stop that.", mods: ["How the web works: requests, cookies, sessions", "The OWASP Top 10 explained", "Authentication and access control", "Injection: concepts and prevention", "XSS and CSRF: concepts and defences", "Secure coding habits"], res: [["PortSwigger Academy", "https://portswigger.net/web-security"], ["OWASP", "https://owasp.org"]] },
  { id: "crypto", tag: "Beginner", title: "Cryptography Basics", blurb: "Encoding, hashing and encryption are not the same thing. Learn the difference.", mods: ["Encoding vs hashing vs encryption", "Symmetric encryption", "Public-key cryptography", "How HTTPS and TLS protect you", "Storing passwords the right way", "Classical ciphers for fun"], res: [["picoCTF", "https://picoctf.org"], ["Cryptopals", "https://cryptopals.com"]] },
  { id: "blue", tag: "Intermediate", title: "Blue Team: Defend and Detect", blurb: "Attackers need one way in. Defenders need to notice. Learn to spot trouble early.", mods: ["Reading logs", "Monitoring and alerting basics", "Hardening a server", "Firewalls and intrusion detection", "Backups and recovery", "Phishing awareness and training others"], res: [["TryHackMe SOC paths", "https://tryhackme.com"], ["OWASP Cheat Sheets", "https://cheatsheetseries.owasp.org"]] },
  { id: "forensics", tag: "Intermediate", title: "Digital Forensics Intro", blurb: "Work out what happened on a device, without changing the evidence.", mods: ["Evidence handling and chain of custody", "File systems explained", "Metadata: the hidden story", "Memory versus disk", "Building a timeline", "Writing a clear report"], res: [["picoCTF forensics", "https://picoctf.org"], ["Hack The Box", "https://www.hackthebox.com"]] },
  { id: "bounty", tag: "Intermediate", title: "Bug Bounty & Responsible Disclosure", blurb: "Get paid and credited for finding problems, the legal way.", mods: ["Scope and rules of engagement", "Authorised reconnaissance", "Finding and verifying an issue safely", "Writing a report people can act on", "Responsible disclosure etiquette", "Building your public portfolio"], res: [["HackerOne", "https://www.hackerone.com"], ["Bugcrowd", "https://www.bugcrowd.com"]] },
];
const prog = store.get("hb_paths", {});
function renderPaths() {
  const g = $("#pathGrid"); g.replaceChildren();
  PATHS.forEach((p) => {
    const el = document.createElement("article"); el.className = "card path reveal";
    el.innerHTML = `<span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p><ul>${p.mods.map((m, i) => `<li><label><input class="ck" type="checkbox" data-p="${p.id}" data-i="${i}" ${prog[p.id]?.[i] ? "checked" : ""}> <span>${esc(m)}</span></label></li>`).join("")}</ul>
      <div class="meter" aria-hidden="true"><i></i></div><div class="res">${p.res.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)} ↗</a>`).join("")}</div>`;
    const upd = () => { const done = (prog[p.id] || []).filter(Boolean).length; el.querySelector(".meter i").style.width = (done / p.mods.length) * 100 + "%"; };
    el.addEventListener("change", (e) => { const c = e.target.closest(".ck"); if (!c) return; (prog[p.id] ||= [])[Number(c.dataset.i)] = c.checked; store.set("hb_paths", prog); upd(); });
    g.append(el); upd();
  });
}

// ------------------------------------------------------------------ toolbox
const PORTS = [[20, "TCP", "FTP data", "Unencrypted file transfer"], [21, "TCP", "FTP", "Unencrypted. Prefer SFTP"], [22, "TCP", "SSH", "Secure remote login"], [23, "TCP", "Telnet", "Unencrypted. Avoid"], [25, "TCP", "SMTP", "Sending email"], [53, "TCP/UDP", "DNS", "Name lookups"], [67, "UDP", "DHCP", "Hands out IP addresses"], [80, "TCP", "HTTP", "Unencrypted web"], [110, "TCP", "POP3", "Receiving email"], [123, "UDP", "NTP", "Time sync"], [143, "TCP", "IMAP", "Receiving email"], [161, "UDP", "SNMP", "Network monitoring"], [389, "TCP", "LDAP", "Directory services"], [443, "TCP", "HTTPS", "Encrypted web"], [445, "TCP", "SMB", "Windows file sharing"], [465, "TCP", "SMTPS", "Secure email sending"], [587, "TCP", "SMTP submission", "Email from clients"], [993, "TCP", "IMAPS", "Secure IMAP"], [995, "TCP", "POP3S", "Secure POP3"], [1433, "TCP", "MS SQL", "Database"], [3306, "TCP", "MySQL", "Database"], [3389, "TCP", "RDP", "Windows remote desktop"], [5432, "TCP", "PostgreSQL", "Database"], [8080, "TCP", "HTTP alt", "Common dev/proxy port"]];
const CHEAT = [["ls -la", "List all files with details"], ["cd /path", "Change directory"], ["pwd", "Show where you are"], ["cat file", "Print a file"], ["grep -rn text .", "Search text in files"], ["find / -name x", "Find files by name"], ["chmod 600 file", "Make a file private"], ["ps aux", "List running processes"], ["ss -tulpn", "Show listening ports"], ["ping host", "Check a host answers"], ["curl -I url", "See a site's response headers"], ["tail -f log", "Watch a log live"]];
const COMMON = ["password", "123456", "12345678", "qwerty", "abc123", "111111", "password1", "iloveyou", "admin", "welcome", "monkey", "dragon", "letmein", "football", "123123", "000000", "1q2w3e4r", "qwerty123", "passw0rd", "admin123", "login", "master", "sunshine", "princess"];
const TOOLS = {
  "Encode / decode": (p) => {
    p.innerHTML = `<div class="toolrow"><div><label for="em">Method</label><select id="em"><option value="b64">Base64</option><option value="hex">Hex</option><option value="url">URL</option><option value="rot13">ROT13</option><option value="bin">Binary</option></select></div></div>
      <label for="ei">Input</label><textarea id="ei" spellcheck="false"></textarea><div class="toolrow"><button class="btn small primary" id="eenc" type="button">Encode</button><button class="btn small" id="edec" type="button">Decode</button><button class="btn small ghost" id="ecp" type="button">Copy output</button></div><div class="out" id="eo" aria-live="polite"></div>`;
    const go = (mode) => { const m = $("#em", p).value, s = $("#ei", p).value; let r; try {
      r = { b64: [enc.b64e, enc.b64d], hex: [enc.hexe, enc.hexd], url: [encodeURIComponent, decodeURIComponent], rot13: [enc.rot13, enc.rot13], bin: [enc.bine, enc.bind] }[m][mode](s); } catch { r = "That input cannot be decoded with this method."; } $("#eo", p).textContent = r; };
    $("#eenc", p).onclick = () => go(0); $("#edec", p).onclick = () => go(1); $("#ecp", p).onclick = () => navigator.clipboard?.writeText($("#eo", p).textContent);
  },
  "Hashes": (p) => {
    p.innerHTML = `<label for="hi">Text to hash</label><textarea id="hi" spellcheck="false" placeholder="Type something..."></textarea><div class="out" id="ho"></div><p class="small">A hash is a one-way fingerprint. The same input always gives the same output, and it cannot be reversed. MD5 is omitted because it is broken and not available in browsers.</p>`;
    const upd = async () => { const s = $("#hi", p).value, rows = []; for (const a of ["SHA-1", "SHA-256", "SHA-384", "SHA-512"]) rows.push(a.padEnd(8) + " " + (s ? await digest(a, s) : "")); $("#ho", p).textContent = rows.join("\n"); };
    $("#hi", p).addEventListener("input", upd); upd();
  },
  "Password check": (p) => {
    p.innerHTML = `<label for="pw">Type a password to test (it never leaves your browser)</label><input id="pw" type="text" autocomplete="off" spellcheck="false"><div class="bar"><i id="pb"></i></div><div class="out" id="po"></div>`;
    $("#pw", p).addEventListener("input", (e) => {
      const s = e.target.value; if (!s) { $("#po", p).textContent = ""; $("#pb", p).style.width = "0"; return; }
      let pool = 0; if (/[a-z]/.test(s)) pool += 26; if (/[A-Z]/.test(s)) pool += 26; if (/\d/.test(s)) pool += 10; if (/[^A-Za-z0-9]/.test(s)) pool += 33;
      const common = COMMON.includes(s.toLowerCase()), bits = common ? 5 : Math.round(s.length * Math.log2(pool || 1) * (/(.)\1{2,}/.test(s) ? 0.7 : 1)), secs = Math.pow(2, bits) / 2 / 1e10;
      const t = secs < 1 ? "less than a second" : secs < 60 ? Math.round(secs) + " seconds" : secs < 3600 ? Math.round(secs / 60) + " minutes" : secs < 86400 ? Math.round(secs / 3600) + " hours" : secs < 3.15e7 ? Math.round(secs / 86400) + " days" : secs < 3.15e9 ? Math.round(secs / 3.15e7) + " years" : "centuries";
      const lvl = bits < 36 ? "Weak" : bits < 60 ? "Fair" : bits < 80 ? "Strong" : "Very strong";
      $("#pb", p).style.width = Math.min(100, (bits / 90) * 100) + "%"; $("#pb", p).style.background = bits < 36 ? "#ff2e88" : bits < 60 ? "#ffd166" : "#00ff9c";
      $("#po", p).textContent = `${lvl}. About ${bits} bits of strength.\nAn attacker with a fast offline setup might need: ${t}.\n${common ? "This is one of the most common passwords in the world.\n" : ""}Tip: use a long passphrase of 4 or more random words, and a different one for every account.`;
    });
  },
  "JWT decoder": (p) => {
    p.innerHTML = `<label for="jt">Paste a JSON Web Token</label><textarea id="jt" spellcheck="false" placeholder="xxxxx.yyyyy.zzzzz"></textarea><div class="out" id="jo"></div><p class="small">Decoding only reads the token. It does not check the signature. Anyone can read a JWT, so never put secrets inside one.</p>`;
    const b64u = (s) => { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return enc.b64d(s); };
    $("#jt", p).addEventListener("input", (e) => { const parts = e.target.value.trim().split("."); try { if (parts.length !== 3) throw 0; $("#jo", p).textContent = "HEADER\n" + JSON.stringify(JSON.parse(b64u(parts[0])), null, 2) + "\n\nPAYLOAD\n" + JSON.stringify(JSON.parse(b64u(parts[1])), null, 2) + "\n\nSIGNATURE (not verified)\n" + parts[2]; } catch { $("#jo", p).textContent = e.target.value.trim() ? "That does not look like a valid JWT (it needs three parts separated by dots)." : ""; } });
  },
  "Ports": (p) => {
    p.innerHTML = `<label for="pq">Search a port number or service</label><input id="pq" placeholder="443, ssh, database..."><div style="overflow-x:auto"><table><thead><tr><th>PORT</th><th>PROTO</th><th>SERVICE</th><th>NOTE</th></tr></thead><tbody id="pt"></tbody></table></div>`;
    const draw = () => { const q = $("#pq", p).value.toLowerCase(); $("#pt", p).innerHTML = PORTS.filter((r) => !q || r.join(" ").toLowerCase().includes(q)).map((r) => `<tr><td><code>${r[0]}</code></td><td>${r[1]}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("") || '<tr><td colspan="4">No match.</td></tr>'; };
    $("#pq", p).addEventListener("input", draw); draw();
  },
  "Linux cheats": (p) => { p.innerHTML = `<table><thead><tr><th>COMMAND</th><th>WHAT IT DOES</th></tr></thead><tbody>${CHEAT.map((r) => `<tr><td><code>${esc(r[0])}</code></td><td>${esc(r[1])}</td></tr>`).join("")}</tbody></table>`; },
};
function renderTools() {
  const tabs = $("#toolTabs"), pane = $("#toolPane"); tabs.replaceChildren();
  const open = (name) => { $$(".chip", tabs).forEach((c) => c.classList.toggle("on", c.textContent === name)); pane.replaceChildren(); TOOLS[name](pane); };
  Object.keys(TOOLS).forEach((n, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = n; b.setAttribute("role", "tab"); b.onclick = () => open(n); tabs.append(b); if (i === 0) setTimeout(() => open(n), 0); });
}

// ------------------------------------------------------------------ join form
$("#joinForm").addEventListener("submit", async (e) => {
  e.preventDefault(); const f = e.currentTarget, msg = $("#joinMsg"), email = f.email.value.trim();
  msg.className = ""; if (f.website.value) { msg.textContent = "Thanks!"; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.className = "bad"; msg.textContent = "Please enter a valid email address."; return; }
  const btn = f.querySelector("button[type=submit]"); btn.disabled = true; msg.textContent = "Joining...";
  try {
    const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm");
    const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
    const { error } = await sb.from("sita_hb_signups").insert({ name: f.name.value.trim() || null, email, interest: f.interest.value });
    if (error && error.code === "23505") { msg.className = "good"; msg.textContent = "You are already on the list. Welcome back!"; }
    else if (error) throw error;
    else { msg.className = "good"; msg.textContent = "Welcome to the box! We will be in touch."; f.reset(); }
  } catch { msg.className = "bad"; msg.innerHTML = 'Could not save right now. Please email <a href="mailto:info@sita-tech.co.ke?subject=Join%20Hackers%20Box">info@sita-tech.co.ke</a>.'; }
  btn.disabled = false;
});

// ------------------------------------------------------------------ effects
(function rain() {
  const c = $("#rain"), x = c.getContext("2d"); let w, h, cols, drops; const ch = "01ABCDEF{}<>/$#アイウエオカキクケコ".split(""), fs = 15;
  const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; cols = Math.ceil(w / fs); drops = Array.from({ length: cols }, () => Math.random() * -50); };
  const step = () => { x.fillStyle = "rgba(4,7,10,.14)"; x.fillRect(0, 0, w, h); x.fillStyle = "#00ff9c"; x.font = fs + "px monospace";
    drops.forEach((y, i) => { x.fillText(ch[(Math.random() * ch.length) | 0], i * fs, y * fs); drops[i] = y * fs > h && Math.random() > 0.975 ? 0 : y + 1; }); };
  size(); addEventListener("resize", size);
  if (reduce) { for (let i = 0; i < 30; i++) step(); return; }
  let last = 0; const loop = (t) => { if (t - last > 55) { step(); last = t; } if (!document.hidden) requestAnimationFrame(loop); };
  requestAnimationFrame(loop); document.addEventListener("visibilitychange", () => { if (!document.hidden) requestAnimationFrame(loop); });
})();
(function boot() {
  let seen = false; try { seen = sessionStorage.getItem("hb_boot"); sessionStorage.setItem("hb_boot", "1"); } catch {}
  if (reduce || seen) return;
  const el = $("#boot"), pre = $("#bootText"), lines = ["[ 0.001 ] booting HACKERS_BOX v1.0", "[ 0.220 ] loading ethics module ............ OK", "[ 0.480 ] mounting challenge arena ......... OK", "[ 0.760 ] starting practice terminal ....... OK", "[ 1.010 ] permission check: AUTHORISED USE ONLY", "", "welcome, hacker."];
  el.hidden = false; let i = 0; const done = () => { el.hidden = true; document.removeEventListener("keydown", done); }; el.addEventListener("click", done); document.addEventListener("keydown", done, { once: true });
  const t = setInterval(() => { pre.textContent += lines[i++] + "\n"; if (i >= lines.length) { clearInterval(t); setTimeout(done, 500); } }, 190);
})();
(function typed() {
  const el = $("#typed"), script = ["$ whoami", "hacker  (ethical, of course)", "", "$ cat mission.txt", "Learn. Practise. Defend.", "Break things only with permission.", "", "$ ./start --learn --ctf --toolbox", "> loading paths ........ done", "> arming challenges .... done", "> good luck, hacker."];
  const text = script.join("\n");
  if (reduce) { el.textContent = text; return; }
  let i = 0; el.innerHTML = '<span class="cur"></span>'; const t = setInterval(() => { i++; el.textContent = text.slice(0, i); el.insertAdjacentHTML("beforeend", '<span class="cur"></span>'); if (i >= text.length) clearInterval(t); }, 24);
})();
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 });
const cio = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; const el = e.target, to = +el.dataset.count, t0 = performance.now(); cio.unobserve(el);
  (function s(t) { const k = reduce ? 1 : Math.min((t - t0) / 1100, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(s); })(t0); }), { threshold: 0.5 });
$$("[data-count]").forEach((e) => cio.observe(e));
$("#burger").addEventListener("click", () => { const o = $("#links").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); });
$$("#links a").forEach((a) => a.addEventListener("click", () => $("#links").classList.remove("open")));
$("#yr").textContent = new Date().getFullYear();

renderPaths(); renderScore(); renderChallenges(); renderTools();
$$(".sec .card, .stats div").forEach((el) => { el.classList.add("reveal"); io.observe(el); });
$$(".reveal").forEach((el) => io.observe(el));
