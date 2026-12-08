/** Shared editorial design system for public and account pages. */
export const SITE_CSS = `
:root {
  --ink: #172a2a;
  --ink-2: #233c36;
  --ink-3: #435550;
  --paper: #fff;
  --paper-dim: #f3f1ec;
  --line: #d8ddd5;
  --fog: #435550;
  --mist: #53635e;
  --brass: #a94120;
  --brass-deep: #903519;
  --danger: #a6292a;
  --ok: #237043;
  --bg: #f3f1ec;
  --fg: #172a2a;
  --radius: 8px;
  --nav-h: 80px;
  color-scheme: light;
}
*,
*::before,
*::after {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 100px;
}
body {
  margin: 0;
  color: var(--ink);
  background: var(--paper-dim);
  font:
    16px/1.65 -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  -webkit-font-smoothing: antialiased;
}
::selection {
  background: #dce6ce;
  color: var(--ink);
}
a {
  color: inherit;
  text-underline-offset: 4px;
}
a:hover {
  color: var(--brass);
}
button,
input,
select {
  font: inherit;
  color: inherit;
}
:focus-visible {
  outline: 3px solid var(--brass);
  outline-offset: 4px;
}
img,
svg {
  max-width: 100%;
}
button {
  cursor: pointer;
}
p {
  margin: 0 0 1em;
}
h1,
h2,
h3,
h4 {
  line-height: 1.15;
  margin: 0 0 0.6em;
  letter-spacing: -0.035em;
}
h1,
h2 {
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 400;
}
h1 {
  font-size: clamp(2.6rem, 5.5vw, 4.8rem);
}
h2 {
  font-size: clamp(2rem, 3.8vw, 3rem);
}
h3 {
  font-size: 1.12rem;
  font-weight: 650;
}
h4 {
  font-size: 1rem;
}
.wrap {
  width: min(1160px, calc(100% - 48px));
  margin-inline: auto;
}
.skip-link {
  position: fixed;
  top: -80px;
  left: 16px;
  padding: 12px 20px;
  background: var(--ink);
  color: white;
  z-index: 100;
}
.skip-link:focus {
  top: 12px;
}
.nav {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid var(--line);
  background: rgba(243, 241, 236, 0.97);
}
.nav-inner {
  min-height: var(--nav-h);
  width: min(1320px, calc(100% - 48px));
  margin: auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.brand {
  display: inline-block;
  font-size: 1.65rem;
  font-weight: 750;
  letter-spacing: -0.075em;
  text-decoration: none;
  white-space: nowrap;
}
.brand span {
  font-weight: 500;
}
.brand::after {
  content: ".";
  color: var(--brass);
}
.nav-links {
  list-style: none;
  display: flex;
  align-items: center;
  gap: 24px;
  margin: 0;
  padding: 0;
  font-size: 0.83rem;
  font-weight: 600;
}
.nav-links a {
  display: inline-flex;
  min-height: 44px;
  align-items: center;
  text-decoration: none;
  color: var(--fog);
}
.nav-links a[aria-current="page"] {
  color: var(--brass);
}
.nav-cta {
  display: flex;
  gap: 12px;
  align-items: center;
}
.btn {
  display: inline-flex;
  min-height: 46px;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 20px;
  border: 1px solid transparent;
  border-radius: 5px;
  font-size: 0.875rem;
  font-weight: 650;
  text-decoration: none;
  line-height: 1.35;
  transition:
    background 0.15s,
    color 0.15s;
}
.btn-primary,
.btn-brass {
  background: var(--ink);
  color: white;
}
.btn-primary:hover,
.btn-brass:hover {
  background: var(--brass);
  color: white;
}
.btn-ghost {
  background: transparent;
  border-color: #a7b0a6;
  color: var(--ink);
}
.btn-ghost:hover {
  background: #e7ece2;
  color: var(--ink);
}
.btn-block {
  width: 100%;
}
.btn:disabled {
  opacity: 0.65;
  cursor: wait;
}
.hero { padding: clamp(64px, 8vw, 116px) 0 clamp(58px, 7vw, 94px); background:radial-gradient(circle at 78% 22%,rgba(169,65,32,.07),transparent 28%); }
.hero-grid { display:grid; grid-template-columns:minmax(0,1.08fr) minmax(390px,.92fr); gap:clamp(48px,7vw,92px); align-items:center; }
.hero-copy { max-width:690px; }
.eyebrow { font-size:.68rem; font-weight:750; letter-spacing:.17em; text-transform:uppercase; color:var(--brass); margin:0 0 20px; }
.eyebrow::before { content:""; display:inline-block; width:22px; height:1px; background:currentColor; margin:0 10px 3px 0; }
.eyebrow a { text-decoration:none; }
.display { font-size:clamp(3.5rem,6.4vw,6.15rem); line-height:.94; letter-spacing:-.065em; max-width:11ch; margin-bottom:30px; }
.display em { color:var(--brass); font-weight:400; }
.lede { font-size:1.08rem; line-height:1.72; color:var(--fog); max-width:58ch; }
.hero-email-form {
  display: flex;
  gap: 0.5rem;
  max-width: 380px;
  margin-bottom: 1rem;
}
.hero-email-form input {
  flex: 1;
  padding: 12px 16px;
  border-radius: 6px;
  border: 1px solid var(--line);
  font-size: 16px;
  background: var(--paper);
}
.hero-email-form input:focus {
  outline: none;
  border-color: var(--brass);
  box-shadow: 0 0 0 3px rgba(169,65,32,0.1);
}
.hero-email-form button {
  margin: 0;
  white-space: nowrap;
}
.hero-actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:30px; }
.hero-proof { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:0; margin-top:42px; border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.hero-proof div { padding:17px 16px 17px 0; }
.hero-proof div+div { border-left:1px solid var(--line); padding-left:16px; }
.hero-proof strong,.hero-proof span { display:block; }
.hero-proof strong { font-size:.78rem; margin-bottom:3px; }
.hero-proof span { color:var(--mist); font-size:.68rem; line-height:1.45; }
.seller-console { background:#142624; color:#f4f1e9; border-radius:14px; overflow:hidden; box-shadow:0 30px 80px rgba(23,42,42,.16); border:1px solid #2d423e; transform:translateY(10px); }
.console-top { min-height:54px; display:grid; grid-template-columns:auto 1fr auto; align-items:center; gap:14px; padding:0 18px; border-bottom:1px solid #31443f; color:#9faaa5; font-size:.62rem; letter-spacing:.12em; }
.console-mark { display:flex; gap:5px; }.console-mark span { width:7px;height:7px;border-radius:50%;background:#a94120 }.console-mark span:nth-child(2){background:#c7944f}.console-mark span:nth-child(3){background:#829c84}
.live-pill { border:1px solid #49615a; border-radius:999px; padding:5px 8px; color:#c5cec9; }
.console-body { padding:clamp(24px,4vw,38px); }
.console-label,.cap-kicker { color:#c7944f; font-size:.62rem; font-weight:750; letter-spacing:.16em; }
.console-question { font:400 clamp(1.65rem,3vw,2.25rem)/1.2 Georgia,serif; max-width:14ch; margin:8px 0 28px; }
.console-response { background:#1d322e; border:1px solid #334b45; border-radius:9px; padding:22px; }
.response-head { display:flex; align-items:center; gap:12px; margin-bottom:18px; }.response-head small{display:block;color:#93a29c;margin-top:2px}.response-icon{display:grid;place-items:center;width:34px;height:34px;border-radius:8px;background:#a94120;font:italic 1.1rem Georgia,serif}
.console-response dl { margin:0; }.console-response dl div{display:grid;grid-template-columns:110px 1fr;gap:14px;padding:10px 0;border-top:1px solid #334b45}.console-response dt{color:#93a29c;font-size:.72rem}.console-response dd{margin:0;font-size:.76rem;line-height:1.45}.console-foot{color:#93a29c;font-size:.7rem;line-height:1.6;margin:20px 0 0}
.client-band { background:var(--ink); color:white; }.client-band-inner{min-height:76px;display:flex;align-items:center;gap:clamp(20px,3vw,44px);}.client-band-inner>span{color:#93a29c;font-size:.62rem;letter-spacing:.13em;margin-right:auto}.client-band-inner strong{font:400 1.1rem Georgia,serif}.client-band-inner a{font-size:.72rem;color:#d9b07b;margin-left:auto;text-decoration:none}
.section-head-split { max-width:none; display:grid; grid-template-columns:1fr minmax(280px,440px); gap:50px; align-items:end; }.section-head-split .sub{margin-bottom:8px}
.work-section{background:#f7f5f0}.capability-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:1px solid var(--line);border-left:1px solid var(--line)}.capability-card{display:grid;grid-template-columns:auto 1fr auto;gap:20px;padding:30px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);text-decoration:none;background:rgba(255,255,255,.5);transition:background .15s,transform .15s}.capability-card:hover{background:white;color:var(--ink)}.cap-num{font:italic 1.15rem Georgia,serif;color:var(--brass)}.capability-card h3{font:400 1.55rem Georgia,serif;margin:6px 0 10px}.capability-card p{color:var(--fog);font-size:.86rem;margin:0;max-width:40ch}.cap-arrow{color:var(--brass);font-size:1.1rem}
.flow-section{background:var(--paper)}.flow-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:clamp(50px,8vw,110px);align-items:start}.flow-copy{position:sticky;top:120px}.flow-copy>p:not(.eyebrow){color:var(--fog);max-width:43ch}.text-link{font-size:.85rem;font-weight:650;text-decoration:none}.flow-steps{border-top:1px solid var(--line)}.flow-steps article{display:grid;grid-template-columns:54px 1fr;gap:22px;padding:27px 0;border-bottom:1px solid var(--line)}.flow-steps article>span{font:italic 1.25rem Georgia,serif;color:var(--brass)}.flow-steps h3{margin:0 0 5px}.flow-steps p{margin:0;color:var(--fog);font-size:.9rem}
.home-cta{padding:clamp(58px,8vw,100px) 0;background:#dfe5db;border-top:1px solid #cad2c6}.home-cta-inner{display:grid;grid-template-columns:1.2fr .8fr;gap:60px;align-items:end}.home-cta h2{margin-bottom:0;max-width:15ch}.home-cta-inner>div:last-child p{color:var(--fog);max-width:44ch}

.section {
  padding: clamp(48px, 7vw, 88px) 0;
  border-top: 1px solid var(--line);
}
.bg-alt {
  background: #e9ede4;
}
.text-center {
  text-align: center;
}
.sub {
  color: var(--fog);
}
.section-head {
  max-width: 760px;
  margin-bottom: 32px;
}
.section-head p {
  max-width: 58ch;
}
.section-head h2 {
  max-width: 25ch;
}
.grid,
.guide-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
.feature-card,
.faq-card {
  padding: 28px;
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 8px;
}
.feature-card p,
.faq-card p {
  color: var(--fog);
  font-size: 0.95rem;
}
.feature-card a {
  font-size: 0.85rem;
  font-weight: 650;
}
.card-index {
  font:
    italic 1.4rem Georgia,
    serif;
  color: var(--brass);
  margin-bottom: 22px;
}
.rail {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid var(--line);
  border-radius: 8px;
  background: white;
  overflow: hidden;
}
.rail article {
  padding: 28px;
  min-width: 0;
}
.rail article + article {
  border-left: 1px solid var(--line);
}
.rail p {
  font-size: 0.9rem;
  color: var(--fog);
}
.rail .num {
  display: block;
  font:
    italic 1.7rem Georgia,
    serif;
  color: var(--brass);
  margin-bottom: 18px;
}
.scope-note {
  border-left: 3px solid var(--brass);
  background: #e9ede4;
  padding: 22px 24px;
  margin-top: 28px;
}
.scope-note p {
  margin: 8px 0 0;
  color: var(--fog);
  font-size: 0.9rem;
}
.mono,
code,
pre {
  font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
  font-size: 0.82rem;
  line-height: 1.65;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}
.mono {
  color: var(--ink);
  max-width: 100%;
}
.chip-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.chip {
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 5px 10px;
  font-size: 0.7rem;
}
.page-hero {
  padding: clamp(40px, 7vw, 76px) 0 36px;
}
.page-hero h1 {
  max-width: 20ch;
}
.page-hero p {
  max-width: 64ch;
  color: var(--fog);
}
.page-hero .eyebrow {
  color: var(--brass);
}
.guide-hero {
  padding-bottom: 44px;
}
.guide-hero h1 {
  max-width: 22ch;
  font-size: clamp(2.4rem, 4.8vw, 4.1rem);
}
.review-date {
  font-size: 0.75rem;
  margin-top: 24px;
  color: var(--mist);
}
.guide-section {
  padding: 40px 0 72px;
}
.article-layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
  gap: 72px;
}
.article-nav {
  align-self: start;
  position: sticky;
  top: 110px;
}
.article-nav a {
  display: block;
  font-size: 0.82rem;
  line-height: 1.6;
  padding: 10px 0;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
}
.article-body {
  max-width: 720px;
}
.answer-item {
  padding: 0 0 28px;
  margin-bottom: 28px;
  border-bottom: 1px solid var(--line);
  scroll-margin-top: 100px;
}
.answer-item h2 {
  font:
    600 1.3rem/1.3 -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    sans-serif;
  letter-spacing: -0.025em;
}
.answer-item p {
  color: var(--fog);
  font-size: 1.01rem;
  line-height: 1.8;
}
.answer-item p:last-child {
  margin-bottom: 0;
}
.source-note h2 {
  font:
    600 1rem/1.4 -apple-system,
    sans-serif;
}
.source-note ul {
  padding-left: 20px;
  font-size: 0.85rem;
}
.source-note li {
  padding: 4px 0;
}
.guide-grid {
  gap: 0;
  border-top: 1px solid var(--line);
}
.guide-card {
  padding: 22px 20px 22px 0;
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 24px;
  text-decoration: none;
  border-bottom: 1px solid var(--line);
  font-size: 0.93rem;
}
.guide-card:nth-child(even) {
  padding-left: 24px;
}
.guide-card:hover {
  background: #e9ede4;
}
.guide-card span:last-child {
  color: var(--brass);
}
.pricing-hero { padding: clamp(64px, 9vw, 118px) 0 42px; }
.pricing-intro { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:24px 64px; align-items:end; }
.pricing-intro .eyebrow { grid-column:1/-1; }
.pricing-intro h1 { max-width:12ch; margin:0; }
.pricing-intro > p:not(.eyebrow) { max-width:52ch; color:var(--fog); margin:0 0 8px; }
.billing-switch { display:inline-flex; align-items:center; padding:5px; border:1px solid var(--line); background:var(--paper); border-radius:999px; justify-self:end; }
.billing-switch button { border:0; background:transparent; padding:10px 16px; border-radius:999px; font-size:.82rem; font-weight:650; white-space:nowrap; }
.billing-switch button[aria-pressed="true"] { background:var(--ink); color:white; }
.billing-switch span { color:var(--brass); margin-left:4px; }
.billing-switch button[aria-pressed="true"] span { color:#e9b764; }
.pricing-section { padding:24px 0 clamp(72px,9vw,120px); }
.price-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:16px; max-width:none; margin:0; align-items:stretch; }
.plan { background:var(--paper); border:1px solid var(--line); border-radius:10px; padding:30px; display:flex; flex-direction:column; gap:16px; min-width:0; }
.plan.featured { border:1px solid var(--ink); box-shadow:0 18px 50px rgba(23,42,42,.08); transform:translateY(-8px); }
.plan-top { display:flex; justify-content:space-between; align-items:flex-start; gap:16px; min-height:74px; }
.plan-label { font-size:.68rem; text-transform:uppercase; letter-spacing:.14em; font-weight:750; color:var(--brass); margin-bottom:8px; }
.plan-badge { font-size:.68rem; font-weight:700; background:#e4eadf; color:var(--ink); padding:6px 9px; border-radius:999px; white-space:nowrap; }
.plan h3 { font:400 2rem Georgia,serif; margin:0; }
.amount { font:400 3.2rem Georgia,serif; letter-spacing:-.05em; display:flex; align-items:baseline; gap:4px; }
.amount small { font:.82rem -apple-system,sans-serif; letter-spacing:0; color:var(--mist); }
.plan-billing { color:var(--mist); font-size:.82rem; min-height:2.7em; }
.plan ul { padding:20px 0 4px; margin:0; list-style:none; display:grid; gap:11px; border-top:1px solid var(--line); flex:1; }
.plan li { font-size:.88rem; padding-left:20px; position:relative; }
.plan li::before { content:"✓"; position:absolute; left:0; color:var(--ok); font-weight:700; }
.plan-desc { font-size:.9rem; color:var(--fog); line-height:1.5; margin-top:20px; border-top:1px solid var(--line); padding-top:20px; flex:1; }
.plan .btn { margin-top:10px; }
.pricing-note { margin-top:30px; border-top:1px solid var(--line); border-bottom:1px solid var(--line); padding:20px 0; display:flex; flex-wrap:wrap; gap:14px 28px; color:var(--fog); font-size:.82rem; }
.pricing-note strong { color:var(--ink); }
@media (max-width:1180px) { .price-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } .plan.featured { transform:none; } }
@media (max-width:900px) { .pricing-intro { grid-template-columns:1fr; } .billing-switch { justify-self:start; } }
@media (max-width:680px) { .price-grid { grid-template-columns:1fr; } }

.split {
  min-height: calc(100vh - var(--nav-h));
  display: grid;
  grid-template-columns: 1fr 1fr;
}
.split-brand {
  padding: clamp(32px, 6vw, 80px);
  background: #e7ece2;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  border-right: 1px solid var(--line);
}
.split-brand h1 {
  max-width: 12ch;
}
.split-brand p {
  color: var(--fog);
  max-width: 45ch;
}
.split-form {
  padding: clamp(28px, 5vw, 72px);
  display: flex;
  align-items: center;
  min-width: 0;
}
.form-card {
  width: min(440px, 100%);
  margin: auto;
}
.form-card h2 {
  font-size: 2rem;
}
.form-card .sub {
  font-size: 0.92rem;
  margin-bottom: 24px;
}
.field {
  display: grid;
  gap: 6px;
  margin-bottom: 18px;
}
.field label {
  font-size: 0.76rem;
  font-weight: 650;
  color: var(--fog);
}
.field input,
.field select {
  width: 100%;
  min-height: 48px;
  padding: 12px;
  border: 1px solid #aab5a7;
  background: white;
  border-radius: 5px;
}
.field input:focus,
.field select:focus {
  border-color: var(--brass);
}
.form-meta {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.85rem;
}
.form-foot {
  font-size: 0.82rem;
  margin-top: 24px;
  color: var(--mist);
}
.receipt {
  width: min(480px, 100%);
  margin: auto;
  background: white;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}
.receipt-head {
  padding: 24px;
  border-bottom: 1px solid var(--line);
}
.receipt-head h2 {
  font-size: 2rem;
  margin: 0;
}
.receipt-body {
  padding: 24px;
}
.line-item {
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 12px 0;
  border-bottom: 1px solid var(--line);
  font-size: 0.86rem;
}
.line-item span {
  overflow-wrap: anywhere;
}
.line-item .muted {
  color: var(--mist);
}
.total {
  display: flex;
  justify-content: space-between;
  font-size: 1.1rem;
  font-weight: 650;
  padding: 18px 0 0;
  gap: 16px;
}
.secure-note {
  font-size: 0.72rem;
  color: var(--mist);
  line-height: 1.6;
  margin: 16px 0 0;
}
.content-format {
  max-width: 100%;
  overflow-wrap: anywhere;
}
.content-format h2 {
  font-size: 1.8rem;
  margin-top: 36px;
}
.content-format p {
  color: var(--fog);
}
.footer {
  border-top: 1px solid var(--line);
  padding: 36px 0 42px;
  color: var(--mist);
  font-size: 0.78rem;
}
.footer-inner {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 24px;
}
.footer nav {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
}
.footer a {
  text-decoration: none;
  min-height: 32px;
  display: inline-flex;
  align-items: center;
}
.section-tight {
  padding-top: 0;
  border-top: 0;
}
.dashboard-section {
  padding: 28px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  margin-top: 28px;
}
.dashboard-section summary {
  font-weight: 650;
  cursor: pointer;
  min-height: 44px;
}
.dashboard-section p {
  max-width: 68ch;
}
.connect-url {
  display: block;
  overflow-wrap: anywhere;
  white-space: normal;
  padding: 12px;
  background: var(--paper-dim);
  border-radius: 5px;
}
.token-output {
  margin-top: 18px;
  padding: 16px;
  overflow-wrap: anywhere;
  white-space: pre-wrap;
  max-width: 100%;
  background: var(--paper-dim);
}
.team-seat-list {
  margin-top: 32px;
  padding-top: 28px;
  border-top: 1px solid var(--line);
}
.team-seat-list h3 { margin: 0 0 12px; }
.team-seat {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  padding: 16px 0;
  border-top: 1px solid var(--line);
}
.team-seat-identity { min-width: 0; overflow-wrap: anywhere; }
.team-seat-controls { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: flex-end; }
.team-seat-controls select { width: auto; min-width: 112px; }
.team-seat-controls .btn { min-height: 40px; padding: 9px 12px; }
@media (max-width: 1000px) {
  .hero-grid {
    gap: 32px;
  }
  .nav-inner {
    gap: 16px;
  }
  .nav-links {
    gap: 16px;
  }
  .nav-cta .btn-ghost {
    display: none;
  }
  .article-layout {
    gap: 36px;
    grid-template-columns: 210px minmax(0, 1fr);
  }
}
@media (max-width: 900px) {
  .nav-inner { flex-wrap: wrap; padding: 10px 0; gap: 4px 14px; }
  .nav-links { order: 3; width: 100%; justify-content: space-between; gap: 8px; }
}
@media (max-width: 760px) {
  .hero-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .display {
    max-width: 14ch;
  }
  .hero {
    padding: 44px 0;
  }
  .panel {
    transform: none;
    max-width: 560px;
  }
  .grid,
  .guide-grid,
  .split,
  .rail {
    grid-template-columns: 1fr;
  }
  .rail article + article {
    border-left: 0;
    border-top: 1px solid var(--line);
  }
  .split-brand {
    border-right: 0;
    border-bottom: 1px solid var(--line);
  }
  .article-layout {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .article-nav {
    position: static;
  }
  .guide-card:nth-child(even) {
    padding-left: 0;
  }
  .guide-grid {
    grid-template-columns: 1fr;
  }
  .price-grid {
    width: 100%;
  }
  .plan {
    padding: 28px;
  }
  .section-head {
    margin-bottom: 24px;
  }
}
@media (max-width: 600px) {
  .wrap,
  .nav-inner {
    width: calc(100% - 36px);
  }
  .nav-inner {
    padding: 12px 0;
    flex-wrap: wrap;
    gap: 4px 12px;
  }
  .nav-links {
    order: 3;
    width: 100%;
    justify-content: space-between;
    gap: 8px;
    font-size: 0.76rem;
  }
  .team-seat { align-items: flex-start; flex-direction: column; }
  .team-seat-controls { width: 100%; justify-content: flex-start; }
  .nav-cta .btn {
    min-height: 40px;
    padding: 10px 14px;
    font-size: 0.78rem;
  }
  .brand {
    font-size: 1.45rem;
  }
  .nav {
    position: relative;
  }
  .nav-links {
    justify-content: flex-start;
    overflow-x: auto;
    overflow-y: hidden;
    max-width: 100%;
    scrollbar-width: none;
    overscroll-behavior-inline: contain;
  }
  .nav-links::-webkit-scrollbar { display: none; }
  .nav-links li { flex: 0 0 auto; }
  .nav-cta {
    min-width: 0;
    margin-left: auto;
  }
  .nav-cta .btn-primary {
    max-width: 156px;
    padding-inline: 10px;
    white-space: normal;
    text-align: center;
  }
  .panel-body {
    padding: 24px;
  }
  .hero-email-form {
    max-width: 100%;
    flex-direction: column;
  }
  .hero-email-form input,
  .hero-email-form button {
    width: 100%;
    max-width: 100%;
  }
  .hero-email-form button {
    white-space: normal;
  }
  .hero-actions .btn {
    flex: 1;
  }
  .proof-strip {
    gap: 12px;
  }
  .page-hero h1 {
    font-size: 2.6rem;
  }
  .article-nav {
    display: none;
  }
  .split-form {
    padding: 28px 18px;
  }
  .split-brand {
    padding: 36px 24px;
  }
  .receipt-body,
  .receipt-head {
    padding: 20px;
  }
  .footer-inner {
    display: grid;
  }
  .footer nav {
    gap: 14px;
  }
  .guide-card {
    padding: 20px 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
  }
}

@media (max-width: 900px) {
  .hero-grid,.flow-grid,.home-cta-inner,.section-head-split { grid-template-columns:1fr; }
  .hero-grid { gap:44px; }.seller-console{transform:none}.flow-copy{position:static}.client-band-inner{flex-wrap:wrap;padding:18px 0;gap:14px 24px}.client-band-inner>span{width:100%;margin:0}.client-band-inner a{margin-left:0}.capability-grid{grid-template-columns:1fr}
}
@media (max-width: 620px) {
  .hero { padding-top:48px }.display{font-size:clamp(3rem,15vw,4.4rem)}.hero-proof{grid-template-columns:1fr}.hero-proof div+div{border-left:0;border-top:1px solid var(--line);padding-left:0}.console-top{grid-template-columns:auto 1fr}.live-pill{display:none}.console-response dl div{grid-template-columns:1fr;gap:2px}.capability-card{padding:22px;grid-template-columns:auto 1fr}.cap-arrow{display:none}.client-band-inner strong{font-size:.95rem}
}

/* Final cross-site product polish */
.page-hero { padding:clamp(64px,8vw,108px) 0 48px; background:linear-gradient(180deg,rgba(255,255,255,.35),transparent); }
.page-hero h1 { font-size:clamp(3rem,5.4vw,5rem); letter-spacing:-.055em; max-width:15ch; }
.page-hero p:not(.eyebrow) { font-size:1.02rem; line-height:1.75; }
.split { background:var(--paper); }
.split-brand { background:var(--ink); color:#f5f2e9; border-right:1px solid #31443f; position:relative; overflow:hidden; }
.split-brand::after { content:""; position:absolute; width:420px;height:420px;border:1px solid rgba(199,148,79,.16);border-radius:50%;right:-210px;bottom:-210px;box-shadow:0 0 0 70px rgba(199,148,79,.035),0 0 0 140px rgba(199,148,79,.025);pointer-events:none; }
.split-brand .eyebrow { color:#d4a25d; }.split-brand p,.split-brand .mono { color:#aab7b2 !important; }.split-brand h1{font-size:clamp(3rem,5vw,5rem);letter-spacing:-.055em}.split-form{background:#f6f4ef}.form-card,.receipt{position:relative;z-index:1}.form-card{background:white;border:1px solid var(--line);border-radius:12px;padding:clamp(24px,4vw,38px);box-shadow:0 18px 55px rgba(23,42,42,.06)}
.form-card h2,.receipt-head h2{font-family:Georgia,serif;font-weight:400;letter-spacing:-.04em}.field label{letter-spacing:.04em;text-transform:uppercase;font-size:.67rem}.field input,.field select{border-radius:7px;background:#fcfcfa}.receipt{box-shadow:0 18px 55px rgba(23,42,42,.06)}.receipt-head{background:#fbfaf7}.total{font-family:Georgia,serif;font-size:1.25rem;font-weight:400}
.dashboard-section { border-radius:10px; box-shadow:0 12px 40px rgba(23,42,42,.035); }.dashboard-section h2{font-size:2rem}.connect-url,.token-output{border:1px solid var(--line);background:#f6f4ef}.section-tight .rail{box-shadow:0 16px 50px rgba(23,42,42,.04)}
.guide-hero{background:#e5eadf;border-bottom:1px solid var(--line)}.guide-hero h1{max-width:18ch}.review-date{padding-top:16px;border-top:1px solid #cbd4c7;max-width:62ch}.article-nav{padding:20px;border:1px solid var(--line);background:#f8f7f3;border-radius:8px}.article-nav .eyebrow::before{display:none}.answer-item{padding:0 0 34px;margin-bottom:34px}.answer-item h2{font-family:Georgia,serif;font-weight:400;font-size:1.65rem}.answer-item p{font-size:1rem}.source-note{background:#f5f4ef;border:1px solid var(--line);border-radius:8px;padding:24px;margin-top:30px}.scope-note{border-left:0;border:1px solid #cad4c6;border-radius:8px;background:#e6ebe1}.guide-card{padding:24px 18px}.guide-card:nth-child(even){padding-left:18px}.guide-card:hover{padding-left:24px}
.content-format .wrap{background:white;border:1px solid var(--line);border-radius:10px;padding:clamp(28px,5vw,54px);box-shadow:0 12px 40px rgba(23,42,42,.035)}.content-format h2{font-size:1.65rem}.content-format li{margin-bottom:10px;color:var(--fog)}
.footer{background:#142624;color:#9eaca6;border-color:#2e423d;padding:46px 0}.footer a{color:#d8dfdb}.footer a:hover{color:#d4a25d}
@media(max-width:760px){.split-brand{min-height:330px}.form-card{padding:24px}.article-nav{display:none}.content-format .wrap{border-left:0;border-right:0;border-radius:0}.page-hero{padding-top:48px}}

/* Seller-pain homepage refinement */
.trial-line{margin:15px 0 0;color:var(--fog);font-size:.78rem}.trial-line strong{color:var(--ink)}
.analytics-console .console-body{padding:24px}.demo-toolbar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px}.demo-filter{border:1px solid #3b504b;border-radius:999px;padding:6px 9px;color:#9faea8;font-size:.62rem}.demo-filter.active{background:#263b36;color:#f4f1e9}.metric-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:#334942;border:1px solid #334942;border-radius:8px;overflow:hidden}.metric-grid>div{background:#1d322e;padding:16px}.metric-grid small,.metric-grid span{display:block;color:#95a49e;font-size:.64rem}.metric-grid strong{display:block;font:400 1.45rem Georgia,serif;margin:6px 0;color:#f4f1e9}.question-stack{margin-top:18px;border-top:1px solid #334942}.question-stack p{margin:0;padding:11px 0;border-bottom:1px solid #334942;font-size:.76rem;color:#dbe2de}.question-stack p::before{content:'→';color:#d4a25d;margin-right:8px}
.pain-section{background:#f7f5f0}.question-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--line);border-left:1px solid var(--line)}.question-grid article{padding:28px;border-right:1px solid var(--line);border-bottom:1px solid var(--line);background:rgba(255,255,255,.55)}.question-grid article>span{font:italic 1.15rem Georgia,serif;color:var(--brass)}.question-grid h3{font:400 1.4rem/1.2 Georgia,serif;margin:28px 0 10px}.question-grid p{font-size:.82rem;color:var(--fog);margin:0;line-height:1.55}
.listing-control-section{background:#172a2a;color:#f3f0e7}.listing-control-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:clamp(50px,8vw,110px);align-items:center}.listing-control-section .sub{color:#acbab4}.listing-promise{display:grid;gap:0;margin-top:28px;border-top:1px solid #3a4e49}.listing-promise strong{font:400 1.15rem Georgia,serif;padding:13px 0;border-bottom:1px solid #3a4e49}.listing-flow-card{border:1px solid #3a4e49;border-radius:10px;background:#1d322e;padding:12px 26px}.listing-flow-row{display:grid;grid-template-columns:36px 1fr;gap:14px;padding:18px 0;border-bottom:1px solid #3a4e49}.listing-flow-row>span{display:grid;place-items:center;width:28px;height:28px;border:1px solid #5f756e;border-radius:50%;font-size:.7rem;color:#d4a25d}.listing-flow-row strong,.listing-flow-row small{display:block}.listing-flow-row small{color:#98a8a1;margin-top:3px}.listing-flow-note{font-size:.7rem;color:#98a8a1;margin:16px 0 4px}
.evidence-section{background:var(--paper)}
@media(max-width:980px){.question-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.listing-control-grid{grid-template-columns:1fr}}
@media(max-width:620px){.metric-grid{grid-template-columns:1fr 1fr}.question-grid{grid-template-columns:1fr}.question-grid article{padding:22px}.listing-flow-card{padding:8px 18px}}
    /* Universal MCP connection flow */
    .connect-hero{background:linear-gradient(180deg,#e5eadf 0%,var(--paper) 100%)}.connection-plan{display:inline-block;margin-top:20px;padding:8px 12px;border:1px solid var(--line);border-radius:999px;font-size:.72rem;font-weight:700}.connect-notice{max-width:720px;margin:22px 0 0;padding:13px 16px;border:1px solid #b9cbb8;border-radius:8px;background:#eef4ec;color:#315b3d;font-size:.82rem}.connect-shell{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(290px,.55fr);gap:42px;align-items:start}.connection-stack{display:grid}.connection-card{display:grid;grid-template-columns:52px 1fr auto;gap:20px;align-items:center;background:#fff;border:1px solid var(--line);border-radius:12px;padding:26px;box-shadow:0 12px 36px rgba(23,42,42,.04)}.connection-card.featured,.connection-card.active-step{border-color:#b9c6b8;box-shadow:0 18px 55px rgba(23,42,42,.08)}.connection-card.connected-step{border-color:#a9c8ae;background:#f8fbf7}.connection-card.needs-attention{border-color:#d2a899;background:#fffaf7}.connection-card.locked-step{background:#f4f3ef;box-shadow:none;opacity:.75}.connection-icon{width:48px;height:48px;border-radius:12px;display:grid;place-items:center;background:#172a2a;color:#fff;font:600 1.2rem Georgia,serif}.chatgpt-mark{background:#edf0e9;color:#172a2a;border:1px solid #d5dbd2}.connection-kicker{font-size:.62rem;font-weight:800;letter-spacing:.12em;color:var(--brass)}.connection-copy h2{font:400 1.55rem/1.1 Georgia,serif;letter-spacing:-.035em;margin:5px 0 8px}.connection-copy p{margin:0;color:var(--fog);font-size:.82rem;line-height:1.55}.connection-status-ok{padding:7px 10px;border:1px solid #a9c8ae;border-radius:999px;background:#eaf3e9;color:#28603a;font-size:.68rem;font-weight:800}.connection-receipt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 20px;margin:18px 0 0;padding-top:16px;border-top:1px solid var(--line)}.connection-receipt div{min-width:0}.connection-receipt dt{font-size:.62rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--mist)}.connection-receipt dd{margin:3px 0 0;font-size:.76rem;overflow-wrap:anywhere}.marketplace-scope-note,.authorization-lifecycle-note{grid-column:1/-1;margin:14px 0 0;padding:10px 14px;border-left:2px solid #66806e;background:#eef4ec;border-radius:0 8px 8px 0;color:#315b3d;font-size:.76rem;line-height:1.5}.marketplace-scope-note strong,.authorization-lifecycle-note strong{font-weight:800}.workspace-choices{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.connection-line{height:26px;display:grid;place-items:center}.connection-line span{height:26px;border-left:1px dashed #aeb9ae}.mcp-copy{display:flex;margin-top:14px;border:1px solid var(--line);border-radius:8px;overflow:hidden;background:#f7f6f2}.mcp-copy code{flex:1;padding:10px 12px;font-size:.7rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mcp-copy button{border:0;border-left:1px solid var(--line);background:#fff;padding:0 13px;font-weight:700;cursor:pointer}.setup-panel{position:sticky;top:24px;background:#172a2a;color:#f5f2e9;border-radius:12px;padding:28px}.setup-panel .eyebrow{color:#d4a25d}.setup-panel h2{font:400 1.55rem/1.15 Georgia,"Times New Roman",serif;letter-spacing:-.035em}.setup-panel ol{list-style:none;padding:0;margin:0;counter-reset:setup}.setup-panel li{counter-increment:setup;position:relative;padding:0 0 20px 36px}.setup-panel li:before{content:counter(setup);position:absolute;left:0;top:0;width:22px;height:22px;border:1px solid #5f756e;border-radius:50%;display:grid;place-items:center;color:#d4a25d;font-size:.65rem}.setup-panel li strong,.setup-panel li span{display:block}.setup-panel li strong{font-size:.82rem}.setup-panel li span{color:#9eaca6;font-size:.72rem;line-height:1.45;margin-top:4px}.setup-note{font-size:.68rem;color:#91a19a;border-top:1px solid #344943;padding-top:16px}.setup-panel .text-link{color:#f5f2e9}.advanced-connect{grid-column:1/-1;border-top:1px solid var(--line);padding:20px 0}.advanced-connect summary{cursor:pointer;font-weight:700}.advanced-connect p{color:var(--fog);font-size:.82rem}.advanced-connect code{background:#eeece6;padding:3px 6px;border-radius:4px}.client-availability{align-self:start;border:1px solid #bfd0be;border-radius:999px;padding:5px 8px;background:#eef4ec;color:#315b3d;font-size:.6rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase}.seller-live-strip{display:grid;grid-template-columns:minmax(220px,.45fr) 1fr;gap:18px;align-items:center;padding:16px 18px;border:1px dashed #cbd8e5;border-radius:14px;background:#fbfdff}.seller-live-strip>div{display:grid;gap:3px}.seller-live-strip span,.seller-live-metrics span{font-size:.61rem;font-weight:900;letter-spacing:.1em;color:#718398}.seller-live-strip p{margin:0;color:#66788c;font-size:.72rem}.seller-live-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.seller-live-metrics article{display:grid;gap:6px;padding:18px;border:1px solid #d7e2ec;border-radius:14px;background:#fff}.seller-live-metrics strong{font-size:1.45rem;letter-spacing:-.035em}.seller-live-metrics small{font-size:.65rem;color:#718094}.seller-live-products{display:grid;margin-top:12px;border-top:1px solid #d8e2ec}.seller-live-products article{display:grid;grid-template-columns:minmax(180px,1fr) repeat(3,minmax(100px,.55fr));gap:12px;align-items:center;padding:12px 2px;border-bottom:1px solid #d8e2ec}.seller-live-products article>div{display:grid}.seller-live-products small{font-size:.62rem;color:#77879a}.seller-live-products span{font-size:.72rem;color:#42556a}
.seller-pulse-account{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.seller-pulse-account article{display:grid;gap:6px;padding:20px;border:1px solid #d8e2ec;border-radius:14px;background:#fff}.seller-pulse-account span,.seller-pulse-subhead span,.seller-pulse-question>span{color:#718398;font-size:.61rem;font-weight:900;letter-spacing:.1em}.seller-pulse-account strong{font-size:1.8rem;letter-spacing:-.04em}.seller-pulse-account small{color:#718094;font-size:.68rem}.seller-pulse-context{display:grid;grid-template-columns:minmax(230px,.45fr) 1fr;gap:18px;align-items:center;margin-top:12px;padding:18px;border:1px solid #d8e2ec;border-radius:14px;background:#f8fbfe}.seller-pulse-context>div{display:grid;gap:4px}.seller-pulse-context span{font-size:.61rem;font-weight:900;letter-spacing:.09em;color:#718398}.seller-pulse-context strong{font-size:1.55rem}.seller-pulse-context small,.seller-pulse-context p{color:#65768a;font-size:.72rem;line-height:1.5}.seller-pulse-subhead{display:flex;justify-content:space-between;gap:18px;align-items:end;margin:28px 0 10px}.seller-pulse-subhead>div{display:grid;gap:4px}.seller-pulse-subhead strong{font-size:1.05rem}.seller-pulse-subhead>small{color:#718094;font-size:.69rem}.seller-pulse-movers{display:grid;border-top:1px solid #d7e2ec}.seller-pulse-mover{display:grid;grid-template-columns:minmax(190px,1.3fr) .55fr .45fr .55fr .45fr .55fr .55fr .55fr .55fr;gap:10px;align-items:center;padding:14px 4px;border-bottom:1px solid #d7e2ec}.seller-pulse-mover>div{display:grid;gap:2px}.seller-pulse-mover>div span{font-weight:800}.seller-pulse-mover small{font-size:.64rem;color:#75869a}.seller-pulse-mover strong{font-size:.82rem}.seller-pulse-questions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.seller-pulse-question{padding:18px;border:1px solid #d8e2ec;border-radius:14px;background:#fff}.seller-pulse-question strong{display:block;margin:8px 0;font-size:.98rem;line-height:1.35}.seller-pulse-question p{margin:0;color:#617286;font-size:.74rem;line-height:1.5}.seller-pulse-question small{display:block;margin-top:10px;color:#74869a;font-size:.64rem}.seller-pulse-footnote{margin-top:14px;color:#718094;font-size:.68rem}.seller-pulse-empty{display:grid;gap:8px}.seller-pulse-empty p,.seller-pulse-empty small{color:#66788c}
@media(max-width:900px){.connect-shell{grid-template-columns:1fr}.setup-panel{position:static}.connection-card{grid-template-columns:48px 1fr}.connection-card>.btn,.connection-card>form,.connection-card>.connection-status-ok{grid-column:2}.connection-card>form .btn{width:100%}}@media(max-width:560px){.connection-card{padding:20px;grid-template-columns:42px 1fr;gap:14px}.connection-icon{width:42px;height:42px}.connection-receipt{grid-template-columns:1fr}.mcp-copy code{max-width:190px}.setup-panel{padding:22px}}


/* EzSeller instrument homepage: seller objects are the visual language. */
.instrument-home{background:#f5f5f2;color:#151918}.instrument-hero{padding:clamp(64px,9vw,124px) 0 72px;border-bottom:1px solid #bfc4c1}.instrument-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(520px,1.2fr);gap:clamp(44px,7vw,100px);align-items:start}.instrument-copy{padding-top:10px}.instrument-label{margin:0 0 24px;font:600 .72rem/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.04em;color:#555e5a}.instrument-copy h1,.instrument-home h2{font-family:Arial,Helvetica,sans-serif;font-style:normal;letter-spacing:-.055em;color:#111615}.instrument-copy h1{font-size:clamp(3.4rem,7vw,6.8rem);line-height:.9;max-width:8.5ch;margin:0 0 30px}.instrument-copy .lede{max-width:50ch;font-size:1.05rem;line-height:1.65;color:#3f4844}.investigation{border-top:3px solid #151918;border-bottom:1px solid #151918;background:#fff;padding:0 24px 24px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}.investigation-head{display:flex;justify-content:space-between;gap:20px;padding:18px 0;border-bottom:1px solid #c8cdca}.investigation-head strong{font:800 1.15rem Arial,Helvetica,sans-serif}.investigation-head span,.instrument-note{font-size:.68rem;color:#66706b}.identity-readout,.quantity-readout,.conflict-readout dl{margin:0}.identity-readout div,.conflict-readout dl div{display:grid;grid-template-columns:130px 1fr;gap:20px;padding:9px 0;border-bottom:1px solid #e0e3e1}.identity-readout dt,.conflict-readout dt,.quantity-readout dt{font-size:.66rem;color:#68716d}.identity-readout dd,.conflict-readout dd{margin:0;font-size:.75rem;overflow-wrap:anywhere}.quantity-readout{padding:20px 0}.quantity-readout div{display:grid;grid-template-columns:1fr auto;align-items:end;padding:6px 0}.quantity-readout dd{margin:0;font-size:1.45rem;font-weight:800}.quantity-readout .quantity-total{margin-top:10px;padding-top:14px;border-top:1px solid #151918}.quantity-total dd{font-size:2.1rem}.conflict-readout{border:1px solid #151918;padding:16px;margin:2px 0 18px}.conflict-readout>span,.next-action>span{display:block;font:800 .66rem/1 Arial,Helvetica,sans-serif;letter-spacing:.06em;margin-bottom:10px}.conflict-readout p,.next-action p{margin:0 0 12px;font:600 .85rem/1.45 Arial,Helvetica,sans-serif}.next-action{border-left:3px solid #151918;padding:2px 0 2px 14px}.instrument-note{margin:18px 0 0}.investigation-section,.question-index,.operation-section,.client-section,.instrument-cta{padding:clamp(64px,8vw,108px) 0;border-bottom:1px solid #bfc4c1}.investigation-layout,.operation-layout,.client-layout,.instrument-cta-inner{display:grid;grid-template-columns:minmax(240px,.7fr) minmax(0,1.3fr);gap:clamp(44px,8vw,120px)}.instrument-home h2{font-size:clamp(2.1rem,4vw,4rem);line-height:.98;margin:0 0 20px}.investigation-layout>div:first-child p,.operation-layout>div:first-child p,.client-layout>div:first-child p,.instrument-cta p{color:#4f5854;line-height:1.65;max-width:48ch}.investigation-ledger{border-top:2px solid #151918}.investigation-ledger div{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:18px;padding:16px 0;border-bottom:1px solid #cbd0cd;align-items:baseline}.investigation-ledger span,.investigation-ledger small{font:500 .68rem/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;color:#68716d}.investigation-ledger strong{font-size:.95rem}.question-index{background:#151918;color:#f2f3ef}.question-index h2{color:#f2f3ef;max-width:10ch}.question-list{margin-top:44px;border-top:1px solid #58605d}.question-list a{display:grid;grid-template-columns:1fr auto;gap:20px;padding:18px 0;border-bottom:1px solid #3e4542;color:#f2f3ef;text-decoration:none}.question-list a:hover span{text-decoration:underline;text-underline-offset:4px}.question-list span{font-size:clamp(1rem,2vw,1.35rem)}.question-list small{font:500 .68rem ui-monospace,SFMono-Regular,Menlo,monospace;color:#9ba39f;text-align:right}.operation-flow{list-style:none;padding:0;margin:0;border-top:2px solid #151918}.operation-flow li{display:grid;grid-template-columns:120px 1fr;gap:24px;padding:15px 0;border-bottom:1px solid #cbd0cd}.operation-flow strong{font:800 .75rem ui-monospace,SFMono-Regular,Menlo,monospace}.operation-flow span{font-size:.86rem;color:#535c58}.client-list{display:grid;grid-template-columns:repeat(3,1fr);border-top:2px solid #151918;border-left:1px solid #cbd0cd}.client-list span{padding:22px;border-right:1px solid #cbd0cd;border-bottom:1px solid #cbd0cd;font-weight:700}.client-layout a{font-weight:700;color:#151918}.instrument-cta{background:#e7e9e5}.instrument-cta-inner{align-items:end}.instrument-cta .btn{margin:8px 8px 0 0}
.seller-live-strip{display:grid;grid-template-columns:minmax(220px,.45fr) 1fr;gap:18px;align-items:center;padding:16px 18px;border:1px dashed #cbd8e5;border-radius:14px;background:#fbfdff}.seller-live-strip>div{display:grid;gap:3px}.seller-live-strip span,.seller-live-metrics span{font-size:.61rem;font-weight:900;letter-spacing:.1em;color:#718398}.seller-live-strip p{margin:0;color:#66788c;font-size:.72rem}.seller-live-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.seller-live-metrics article{display:grid;gap:6px;padding:18px;border:1px solid #d7e2ec;border-radius:14px;background:#fff}.seller-live-metrics strong{font-size:1.45rem;letter-spacing:-.035em}.seller-live-metrics small{font-size:.65rem;color:#718094}.seller-live-products{display:grid;margin-top:12px;border-top:1px solid #d8e2ec}.seller-live-products article{display:grid;grid-template-columns:minmax(180px,1fr) repeat(3,minmax(100px,.55fr));gap:12px;align-items:center;padding:12px 2px;border-bottom:1px solid #d8e2ec}.seller-live-products article>div{display:grid}.seller-live-products small{font-size:.62rem;color:#77879a}.seller-live-products span{font-size:.72rem;color:#42556a}
@media(max-width:900px){.instrument-grid,.investigation-layout,.operation-layout,.client-layout,.instrument-cta-inner{grid-template-columns:1fr}.instrument-grid{gap:50px}.instrument-copy h1{max-width:11ch}.client-list{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.instrument-hero{padding-top:46px}.investigation{padding:0 16px 18px}.identity-readout div,.conflict-readout dl div{grid-template-columns:1fr;gap:3px}.investigation-ledger div{grid-template-columns:34px 1fr}.investigation-ledger small{grid-column:2}.question-list a{grid-template-columns:1fr}.question-list small{text-align:left}.operation-flow li{grid-template-columns:90px 1fr}.client-list{grid-template-columns:1fr}.instrument-copy h1{font-size:clamp(3rem,16vw,4.8rem)}}

/* Shared public editorial shell: one visual grammar across marketing, trust and guide pages. */
body[data-page="pricing"] .pricing-hero,body[data-page="learn"] .page-hero,body[data-page="privacy"] .page-hero{background:#f5f5f2;border-bottom:1px solid #bfc4c1}
body[data-page="pricing"] .pricing-intro>p:first-child,body[data-page="learn"] .guide-hero .eyebrow,body[data-page="support"] main>div>h1+*,body[data-page="privacy"] .page-hero p{color:#555e5a}
body[data-page="pricing"] .pricing-intro h1,body[data-page="learn"] .guide-hero h1,body[data-page="privacy"] .page-hero h1,body[data-page="support"] main h1,body[data-page="terms"] main h1{font-family:Arial,Helvetica,sans-serif;font-style:normal;letter-spacing:-.055em;color:#111615}
body[data-page="learn"] .guide-section,body[data-page="privacy"] .content-format,body[data-page="support"] main,body[data-page="terms"] main{background:#f5f5f2}
body[data-page="learn"] .answer-item,body[data-page="learn"] .guide-card{border-radius:0;box-shadow:none}


/* EzSeller operational design language: state carries meaning; decoration does not. */
.ops-pricing{background:#f5f5f2;color:#151918}
.pricing-matrix-wrap{overflow-x:auto;border-top:2px solid #151918;border-bottom:1px solid #151918}
.pricing-matrix{width:100%;min-width:760px;border-collapse:collapse;font-variant-numeric:tabular-nums}
.pricing-matrix th,.pricing-matrix td{padding:15px 14px;border-bottom:1px solid #c8ccc8;text-align:left;vertical-align:middle}
.pricing-matrix thead th{font:700 12px/1.2 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;text-transform:uppercase;background:#e9eae6}
.pricing-matrix tbody th,.pricing-matrix tfoot th{width:25%;font:600 13px/1.35 ui-monospace,SFMono-Regular,Menlo,monospace;color:#4b5350}
.pricing-matrix tbody td{font-size:15px}
.pricing-matrix tfoot td,.pricing-matrix tfoot th{border-bottom:0;padding-top:20px;padding-bottom:20px}
.state{display:inline-block;padding:3px 7px;border:1px solid currentColor;border-radius:2px;font:700 11px/1.3 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.045em;text-transform:uppercase;background:transparent}
.state-observed{color:#185f78}.state-derived{color:#65591a}.state-unknown{color:var(--ink-3)}.state-pending{color:#8a4f0a}.state-approved{color:#67528b}.state-confirmed{color:#27643c}
.state-legend{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-bottom:1px solid #bfc4c1;margin-top:42px}
.state-legend>div{min-height:116px;padding:18px 18px 18px 0;border-top:1px solid #bfc4c1}
.state-legend>div:nth-child(3n+2),.state-legend>div:nth-child(3n+3){padding-left:18px;border-left:1px solid #bfc4c1}
.state-legend p{margin:10px 0 0;max-width:30ch;font-size:13px;color:#555e5a}
.pricing-source{max-width:80ch;margin:24px 0 0;font:12px/1.55 ui-monospace,SFMono-Regular,Menlo,monospace;color:#59615e}
@media(max-width:760px){.state-legend{grid-template-columns:1fr}.state-legend>div,.state-legend>div:nth-child(3n+2),.state-legend>div:nth-child(3n+3){padding:16px 0;border-left:0}.pricing-matrix th,.pricing-matrix td{padding:12px 10px}}



/* Canonical public typography and surface system — Pricing is the reference. */
body{background:#f5f5f2;color:#151918;font-family:Arial,Helvetica,sans-serif}
h1,h2,h3,h4{font-family:Arial,Helvetica,sans-serif;font-style:normal;color:#111615}
h1{font-weight:400;font-size:clamp(3.4rem,7vw,6.8rem);line-height:.9;letter-spacing:-.055em}
h2{font-weight:400;font-size:clamp(2.1rem,4vw,4rem);line-height:.98;letter-spacing:-.055em}
h3{font-weight:700;font-size:1.12rem;line-height:1.15;letter-spacing:-.025em}
h4{font-weight:700;font-size:1rem;line-height:1.2;letter-spacing:-.02em}
.instrument-copy h1,.pricing-intro h1,.account-copy h1,.connect-hero h1,body[data-page="learn"] .guide-hero h1,body[data-page="privacy"] .page-hero h1,body[data-page="support"] main h1,body[data-page="terms"] main h1{font-family:Arial,Helvetica,sans-serif;font-weight:400;font-size:clamp(3.4rem,7vw,6.8rem);line-height:.9;letter-spacing:-.055em;color:#111615}
.instrument-home h2,.account-form h2,.account-boundaries h2{font-family:Arial,Helvetica,sans-serif;font-weight:400;font-size:clamp(2.1rem,4vw,4rem);line-height:.98;letter-spacing:-.055em;color:#111615}
.connection-copy h2,.setup-panel h2,.answer-item h2,.content-format h2,.form-card h2,.receipt-head h2,.capability-card h3,.question-grid h3{font-family:Arial,Helvetica,sans-serif;font-style:normal}
.account-console,.connect-hero,body[data-page="pricing"] .pricing-hero,body[data-page="learn"] .page-hero,body[data-page="privacy"] .page-hero,body[data-page="learn"] .guide-section,body[data-page="privacy"] .content-format,body[data-page="support"] main,body[data-page="terms"] main{background:#f5f5f2}

/* Account + Connect consistency: precision operations surfaces */
.account-console,.connect-hero{background:#f5f5f2}
.account-intro{padding:clamp(64px,9vw,118px) 0 54px;border-bottom:1px solid var(--line)}
.account-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(320px,.85fr);gap:clamp(48px,8vw,110px);align-items:end}
.account-copy h1,.connect-hero h1{max-width:12ch;margin:.2em 0 26px;font-family:Arial,Helvetica,sans-serif;font-style:normal;font-weight:400;font-size:clamp(3.4rem,7vw,6.8rem);line-height:.9;letter-spacing:-.055em;color:#111615}
.account-copy .lede{max-width:58ch}
.account-state{border-top:1px solid var(--ink)}
.account-state-head,.account-state-row{display:grid;grid-template-columns:120px 1fr;gap:20px;padding:14px 0;border-bottom:1px solid var(--line);align-items:center}
.account-state-head{font-size:.67rem;letter-spacing:.08em}.account-state-head span{color:var(--fog)}
.account-state-row p{margin:0;font-size:.82rem;color:var(--fog)}
.account-access{padding:54px 0 88px}.account-access-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(300px,.85fr);gap:clamp(48px,8vw,110px)}
.account-form{max-width:620px}.account-form h2,.account-boundaries h2{font:400 clamp(2.1rem,4vw,4rem)/.98 Arial,Helvetica,sans-serif;letter-spacing:-.055em;color:#111615}
.account-form form{margin-top:28px}.account-form .field{margin-bottom:16px}.account-form .field input{width:100%;background:transparent;border:0;border-bottom:1px solid var(--ink);border-radius:0;padding:13px 0;font-size:1rem}
.account-result{border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:18px 0;display:grid;grid-template-columns:110px 1fr;gap:20px}.account-result p{margin:0}
.account-boundaries{border-top:1px solid var(--ink);padding-top:16px}.account-boundaries dl{margin:24px 0}.account-boundaries dl>div{display:grid;grid-template-columns:90px 1fr;gap:18px;padding:13px 0;border-bottom:1px solid var(--line)}.account-boundaries dt{font-weight:700}.account-boundaries dd{margin:0;color:var(--fog);font-size:.82rem}
.connect-hero{background:#f5f5f2;padding:clamp(64px,9vw,108px) 0 48px;border-bottom:1px solid var(--line)}
.connect-hero .eyebrow{display:block;margin-bottom:22px;font:700 .68rem ui-monospace,SFMono-Regular,Menlo,monospace;color:#555e5a}.connect-hero .eyebrow::before{display:none}.connect-hero h1{max-width:11ch}.connect-hero .wrap>p:not(.connect-notice){max-width:62ch}
.connection-plan{border-radius:0;background:transparent;border:0;border-left:2px solid var(--brass);padding:2px 0 2px 10px}
.connect-notice{border-radius:0;background:transparent;border:0;border-left:2px solid #66806e;padding:8px 0 8px 14px}
.connect-shell{grid-template-columns:minmax(0,1.5fr) minmax(280px,.5fr);gap:clamp(42px,7vw,90px)}
.connection-stack{border-top:2px solid var(--ink)}.connection-card{border-radius:0;box-shadow:none;border:0;border-top:0;border-bottom:1px solid var(--line);padding:24px 0;background:transparent}
.connection-card:last-child{border-bottom:1px solid var(--line)}.connection-card.featured{background:transparent}.connection-icon{border-radius:0;background:transparent;border:1px solid var(--line);color:var(--ink)}
.connection-kicker{font-size:.62rem;letter-spacing:.09em}.connection-copy h2{font:700 1.55rem/1.05 Arial,Helvetica,sans-serif;letter-spacing:-.045em;color:#111615}.connection-copy p{color:var(--fog)}
.connection-status-ok{border-radius:0}.connection-line{display:none}.setup-panel{border:0;border-top:2px solid var(--ink);border-radius:0;background:transparent;padding:18px 0;box-shadow:none}.setup-panel .eyebrow{display:none}.setup-panel h2{font:700 1.55rem/1.05 Arial,Helvetica,sans-serif;letter-spacing:-.045em}
.setup-panel ol{counter-reset:setup;list-style:none;padding:0}.setup-panel li{display:grid;grid-template-columns:28px 1fr;padding:13px 0;border-bottom:1px solid var(--line)}.setup-panel li::before{counter-increment:setup;content:counter(setup,decimal-leading-zero);font-size:.65rem;color:var(--fog)}
.mcp-copy{border-radius:0}.advanced-connect{grid-column:1/-1;border-top:2px solid var(--ink);padding-top:30px}.advanced-connect .capability-grid{border-top:1px solid var(--line)}
@media(max-width:800px){.account-grid,.account-access-grid,.connect-shell{grid-template-columns:1fr}.account-state{margin-top:12px}.account-intro{padding-top:48px}.account-access{padding-top:38px}.connection-card{grid-template-columns:42px 1fr}.connection-card>.btn,.connection-card>.connection-plan,.connection-card>.connection-status-ok{grid-column:2}.setup-panel{margin-top:12px}}

.sr-only{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.definition-section p:last-child{max-width:82ch;line-height:1.7}

.operations-figure{margin:24px 0 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line);padding:14px 0}.operations-flow{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font:700 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em}.operations-flow span{padding:5px 7px;border:1px solid currentColor}.operations-flow b{font-weight:400;color:var(--muted)}.operations-figure figcaption{margin-top:9px;color:var(--muted);font-size:.72rem}

/* Dark homepage sections own their foreground palette after global light-surface rules. */
.instrument-home .instrument-hero{color:#151918}
.instrument-home .instrument-hero h1,.instrument-home .instrument-hero h2{color:#111615}
.instrument-home .instrument-hero p{color:#3f4844}
.instrument-home .instrument-hero .instrument-label{color:#555e5a}
.instrument-home .question-index{color:#f7f8f5}
.instrument-home .question-index h1,.instrument-home .question-index h2{color:#f7f8f5}
.instrument-home .question-index p{color:#d6dcd8}
.instrument-home .question-index .instrument-label{color:#aeb9b4}

/* Explicit readable palettes: light hero/card surfaces must never inherit dark-section ink. */
.instrument-home .instrument-hero{background:#f5f5f2!important;color:#151918!important}
.instrument-home .instrument-hero .instrument-copy h1{color:#111615!important}
.instrument-home .instrument-hero .instrument-copy .lede{color:#3f4844!important}
.instrument-home .instrument-hero .instrument-copy .instrument-label{color:#555e5a!important}
.instrument-home .instrument-hero .instrument-copy .instrument-note{color:#66706b!important}
.instrument-home .instrument-hero .instrument-copy a:not(.btn){color:#26332f!important}
.instrument-home .instrument-hero .investigation{background:#fff!important;color:#151918!important}
.instrument-home .instrument-hero .investigation-head strong,.instrument-home .instrument-hero .conflict-readout p,.instrument-home .instrument-hero .next-action p{color:#151918!important}
.instrument-home .instrument-hero .investigation-head span,.instrument-home .instrument-hero .conflict-readout>span,.instrument-home .instrument-hero .next-action>span{color:#59635f!important}


/* Seller-first conversion layer — evidence and operator jobs drive the visual hierarchy. */
.seller-first-home .instrument-hero{padding:clamp(62px,8vw,104px) 0 68px}
.seller-first-home .instrument-grid{grid-template-columns:minmax(0,.95fr) minmax(440px,1.05fr);gap:clamp(42px,6vw,86px);align-items:center}
.seller-first-home .instrument-copy h1{max-width:10.5ch;font-size:clamp(3.45rem,6.2vw,5.95rem);line-height:.91}
.seller-first-home .instrument-copy .lede{max-width:58ch;font-size:1.08rem}
.seller-demo-link{display:inline-block;margin-top:5px;font-weight:700;text-decoration-thickness:1px}
.hero-trust-rail{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0;margin-top:34px;border-top:1px solid #c7cdca;border-left:1px solid #c7cdca}
.hero-trust-rail span{display:block;padding:13px 14px;border-right:1px solid #c7cdca;border-bottom:1px solid #c7cdca}
.hero-trust-rail strong,.hero-trust-rail small{display:block}.hero-trust-rail strong{font-size:.78rem}.hero-trust-rail small{margin-top:2px;font:500 .64rem/1.4 ui-monospace,SFMono-Regular,Menlo,monospace;color:#68716d}
.hero-investigation{box-shadow:0 24px 70px rgba(21,25,24,.09);border-top-width:4px}
.investigation-prompt{padding:24px 0 18px;border-bottom:1px solid #c8cdca}.investigation-prompt>span,.investigation-answer>span,.evidence-pair span{font:800 .64rem/1 ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:#68716d}.investigation-prompt p{margin:8px 0 0;font:700 clamp(1.3rem,2.2vw,1.8rem)/1.2 Arial,Helvetica,sans-serif;letter-spacing:-.035em}
.evidence-pair{display:grid;grid-template-columns:1fr 1fr;border-left:1px solid #c8cdca;margin:0 0 18px}.evidence-pair>div{padding:18px;border-right:1px solid #c8cdca;border-bottom:1px solid #c8cdca}.evidence-pair strong{display:inline-block;margin:6px 5px 0 0;font-size:2rem;letter-spacing:-.05em}.evidence-pair small{font-size:.68rem;color:#68716d}
.investigation-answer{border-left:4px solid var(--brass);padding:4px 0 4px 15px}.investigation-answer p{margin:8px 0 0;font-size:.86rem;line-height:1.55}.investigation-answer strong{color:#111615}

.seller-jobs,.capability-section,.freshness-section,.agency-section,.source-strip,.about-story,.about-founders,.pricing-fit-section{padding:clamp(64px,8vw,106px) 0;border-bottom:1px solid #bfc4c1}
.seller-jobs{background:#f5f5f2}.seller-job-head{display:grid;grid-template-columns:minmax(0,.9fr) minmax(340px,1.1fr);gap:clamp(42px,7vw,100px);align-items:end;margin-bottom:46px}.seller-job-head h2{max-width:10ch}.definition-copy{max-width:64ch;color:#46504c;line-height:1.7;margin:0}
.seller-job-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));border-top:2px solid #151918;border-left:1px solid #cbd0cd}
.seller-job-grid a{display:block;min-height:260px;padding:26px 28px;border-right:1px solid #cbd0cd;border-bottom:1px solid #cbd0cd;text-decoration:none;background:rgba(255,255,255,.32)}
.seller-job-grid a:hover{background:#fff;color:#151918}.seller-job-grid span{font:700 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--brass);letter-spacing:.06em}.seller-job-grid h3{font-size:clamp(1.35rem,2vw,1.8rem);max-width:24ch;margin:40px 0 12px}.seller-job-grid p{max-width:48ch;margin:0;color:#58615d;font-size:.88rem}

.capability-section{background:#151918;color:#f4f5f1}.capability-head{display:grid;grid-template-columns:minmax(0,.85fr) minmax(320px,1.15fr);gap:clamp(42px,7vw,100px);align-items:end;margin-bottom:44px}.capability-head h2{color:#f4f5f1;max-width:11ch}.capability-head p:last-child{color:#b9c1bd;max-width:58ch;margin:0}.capability-section .instrument-label{color:#adb6b2}
.capability-grid-marketing{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid #505855;border-left:1px solid #505855}
.capability-grid-marketing article{padding:24px;border-right:1px solid #505855;border-bottom:1px solid #505855;min-height:250px}.capability-grid-marketing span{font:700 .63rem ui-monospace,SFMono-Regular,Menlo,monospace;color:#d7a471;letter-spacing:.08em}.capability-grid-marketing h3{color:#fff;margin:34px 0 12px;font-size:1.25rem}.capability-grid-marketing p{color:#b6bfbb;font-size:.84rem;margin:0}

.freshness-section{background:#e8ebe5}.freshness-layout{display:grid;grid-template-columns:minmax(0,.9fr) minmax(390px,1.1fr);gap:clamp(48px,8vw,118px);align-items:start}.freshness-layout h2{max-width:12ch}.freshness-layout>div:first-child>p:not(.instrument-label){max-width:55ch;color:#4f5954}.freshness-proof{border-left:3px solid var(--brass);padding-left:16px;margin-top:28px!important}.freshness-proof strong{color:#151918}
.state-proof{border-top:2px solid #151918}.state-proof>div{display:grid;grid-template-columns:130px 1fr;gap:18px;align-items:start;padding:15px 0;border-bottom:1px solid #bbc2bc}.state-proof p{margin:1px 0 0;color:#4f5954;font-size:.82rem}

.operation-note{margin-top:24px!important;border-left:3px solid var(--brass);padding-left:15px}
.agency-section{background:#f5f5f2}.agency-ledger{align-self:start}
.faq-section{padding-top:clamp(70px,8vw,104px)}
.source-strip{background:#fff}.source-strip-inner{display:grid;grid-template-columns:minmax(0,.8fr) minmax(300px,1.2fr);gap:clamp(44px,8vw,120px);align-items:end}.source-strip h2{max-width:10ch}.source-strip-inner>p{max-width:62ch;color:#505a55;margin:0}.source-strip a{font-weight:700}

.about-home .instrument-copy h1{max-width:10ch;font-size:clamp(3.4rem,6.2vw,5.8rem)}.about-principles{box-shadow:0 22px 60px rgba(21,25,24,.08)}.principle-row{padding:20px 0;border-bottom:1px solid #cbd0cd}.principle-row:last-child{border-bottom:0}.principle-row span{font:800 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;color:#68716d;letter-spacing:.06em}.principle-row p{margin:8px 0 0;font-size:.87rem;color:#333b38}
.about-story{background:#fff}.about-founders{background:#e8ebe5}.about-story-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(360px,1.15fr);gap:clamp(44px,8vw,120px)}.about-story-grid h2{max-width:11ch}.about-story-grid>div:last-child{font-size:1.02rem;line-height:1.75;color:#434d48}.about-story-grid>div:last-child p:last-child{margin-bottom:0}

.pricing-fit-section{background:#f5f5f2;padding-top:28px}.plan-fit-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid #151918;border-left:1px solid #c8ceca}.plan-fit-card{display:flex;min-height:430px;flex-direction:column;justify-content:space-between;padding:26px;border-right:1px solid #c8ceca;border-bottom:1px solid #c8ceca;background:rgba(255,255,255,.34)}.plan-fit-card>div>span{font:800 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:#5b6560}.plan-fit-card h2{font-size:1.7rem!important;line-height:1.05!important;margin:36px 0 12px}.plan-fit-card p{font-size:.86rem;color:#59625e}.plan-fit-card ul{padding-left:18px;margin:26px 0;color:#343c39;font-size:.82rem;line-height:1.7}.plan-fit-card .btn{align-self:flex-start}.plan-fit-featured{background:#e8ebe5;box-shadow:inset 0 4px 0 var(--brass)}.plan-fit-featured>div>span{color:var(--brass)}
.pricing-section-head{display:grid;grid-template-columns:minmax(0,.85fr) minmax(320px,1.15fr);gap:clamp(42px,7vw,100px);align-items:end;margin-bottom:38px}.pricing-section-head h2{grid-column:1;max-width:11ch}.pricing-section-head>p:last-child{grid-column:2;grid-row:1/3;margin:0;color:#555e5a;max-width:52ch}.pricing-hero{padding-bottom:50px}

@media(max-width:1050px){
  .capability-grid-marketing,.plan-fit-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .seller-first-home .instrument-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:900px){
  .seller-first-home .instrument-grid,.seller-job-head,.capability-head,.freshness-layout,.source-strip-inner,.about-story-grid,.pricing-section-head{grid-template-columns:1fr}
  .seller-first-home .instrument-grid{align-items:start}
  .pricing-section-head>p:last-child{grid-column:1;grid-row:auto}
}
@media(max-width:620px){
  .seller-job-grid,.capability-grid-marketing,.plan-fit-grid{grid-template-columns:1fr}
  .hero-trust-rail{grid-template-columns:1fr 1fr}
  .evidence-pair{grid-template-columns:1fr 1fr}
  .state-proof>div{grid-template-columns:110px 1fr}
  .seller-job-grid a{min-height:220px;padding:22px}
  .capability-grid-marketing article{min-height:0}
  .plan-fit-card{min-height:0}
}

/* Live proof + conversion pass — put observed evidence next to the buying decision. */
.live-proof-section{padding:clamp(58px,7vw,92px) 0;background:#fff;border-bottom:1px solid #bfc4c1}
.live-proof-head{display:grid;grid-template-columns:minmax(0,.85fr) minmax(360px,1.15fr);gap:clamp(42px,7vw,100px);align-items:end;margin-bottom:36px}
.live-proof-head h2{max-width:12ch}.live-proof-head>p{margin:0;max-width:66ch;color:#4f5954;line-height:1.7}
.live-proof-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid #151918;border-left:1px solid #c8ceca}
.live-proof-grid>div{min-height:210px;padding:24px;border-right:1px solid #c8ceca;border-bottom:1px solid #c8ceca}
.live-proof-grid strong{display:block;font-size:clamp(2.5rem,4vw,4.2rem);line-height:.9;letter-spacing:-.06em;color:#111615}
.live-proof-grid span{display:block;margin-top:30px;font-weight:700;line-height:1.25}.live-proof-grid small{display:block;margin-top:8px;color:#626b67;line-height:1.5}
.proof-conversion-band{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px 28px;align-items:center;margin-top:28px;padding:22px 0;border-top:1px solid #c8ceca;border-bottom:1px solid #c8ceca}
.proof-conversion-band p{margin:0;max-width:72ch}.proof-conversion-band small{grid-column:1/-1;color:#626b67}
.evidence-pair-wide{grid-template-columns:repeat(2,minmax(0,1fr))}.evidence-pair-wide strong{font-size:clamp(1.55rem,2.8vw,2.4rem)}
.agency-proof{margin:26px 0!important;padding:14px 0 14px 16px;border-left:3px solid var(--brass);max-width:58ch;color:#46504c!important}
.pricing-proofline{max-width:78ch;margin:26px 0 0;padding:16px 0;border-top:1px solid #c8ceca;border-bottom:1px solid #c8ceca;color:#46504c}
@media(max-width:900px){.live-proof-head{grid-template-columns:1fr}.live-proof-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:620px){.live-proof-grid{grid-template-columns:1fr}.live-proof-grid>div{min-height:0}.proof-conversion-band{grid-template-columns:1fr}.proof-conversion-band .btn{justify-self:start}.evidence-pair-wide{grid-template-columns:1fr 1fr}}


/* Decision-quality proof and commercial clarity. */
.decision-proof-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-top:26px}
.decision-proof-grid article{padding:26px;border:1px solid #c8ceca;background:#f8f7f3;min-height:320px}
.decision-proof-kicker{display:block;font-size:.72rem;letter-spacing:.13em;font-weight:800;color:var(--brass);margin-bottom:20px}
.decision-proof-grid h3{font-family:Georgia,'Times New Roman',serif;font-size:clamp(1.55rem,2.3vw,2.35rem);line-height:1.02;letter-spacing:-.035em;margin:0 0 20px;max-width:18ch}
.decision-proof-grid p{color:#52605b;line-height:1.65;margin:0}
.decision-proof-result{margin-top:26px;padding-top:18px;border-top:1px solid #c8ceca;line-height:1.5;color:#273a35}
.annual-price{font-size:.78rem!important;letter-spacing:.01em;color:#5a655f!important;margin-top:10px!important}
.agency-scale-note{display:flex;align-items:center;justify-content:space-between;gap:22px;margin-top:26px;padding:20px 0;border-top:1px solid #c8ceca;border-bottom:1px solid #c8ceca}
.agency-scale-note div{display:grid;gap:5px}.agency-scale-note span{color:#5a655f;line-height:1.45}
@media(max-width:760px){.decision-proof-grid{grid-template-columns:1fr}.decision-proof-grid article{min-height:0}.agency-scale-note{align-items:flex-start;flex-direction:column}}

/* Agency commercial page */
.agency-page-hero{padding:clamp(70px,9vw,118px) 0 72px;background:#f5f5f2;border-bottom:1px solid #bfc4c1}
.agency-page-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(380px,.95fr);gap:clamp(48px,8vw,120px);align-items:center}
.agency-page-hero h1{max-width:12ch;font-size:clamp(3.4rem,6vw,5.8rem);line-height:.92}
.agency-page-hero .lede{max-width:62ch;color:#46504c;font-size:1.05rem}
.agency-hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}
.agency-scope-card{border-top:4px solid #172a2a;background:#fff;padding:28px;box-shadow:0 22px 60px rgba(21,25,24,.08)}
.agency-scope-card>span{font:800 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:#68716d}
.agency-scope-card>div{display:grid;grid-template-columns:120px 1fr;gap:16px;padding:18px 0;border-bottom:1px solid #c8ceca}
.agency-scope-card>div:last-child{border-bottom:0}.agency-scope-card strong{font-size:.9rem}.agency-scope-card small{color:#59635f}
.agency-outcomes-section,.agency-proof-section,.agency-plans-section{padding:clamp(64px,8vw,104px) 0;border-bottom:1px solid #bfc4c1}
.agency-outcomes-section{background:#fff}.agency-proof-section{background:#e8ebe5}.agency-plans-section{background:#f5f5f2}
.agency-plans-head{display:grid;grid-template-columns:minmax(0,.9fr) minmax(340px,1.1fr);gap:clamp(42px,7vw,100px);align-items:end;margin-bottom:38px}
.agency-plans-head h2{max-width:13ch}.agency-plans-head>p{margin:0;max-width:64ch;color:#505a55;line-height:1.7}
.agency-outcome-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:2px solid #151918;border-left:1px solid #c8ceca}
.agency-outcome-grid article{padding:24px;border-right:1px solid #c8ceca;border-bottom:1px solid #c8ceca;min-height:250px}
.agency-outcome-grid span{font:800 .65rem ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--brass)}
.agency-outcome-grid h3{margin:34px 0 12px;font-size:1.3rem}.agency-outcome-grid p{margin:0;color:#59625e;font-size:.86rem;line-height:1.6}
.agency-proof-layout{display:grid;grid-template-columns:minmax(0,.9fr) minmax(380px,1.1fr);gap:clamp(48px,8vw,110px);align-items:center}
.agency-proof-layout h2{max-width:12ch}.agency-proof-layout>div:first-child>p:last-child{max-width:60ch;color:#4f5954;line-height:1.7}
.agency-proof-receipt{display:grid;grid-template-columns:1fr 1fr;border-top:2px solid #151918;border-left:1px solid #bbc2bc}
.agency-proof-receipt div{padding:22px;border-right:1px solid #bbc2bc;border-bottom:1px solid #bbc2bc}.agency-proof-receipt span,.agency-proof-receipt strong{display:block}.agency-proof-receipt span{font:800 .62rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.06em;color:#65706a}.agency-proof-receipt strong{margin-top:14px;font-size:1.65rem}
.agency-plan-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:2px solid #151918;border-left:1px solid #c8ceca}
.agency-plan-grid article{display:flex;flex-direction:column;min-height:430px;padding:26px;border-right:1px solid #c8ceca;border-bottom:1px solid #c8ceca;background:rgba(255,255,255,.45)}
.agency-plan-grid article>span{font:800 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.07em;color:#5b6560}
.agency-plan-grid h3{font-size:2rem;margin:34px 0 8px}.agency-plan-grid article>strong{font-size:1.35rem}.agency-plan-grid small{display:block;margin-top:4px;color:#68716d}
.agency-plan-grid ul{margin:28px 0;padding-left:18px;line-height:1.7;font-size:.84rem;color:#3d4642;flex:1}.agency-plan-grid .btn{align-self:flex-start}
.agency-custom-card{background:#e8ebe5!important}
.agency-custom-card small{color:var(--ink-3)}
@media(max-width:950px){.agency-page-grid,.agency-plans-head,.agency-proof-layout{grid-template-columns:1fr}.agency-outcome-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:720px){.agency-plan-grid,.agency-outcome-grid{grid-template-columns:1fr}.agency-scope-card>div{grid-template-columns:1fr}.agency-plan-grid article{min-height:0}}

/* Broad operations homepage: make the product surface visible before the proof cases. */
.broad-ops-hero{padding:clamp(64px,8vw,108px) 0 68px}.broad-hero-copy{max-width:760px}.broad-hero-copy h1{max-width:11ch;font-size:clamp(3.5rem,6.4vw,6.2rem);line-height:.9;margin:0 0 28px}.broad-hero-copy .lede{max-width:62ch;font-size:1.08rem;color:#3f4844}
.hero-ops-launcher{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin-top:52px;border-top:2px solid #151918;border-left:1px solid #c8ceca}.hero-ops-launcher a{display:grid;gap:9px;min-height:185px;padding:22px;border-right:1px solid #c8ceca;border-bottom:1px solid #c8ceca;background:rgba(255,255,255,.32);text-decoration:none}.hero-ops-launcher a:hover{background:#fff;color:#151918}.hero-ops-launcher span,.hero-question-strip strong{font:800 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:var(--brass)}.hero-ops-launcher strong{font-size:1.04rem;line-height:1.2}.hero-ops-launcher small{color:#5d6762;font-size:.75rem;line-height:1.45}
.hero-outcome-line{max-width:62ch;margin:18px 0 0;padding-left:14px;border-left:3px solid var(--brass);font-size:.88rem!important}.hero-persona-strip{display:flex;align-items:center;flex-wrap:wrap;gap:8px 10px;margin-top:26px}.hero-persona-strip strong{font:800 .64rem ui-monospace,SFMono-Regular,Menlo,monospace;letter-spacing:.08em;color:var(--brass)}.hero-persona-strip span{padding:6px 9px;border:1px solid #c8ceca;background:rgba(255,255,255,.4);font-size:.7rem;font-weight:700}.hero-question-strip{display:flex;align-items:center;flex-wrap:wrap;gap:9px 16px;margin-top:14px;padding:17px 0;border-top:1px solid #c8ceca;border-bottom:1px solid #c8ceca}.hero-question-strip span{font-size:.8rem;color:#44504b}.hero-question-strip span::before{content:'→ ';color:var(--brass)}.broad-ops-hero .hero-trust-rail{margin-top:22px}.proof-three{grid-template-columns:repeat(3,minmax(0,1fr))}.proof-three article{min-height:340px}.seller-job-grid a:nth-child(n+5){min-height:225px}
@media(max-width:900px){.hero-ops-launcher{grid-template-columns:repeat(2,minmax(0,1fr))}.proof-three{grid-template-columns:1fr}.proof-three article{min-height:0}}
@media(max-width:620px){.hero-ops-launcher{grid-template-columns:1fr}.hero-ops-launcher a{min-height:0}.hero-question-strip{align-items:flex-start;flex-direction:column;gap:7px}.broad-hero-copy h1{font-size:clamp(3rem,15vw,4.75rem)}}

/* EzSeller 2026 visual refresh — homepage only. */
.ezs-home{background:#fff;color:#0b1528}
.ezs-home h1,.ezs-home h2{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:800;letter-spacing:-.055em}
.ezs-hero{position:relative;overflow:hidden;background:radial-gradient(circle at 73% 48%,#063f80 0,#03172f 24%,#020b19 58%,#010712 100%);color:#fff;padding:72px 0 0}
.ezs-hero:after{content:"";position:absolute;width:1100px;height:320px;border-radius:50%;left:34%;bottom:-230px;border-top:2px solid #13a7ff;box-shadow:0 -18px 70px #087fe088;background:linear-gradient(180deg,#0b5ab055,#021020 55%);transform:rotate(-4deg);pointer-events:none}
.ezs-hero-grid{display:grid;grid-template-columns:.88fr 1.12fr;gap:58px;align-items:center;position:relative;z-index:1}
.ezs-eyebrow{color:#249dff;font-size:.78rem;font-weight:800;letter-spacing:.22em;margin-bottom:16px}
.ezs-hero h1{font-size:clamp(3.4rem,6vw,6.4rem);line-height:.92;margin:0 0 26px}.ezs-hero h1 span{background:linear-gradient(90deg,#158cff,#16d4ef);-webkit-background-clip:text;color:transparent}
.ezs-hero .lede{font-size:1.14rem;line-height:1.55;color:#d8e6f6;max-width:650px}
.ezs-actions{display:flex;gap:14px;margin:30px 0}.ezs-actions .btn{padding:14px 24px;border-radius:11px}.ezs-actions .btn-ghost{border-color:#7891ad;color:#fff;background:#071427}
.ezs-trust{display:flex;flex-wrap:wrap;gap:18px 30px;color:#dce9f7;font-size:.9rem;margin-top:42px}.ezs-trust span:before{color:#149bff}
.ezs-dashboard{border:1px solid #267ac0;border-radius:22px 22px 0 0;background:#07121f;box-shadow:0 0 60px #087ddd55;min-height:500px;overflow:hidden}
.ezs-dash-top{height:64px;padding:18px 22px;border-bottom:1px solid #172c42;display:flex;justify-content:space-between;align-items:center}.ezs-dash-top strong{font-size:1.15rem}.ezs-dash-top i{color:#23c7e8;font-style:normal}.ezs-status{font-size:.82rem;color:#9cebb8}
.ezs-dash-body{display:grid;grid-template-columns:155px 1fr;min-height:435px}.ezs-dash-body nav{border-right:1px solid #172c42;padding:18px 12px;display:flex;flex-direction:column;gap:7px}.ezs-dash-body nav span,.ezs-dash-body nav b{padding:9px 10px;border-radius:7px;font-size:.78rem}.ezs-dash-body nav b{background:#0d5ca9}
.ezs-dash-main{padding:22px}.ezs-dash-main>p{color:#91a8bf}.ezs-metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.ezs-metrics article,.ezs-activity{background:#0c1c2c;border:1px solid #173149;border-radius:10px;padding:14px}.ezs-metrics small,.ezs-metrics em{display:block;color:#8da7bf;font-size:.7rem;font-style:normal}.ezs-metrics strong{display:block;font-size:1.25rem;margin:4px 0}.ezs-metrics em{color:#4edb85}
.ezs-activity{margin-top:12px;display:grid;gap:0}.ezs-activity>strong{margin-bottom:8px}.ezs-activity span{padding:10px 0;border-top:1px solid #183047;font-size:.78rem;display:flex;justify-content:space-between}.ezs-activity small{color:#8da7bf}
.ezs-benefit-rail{position:relative;z-index:2;display:grid;grid-template-columns:repeat(4,1fr);gap:20px;padding:35px 0 30px}.ezs-benefit-rail span{font-size:.95rem;text-align:center;color:#dce9f7}
.ezs-jobs{padding:62px 0 72px;background:linear-gradient(#fff,#f6f9fc)}.ezs-section-head{text-align:center;max-width:820px;margin:0 auto 34px}.ezs-section-head h2{font-size:clamp(2.1rem,4vw,3.35rem);margin-bottom:10px}.ezs-section-head>p:last-child{color:#64748b}
.ezs-job-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:12px}.ezs-job-grid a{padding:24px 16px;text-align:center;text-decoration:none;border:1px solid #e5edf5;border-radius:16px;background:#fff;box-shadow:0 8px 30px #0d28490a;transition:.2s}.ezs-job-grid a:hover{transform:translateY(-3px);border-color:#9acfff;color:#0b1528}.ezs-job-icon{display:grid;place-items:center;margin:0 auto 12px;width:44px;height:44px;border-radius:11px;background:linear-gradient(135deg,#168bff,#4357ed);color:#fff;font-weight:800;font-size:1.2rem}.ezs-job-grid h3{margin-bottom:8px}.ezs-job-grid p{font-size:.84rem;line-height:1.45;color:#526277;margin:0}
.ezs-center-actions{display:flex;justify-content:center;gap:14px;margin-top:32px}.btn-dark{background:#071525;color:#fff;border:1px solid #071525}.btn-outline{background:#fff;color:#071525;border:1px solid #071525}
.ezs-workflow{padding:76px 0;background:#06101e;color:#fff}.ezs-section-head.light>p:last-child{color:#9eb1c6}.ezs-flow{list-style:none;padding:0;margin:36px 0 0;display:grid;grid-template-columns:repeat(5,1fr);gap:12px}.ezs-flow li{padding:22px;border:1px solid #193650;border-radius:14px;background:#0a1929}.ezs-flow b{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:#087ee6;margin-bottom:14px}.ezs-flow strong,.ezs-flow span{display:block}.ezs-flow span{font-size:.82rem;color:#9eb1c6;margin-top:6px}
.ezs-proof{padding:74px 0;background:#f6f9fc}.ezs-proof-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.ezs-proof-grid article{background:#fff;border:1px solid #e0e9f2;border-radius:16px;padding:26px}.ezs-proof-grid article>span{color:#168bff;font-size:.72rem;letter-spacing:.14em;font-weight:800}.ezs-proof-grid p{color:#5c6c80}
.ezs-final-cta{margin-top:52px;padding:34px 38px;border-radius:20px;background:linear-gradient(120deg,#071525,#0a315c);color:#fff;display:flex;justify-content:space-between;align-items:center}.ezs-final-cta h2{font-size:2rem;margin-bottom:5px}.ezs-final-cta p{color:#b6c8d9;margin:0}
body[data-page="home"] .nav{background:#020b18;color:#fff;border-bottom:1px solid #10233a}body[data-page="home"] .nav a:hover{color:#35b7ff}
/* Homepage header uses a near-black surface; light-page tokens are unreadable here. */
body[data-page="home"] .nav .nav-links a{color:#b9c9d9}
body[data-page="home"] .nav .nav-links a[aria-current="page"]{color:#f4ae76}
body[data-page="home"] .nav .nav-cta .btn-ghost{color:#b9c9d9;border-color:#b9c9d9}
body[data-page="home"] .nav .nav-links a:hover,
body[data-page="home"] .nav .nav-links a:focus-visible{color:#35b7ff}
@media(max-width:900px){.ezs-hero{padding-top:44px}.ezs-hero-grid{grid-template-columns:1fr}.ezs-dashboard{min-height:420px}.ezs-job-grid{grid-template-columns:repeat(2,1fr)}.ezs-flow{grid-template-columns:1fr}.ezs-benefit-rail{grid-template-columns:repeat(2,1fr)}}
@media(max-width:560px){.ezs-hero h1{font-size:3.4rem}.ezs-actions,.ezs-final-cta{align-items:stretch;flex-direction:column}.ezs-trust{display:grid}.ezs-dashboard{display:none}.ezs-job-grid,.ezs-proof-grid{grid-template-columns:1fr}.ezs-benefit-rail{grid-template-columns:1fr 1fr}.ezs-jobs,.ezs-workflow,.ezs-proof{padding:50px 0}}

.ezs-brand{display:flex!important;align-items:center;gap:9px;text-decoration:none!important}.ezs-brand strong{font-size:1.45rem;letter-spacing:-.04em}.ezs-logo-mark{display:inline-grid;place-items:center;font-weight:900;font-style:italic;letter-spacing:-.12em;color:#fff;background:linear-gradient(135deg,#fff 20%,#20d7ef 52%,#168bff 78%);-webkit-background-clip:text;color:transparent;font-size:1.55rem}

.ezs-chat-demo{border:1px solid #267ac0;border-radius:22px;background:#07121f;box-shadow:0 0 60px #087ddd55;overflow:hidden;min-height:500px;display:flex;flex-direction:column}
.ezs-chat-bar{height:58px;padding:0 18px;border-bottom:1px solid #172c42;display:flex;align-items:center;gap:14px;background:#081725}.ezs-chat-bar>span{display:flex;gap:5px}.ezs-chat-bar i{width:7px;height:7px;border-radius:50%;background:#33516c}.ezs-chat-bar strong{font-size:.88rem}.ezs-chat-bar em{margin-left:auto;font-size:.62rem;font-style:normal;letter-spacing:.13em;color:#5ed7ff}
.ezs-chat-thread{padding:20px 22px 10px;display:flex;flex-direction:column;gap:10px;flex:1}.ezs-chat-msg{max-width:88%;padding:12px 14px;border-radius:13px;background:#0d2032;border:1px solid #17344e}.ezs-chat-msg.user{align-self:flex-end;background:#0b4f8d;border-color:#167dcc}.ezs-chat-msg.assistant{align-self:flex-start}.ezs-chat-msg small{display:block;font-size:.58rem;font-weight:800;letter-spacing:.13em;color:#65cfff;margin-bottom:4px}.ezs-chat-msg p{margin:0;font-size:.8rem;line-height:1.45;color:#e7f2fc}
.ezs-tool{display:flex;align-items:center;gap:10px;margin:2px 0;padding:10px 12px;border-radius:10px;background:#071b2d;border:1px solid #17405e;font-size:.7rem}.ezs-tool>span{display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#0a78d3}.ezs-tool div{display:flex;flex-direction:column}.ezs-tool small{color:#819db7}.ezs-tool b{margin-left:auto;color:#57dc8a;font-size:.62rem}
.ezs-chat-status{display:flex;gap:7px;flex-wrap:wrap}.ezs-chat-status span{font-size:.61rem;color:#8fd9ae;border:1px solid #1d5a3b;background:#09251c;border-radius:999px;padding:5px 8px}.ezs-chat-compose{margin:8px 18px 18px;border:1px solid #29445c;background:#0a1928;border-radius:12px;padding:11px 12px;display:flex;justify-content:space-between;color:#718ba3;font-size:.74rem}.ezs-chat-compose b{display:grid;place-items:center;width:24px;height:24px;border-radius:7px;background:#168bff;color:white}
.ezs-chat-demo .step{opacity:0;transform:translateY(7px);animation:ezs-chat-cycle 14s infinite}.ezs-chat-demo .step-1{animation-delay:.8s}.ezs-chat-demo .step-2{animation-delay:2.2s}.ezs-chat-demo .step-3{animation-delay:3.8s}.ezs-chat-demo .step-4{animation-delay:6.2s}.ezs-chat-demo .step-5{animation-delay:7.5s}.ezs-chat-demo .step-6{animation-delay:10s}
@keyframes ezs-chat-cycle{0%{opacity:0;transform:translateY(7px)}7%,78%{opacity:1;transform:none}90%,100%{opacity:0;transform:none}}
@media(prefers-reduced-motion:reduce){.ezs-chat-demo .step{animation:none;opacity:1;transform:none}}
@media(max-width:560px){.ezs-chat-demo{display:flex;min-height:auto}.ezs-chat-thread{padding:14px}.ezs-chat-msg{max-width:94%}}


/* Signed-in seller control room. Consumer-facing and scoped away from marketing pages. */
body.seller-app{margin:0;background:#f4f7fb;color:#0b1528;min-height:100vh;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
body.seller-app h1,body.seller-app h2{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-weight:800;letter-spacing:-.05em}
.seller-app-header{position:sticky;top:0;z-index:50;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:28px;min-height:68px;padding:0 max(24px,calc((100vw - 1240px)/2));background:#071525;color:#fff;border-bottom:1px solid #15304e}
.seller-app-brand{display:flex;align-items:center;gap:9px;text-decoration:none}.seller-app-brand span{font-size:1.4rem;font-weight:900;font-style:italic;background:linear-gradient(135deg,#fff,#20d7ef 55%,#168bff);-webkit-background-clip:text;color:transparent}.seller-app-brand strong{font-size:1.15rem;letter-spacing:-.03em}
.seller-app-header nav{display:flex;gap:4px}.seller-app-header nav a{padding:9px 12px;border-radius:8px;color:#a9bed2;text-decoration:none;font-size:.82rem;font-weight:700}.seller-app-header nav a:hover,.seller-app-header nav a[aria-current="page"]{background:#102942;color:#fff}
.seller-app-account{display:flex;align-items:center;gap:12px}.seller-app-account>span{max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#a9bed2;font-size:.76rem}.seller-app-account form{margin:0}.seller-app-account button{border:1px solid #36516b;border-radius:8px;background:transparent;color:#dce8f4;padding:7px 10px;font-size:.72rem}
.seller-app-main{width:min(1240px,calc(100% - 40px));margin:0 auto;padding:38px 0 80px}
.seller-today-hero{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(280px,.55fr);gap:36px;align-items:end;padding:26px 0 34px}.seller-today-hero h1{font-size:clamp(2.8rem,5vw,5rem);line-height:.92;max-width:10ch;margin-bottom:18px}.seller-today-hero>div:first-child>p:last-child{max-width:68ch;color:#5b6b7d}
.seller-app-kicker{margin:0 0 10px;color:#087ee6;font-size:.68rem;font-weight:900;letter-spacing:.16em}
.seller-context-card{display:grid;grid-template-columns:auto 1fr;gap:7px 16px;padding:20px;border:1px solid #d8e2ec;border-radius:14px;background:#fff;box-shadow:0 12px 32px rgba(17,39,65,.05)}.seller-context-card span{color:#748498;font-size:.61rem;font-weight:800;letter-spacing:.08em}.seller-context-card strong{text-align:right;font-size:.76rem;overflow-wrap:anywhere}
.seller-anchor-nav{position:sticky;top:68px;z-index:30;display:flex;gap:4px;padding:8px;margin-bottom:18px;border:1px solid #d8e2ec;border-radius:12px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px)}.seller-anchor-nav a{padding:7px 11px;border-radius:8px;text-decoration:none;font-size:.75rem;font-weight:750;color:#52657a}.seller-anchor-nav a:hover{background:#eaf4ff;color:#075da8}
.seller-metric-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.seller-metric-grid article{min-height:154px;padding:20px;border:1px solid #dbe4ed;border-radius:14px;background:#fff;box-shadow:0 10px 28px rgba(14,42,74,.035)}.seller-metric-grid article>span{display:block;color:#728397;font-size:.61rem;font-weight:850;letter-spacing:.09em}.seller-metric-grid article>strong{display:block;margin:24px 0 6px;font-size:clamp(1.7rem,2.6vw,2.4rem);line-height:1;letter-spacing:-.045em}.seller-metric-grid article small{display:block;color:#718094;font-size:.7rem;line-height:1.45}.seller-metric-grid article em{display:block;margin-top:8px;font-size:.7rem;font-style:normal;font-weight:800}.seller-metric-grid article em.negative{color:#a22e32}.seller-metric-grid article em.positive{color:#267247}
.seller-section{padding:58px 0 0;scroll-margin-top:120px}.seller-section-head{display:grid;grid-template-columns:minmax(0,.8fr) minmax(320px,1.2fr);gap:36px;align-items:end;margin-bottom:22px}.seller-section-head h2{font-size:clamp(1.8rem,3vw,2.8rem);max-width:16ch}.seller-section-head>p{margin:0;color:#607084;line-height:1.65;max-width:68ch;justify-self:end}
.seller-attention-list{display:grid;border-top:1px solid #cdd9e4}.seller-attention-item{display:grid;grid-template-columns:150px 1fr auto;gap:20px;align-items:center;padding:20px 4px;border-bottom:1px solid #cdd9e4;text-decoration:none}.seller-attention-item>span{font-size:.63rem;font-weight:900;letter-spacing:.08em}.seller-attention-item strong{font-size:1rem}.seller-attention-item p{margin:4px 0 0;color:#607084;font-size:.79rem;line-height:1.5}.seller-attention-item>b{font-size:1.3rem}.seller-attention-action_needed>span{color:#9e2f32}.seller-attention-watch>span{color:#a35d09}.seller-attention-amazon_processing>span{color:#075fae}.seller-attention-unknown>span{color:#6a6570}.seller-attention-healthy>span{color:#287349}
.seller-two-col{display:grid;grid-template-columns:1fr 1fr;gap:14px}.seller-panel{padding:24px;border:1px solid #d7e2eb;border-radius:14px;background:#fff}.seller-panel-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding-bottom:16px;border-bottom:1px solid #e1e8ef}.seller-panel-head>span{font-size:.65rem;font-weight:900;letter-spacing:.1em}.seller-panel-head>b{font-size:.62rem;color:#617386}.seller-money-stack>div{display:grid;gap:4px;padding:18px 0;border-bottom:1px solid #e4eaf0}.seller-money-stack strong{font-size:1.65rem}.seller-money-stack span,.seller-money-stack small{color:#68788b;font-size:.75rem}.seller-audit-row{display:grid;gap:5px;padding-top:18px}.seller-audit-row span{font-size:.61rem;font-weight:900;letter-spacing:.08em;color:#728397}.seller-audit-row small{color:#68788b}.seller-profit-boundary{background:#fffaf4;border-color:#ead8c0}.seller-profit-boundary>strong{display:block;margin:22px 0 8px;font-size:1.4rem}.seller-profit-boundary p{color:#6b6257;font-size:.84rem}.seller-missing-costs{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.seller-missing-costs span{padding:6px 9px;border-radius:999px;background:#f4e8d7;color:#7a5d33;font-size:.68rem;font-weight:750}
.seller-metric-compact article{min-height:138px}
.seller-action-counts{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}.seller-action-counts span{padding:15px;border:1px solid #d8e2ec;border-radius:12px;background:#fff;color:#647488;font-size:.72rem}.seller-action-counts strong{display:block;color:#13243a;font-size:1.55rem}
.seller-operation-list{list-style:none;margin:0;padding:0;border:1px solid #d8e2ec;border-radius:14px;background:#fff;overflow:hidden}.seller-operation-list li{display:grid;grid-template-columns:150px 1fr auto;gap:18px;align-items:center;padding:16px 18px;border-bottom:1px solid #e2e9f0}.seller-operation-list li:last-child{border-bottom:0}.seller-operation-list div{display:grid;gap:2px}.seller-operation-list small,.seller-operation-list time{color:#718094;font-size:.68rem}.seller-op-state{display:inline-block;width:max-content;padding:5px 8px;border-radius:999px;background:#eef2f6;color:#4e6074;font-size:.6rem;font-weight:850;text-transform:uppercase}.seller-op-verified{background:#e7f4ea;color:#25673e}.seller-op-unknown,.seller-op-failed{background:#fae8e8;color:#8e2e32}.seller-op-verification_pending,.seller-op-provider_accepted,.seller-op-dispatched{background:#e6f1fb;color:#155b96}
.seller-coverage-grid{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid #ced9e3;border-left:1px solid #ced9e3}.seller-coverage-grid>div{display:grid;gap:7px;min-height:130px;padding:18px;border-right:1px solid #ced9e3;border-bottom:1px solid #ced9e3;background:#fff}.seller-coverage-grid span{font-size:.69rem;color:#6e7f92}.seller-coverage-grid strong{font-size:1rem;text-transform:uppercase}.seller-coverage-grid small{font-size:.67rem;color:#77879a;overflow-wrap:anywhere}
.seller-app-empty{max-width:760px;margin:70px auto;padding:38px;border:1px solid #d7e2eb;border-radius:18px;background:#fff;box-shadow:0 18px 50px rgba(14,42,74,.06)}.seller-app-empty h1{font-size:clamp(2.25rem,5vw,4.3rem)}.seller-app-empty>p:not(.seller-app-kicker){color:#617286}.seller-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:28px}.seller-choice-grid a{display:grid;gap:4px;padding:18px;border:1px solid #d7e2eb;border-radius:12px;text-decoration:none}.seller-choice-grid a:hover{border-color:#70aee4;background:#f3f9ff}.seller-choice-grid span{color:#728397;font-size:.72rem}.seller-app-actions{display:flex;gap:10px;align-items:center;margin-top:24px}.seller-app-actions a{padding:10px 14px;border:1px solid #bccbd8;border-radius:9px;text-decoration:none;font-size:.78rem;font-weight:750}.seller-app-actions .seller-primary-action{background:#087ee6;border-color:#087ee6;color:#fff}
@media(max-width:900px){.seller-live-strip{display:grid;grid-template-columns:minmax(220px,.45fr) 1fr;gap:18px;align-items:center;padding:16px 18px;border:1px dashed #cbd8e5;border-radius:14px;background:#fbfdff}.seller-live-strip>div{display:grid;gap:3px}.seller-live-strip span,.seller-live-metrics span{font-size:.61rem;font-weight:900;letter-spacing:.1em;color:#718398}.seller-live-strip p{margin:0;color:#66788c;font-size:.72rem}.seller-live-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.seller-live-metrics article{display:grid;gap:6px;padding:18px;border:1px solid #d7e2ec;border-radius:14px;background:#fff}.seller-live-metrics strong{font-size:1.45rem;letter-spacing:-.035em}.seller-live-metrics small{font-size:.65rem;color:#718094}.seller-live-products{display:grid;margin-top:12px;border-top:1px solid #d8e2ec}.seller-live-products article{display:grid;grid-template-columns:minmax(180px,1fr) repeat(3,minmax(100px,.55fr));gap:12px;align-items:center;padding:12px 2px;border-bottom:1px solid #d8e2ec}.seller-live-products article>div{display:grid}.seller-live-products small{font-size:.62rem;color:#77879a}.seller-live-products span{font-size:.72rem;color:#42556a}
.seller-pulse-account{grid-template-columns:repeat(2,1fr)}.seller-pulse-context{grid-template-columns:1fr}.seller-pulse-mover{grid-template-columns:1.2fr repeat(4,.7fr)}.seller-pulse-mover>small{display:none}.seller-pulse-questions{grid-template-columns:1fr}.seller-app-header{grid-template-columns:auto 1fr}.seller-app-header nav{order:3;grid-column:1/-1;overflow:auto;padding-bottom:8px}.seller-app-account{justify-self:end}.seller-today-hero,.seller-section-head,.seller-two-col{grid-template-columns:1fr}.seller-section-head>p{justify-self:start}.seller-metric-grid,.seller-action-counts{grid-template-columns:repeat(2,1fr)}.seller-coverage-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:600px){.seller-live-strip{display:grid;grid-template-columns:minmax(220px,.45fr) 1fr;gap:18px;align-items:center;padding:16px 18px;border:1px dashed #cbd8e5;border-radius:14px;background:#fbfdff}.seller-live-strip>div{display:grid;gap:3px}.seller-live-strip span,.seller-live-metrics span{font-size:.61rem;font-weight:900;letter-spacing:.1em;color:#718398}.seller-live-strip p{margin:0;color:#66788c;font-size:.72rem}.seller-live-metrics{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}.seller-live-metrics article{display:grid;gap:6px;padding:18px;border:1px solid #d7e2ec;border-radius:14px;background:#fff}.seller-live-metrics strong{font-size:1.45rem;letter-spacing:-.035em}.seller-live-metrics small{font-size:.65rem;color:#718094}.seller-live-products{display:grid;margin-top:12px;border-top:1px solid #d8e2ec}.seller-live-products article{display:grid;grid-template-columns:minmax(180px,1fr) repeat(3,minmax(100px,.55fr));gap:12px;align-items:center;padding:12px 2px;border-bottom:1px solid #d8e2ec}.seller-live-products article>div{display:grid}.seller-live-products small{font-size:.62rem;color:#77879a}.seller-live-products span{font-size:.72rem;color:#42556a}
.seller-pulse-account{grid-template-columns:1fr 1fr}.seller-pulse-mover{grid-template-columns:1fr 1fr}.seller-pulse-mover>strong:nth-of-type(n+2){display:none}.seller-pulse-subhead{align-items:start;flex-direction:column}.seller-app-main{width:min(100% - 24px,1240px);padding-top:20px}.seller-app-header{padding:10px 14px;gap:12px}.seller-app-account>span{display:none}.seller-app-header nav a{padding:7px 9px}.seller-anchor-nav{top:104px;overflow:auto}.seller-today-hero{padding-top:12px}.seller-metric-grid,.seller-action-counts,.seller-coverage-grid,.seller-choice-grid{grid-template-columns:1fr}.seller-metric-grid article{min-height:0}.seller-attention-item,.seller-operation-list li{grid-template-columns:1fr}.seller-attention-item>b,.seller-operation-list time{display:none}.seller-section{padding-top:44px}}


.ezs-logo-img{display:inline-block;vertical-align:middle;border-radius:7px;object-fit:contain;box-shadow:0 2px 8px rgba(0,0,0,0.2)}

.seller-ads-connect-panel{padding:28px;background:linear-gradient(180deg,#fff 0%,#f7faff 100%);border:1px solid #c9dcf0;border-radius:14px;box-shadow:0 12px 32px rgba(17,39,65,.05)}
.seller-ads-connect-hero{display:flex;gap:20px;align-items:flex-start;margin:18px 0 24px}
.seller-ads-badge{flex-shrink:0;background:linear-gradient(135deg,#075da8 0%,#0084ff 100%);color:#fff;font-size:.68rem;font-weight:900;letter-spacing:.1em;padding:8px 12px;border-radius:8px;box-shadow:0 4px 12px rgba(0,132,255,.25)}
.seller-ads-features-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin:20px 0}
.seller-ads-feature-card{padding:16px;background:#fff;border:1px solid #d9e4ef;border-radius:10px;box-shadow:0 4px 12px rgba(17,39,65,.03)}
.seller-ads-feature-icon{font-size:1.3rem;margin-bottom:8px;display:block}
.seller-ads-feature-card strong{display:block;font-size:.88rem;margin-bottom:4px;color:#13243a}
.seller-ads-feature-card p{margin:0;font-size:.74rem;color:#5d6f82;line-height:1.5}
.seller-ads-cta-row{display:flex;align-items:center;gap:18px;margin-top:24px;padding-top:18px;border-top:1px solid #e1e9f2}
.seller-ads-connect-button{background:#087ee6;color:#fff!important;font-weight:700;font-size:.84rem;padding:10px 18px;border-radius:8px;text-decoration:none;display:inline-flex;align-items:center;gap:6px;box-shadow:0 4px 14px rgba(8,126,230,.28)}
.seller-ads-connect-button:hover{background:#0667be}
.seller-ads-cta-row small{color:#68798e;font-size:.72rem}
.seller-ads-harvest-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:16px}
.seller-ads-term-card{display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center;padding:14px 16px;border-bottom:1px solid #e7edf3}
.seller-ads-term-card:last-child{border-bottom:none}
.seller-ads-term-info strong{display:block;font-size:.88rem;color:#112034}
.seller-ads-term-info small{display:block;color:#68798e;font-size:.7rem;margin-top:2px}
.seller-ads-action-pill{padding:6px 11px;border-radius:999px;font-size:.68rem;font-weight:800;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}
.seller-ads-action-promote{background:#eaf6ec;color:#216d3e;border:1px solid #badfca}
.seller-ads-action-negate{background:#fdf0f0;color:#a3282b;border:1px solid #f2c6c7}
.seller-ads-badge-healthy{background:#eaf6ec;color:#216d3e;padding:3px 8px;border-radius:6px;font-size:.65rem;font-weight:800}
.seller-ads-badge-warning{background:#fdf5e6;color:#925805;padding:3px 8px;border-radius:6px;font-size:.65rem;font-weight:800}
/* EzSeller beta account and connection redesign. */
body[data-page="login"] .account-console,body[data-page="connect"] main{background:#f2f5f9;color:#10243b}
body[data-page="login"] .account-intro{padding:68px 0 38px;background:radial-gradient(circle at 84% 0,#e6f1ff 0,transparent 50%)}
body[data-page="login"] .account-grid{align-items:center;gap:clamp(28px,5vw,72px)}
body[data-page="login"] .account-copy h1{font:750 clamp(3rem,5.8vw,5.6rem)/1.03 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;max-width:13ch;letter-spacing:-.055em;color:#0b2038;margin:12px 0 24px}
body[data-page="login"] .account-copy .lede{font-size:1.06rem;line-height:1.62;color:#536578;max-width:47ch}
body[data-page="login"] .account-state{padding:10px 22px;background:#fff;border:1px solid #d6e0ea;border-radius:16px;box-shadow:0 20px 42px rgba(16,38,68,.06)}
body[data-page="login"] .account-state-head,.account-state-row{grid-template-columns:120px 1fr;gap:14px}
body[data-page="login"] .account-state-row{padding:18px 0}
body[data-page="login"] .account-state-row .state{white-space:nowrap}
body[data-page="login"] .account-access{padding:36px 0 88px}
body[data-page="login"] .account-access-grid{gap:clamp(24px,5vw,70px)}
body[data-page="login"] .account-form{padding:clamp(22px,4vw,42px);max-width:none;background:#fff;border:1px solid #d6e0ea;border-radius:18px;box-shadow:0 16px 36px rgba(12,36,62,.04)}
body[data-page="login"] .account-form h2{font:700 clamp(2rem,3.1vw,3rem)/1.05 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#0b2038}
body[data-page="login"] .account-form .field input[type=email]{min-height:52px;padding:14px 16px;border:1px solid #becddd;border-radius:10px;background:#fff}
body[data-page="login"] .account-form .field input[type=checkbox]{width:auto;min-height:0;accent-color:#105caa}
body[data-page="login"] .account-form .btn-primary{min-height:50px;border-radius:10px}
body[data-page="login"] .account-boundaries{border:0;padding-top:18px}
body[data-page="login"] .account-boundaries dl>div{grid-template-columns:96px 1fr}
body[data-page="connect"] .connect-hero{background:linear-gradient(120deg,#07192e,#123a62);padding:clamp(56px,7vw,90px) 0;color:#fff;border:0}
body[data-page="connect"] .connect-hero .eyebrow{color:#8bc7ff}
body[data-page="connect"] .connect-hero h1{font:750 clamp(3.1rem,6vw,6rem)/1.02 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;max-width:18ch;letter-spacing:-.05em;color:#fff;margin:0 0 22px}
body[data-page="connect"] .connect-hero .wrap>p{max-width:62ch;font-size:1.07rem;line-height:1.63;color:#d3e4f5}
body[data-page="connect"] .connect-hero .connection-plan{color:#c7e8ff}
body[data-page="connect"] .section-tight{padding-top:42px}
body[data-page="connect"] .connect-shell{grid-template-columns:minmax(0,1.55fr) minmax(270px,.7fr);gap:clamp(22px,4vw,56px);align-items:start}
body[data-page="connect"] .connection-stack{border:0;display:grid;gap:14px;min-width:0}
body[data-page="connect"] .connection-card{padding:clamp(20px,3vw,30px);border:1px solid #d6e0eb;border-radius:16px;background:#fff;display:grid;grid-template-columns:50px minmax(0,1fr);gap:18px;align-items:start;min-width:0}
body[data-page="connect"] .connection-card:last-child{border-bottom:1px solid #d6e0eb}
body[data-page="connect"] .connect-primary-card,body[data-page="connect"] .connected-step{border-color:#a9c8eb;box-shadow:0 14px 36px rgba(21,61,112,.08)}
body[data-page="connect"] .connection-icon{display:grid;place-items:center;width:50px;height:50px;border:0;border-radius:13px;background:#e6f2ff;color:#125b9b;font-size:.83rem;font-weight:800}
body[data-page="connect"] .connection-kicker{display:block;margin:2px 0 12px;color:#356893;font-size:.67rem;font-weight:800;letter-spacing:.09em}
body[data-page="connect"] .connection-copy h2{font:750 clamp(1.5rem,2.4vw,2.25rem)/1.16 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.04em;color:#10243b;margin:0 0 12px}
body[data-page="connect"] .connection-copy p{color:#556a7b;font-size:.88rem;line-height:1.65;max-width:64ch}
body[data-page="connect"] .connection-copy .btn,body[data-page="connect"] .connection-card>.btn{border-radius:10px;min-height:44px;display:inline-flex;align-items:center;justify-content:center}
body[data-page="connect"] .connection-card>.btn{grid-column:2;justify-self:start}
body[data-page="connect"] .connect-primary-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
body[data-page="connect"] .setup-panel{position:sticky;top:100px;border:1px solid #d6e0eb;border-radius:16px;padding:26px;background:#fff;box-shadow:0 8px 28px rgba(12,36,62,.035)}
body[data-page="connect"] .setup-panel .eyebrow{display:block;color:#356893;font-size:.66rem;font-weight:800}
body[data-page="connect"] .setup-panel h2{font:750 1.65rem/1.15 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:-.04em}
body[data-page="connect"] .setup-panel li{display:grid;grid-template-columns:25px minmax(0,1fr);gap:3px 10px;align-items:start}
body[data-page="connect"] .setup-panel li::before{grid-column:1;grid-row:1/3;color:#2c669d;font-weight:800}
body[data-page="connect"] .setup-panel li strong,body[data-page="connect"] .setup-panel li span{grid-column:2;line-height:1.45}
body[data-page="connect"] .setup-panel li strong{font-size:.88rem}
body[data-page="connect"] .setup-panel li span{font-size:.79rem;color:#5d7182}
body[data-page="connect"] .advanced-connect{border-top:0;padding-top:24px}
body[data-page="connect"] .advanced-connect h2{font:750 clamp(1.6rem,3vw,2.4rem)/1.2 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
body[data-page="connect"] .mcp-copy{display:flex;align-items:center;flex-wrap:wrap;gap:12px;padding:12px;background:#edf5ff;border:1px solid #c7dcf1;border-radius:10px}
body[data-page="connect"] .mcp-copy code{max-width:100%;min-width:0;overflow-wrap:anywhere;color:#103f6b}
body[data-page="connect"] .mcp-copy button{min-height:38px;border-radius:8px;background:#102b4c;color:#fff;padding:8px 12px;border:0}
body.seller-app{background:#eff3f7;color:#10243b}
body.seller-app .seller-app-header{background:#091c33;border-bottom:1px solid #2a4361}
body.seller-app .seller-app-header nav a{font-size:.79rem;font-weight:650}
body.seller-app .seller-app-header nav a:hover,body.seller-app .seller-app-header nav a[aria-current=page]{background:#173958}
body.seller-app .seller-app-main{padding-top:28px}
body.seller-app .seller-today-hero{padding:24px 0 26px;align-items:center}
body.seller-app .seller-today-hero h1{font-size:clamp(2.7rem,4.5vw,4.6rem);font-weight:750;line-height:1.07;letter-spacing:-.05em;max-width:16ch}
body.seller-app .seller-today-quick-actions{display:flex;flex-wrap:wrap;gap:9px;margin:22px 0 0}
body.seller-app .seller-today-quick-actions a{padding:10px 14px;text-decoration:none;border:1px solid #c6d6e6;border-radius:9px;background:#fff;color:#17496f;font-size:.78rem;font-weight:750}
body.seller-app .seller-today-quick-actions a:first-child{background:#0c4274;color:#fff;border-color:#0c4274}
body.seller-app .seller-metric-grid article,body.seller-app .seller-panel{box-shadow:none;border-color:#d4e1eb}
body.seller-app .seller-section-head h2{font-weight:750;line-height:1.14;max-width:18ch}
@media(max-width:840px){body[data-page="login"] .account-grid,body[data-page="login"] .account-access-grid,body[data-page="connect"] .connect-shell{grid-template-columns:1fr}body[data-page="connect"] .setup-panel{position:static}}
@media(max-width:600px){body[data-page="login"] .account-copy h1{font-size:clamp(2.5rem,11vw,4rem)}body[data-page="login"] .account-form{padding:22px}body[data-page="login"] .account-state-row{grid-template-columns:110px minmax(0,1fr)}body[data-page="connect"] .connect-hero h1{font-size:clamp(2.6rem,11vw,4rem)}body[data-page="connect"] .connection-card{grid-template-columns:36px minmax(0,1fr);gap:12px;padding:18px}body[data-page="connect"] .connection-icon{width:36px;height:36px;border-radius:10px}body.seller-app .seller-today-quick-actions a{flex:1 1 145px;text-align:center}}
@media(prefers-reduced-motion:reduce){body[data-page="login"] *,body[data-page="connect"] *{scroll-behavior:auto!important;transition:none!important}}

/* Mobile pages menu and sign-in form clarity. */
.nav-mobile{display:none}
body[data-page="login"] .account-form .field label:has(input[type="checkbox"]){display:flex;align-items:flex-start;gap:10px;font-size:.8rem;font-weight:400;letter-spacing:0;line-height:1.5;text-transform:none;color:#596b7c}
body[data-page="login"] .account-form .field input[type="checkbox"]{flex-shrink:0;width:17px;height:17px;margin:2px 0 0}
@media(max-width:760px){
.nav-inner{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:65px;padding:10px 18px;position:relative}
.nav .nav-links,.nav .nav-cta{display:none!important}
.nav-mobile{display:block;position:relative;z-index:95}
.nav-mobile summary{list-style:none;cursor:pointer;display:flex;align-items:center;min-height:44px;padding:9px 16px;border:1px solid #c5d2dc;border-radius:9px;background:#fff;color:#12283f;font-size:.86rem;font-weight:700}
.nav-mobile summary::-webkit-details-marker{display:none}
.nav-mobile[open] summary{border-color:#377caf;background:#eaf4ff}
.nav-mobile nav{position:absolute;right:0;top:calc(100% + 8px);display:grid;min-width:210px;padding:8px;border:1px solid #cbd8e5;border-radius:13px;background:#fff;box-shadow:0 20px 48px rgba(12,34,58,.16)}
.nav-mobile nav a{padding:11px 13px;text-decoration:none;border-radius:7px;color:#172d41;font-size:.87rem;font-weight:650}
.nav-mobile nav a:hover,.nav-mobile nav a:focus-visible{background:#eaf4ff;color:#124e87}
.nav-mobile summary:focus-visible{outline:3px solid #2e79bb;outline-offset:3px}
}

body[data-page="login"] .account-step{display:inline-block;padding:5px 8px;border:1px solid #c9dcec;border-radius:6px;background:#eff6fc;color:#255d8c;font-size:.7rem;font-weight:750;letter-spacing:0;line-height:1.4}


/* Customer experience v2: primitive -> semantic -> component-level tokens. */
:root {
  --ezs-forest-950: #122721;
  --ezs-forest-700: #245344;
  --ezs-copper-700: #994223;
  --ezs-parchment-50: #faf9f6;
  --ezs-parchment-100: #f1f0ec;
  --ezs-white: #fff;
  --ezs-ink-muted: #475b55;
  --ezs-border: #d9ded7;
  --ezs-surface: var(--ezs-white);
  --ezs-surface-muted: var(--ezs-parchment-50);
  --ezs-text: var(--ezs-forest-950);
  --ezs-text-secondary: var(--ezs-ink-muted);
  --ezs-action: var(--ezs-forest-950);
  --ezs-control-radius: 12px;
  --ezs-card-radius: 16px;
}
body[data-page="connect"],body[data-page="login"],body.seller-app {background:var(--ezs-parchment-100);color:var(--ezs-text)}
body[data-page="connect"] .btn-primary,body[data-page="login"] .btn-primary {border-radius:var(--ezs-control-radius);min-height:50px;background:var(--ezs-action);color:#fff}
body[data-page="connect"] .btn-primary:hover,body[data-page="login"] .btn-primary:hover {background:var(--ezs-forest-700)}
body[data-page="connect"] .btn-ghost,body[data-page="login"] .btn-ghost {border-radius:var(--ezs-control-radius)}
body[data-page="connect"] :focus-visible,body[data-page="login"] :focus-visible,body.seller-app :focus-visible {outline:3px solid var(--ezs-copper-700);outline-offset:3px}
.connect-hero {background:var(--ezs-parchment-100)!important;padding:clamp(44px,7vw,96px) 0 56px;border-bottom:1px solid var(--ezs-border)}
.connect-hero-grid {display:grid;grid-template-columns:minmax(0,1.35fr) minmax(290px,.65fr);gap:clamp(30px,6vw,94px);align-items:end}
.connect-hero-grid>div:first-child {min-width:0}
.connect-hero .eyebrow {font-size:.69rem;letter-spacing:.08em;color:var(--ezs-text-secondary)}
.connect-hero h1 {max-width:14ch!important;font-size:clamp(3.15rem,6.5vw,6.75rem)!important;font-weight:550!important;line-height:.98!important;letter-spacing:-.066em!important;margin:18px 0 20px}
.connect-hero-grid>div>p:not(.eyebrow):not(.connect-notice) {max-width:58ch;line-height:1.55;color:var(--ezs-text-secondary);font-size:1rem}
.connect-availability {display:flex;align-items:center;gap:13px;flex-wrap:wrap;font-size:.75rem;color:var(--ezs-text-secondary)}
.connect-stage-badge {padding:7px 10px;border-radius:5px;background:#e6eae2;color:var(--ezs-forest-700);font-size:.67rem;font-weight:800;letter-spacing:.07em}
.connect-hero-proof {padding:30px 30px 28px;background:var(--ezs-forest-950);border-radius:var(--ezs-card-radius);color:#fff;box-shadow:0 20px 45px rgba(18,39,33,.12)}
.connect-hero-proof>span {display:block;font-size:.67rem;letter-spacing:.14em;color:#bbd5c8;font-weight:800;margin-bottom:26px}
.connect-hero-proof>strong {display:block;font-size:clamp(1.5rem,2.2vw,2.15rem);line-height:1.17;letter-spacing:-.045em}
.connect-hero-proof p {margin:26px 0 16px;font-size:.82rem!important;line-height:1.65!important;color:#d2e2db!important}
.connect-hero-proof a {color:#f0c79a;font-size:.82rem;font-weight:700}
.connect-shell {display:grid!important;grid-template-columns:minmax(0,1.65fr) minmax(280px,.75fr)!important;gap:clamp(25px,4vw,48px)!important;padding-top:40px;padding-bottom:80px;align-items:start}
.connect-stack-title {display:flex;justify-content:space-between;align-items:center;gap:14px;padding-bottom:14px;border-bottom:1px solid var(--ezs-border)}
.connect-stack-title span {font-size:.7rem;letter-spacing:.12em;font-weight:800;color:var(--ezs-text-secondary)}
.connect-stack-title a {font-size:.78rem;font-weight:750;color:var(--ezs-forest-700)}
.connection-stack {display:grid;gap:14px;border:0!important;min-width:0}
.connection-card,.connection-card:last-child {border:1px solid var(--ezs-border)!important;border-radius:var(--ezs-card-radius)!important;background:var(--ezs-surface)!important;padding:clamp(20px,3vw,33px)!important;box-shadow:0 12px 36px rgba(18,39,33,.035)!important}
.connection-card.active-step {border-color:#b1c3b7!important}
.connection-card.needs-attention {border-color:#d3a89a!important;background:#fffaf7!important}
.connection-card.connected-step {border-color:#a5c5ae!important;background:#f8fcf8!important}
.connection-icon {display:grid;place-items:center;width:48px;height:48px;background:#edf1eb!important;color:var(--ezs-forest-700)!important;border:0!important;border-radius:13px!important;font:750 1.03rem Arial,Helvetica,sans-serif}
.connection-copy h2 {font-size:clamp(1.3rem,2.2vw,1.9rem)!important;line-height:1.12!important;letter-spacing:-.045em;color:var(--ezs-forest-950)}
.connection-copy p {font-size:.89rem;line-height:1.58;color:var(--ezs-text-secondary)}
.connection-kicker {color:var(--ezs-copper-700)!important}
.connection-card form {min-width:0}
.connect-auth-form {display:grid;gap:10px;max-width:260px;align-items:start}
.connect-auth-form label {font-size:.71rem;font-weight:750;color:var(--ezs-text)}
.connect-auth-form select {min-width:0;width:100%;min-height:46px;border:1px solid #82988b;border-radius:var(--ezs-control-radius);background:white;padding:8px 11px;font-size:.88rem}
.connect-auth-form small {font-size:.68rem;line-height:1.4;color:var(--ezs-text-secondary)}
.connect-auth-form button {white-space:normal}
.connection-receipt {grid-template-columns:repeat(2,minmax(0,1fr));gap:16px 22px}
.connection-receipt dt {font-size:.67rem;color:var(--ezs-text-secondary)}
.connection-receipt dd {font-size:.82rem;font-weight:600}
.connection-copy .btn {margin-top:14px}
.setup-panel {position:sticky!important;top:100px;border:1px solid var(--ezs-border)!important;border-radius:var(--ezs-card-radius)!important;background:var(--ezs-parchment-50)!important;color:var(--ezs-text)!important;padding:27px!important}
.setup-panel h2 {font-size:1.5rem!important;line-height:1.16!important}
.setup-panel ol {display:grid;gap:0;padding:0;counter-reset:setup}
.setup-panel li {display:block;padding:18px 0 17px 42px;border-bottom:1px solid var(--ezs-border);position:relative}
.setup-panel li:before {counter-increment:setup;content:counter(setup, decimal-leading-zero);position:absolute;left:0;top:18px;color:var(--ezs-forest-700);font-size:.72rem;font-weight:800}
.setup-panel li strong {display:block;font-size:.84rem}
.setup-panel li span {display:block;margin-top:5px;color:var(--ezs-text-secondary)!important;font-size:.77rem;line-height:1.5}
.setup-panel .setup-note {color:var(--ezs-text-secondary)!important;font-size:.75rem;line-height:1.55;margin-top:18px;padding-top:18px;border-top:0}
.advanced-connect {margin-top:12px}
.mcp-copy {border-radius:10px;min-width:0}
.mcp-copy code {min-width:0;overflow:hidden;text-overflow:ellipsis}
.mcp-copy button {min-height:44px}
.account-intro {background:var(--ezs-parchment-100);padding:clamp(48px,7vw,100px) 0 60px}
.account-copy h1 {font-size:clamp(3rem,6vw,6rem)!important;line-height:.98!important;max-width:13ch;letter-spacing:-.06em}
.account-state {border-top:2px solid var(--ezs-forest-950)}
.account-state-row {grid-template-columns:112px minmax(0,1fr);gap:18px;padding:18px 0}
.account-access {background:#faf9f6;padding:clamp(42px,6vw,75px) 0 90px}
.account-access-grid {align-items:start}
.account-form {padding:clamp(24px,4vw,38px);background:#fff;border:1px solid var(--ezs-border);border-radius:var(--ezs-card-radius);box-shadow:0 14px 35px rgba(18,39,33,.035)}
.account-form h2 {font-size:clamp(1.8rem,2.9vw,2.8rem)!important}
.account-form .field input {border:1px solid #8d9f94!important;border-radius:var(--ezs-control-radius)!important;padding:12px 15px!important;min-height:52px!important;background:#fff!important}
.account-form .field label {color:var(--ezs-text);font-size:.78rem;letter-spacing:0;text-transform:none}
.account-form form>button {width:100%}
.account-boundaries {padding:25px 26px;border:1px solid var(--ezs-border);border-radius:var(--ezs-card-radius);background:#eef2eb}
.account-boundaries dl>div {grid-template-columns:95px 1fr}
.account-boundaries .setup-note {color:var(--ezs-text-secondary)!important;border-color:var(--ezs-border)}
body.seller-app {font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
body.seller-app .seller-app-header {background:var(--ezs-forest-950);border-color:#325246}
body.seller-app .seller-app-header nav a {min-height:43px;display:inline-flex;align-items:center;border-radius:8px;color:#c8d9d1}
body.seller-app .seller-app-header nav a:hover,body.seller-app .seller-app-header nav a[aria-current="page"] {color:#fff;background:#2b4a3e}
body.seller-app .seller-store-switcher {background:#244036!important;border-color:#4e6b5e!important;color:#fff!important}
body.seller-app .seller-app-main {padding-top:40px}
body.seller-app .seller-today-hero {background:#f8f9f6;border:1px solid var(--ezs-border);border-radius:18px;padding:clamp(24px,3vw,36px);margin-bottom:24px}
body.seller-app .seller-today-hero h1 {max-width:14ch;font-size:clamp(2.7rem,5vw,4.9rem);line-height:1;letter-spacing:-.06em}
body.seller-app .seller-context-card {border-radius:14px;border-color:#c5d4ca;background:#eaf0e9}
body.seller-app .seller-anchor-nav {border-radius:12px;background:#fff;border:1px solid var(--ezs-border);overflow-x:auto}
body.seller-app .seller-anchor-nav a {white-space:nowrap;min-height:44px}
body.seller-app .seller-metric-grid article,body.seller-app .seller-panel {border-radius:14px;border-color:var(--ezs-border);box-shadow:0 9px 20px rgba(18,39,33,.02)}
body.seller-app .seller-primary-action {border-radius:var(--ezs-control-radius);background:var(--ezs-forest-950)}
@media(max-width:1000px) {
  .connect-hero-grid {grid-template-columns:1fr}
  .connect-hero-proof {max-width:640px}
  .connect-shell {grid-template-columns:1fr!important}
  .setup-panel {position:static!important}
  .connection-card {grid-template-columns:48px minmax(0,1fr)}
  .connection-card>form,.connection-card>.btn,.connection-card>.connection-status-ok {grid-column:2}
  .connect-auth-form {max-width:none}
}
@media(max-width:700px) {
  .wrap {width:min(100% - 32px,1160px)}
  .connect-hero {padding:36px 0 40px}
  .connect-hero h1 {font-size:clamp(2.6rem,12vw,4.6rem)!important}
  .connect-hero-proof {padding:23px}
  .connect-shell {padding-top:25px}
  .connection-card {grid-template-columns:1fr!important;gap:12px}
  .connection-card>.btn,.connection-card>form,.connection-card>.connection-status-ok {grid-column:1!important}
  .connection-card>.connection-icon {width:40px;height:40px}
  .connection-receipt {grid-template-columns:1fr}
  .account-grid,.account-access-grid {grid-template-columns:1fr;gap:28px}
  .account-form,.account-boundaries {padding:22px}
  body.seller-app .seller-app-header {grid-template-columns:minmax(0,1fr) auto;gap:6px 12px;padding:12px 16px}
  body.seller-app .seller-app-header>nav {grid-column:1/-1;grid-row:2;overflow-x:auto;max-width:calc(100vw - 32px)}
  body.seller-app .seller-app-header>nav a {white-space:nowrap}
  body.seller-app .seller-app-account {grid-column:2;grid-row:1}
  body.seller-app .seller-app-main {width:calc(100% - 28px);padding-top:22px}
  body.seller-app .seller-today-hero {grid-template-columns:1fr;padding:20px}
}
@media(prefers-reduced-motion:reduce) {
  .connection-card,.account-form,.connect-hero-proof {transition:none}
}


@media(max-width:560px){.linked-sellers{padding:20px}.linked-sellers li{align-items:start}.seller-row-status{white-space:normal;text-align:right}}

/* Accessibility: verified contrast on Connect and authenticated operations screens. */
body[data-page="connect"] .connect-hero h1,
body[data-page="connect"] .connect-hero h1 * {color:var(--ezs-forest-950)!important}
body[data-page="connect"] .connect-hero .eyebrow {color:var(--ezs-text-secondary)!important}
body[data-page="connect"] .cap-kicker {color:#704622!important}
body.seller-app .seller-store-switcher>span {color:#e0e9e4!important}
body.seller-app .seller-today-hero .seller-app-kicker,
body.seller-app .seller-section .seller-app-kicker {color:#245344!important}
body.seller-app .seller-context-card>span {color:#465b50!important}
body.seller-app .seller-metric-grid article>span,
body.seller-app .seller-metric-grid article>small,
body.seller-app .seller-metric-compact article>span,
body.seller-app .seller-metric-compact article>small,
body.seller-app .seller-coverage-grid span,
body.seller-app .seller-coverage-grid small,
body.seller-app .seller-ops-list small {color:#465b50!important}
body.seller-app .seller-section-head>p,
body.seller-app .seller-attention-item p {color:#40554d!important}
body.seller-app .seller-ads-connect-button {background:#175f90!important;color:#fff!important}


body.seller-app .seller-empty-row small {color:#465b50!important}

.connection-permission-note{grid-column:1/-1;margin:10px 0;padding:15px 18px;border:1px solid var(--ezs-border);border-radius:12px;background:#f7f8f4;color:var(--ezs-text-secondary);font-size:.83rem}
.connection-permission-note a{color:var(--ezs-forest-700);font-weight:750}

/* Authenticated workspace seat management: shared customer tokens and accessible controls. */
.team-console{min-height:80vh;background:var(--ezs-parchment-100);color:var(--ezs-text);padding:24px 0 88px}
.team-console .wrap{max-width:1200px}
.team-quick-nav{display:flex;gap:5px;align-items:center;width:max-content;max-width:100%;padding:5px;border:1px solid var(--ezs-border);border-radius:11px;background:#fff}
.team-quick-nav a{display:inline-flex;align-items:center;padding:10px 15px;min-height:44px;border-radius:8px;font-size:.8rem;font-weight:700;color:var(--ezs-text-secondary);text-decoration:none}
.team-quick-nav a[aria-current="page"],.team-quick-nav a:hover{color:#fff;background:var(--ezs-forest-950)}
.team-console-header{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(245px,.55fr);align-items:end;gap:clamp(25px,5vw,85px);padding:clamp(42px,6vw,80px) 0}
.team-console-header h1{font-size:clamp(2.9rem,5.3vw,5.9rem);font-weight:550;line-height:.98;letter-spacing:-.07em;max-width:15ch;margin:0 0 22px}
.team-console-header>div:first-child>p:last-child{max-width:58ch;color:var(--ezs-text-secondary);line-height:1.55}
.team-seat-capacity{padding:30px;background:var(--ezs-forest-950);color:#fff;border-radius:var(--ezs-card-radius)}
.team-seat-capacity span,.team-seat-capacity strong,.team-seat-capacity small{display:block}
.team-seat-capacity span{font-weight:800;letter-spacing:.11em;font-size:.68rem;color:#bed6ca}
.team-seat-capacity strong{font-size:2.4rem;line-height:1.1;margin:20px 0 5px;letter-spacing:-.045em;color:#fff}
.team-seat-capacity small{font-size:.77rem;line-height:1.4;color:#d4e4da}
.team-seat-capacity a{display:inline-block;margin-top:25px;color:#f2c995;font-weight:700;font-size:.82rem}
.team-console-content{display:grid;grid-template-columns:minmax(280px,.75fr) minmax(0,1.25fr);align-items:start;gap:22px}
.team-manage-panel,.team-members-panel{background:#fff;border:1px solid var(--ezs-border);border-radius:var(--ezs-card-radius);padding:clamp(22px,3vw,36px);min-width:0}
.team-manage-panel h2,.team-members-panel h3{font-size:clamp(1.5rem,2.5vw,2.3rem);margin:0 0 18px;letter-spacing:-.045em;line-height:1.1}
.team-manage-panel .field{margin:18px 0}
.team-manage-panel .field label{display:block;margin-bottom:7px;font-weight:700;font-size:.8rem;color:var(--ezs-text)}
.team-manage-panel input,.team-manage-panel select,.team-seat-controls select{width:100%;min-width:0;min-height:48px;background:#fff;padding:10px 13px;border:1px solid #899d8e;border-radius:var(--ezs-control-radius);font-size:.9rem}
.team-manage-panel form .btn{min-height:48px;border-radius:var(--ezs-control-radius);background:var(--ezs-forest-950);color:#fff}
.team-console .sub{color:var(--ezs-text-secondary);font-size:.8rem;line-height:1.5}
.team-feedback{padding:15px 18px;background:#eef4eb;border:1px solid #adcaac;border-radius:10px;color:#24553d;font-size:.84rem;line-height:1.5}
.team-feedback-error{background:#fff4ef;border-color:#d7a693;color:#713920}
.team-seat-list h3{margin:0 0 16px}
.team-seat{display:flex;justify-content:space-between;align-items:center;gap:15px;border-top:1px solid var(--ezs-border);padding:18px 0;min-width:0}
.team-seat-identity{min-width:0;overflow-wrap:anywhere}
.team-seat-identity strong{font-size:.88rem}
.team-seat-controls{display:flex;align-items:center;flex-wrap:wrap;justify-content:end;gap:7px}
.team-seat-controls select{width:115px;min-height:42px}
.team-seat-controls .btn{min-height:42px;border:1px solid var(--ezs-border);background:var(--ezs-parchment-50);padding:9px 12px;font-size:.75rem;border-radius:9px}
.team-back{border-top:1px solid var(--ezs-border);padding-top:23px;margin:16px 0 0}
.team-back a{color:var(--ezs-forest-700);font-size:.83rem;font-weight:700}
.team-console :focus-visible{outline:3px solid var(--ezs-copper-700);outline-offset:3px}
@media(max-width:820px){.team-console-header,.team-console-content{grid-template-columns:1fr}.team-seat-capacity{max-width:550px}.team-console-header{padding:36px 0}}
@media(max-width:520px){.team-console{padding-top:14px}.team-quick-nav{width:100%;overflow-x:auto;justify-content:space-between}.team-quick-nav a{padding:9px 11px;font-size:.74rem;white-space:nowrap}.team-console-header h1{font-size:clamp(2.5rem,12vw,3.8rem)}.team-manage-panel,.team-members-panel{padding:22px}.team-seat{display:grid;gap:12px}.team-seat-controls{justify-content:start}.team-seat-controls .btn{flex:1}}


/* Native seller management, including the default-seller selection introduced on main. */
.connection-stack>.advanced-connect{background:var(--ezs-surface);border:1px solid var(--ezs-border);border-radius:var(--ezs-card-radius);padding:clamp(23px,3vw,34px);margin:4px 0 12px;min-width:0}
.connection-stack>.advanced-connect h2{font-size:clamp(1.45rem,2.7vw,2.2rem);line-height:1.12;letter-spacing:-.04em;margin:0 0 12px;color:var(--ezs-text)}
.connection-stack>.advanced-connect>p{font-size:.84rem;line-height:1.55;color:var(--ezs-text-secondary)}
.connection-stack>.advanced-connect .capability-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:22px 0}
.connection-stack>.advanced-connect .capability-card{display:block;background:var(--ezs-surface-muted);border:1px solid var(--ezs-border);border-radius:12px;padding:21px;min-width:0}
.connection-stack>.advanced-connect .capability-card h3{font:700 1.1rem/1.2 Arial,Helvetica,sans-serif;color:var(--ezs-text)}
.connection-stack>.advanced-connect .capability-card p{margin:9px 0;font-size:.78rem;color:var(--ezs-text-secondary);line-height:1.5}
.connection-stack>.advanced-connect .capability-card button{min-height:44px;font-size:.8rem;border:1px solid var(--ezs-forest-700);border-radius:10px;color:var(--ezs-forest-700);background:#fff;padding:9px 12px;margin-top:10px}
.connection-stack>.advanced-connect .connect-auth-form{max-width:350px;border-top:1px solid var(--ezs-border);padding-top:20px;margin-top:20px}
@media(max-width:680px){.connection-stack>.advanced-connect .capability-grid{grid-template-columns:1fr}.connection-stack>.advanced-connect{padding:20px}}

`;

