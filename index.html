<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#abad4b">
  <title>Nerisian A · Word Generator</title>
  <style>
    :root {
      --moss: #abad4b;
      --moss-dark: #777b28;
      --plum: #683e8e;
      --plum-dark: #4b2b69;
      --ink: #27242a;
      --muted: #706b72;
      --paper: #fbfaf7;
      --white: #fff;
      --line: #e8e4df;
      --soft: #f1efe8;
      --shadow: 0 12px 32px rgba(40, 34, 42, .08);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      color: var(--ink);
      background: var(--paper);
    }
    * { box-sizing: border-box; }
    body { margin: 0; min-width: 320px; background: var(--paper); }
    button, input { font: inherit; }
    button { cursor: pointer; }
    .page { max-width: 1320px; padding: 26px 30px 64px; margin: 0 auto; }
    .topline { display:flex; align-items:center; justify-content:space-between; gap:16px; margin-bottom: 25px; }
    .brand { display:flex; align-items:center; gap:12px; }
    .mark { display:grid; place-items:center; width:42px; height:42px; border-radius:14px; color:white; background:var(--plum); font-size:23px; font-weight:800; }
    .brand small { display:block; color:var(--muted); font-size:11px; letter-spacing:.13em; text-transform:uppercase; font-weight:750; }
    .brand strong { display:block; margin-top:2px; font-size:16px; letter-spacing:-.02em; }
    .local-note { display:flex; gap:8px; align-items:center; color:var(--muted); font-size:12px; }
    .local-note::before { content:""; width:7px; height:7px; border-radius:50%; background:#6b995d; }
    .hero { display:flex; justify-content:space-between; align-items:flex-end; gap:30px; padding:34px 38px; border-radius:24px; color:white; background:linear-gradient(117deg, #683e8e 0%, #583679 67%, #4e3069 100%); box-shadow:var(--shadow); position:relative; overflow:hidden; }
    .hero::after { content:""; position:absolute; width:260px; height:260px; border:1px solid rgba(255,255,255,.16); border-radius:50%; right:11%; top:-165px; box-shadow:0 0 0 25px rgba(255,255,255,.035),0 0 0 50px rgba(255,255,255,.025); }
    .eyebrow { margin:0 0 9px; color:#dadd9a; font-size:11px; font-weight:800; letter-spacing:.16em; text-transform:uppercase; }
    h1 { margin:0; font-size:clamp(30px, 4.5vw, 48px); line-height:1.04; letter-spacing:-.045em; }
    .hero-count { position:relative; z-index:1; text-align:right; white-space:nowrap; }
    .hero-count strong { display:block; color:#e2e69b; font-size:34px; letter-spacing:-.05em; }
    .hero-count span { display:block; margin-top:2px; color:#eee8f4; font-size:12px; }
    .tabs { display:flex; gap:6px; width:fit-content; margin:26px 0 20px; padding:5px; border-radius:13px; background:#eeece6; }
    .tab { display:flex; align-items:center; gap:9px; border:0; border-radius:9px; padding:10px 16px; color:#69636b; background:transparent; font-weight:700; font-size:13px; transition:.16s ease; }
    .tab:hover { color:var(--plum); }
    .tab[aria-selected="true"] { color:var(--plum-dark); background:white; box-shadow:0 2px 8px rgba(28,22,32,.08); }
    .tab .count { display:grid; place-items:center; min-width:20px; height:20px; padding:0 5px; border-radius:20px; color:var(--plum-dark); background:#efe8f4; font-size:11px; }
    .content { display:none; }
    .content.active { display:block; }
    .generator-layout { display:grid; grid-template-columns:minmax(0, 1fr) 285px; align-items:start; gap:20px; }
    .panel { border:1px solid var(--line); border-radius:18px; background:var(--white); box-shadow:0 5px 18px rgba(40,34,42,.035); }
    .panel-head { display:flex; align-items:center; justify-content:space-between; gap:16px; padding:20px 22px; border-bottom:1px solid var(--line); }
    .panel-title { margin:0; font-size:16px; letter-spacing:-.02em; }
    .panel-subtitle { margin:5px 0 0; color:var(--muted); font-size:12px; }
    .batch-controls { display:flex; align-items:center; gap:9px; }
    .batch-controls label { color:var(--muted); font-size:12px; font-weight:650; }
    input[type="number"], input[type="text"] { min-width:0; border:1px solid #ddd8d3; border-radius:9px; padding:9px 10px; background:white; color:var(--ink); outline:0; transition:border-color .16s, box-shadow .16s; }
    input:focus { border-color:var(--plum); box-shadow:0 0 0 3px rgba(104,62,142,.12); }
    #batch-size { width:70px; text-align:center; }
    .primary { border:0; border-radius:10px; padding:10px 14px; color:#fff; background:var(--plum); font-size:12px; font-weight:750; transition:background .16s, transform .16s; }
    .primary:hover { background:var(--plum-dark); transform:translateY(-1px); }
    .primary:active { transform:translateY(0); }
    .secondary { border:1px solid #ded9e2; border-radius:9px; padding:8px 11px; color:var(--plum-dark); background:white; font-size:11px; font-weight:750; }
    .secondary:hover { background:#f7f3fa; }
    .word-list { padding:0 18px 12px; }
    .word-row { display:grid; grid-template-columns:98px minmax(90px, .85fr) minmax(115px, .9fr) minmax(150px, 1.4fr) auto; align-items:center; gap:13px; min-height:72px; border-bottom:1px solid #eeeae6; }
    .word-row:last-child { border-bottom:0; }
    .script-word { display:flex; align-items:center; justify-content:flex-start; gap:0; min-height:44px; overflow:visible; white-space:nowrap; }
    .script-word svg { width:19px; height:19px; flex:none; transform:rotate(-90deg); }
    .roman { font-family:"Times New Roman", Times, serif; font-size:16px; font-weight:750; letter-spacing:.09em; }
    .origin { display:inline-flex; align-items:center; width:fit-content; border-radius:20px; padding:6px 9px; color:#4e5420; background:#f0f1d9; font-size:10px; font-weight:750; white-space:nowrap; }
    .origin.sub1 { color:#5d3c72; background:#f1eafa; }
    .origin.sub2 { color:#375e56; background:#e7f1ed; }
    .origin.human { color:#76512d; background:#f5ead9; }
    .origin.unknown { color:#655e67; background:#efedeb; }
    .touch { color:#625d65; font-size:11px; line-height:1.5; }
    .add-word { border:1px solid #ded8e4; border-radius:9px; padding:8px 10px; color:var(--plum); background:white; font-size:10px; font-weight:750; white-space:nowrap; }
    .add-word:hover { color:white; background:var(--plum); }
    .add-word:disabled { color:#888; background:#f4f2f0; cursor:default; }
    .empty { display:grid; place-items:center; min-height:210px; padding:30px; text-align:center; color:var(--muted); }
    .empty-mark { display:grid; place-items:center; width:42px; height:42px; margin:0 auto 11px; border-radius:13px; color:var(--plum); background:#f1eafa; font-size:19px; }
    .empty strong { display:block; margin-bottom:5px; color:var(--ink); font-size:14px; }
    .settings { padding:19px 20px; }
    .settings-title-row { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:5px; }
    .reset-settings { border:0; padding:5px 7px; color:var(--plum); background:transparent; font-size:10px; font-weight:750; }
    .reset-settings:hover { text-decoration:underline; }
    .settings h2 { margin:0; font-size:15px; letter-spacing:-.02em; }
    .settings .hint { margin:5px 0 19px; color:var(--muted); font-size:11px; line-height:1.5; }
    .setting { margin:0 0 19px; }
    .setting-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px; font-size:11px; font-weight:750; }
    .setting-head label { display:flex; align-items:center; gap:7px; }
    .origin-dot { width:8px; height:8px; border-radius:50%; background:var(--moss); }
    .origin-dot.sub1 { background:var(--plum); }
    .origin-dot.sub2 { background:#548777; }
    .setting input[type=number] { width:52px; padding:5px 6px; text-align:center; font-size:11px; }
    input[type=range] { display:block; width:100%; height:6px; accent-color:var(--plum); cursor:pointer; }
    .setting.native input[type=range] { accent-color:var(--moss-dark); }
    .setting.sub2 input[type=range] { accent-color:#548777; }
    .setting-summary { display:flex; justify-content:space-between; margin-top:6px; color:#918b92; font-size:10px; }
    .divider { height:1px; margin:3px 0 17px; background:var(--line); }
    .toggle-row { display:flex; align-items:flex-start; gap:10px; cursor:pointer; }
    .switch { position:relative; display:inline-flex; width:34px; height:20px; flex:none; border-radius:20px; background:#d7d3d0; transition:.2s; }
    .switch::after { content:""; position:absolute; top:3px; left:3px; width:14px; height:14px; border-radius:50%; background:white; box-shadow:0 1px 2px #0002; transition:.2s; }
    .toggle-row input { position:absolute; opacity:0; pointer-events:none; }
    .toggle-row input:checked + .switch { background:var(--plum); }
    .toggle-row input:checked + .switch::after { transform:translateX(14px); }
    .toggle-row input:focus-visible + .switch { outline:3px solid #d9cae7; }
    .toggle-title { display:block; font-size:11px; font-weight:750; }
    .toggle-help { display:block; margin-top:4px; color:var(--muted); font-size:10px; line-height:1.45; }
    .weight-note { margin-top:16px; padding:10px 11px; border-radius:10px; color:#615b52; background:#f5f3e9; font-size:10px; line-height:1.5; }
    .vocab-head { align-items:flex-start; }
    .add-form { display:grid; grid-template-columns:minmax(120px, 1fr) minmax(150px, 1.3fr) auto; gap:9px; padding:17px 20px; border-bottom:1px solid var(--line); }
    .add-form input { font-size:12px; }
    #new-word { font-family:"Times New Roman", Times, serif; }
    .loan-instructions { max-width:720px; margin:0; padding:20px 22px 0; color:#625d65; font-size:13px; line-height:1.6; }
    .loan-form { display:grid; grid-template-columns:minmax(160px,1fr) minmax(160px,1fr) auto; gap:9px; padding:16px 20px; }
    .loan-form input { font-size:12px; }
    .loan-form #human-word { font-family:"Times New Roman", Times, serif; }
    .loan-preview { grid-column:1/3; align-self:center; color:var(--muted); font-family:"Times New Roman", Times, serif; font-size:13px; }
    .loan-preview strong { color:var(--ink); }
    .loan-error { min-height:18px; padding:0 20px 12px; color:#a13f45; font-size:11px; }
    .validation { padding:0 20px; color:#a13f45; font-size:11px; }
    .vocab-row { display:grid; grid-template-columns:minmax(170px, 1.45fr) minmax(90px, .8fr) minmax(120px, 1fr) minmax(150px, 1.4fr) minmax(135px, 1fr) 34px; align-items:center; gap:10px; padding:12px 20px; border-bottom:1px solid #eeeae6; }
    .vocab-row:last-child { border-bottom:0; }
    .vocab-row .script-word svg { width:16px; height:16px; }
    .vocab-row .script-word { max-width:100%; overflow-x:auto; }
    .vocab-row input { width:100%; padding:8px 9px; font-size:11px; }
    .vocab-row .roman-edit { font-family:"Times New Roman", Times, serif; font-size:13px; font-weight:750; letter-spacing:.08em; }
    .remove { display:grid; place-items:center; width:31px; height:31px; border:0; border-radius:8px; color:#827b82; background:transparent; font-size:18px; }
    .remove:hover { color:#a13f45; background:#fbefef; }
    .table-wrap { overflow-x:auto; }
    .letter-table { width:100%; border-collapse:collapse; text-align:left; }
    .letter-table th { padding:12px 20px; color:#79737a; background:#faf9f6; font-size:10px; font-weight:750; letter-spacing:.08em; text-transform:uppercase; }
    .letter-table td { padding:12px 20px; border-top:1px solid #eeeae6; font-size:12px; }
    .letter-table .letter-cell { width:100px; }
    .letter-table .roman-cell { width:135px; font-family:"Times New Roman", Times, serif; font-size:15px; font-weight:750; letter-spacing:.07em; }
    .glyph svg { display:block; width:40px; height:40px; }
    .letter-table .touch { font-size:12px; }
    .notice { display:none; margin:12px 0 0; padding:10px 12px; border-radius:9px; color:#4e5420; background:#f0f1d9; font-size:11px; }
    .notice.show { display:block; }
    .name-toggle-panel { padding:15px 20px; }
    .name-toggle-panel .toggle-row { max-width:460px; }
    .word-row.name-row { grid-template-columns:180px minmax(95px, .8fr) minmax(115px, .9fr) minmax(150px, 1.4fr) auto; }
    .name-row .script-word svg { width:17px; height:17px; }
    .names-layout { display:grid; grid-template-columns:minmax(0,1fr) 285px; align-items:start; gap:20px; }
    #panel-names.active { display:grid; grid-template-columns:minmax(0,1fr) 285px; align-items:start; gap:20px; }
    #names-settings-mount { min-width:0; }
    @media (max-width: 980px) { .names-layout { grid-template-columns:1fr; } #panel-names.active { grid-template-columns:1fr; } }
    .footer { padding:20px 2px 0; color:#8d878e; font-size:10px; text-align:center; }
    @media (max-width: 980px) {
      .generator-layout { grid-template-columns:1fr; }
      .settings { display:grid; grid-template-columns:repeat(3,1fr); gap:0 20px; }
      .settings h2,.settings>.hint,.divider,.toggle-row,.weight-note { grid-column:1/-1; }
      .setting { margin-bottom:14px; }
    }
    @media (max-width: 700px) {
      .page { padding:16px 14px 42px; }
      .topline { margin-bottom:16px; }
      .local-note { font-size:10px; }
      .hero { align-items:flex-start; flex-direction:column; padding:26px 24px; gap:17px; }
      .hero-count { text-align:left; }
      .hero-count strong { display:inline; font-size:23px; }
      .hero-count span { display:inline; margin-left:5px; }
      .tabs { width:100%; margin:19px 0 14px; overflow-x:auto; justify-content:flex-start; }
      .tab { justify-content:center; flex:0 0 auto; padding:10px 8px; font-size:12px; }
      .panel-head { flex-wrap:wrap; padding:17px 15px; }
      .batch-controls { width:100%; justify-content:flex-end; }
      .word-list { padding:0 12px 8px; }
      .word-row { grid-template-columns:72px minmax(65px, .7fr) minmax(98px,1fr) auto; gap:8px; min-height:74px; }
      .word-row .touch { grid-column:2/4; grid-row:2; align-self:start; margin-top:-14px; padding-bottom:6px; font-size:10px; }
      .word-row .add-word { grid-column:4; grid-row:1/3; padding:7px 8px; white-space:normal; }
      .script-word svg { width:14px; height:14px; }
      .vocab-row .script-word svg { width:10px; height:10px; }
      .word-row.name-row { grid-template-columns:122px minmax(50px,.8fr) minmax(70px,1fr) auto; }
      .name-row .script-word svg { width:12px; height:12px; }
      .roman { font-size:14px; }
      .origin { padding:5px 7px; font-size:9px; }
      .settings { display:block; }
      .setting { margin-bottom:17px; }
      .add-form { grid-template-columns:1fr 1fr; padding:14px; }
      .add-form button { grid-column:1/-1; }
      .loan-form { grid-template-columns:1fr 1fr; padding:14px; }
      .loan-form button { grid-column:1/-1; }
      .loan-preview { grid-column:1/-1; }
      .vocab-row { grid-template-columns:56px minmax(58px, .7fr) minmax(90px,1fr) 32px; gap:7px; padding:12px; }
      .vocab-row .origin-wrap { grid-column:2; grid-row:2; justify-self:start; }
      .vocab-row .touch { display:none; }
      .vocab-row .translation { grid-column:3; grid-row:1/3; }
      .letter-table th,.letter-table td { padding:11px 13px; }
    }
    @media (max-width: 390px) {
      .word-row { grid-template-columns:55px minmax(53px, .65fr) minmax(85px,1fr) auto; gap:6px; }
      .script-word svg { width:11px; height:11px; }
      .vocab-row .script-word svg { width:9px; height:9px; }
      .word-row.name-row { grid-template-columns:104px minmax(46px,.8fr) minmax(68px,1fr) auto; }
      .name-row .script-word svg { width:10px; height:10px; }
      .roman { font-size:12px; }
      .origin { font-size:8px; }
      .add-word { font-size:9px; }
    }
  </style>
</head>
<body>
  <main class="page">
    <div class="topline">
      <div class="brand"><div class="mark">N</div><div><small>Language workshop</small><strong>Nerisian A</strong></div></div>
      <div class="local-note">Your vocabulary is saved on this device</div>
    </div>
    <section class="hero" aria-labelledby="title">
      <div><p class="eyebrow">A touch based language</p><h1 id="title">Nerisian A<br>Word Generator</h1></div>
      <div class="hero-count"><strong id="hero-count">0</strong><span>words in your vocabulary</span></div>
    </section>

    <nav class="tabs" role="tablist" aria-label="Word generator sections">
      <button class="tab" role="tab" id="tab-generate" aria-controls="panel-generate" aria-selected="true">✳ <span>Word Generator</span></button>
      <button class="tab" role="tab" id="tab-names" aria-controls="panel-names" aria-selected="false">✧ <span>Generate Names</span></button>
      <button class="tab" role="tab" id="tab-human" aria-controls="panel-human" aria-selected="false">⇢ <span>Human Loan Words</span></button>
      <button class="tab" role="tab" id="tab-vocabulary" aria-controls="panel-vocabulary" aria-selected="false">▤ <span>Vocabulary</span><span class="count" id="tab-count">0</span></button>
      <button class="tab" role="tab" id="tab-letters" aria-controls="panel-letters" aria-selected="false">⌁ <span>List of Letters</span></button>
    </nav>

    <section class="content active" id="panel-generate" role="tabpanel" aria-labelledby="tab-generate">
      <div class="generator-layout">
        <section class="panel">
          <div class="panel-head">
          <div><h2 class="panel-title">Generated Words</h2><p class="panel-subtitle" id="batch-summary">Your next set of Nerisian A roots</p></div>
            <div class="batch-controls"><label for="batch-size">Roots</label><input id="batch-size" type="number" min="1" max="500" value="20"><button class="primary" id="generate">Generate batch&nbsp; →</button></div>
          </div>
          <div class="word-list" id="generated-list"></div>
        </section>
        <aside class="panel settings" id="generation-settings">
          <div class="settings-title-row"><h2>Generation Settings</h2><button class="reset-settings" id="reset-settings" type="button">Reset</button></div><p class="hint">Set how often each source appears. Weights are converted to a share of the next batch.</p>
          <div class="setting native" data-origin="native"><div class="setting-head"><label for="range-native"><span class="origin-dot"></span>Native roots</label><input id="value-native" type="number" min="0" max="100" value="100" aria-label="Native roots weight"></div><input id="range-native" type="range" min="0" max="100" value="100"><div class="setting-summary"><span>0</span><span id="share-native">79%</span><span>100</span></div></div>
          <div class="setting sub1" data-origin="sub1"><div class="setting-head"><label for="range-sub1"><span class="origin-dot sub1"></span>Substrate 1</label><input id="value-sub1" type="number" min="0" max="100" value="20" aria-label="Substrate 1 weight"></div><input id="range-sub1" type="range" min="0" max="100" value="20"><div class="setting-summary"><span>0</span><span id="share-sub1">16%</span><span>100</span></div></div>
          <div class="setting sub2" data-origin="sub2"><div class="setting-head"><label for="range-sub2"><span class="origin-dot sub2"></span>Substrate 2</label><input id="value-sub2" type="number" min="0" max="100" value="7" aria-label="Substrate 2 weight"></div><input id="range-sub2" type="range" min="0" max="100" value="7"><div class="setting-summary"><span>0</span><span id="share-sub2">5%</span><span>100</span></div></div>
          <div class="divider"></div>
          <label class="toggle-row"><input id="unknown-toggle" type="checkbox" checked><span class="switch" aria-hidden="true"></span><span><span class="toggle-title">Words of unknown origin</span><span class="toggle-help">Show “unknown origin” when a root fits more than one source’s rules.</span></span></label>
          <div class="weight-note" id="weight-note">Shares: 79% native · 16% Substrate 1 · 5% Substrate 2</div>
          <div class="notice" id="notice" role="status"></div>
        </aside>
      </div>
    </section>

    <section class="content" id="panel-names" role="tabpanel" aria-labelledby="tab-names">
      <section class="panel">
        <div class="panel-head">
          <div><h2 class="panel-title">Generated names</h2><p class="panel-subtitle" id="name-summary">Compound names made from two different roots</p></div>
          <div class="batch-controls"><label for="name-count">Names</label><input id="name-count" type="number" min="1" max="200" value="20"><button class="primary" id="generate-names">Generate names&nbsp; →</button></div>
        </div>
        <div class="name-toggle-panel">
          <label class="toggle-row"><input id="same-origin-toggle" type="checkbox" checked><span class="switch" aria-hidden="true"></span><span><span class="toggle-title">Only use root words of the same origin</span><span class="toggle-help">When on, both roots in a compound name come from the same source.</span></span></label>
        </div>
        <div class="word-list" id="name-list"></div>
      </section>
      <div id="names-settings-mount"></div>
    </section>

    <section class="content" id="panel-vocabulary" role="tabpanel" aria-labelledby="tab-vocabulary">
      <section class="panel">
        <div class="panel-head vocab-head"><div><h2 class="panel-title">Your vocabulary</h2><p class="panel-subtitle">Save roots and add your own translations.</p></div><button class="secondary" id="export-vocab">Export vocabulary</button></div>
        <form class="add-form" id="add-form"><input id="new-word" type="text" placeholder="Romanization (e.g. lgl)" aria-label="Word in Nguyen-Reclamación romanization" autocomplete="off" spellcheck="false"><input id="new-translation" type="text" placeholder="Translation (optional)" aria-label="Optional translation"><button class="primary" type="submit">Add word&nbsp; +</button></form>
        <div class="validation" id="validation" role="alert"></div>
        <div id="vocab-list"></div>
      </section>
    </section>

    <section class="content" id="panel-letters" role="tabpanel" aria-labelledby="tab-letters">
      <section class="panel">
        <div class="panel-head"><div><h2 class="panel-title">List of Letters</h2></div></div>
        <div class="table-wrap"><table class="letter-table"><thead><tr><th>Nerisian A script</th><th>Romanization</th><th>Touch description</th></tr></thead><tbody id="letters-table"></tbody></table></div>
      </section>
    </section>
    <section class="content" id="panel-human" role="tabpanel" aria-labelledby="tab-human">
      <section class="panel">
        <div class="panel-head"><div><h2 class="panel-title">Human Loan Words</h2><p class="panel-subtitle">Convert a human language word into Nerisian A romanization.</p></div></div>
        <p class="loan-instructions">Use this feature to add proper nouns such as names, as well as words that would not have existed in Nerisian A vocabulary prior to contact with humans.</p>
        <form class="loan-form" id="loan-form">
          <input id="human-word" type="text" placeholder="Word in a human language" aria-label="Human language word" autocomplete="off">
          <div class="loan-preview" id="loan-preview">Nerisian A romanization: <strong>—</strong></div>
          <button class="primary" type="submit">Convert and add&nbsp; →</button>
        </form>
        <div class="loan-error" id="loan-error" role="status"></div>
      </section>
    </section>
    <div class="footer">Nerisian A · Nguyen-Reclamación romanization<br><br>Message Grauhaimaz with any questions or feedback!</div>
  </main>

  <script>
    const THIGEMES = [
      {r:'i', desc:'a single tap', kind:'tap', count:1, mora:1},
      {r:'a', desc:'two taps', kind:'tap', count:2, mora:2},
      {r:'n', desc:'three taps', kind:'tap', count:3, mora:3},
      {r:'m', desc:'four taps', kind:'tap', count:4, mora:4},
      {r:'l', desc:'a single stroke', kind:'stroke', count:1, mora:1},
      {r:'v', desc:'two strokes back and forth', kind:'stroke', count:2, mora:2},
      {r:'s', desc:'three strokes back and forth', kind:'stroke', count:3, mora:3},
      {r:'w', desc:'four strokes back and forth', kind:'stroke', count:4, mora:4},
      {r:'g', desc:'a counterclockwise motion', kind:'spiral', direction:'counterclockwise', count:1, mora:2},
      {r:'p', desc:'a clockwise motion', kind:'spiral', direction:'clockwise', count:1, mora:2},
      {r:'x', desc:'two strokes in the same direction', kind:'cross', count:2, mora:2},
      {r:'f', desc:'three strokes in the same direction', kind:'cross', count:3, mora:3},
      {r:'e', desc:'four strokes in the same direction', kind:'cross', count:4, mora:4}
    ];
    const BY_ROMAN = Object.fromEntries(THIGEMES.map(t=>[t.r,t]));
    const ORIGINS = {
      native:{label:'Of native origin', set:'ianmlvswgp', min:3, max:4, mora:9, className:''},
      sub1:{label:'From Substrate 1', set:'ianmlvswgxfe', min:3, max:4, mora:8, className:'sub1'},
      sub2:{label:'From Substrate 2', set:'ianlvs', min:4, max:5, mora:9, className:'sub2'}
    };
    const STORAGE_KEY='nerisian-a-vocabulary-v1';
    let vocabulary = loadVocabulary();
    let generated = [];
    let generatedNames = [];

    function loadVocabulary(){
      try { const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'); return Array.isArray(value)?value.filter(x=>x&&typeof x.word==='string').map(x=>({word:x.word.toLowerCase(),translation:String(x.translation||''),origin:String(x.origin||'unknown'),kind:String(x.kind||(x.origin==='human'?'human':'root')),ambiguous:!!x.ambiguous,parts:Array.isArray(x.parts)?x.parts:null})):[]; }
      catch { return []; }
    }
    function saveVocabulary(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(vocabulary)); renderVocabulary(); updateCounts(); }
    function archimedeanSpiral(clockwise){
      const cx=50,cy=50,startRadius=36,endRadius=7,turn=clockwise?1:-1;
      const drop=startRadius-endRadius, theta0=-Math.PI/2, angle=turn*Math.PI*2;
      const point=u=>{
        const theta=theta0+angle*u, radius=startRadius-drop*u;
        return [cx+radius*Math.cos(theta),cy+radius*Math.sin(theta)];
      };
      const tangent=u=>{
        const theta=theta0+angle*u, radius=startRadius-drop*u;
        return [-drop*Math.cos(theta)-radius*Math.sin(theta)*angle,
                -drop*Math.sin(theta)+radius*Math.cos(theta)*angle];
      };
      const fmt=p=>p.map(v=>v.toFixed(2)).join(' ');
      let d=`M ${fmt(point(0))}`;
      for(let i=0;i<4;i++){
        const u0=i/4,u1=(i+1)/4,from=point(u0),to=point(u1),t0=tangent(u0),t1=tangent(u1),step=(u1-u0)/3;
        const c1=[from[0]+t0[0]*step,from[1]+t0[1]*step];
        const c2=[to[0]-t1[0]*step,to[1]-t1[1]*step];
        d+=` C ${fmt(c1)} ${fmt(c2)} ${fmt(to)}`;
      }
      return d;
    }
    function svgGlyph(letter){
      const t=BY_ROMAN[letter]; if(!t) return '';
      const common='fill="none" stroke="#352e39" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
      let drawing='';
      if(t.kind==='tap'){
        const pts=[]; const n=t.count+1; for(let i=0;i<n;i++) pts.push(`${20+i*(60/t.count)} ${i%2===0?73:23}`);
        drawing=`<polyline points="${pts.join(' ')}" ${common}/>`;
      } else if(t.kind==='stroke'){
        const pts=[]; for(let i=0;i<=t.count;i++) pts.push(`${25+i*(50/t.count)} ${i%2===0?23:73}`);
        drawing=`<polyline points="${pts.join(' ')}" ${common}/>`;
      } else if(t.kind==='spiral'){
        const path=archimedeanSpiral(t.direction==='clockwise');
        drawing=`<path d="${path}" ${common}/>`;
      } else {
        if(t.r==='x'){
          drawing=`<line x1="20" y1="20" x2="80" y2="80" ${common}/><line x1="20" y1="80" x2="80" y2="20" ${common}/>`;
        } else {
          const x1=25,y1=23,x2=75,y2=73;
          const slash=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${common}/>`;
          const bars=[]; const n=t.count-1;
          for(let i=0;i<n;i++){
            const fraction=(i+1)/t.count, x=x1+(x2-x1)*fraction, y=y1+(y2-y1)*fraction;
            const halfLength=Math.hypot(x2-x1,y2-y1)*(t.r==='f'?2/3:1/2)/2;
            bars.push(`<line x1="${x-halfLength/Math.sqrt(2)}" y1="${y+halfLength/Math.sqrt(2)}" x2="${x+halfLength/Math.sqrt(2)}" y2="${y-halfLength/Math.sqrt(2)}" ${common}/>`);
          }
          drawing=slash+bars.join('');
        }
      }
      return `<svg viewBox="0 0 100 100" role="img" aria-label="${t.r} thigeme">${drawing}</svg>`;
    }
    function script(word, rotated=true){ return `<span class="script-word ${rotated?'rotated':''}" aria-label="Nerisian A script ${word}">${[...word].map(c=>svgGlyph(c)).join('')}</span>`; }
    function moraCount(word){ return [...word].reduce((n,c)=>n+(BY_ROMAN[c]?.mora||0),0); }
    function validFor(word,key){ const o=ORIGINS[key]; return [...word].every(c=>o.set.includes(c)) && word.length>=o.min && word.length<=o.max && moraCount(word)<=o.mora; }
    function eligibleOrigins(word){ return Object.keys(ORIGINS).filter(k=>validFor(word,k)); }
    function labelFor(word,trueOrigin){ const fits=eligibleOrigins(word); return document.getElementById('unknown-toggle').checked && fits.length>1 ? 'unknown' : (trueOrigin||fits[0]||'unknown'); }
    function originBadge(key){ const label=key==='human'?'Of human origin':key==='unknown'?'Unknown origin':(ORIGINS[key]?.label||'Unknown origin'); return `<span class="origin ${key==='human'?'human':key==='unknown'?'unknown':(ORIGINS[key]?.className||'')}">${label}</span>`; }
    function displayRoman(item){ return item.kind==='name' ? item.word[0].toUpperCase()+item.word.slice(1) : item.word; }
    function validCompound(word){ return word.length>=6&&word.length<=10&&[...word].every(c=>BY_ROMAN[c]); }
    function touchText(word){ return [...word].map(c=>BY_ROMAN[c].desc).join(', '); }
    function setNotice(text){ const n=document.getElementById('notice'); n.textContent=text; n.classList.add('show'); clearTimeout(setNotice.timer); setNotice.timer=setTimeout(()=>n.classList.remove('show'),4500); }
    function updateCounts(){ document.getElementById('hero-count').textContent=vocabulary.length; document.getElementById('tab-count').textContent=vocabulary.length; }
    function renderGenerated(){
      const root=document.getElementById('generated-list');
      if(!generated.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">✳</div><strong>Your next roots will appear here</strong>Choose a batch size and generate a fresh set.</div></div>'; return; }
      root.innerHTML=generated.map((item,i)=>{
        const already=vocabulary.some(v=>v.word===item.word);
        const label=labelFor(item.word,item.origin);
        return `<article class="word-row">${script(item.word)}<span class="roman">${item.word}</span>${originBadge(label)}<span class="touch">${touchText(item.word)}</span><button class="add-word" data-add="${i}" ${already?'disabled':''}>${already?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add]').forEach(button=>button.addEventListener('click',()=>{
        const item=generated[Number(button.dataset.add)]; if(!item||vocabulary.some(v=>v.word===item.word)) return;
        vocabulary.unshift({word:item.word,translation:'',origin:item.origin,kind:item.kind||'root',ambiguous:!!item.ambiguous,parts:item.parts||null}); saveVocabulary(); renderGenerated(); renderNames(); setNotice(`${displayRoman(item)} added to your vocabulary.`);
      }));
    }
    function renderNames(){
      const root=document.getElementById('name-list');
      if(!generatedNames.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">✧</div><strong>Your names will appear here</strong>Choose how roots may combine, then generate a batch.</div></div>'; return; }
      root.innerHTML=generatedNames.map((item,i)=>{
        const already=vocabulary.some(v=>v.word===item.word);
        const origin=item.origin==='unknown'||(document.getElementById('unknown-toggle').checked&&item.ambiguous)?'unknown':item.origin;
        return `<article class="word-row name-row">${script(item.word)}<span class="roman">${escapeHtml(displayRoman(item))}</span>${originBadge(origin)}<span class="touch">${touchText(item.word)}</span><button class="add-word" data-add-name="${i}" ${already?'disabled':''}>${already?'In vocabulary':'Add to vocabulary'}</button></article>`;
      }).join('');
      root.querySelectorAll('[data-add-name]').forEach(button=>button.addEventListener('click',()=>{
        const item=generatedNames[Number(button.dataset.addName)]; if(!item||vocabulary.some(v=>v.word===item.word))return;
        vocabulary.unshift({word:item.word,translation:'',origin:item.origin,kind:'name',ambiguous:item.ambiguous,parts:item.parts});
        saveVocabulary(); renderGenerated(); renderNames(); setNotice(`${displayRoman(item)} added to your vocabulary.`);
      }));
    }
    function renderVocabulary(){
      const root=document.getElementById('vocab-list');
      if(!vocabulary.length){ root.innerHTML='<div class="empty"><div><div class="empty-mark">▤</div><strong>Your vocabulary is ready to grow</strong>Add a generated root or enter a romanized word above.</div></div>'; return; }
      root.innerHTML=vocabulary.map((item,i)=>{
        const inferred=eligibleOrigins(item.word); const origin=item.kind==='human'||item.origin==='human'?'human':item.kind==='name'?(item.origin==='unknown'||(document.getElementById('unknown-toggle').checked&&item.ambiguous)?'unknown':item.origin):(item.origin==='manual'?(inferred.length>1?'unknown':(inferred[0]||'unknown')):labelFor(item.word,item.origin));
        return `<article class="vocab-row">${script(item.word)}<input class="roman-edit" data-word="${i}" value="${escapeHtml(displayRoman(item))}" aria-label="Edit romanization" spellcheck="false"><span class="origin-wrap">${originBadge(origin)}</span><span class="touch">${touchText(item.word)}</span><input class="translation" data-translation="${i}" value="${escapeHtml(item.translation)}" placeholder="Add translation…" aria-label="Translation for ${displayRoman(item)}"><button class="remove" data-remove="${i}" aria-label="Remove ${displayRoman(item)}" title="Remove word">×</button></article>`;
      }).join('');
      root.querySelectorAll('[data-word]').forEach(input=>input.addEventListener('change',()=>{
        const index=Number(input.dataset.word), next=input.value.trim().toLowerCase(), fits=eligibleOrigins(next);
        const item=vocabulary[index], isHuman=item.kind==='human'||item.origin==='human', valid=isHuman?[...next].every(c=>BY_ROMAN[c]):item.kind==='name'?validCompound(next):fits.length>0;
        if(!next||![...next].every(c=>BY_ROMAN[c])||!valid||vocabulary.some((v,i)=>i!==index&&v.word===next)){
          input.value=displayRoman(item);
          const hasUnusableLetter=[...next].some(c=>!BY_ROMAN[c]);
          document.getElementById('validation').textContent=hasUnusableLetter?letterEditMessage(item):'This edit must fit its root or compound structure and stay unique in your vocabulary.';
          return;
        }
        item.word=next;
        if(item.kind!=='name'&&!isHuman&&item.origin!=='manual'&&!fits.includes(item.origin)) item.origin='manual';
        document.getElementById('validation').textContent=''; saveVocabulary(); renderGenerated();
      }));
      root.querySelectorAll('[data-translation]').forEach(input=>input.addEventListener('change',()=>{vocabulary[Number(input.dataset.translation)].translation=input.value.trim();localStorage.setItem(STORAGE_KEY,JSON.stringify(vocabulary));}));
      root.querySelectorAll('[data-remove]').forEach(button=>button.addEventListener('click',()=>{vocabulary.splice(Number(button.dataset.remove),1);saveVocabulary();renderGenerated();renderNames();}));
    }
    function escapeHtml(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
    function letterEditMessage(item){
      if(item.kind==='human'||item.origin==='human')return 'Loan words of human origin can only use the letters i a n m l v s w g p x f e (see List of Letters for transcription details)';
      let source=item.origin;
      if(source==='manual')source=eligibleOrigins(item.word)[0];
      if(item.kind==='name'&&source==='unknown'&&item.parts?.length)source=eligibleOrigins(item.parts[0])[0];
      if(source==='native')return 'Words of native origin can only use the letters i a n m l v s w g p';
      if(source==='sub1')return 'Loan words from Substrate 1 can only use the letters i a n m l v s w g x f e';
      if(source==='sub2')return 'Loan words from Substrate 2 can only use the letters i a n l v s';
      return 'This word can only use letters that appear in the List of Letters.';
    }
    const TRANSCRIPTION_HINTS={i:'j',n:'z',v:'r, u, y',g:'b, c',p:'d, o, q',x:'t',f:'h, k'};
    function buildLetterTable(){ document.getElementById('letters-table').innerHTML=THIGEMES.map(t=>`<tr><td class="letter-cell"><span class="glyph">${svgGlyph(t.r)}</span></td><td class="roman-cell">${t.r}${TRANSCRIPTION_HINTS[t.r]?` (${TRANSCRIPTION_HINTS[t.r]})`:''}</td><td class="touch">${t.desc}</td></tr>`).join(''); }
    const ORIGIN_KEYS=['native','sub1','sub2'];
    function weights(){ return Object.fromEntries(ORIGIN_KEYS.map(k=>[k,Number(document.getElementById('value-'+k).value)||0])); }
    function updateShares(){
      const w=weights(), total=Object.values(w).reduce((a,b)=>a+b,0), shares=Object.fromEntries(ORIGIN_KEYS.map(k=>[k,total?Math.round(w[k]/total*100):Math.round(100/3)]));
      if(!total) shares.native=34,shares.sub1=33,shares.sub2=33;
      ORIGIN_KEYS.forEach(k=>document.getElementById('share-'+k).textContent=shares[k]+'%');
      document.getElementById('weight-note').textContent=total?`Shares: ${shares.native}% native · ${shares.sub1}% Substrate 1 · ${shares.sub2}% Substrate 2`:'All weights are 0, so the next batch will use equal shares.';
    }
    function syncSetting(source,key){ const v=Math.max(0,Math.min(100,Number(source.value)||0)); document.getElementById('range-'+key).value=v; document.getElementById('value-'+key).value=v; updateShares(); }
    ORIGIN_KEYS.forEach(k=>{
      document.getElementById('range-'+k).addEventListener('input',e=>syncSetting(e.target,k));
      document.getElementById('value-'+k).addEventListener('input',e=>syncSetting(e.target,k));
      document.getElementById('value-'+k).addEventListener('blur',e=>syncSetting(e.target,k));
    });
    function quotaPlan(count,w){
      let total=Object.values(w).reduce((a,b)=>a+b,0); if(!total) w={native:1,sub1:1,sub2:1},total=3;
      const raw=ORIGIN_KEYS.map(k=>({key:k,value:count*w[k]/total}));
      const result=Object.fromEntries(raw.map(x=>[x.key,Math.floor(x.value)]));
      let left=count-Object.values(result).reduce((a,b)=>a+b,0);
      raw.sort((a,b)=>(b.value-Math.floor(b.value))-(a.value-Math.floor(a.value)));
      for(let i=0;i<left;i++)result[raw[i%raw.length].key]++;
      return result;
    }
    function candidatePool(origin,blocked){
      const o=ORIGINS[origin], chars=[...o.set], pool=[];
      function walk(word,mora){
        if(word.length>=o.min&&word.length<=o.max&&mora<=o.mora&&!blocked.has(word))pool.push(word);
        if(word.length===o.max)return;
        for(const c of chars){const next=mora+BY_ROMAN[c].mora;if(next<=o.mora)walk(word+c,next);}
      }
      walk('',0); return pool;
    }
    function pickWeightedOrigin(w){
      const active=ORIGIN_KEYS.filter(k=>w[k]>0); if(!active.length)return ORIGIN_KEYS[Math.floor(Math.random()*ORIGIN_KEYS.length)];
      const total=active.reduce((sum,k)=>sum+w[k],0); let pick=Math.random()*total;
      for(const key of active){pick-=w[key];if(pick<0)return key;}
      return active[active.length-1];
    }
    function generateNames(){
      const size=Math.max(1,Math.min(200,Math.floor(Number(document.getElementById('name-count').value)||20)));
      document.getElementById('name-count').value=size;
      const blocked=new Set(vocabulary.map(v=>v.word)), pools=Object.fromEntries(ORIGIN_KEYS.map(k=>[k,candidatePool(k,blocked)]));
      const w=weights(), sameOrigin=document.getElementById('same-origin-toggle').checked, used=new Set(blocked), batch=[];
      let attempts=0, limit=size*80;
      while(batch.length<size&&attempts<limit){
        attempts++;
        const sourceA=pickWeightedOrigin(w), sourceB=sameOrigin?sourceA:pickWeightedOrigin(w), poolA=pools[sourceA], poolB=pools[sourceB];
        if(poolA.length<1||poolB.length<1||(sourceA===sourceB&&poolA.length<2))continue;
        const rootA=poolA[Math.floor(Math.random()*poolA.length)], rootB=poolB[Math.floor(Math.random()*poolB.length)];
        if(rootA===rootB)continue;
        const word=rootA+rootB; if(used.has(word))continue;
        used.add(word);
        const ambiguous=eligibleOrigins(rootA).length>1||eligibleOrigins(rootB).length>1;
        const origin=sourceA===sourceB?sourceA:'unknown';
        batch.push({word,origin,kind:'name',ambiguous,parts:[rootA,rootB]});
      }
      generatedNames=batch; renderNames();
      document.getElementById('name-summary').textContent=`${batch.length} compound names · two distinct roots · ${sameOrigin?'same origin only':'mixed origins allowed'}`;
      if(batch.length<size)setNotice(`Generated ${batch.length} of ${size} names; increase the source weights or remove saved words to expand the available pool.`);
    }
    function generateBatch(){
      const size=Math.max(1,Math.min(500,Math.floor(Number(document.getElementById('batch-size').value)||20)));
      document.getElementById('batch-size').value=size;
      const plan=quotaPlan(size,weights()), blocked=new Set(vocabulary.map(v=>v.word)), seen=new Set(blocked), batch=[];
      let exhausted=0;
      for(const origin of ORIGIN_KEYS){
        const pool=candidatePool(origin,seen);
        const count=plan[origin];
        for(let i=0;i<count;i++){
          if(!pool.length){exhausted+=count-i;break;}
          const idx=Math.floor(Math.random()*pool.length), word=pool.splice(idx,1)[0];
          seen.add(word); batch.push({word,origin});
        }
      }
      for(let i=batch.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[batch[i],batch[j]]=[batch[j],batch[i]];}
      generated=batch; renderGenerated();
      const shares=Object.values(weights()).every(x=>x===0)?'using equal shares':`shares ${document.getElementById('share-native').textContent} / ${document.getElementById('share-sub1').textContent} / ${document.getElementById('share-sub2').textContent}`;
      document.getElementById('batch-summary').textContent=`${batch.length} roots · ${shares}${document.getElementById('unknown-toggle').checked?' · overlapping roots marked unknown':''}`;
      if(exhausted) setNotice(`${exhausted} root${exhausted===1?'':'s'} could not be generated because the available roots are already in your vocabulary.`);
    }
    document.getElementById('generate').addEventListener('click',generateBatch);
    document.getElementById('generate-names').addEventListener('click',generateNames);
    document.getElementById('unknown-toggle').addEventListener('change',()=>{renderGenerated();renderVocabulary();renderNames();});
    document.getElementById('reset-settings').addEventListener('click',()=>{
      for(const [key,value] of [['native',100],['sub1',20],['sub2',7]])syncSetting({value},key);
      document.getElementById('unknown-toggle').checked=true;
      document.getElementById('batch-size').value=20;
      document.getElementById('name-count').value=20;
      renderGenerated();renderVocabulary();renderNames();
      document.getElementById('batch-summary').textContent='Generation settings reset to defaults.';
    });
    document.getElementById('add-form').addEventListener('submit',e=>{
      e.preventDefault(); const input=document.getElementById('new-word'), word=input.value.trim().toLowerCase(), translation=document.getElementById('new-translation').value.trim(), error=document.getElementById('validation');
      const fits=eligibleOrigins(word), compound=validCompound(word);
      if(!word||![...word].every(c=>BY_ROMAN[c])){error.textContent='Use only Nerisian A romanization letters: i a n m l v s w g p x f e.';return;}
      if(!fits.length&&!compound){error.textContent='Enter a root that fits Nerisian A structure or a compound of 6–10 letters.';return;}
      if(vocabulary.some(v=>v.word===word)){error.textContent='That romanization is already in your vocabulary.';return;}
      vocabulary.unshift({word,translation,origin:compound?'unknown':'manual',kind:compound?'name':'root'}); saveVocabulary(); renderGenerated();renderNames(); input.value='';document.getElementById('new-translation').value='';error.textContent='';
    });
    const HUMAN_CHANGES={j:'i',z:'n',u:'v',y:'v',r:'v',b:'g',c:'g',d:'p',o:'p',q:'p',t:'x',h:'f',k:'f'};
    function humanRomanization(source){
      const normalized=source.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); let result='';
      for(const char of normalized){
        if(/[a-z]/.test(char)){
          const converted=HUMAN_CHANGES[char]||char;
          if(!BY_ROMAN[converted])return {error:`The letter “${char}” has no Nerisian A romanization rule yet.`};
          result+=converted;
        } else if(/\p{L}/u.test(char)) return {error:`The character “${char}” has no Nerisian A romanization rule yet.`};
      }
      return result?{word:result}:{error:'Enter a word containing letters.'};
    }
    const humanInput=document.getElementById('human-word');
    function updateHumanPreview(){
      const preview=document.querySelector('#loan-preview strong'), conversion=humanRomanization(humanInput.value.trim());
      preview.textContent=conversion.word||'—';
    }
    humanInput.addEventListener('input',updateHumanPreview);
    document.getElementById('loan-form').addEventListener('submit',e=>{
      e.preventDefault(); const source=humanInput.value.trim(), conversion=humanRomanization(source), error=document.getElementById('loan-error');
      if(conversion.error){error.textContent=conversion.error;return;}
      if(vocabulary.some(v=>v.word===conversion.word)){error.textContent='That romanization is already in your vocabulary.';return;}
      vocabulary.unshift({word:conversion.word,translation:source,origin:'human',kind:'human'});
      saveVocabulary();renderGenerated();renderNames();humanInput.value='';updateHumanPreview();error.textContent=`Added ${conversion.word} as a human loan word.`;
    });
    document.getElementById('export-vocab').addEventListener('click',()=>{
      const rows=[['Romanization','Origin','Translation','Touch description'],...vocabulary.map(v=>[v.word,v.origin==='human'?'Of human origin':(eligibleOrigins(v.word).map(k=>ORIGINS[k].label).join(' / ')||'Unknown'),v.translation,touchText(v.word)])];
      const csv=rows.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\n');
      const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='nerisian-a-vocabulary.csv';a.click();URL.revokeObjectURL(a.href);
    });
    document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
      document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',String(t===tab)));
      document.querySelectorAll('.content').forEach(c=>c.classList.toggle('active',c.id===tab.getAttribute('aria-controls')));
      const settings=document.getElementById('generation-settings');
      if(tab.id==='tab-names')document.getElementById('names-settings-mount').appendChild(settings);
      if(tab.id==='tab-generate')document.querySelector('#panel-generate .generator-layout').appendChild(settings);
    }));
    buildLetterTable(); updateShares(); updateCounts(); renderVocabulary(); renderNames(); generateBatch();
  </script>
</body>
</html>
