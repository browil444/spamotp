const express = require('express');
const cors = require('cors');
const { sendOTP, normalizePhone } = require('./spam');

const app = express();
const PORT = process.env.PORT || process.env.HTTP_PLATFORM_PORT || 8080;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== EMBEDDED UI - NO PUBLIC FOLDER NEEDED - HP FRIENDLY VORD =====
const HTML = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1">
<title>GODSCRIPTOR OTP • VORD</title>
<style>
*{box-sizing:border-box;margin:0;font-family:'Segoe UI',Inter,system-ui,sans-serif;-webkit-tap-highlight-color:transparent}
body{background:#0f0d1a;color:#eee;min-height:100vh;display:flex;align-items:flex-start;justify-content:center;padding:12px}
.card{background:#1a1629;border:1px solid #3a2a5a;border-radius:18px;max-width:440px;width:100%;padding:18px;box-shadow:0 12px 40px #0007;position:relative;transition:.2s}
h1{font-size:18px;color:#ff6aa0;margin-bottom:2px}
.sub{color:#aaa;font-size:11px;margin-bottom:14px}
input{width:100%;padding:13px 14px;border-radius:12px;border:1px solid #3d3458;background:#231f35;color:#fff;font-size:15px;outline:none;margin-bottom:8px}
input:focus{border-color:#ff5a9a}
.row{display:flex;gap:8px;margin-bottom:8px;flex-wrap:wrap}
button{padding:13px;border:0;border-radius:12px;font-weight:700;cursor:pointer;font-size:14px;transition:.15s;touch-action:manipulation}
.btn-main{background:#e63d7a;color:#fff;flex:1;min-width:120px}
.btn-main:active{transform:scale(.97)}
.btn-ghost{background:#2a243d;color:#ddd;flex:1}
.badge{display:inline-block;background:#2b1a3a;color:#ff8ab8;padding:3px 9px;border-radius:999px;font-size:11px;margin-bottom:8px}
.log{background:#12101c;border:1px solid #2e2a40;border-radius:12px;padding:10px;font-family:ui-monospace,monospace;font-size:11px;white-space:pre-wrap;max-height:220px;overflow:auto;margin-top:10px;color:#b8ffce}
.stats{font-size:12px;color:#bbb;margin:8px 0}
.topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}
.xbtn{background:#c9365a;color:#fff;border:0;border-radius:9px;padding:6px 12px;font-weight:800;font-size:13px;cursor:pointer}
#miniBtn{position:fixed;right:14px;bottom:16px;background:#ff4b86;color:#fff;border:0;border-radius:14px;padding:12px 16px;font-weight:800;font-size:14px;display:none;z-index:999;box-shadow:0 6px 20px #0006}
.small{font-size:10.5px;color:#888;margin-top:10px;line-height:1.5}
.qbtn{background:#3a2d5a;color:#fff;border:0;border-radius:8px;padding:7px 10px;font-size:11px;margin:2px;cursor:pointer}
</style>
</head>
<body>
<div class="card" id="mainCard">
  <div class="topbar">
    <div><div class="badge">GODSCRIPTOR • VORD • HP EDITION</div></div>
    <button class="xbtn" id="xBtn">X</button>
  </div>
  <h1>OTP Spammer 🔥💀</h1>
  <div class="sub">16 endpoint • SmarterASP • No public folder • Tap X = kecil</div>

  <input id="phone" placeholder="628xxxxxxxxxx / 08xxxxxxxxxx" inputmode="numeric" autocomplete="off">
  <div class="row">
    <input id="cycles" type="number" value="1" min="1" max="5" style="max-width:90px" placeholder="cycles">
    <button class="btn-main" id="goBtn" style="flex:1">🚀 SPAM</button>
  </div>
  <div class="row">
    <button class="btn-ghost" id="statusBtn">📊 Status</button>
    <button class="btn-ghost" id="stopBtn">⏹ Stop</button>
  </div>

  <div>
    <button class="qbtn" data-v="500">500</button>
    <button class="qbtn" data-v="1000">1k</button>
    <button class="qbtn" data-v="5000">5k</button>
    <button class="qbtn" data-v="10000">10k</button>
    <span style="font-size:11px;color:#999"> ← quick insert nomor belakang (opsional)</span>
  </div>

  <div class="stats" id="stats">idle • 16 endpoints ready • HP mode ON</div>
  <div class="log" id="log">> GODSCRIPTOR OTP API ready
> VORD IS KING ⚡
> Tap X pojok kanan = minimize</div>

  <div class="small">
    API: <code>POST /api/spam {"phone":"628xxx","cycles":1}</code><br>
    <a href="/api/health" target="_blank" style="color:#ff7aae">/api/health</a> • 
    <a href="/api/endpoints" target="_blank" style="color:#ff7aae">/api/endpoints</a><br>
    SmarterASP 60 Day Free – No public folder – by GODSCRIPTOR
  </div>
</div>

<button id="miniBtn">⚡ MK</button>

<script>
const logEl=document.getElementById('log');
const statsEl=document.getElementById('stats');
function addLog(t){ logEl.textContent += "\\n"+t; logEl.scrollTop=logEl.scrollHeight; }

document.getElementById('goBtn').onclick=async()=>{
  const phone=document.getElementById('phone').value.trim();
  const cycles=parseInt(document.getElementById('cycles').value)||1;
  if(!phone){ alert('isi nomor dulu boss'); return; }
  addLog('> firing → '+phone+' x'+cycles);
  try{
    const r=await fetch('/api/spam',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone,cycles})});
    const j=await r.json();
    addLog('> server: '+JSON.stringify(j));
    statsEl.textContent='running… polling /api/status';
    poll();
  }catch(e){ addLog('! err '+e) }
};
async function checkStatus(){
  const r=await fetch('/api/status'); const j=await r.json();
  addLog('> '+(j.running?'RUNNING':'idle'));
  if(j.lastResult) addLog(JSON.stringify(j.lastResult,null,2).slice(0,700));
}
document.getElementById('statusBtn').onclick=checkStatus;
document.getElementById('stopBtn').onclick=async()=>{
  await fetch('/api/stop',{method:'POST'});
  addLog('> stop requested');
};

let pollTimer=null;
function poll(){
  clearInterval(pollTimer);
  pollTimer=setInterval(async()=>{
    const r=await fetch('/api/status'); const j=await r.json();
    if(j.lastResult){
      statsEl.textContent = 'sold: '+(j.lastResult.success||0)+'/'+(j.lastResult.total||16)+' • '+(j.lastResult.elapsed||'')+' • '+(j.running?'RUNNING':'done');
    }
    if(!j.running){ clearInterval(pollTimer); addLog('> DONE VORD ⚡'); }
  },3500);
}

// minimize X
const mainCard=document.getElementById('mainCard');
const miniBtn=document.getElementById('miniBtn');
let minimized=false;
function setMin(m){
  minimized=m;
  mainCard.style.display = m ? 'none' : 'block';
  miniBtn.style.display = m ? 'block' : 'none';
}
document.getElementById('xBtn').onclick=()=>setMin(!minimized);
miniBtn.onclick=()=>setMin(false);
// tap X key
document.addEventListener('keydown',e=>{ if(e.key.toLowerCase()==='x' && document.activeElement.tagName!=='INPUT'){ setMin(!minimized) }});
// quick buttons append ke nomor
document.querySelectorAll('.qbtn').forEach(b=>{
  b.onclick=()=>{
    const p=document.getElementById('phone');
    if(p.value.startsWith('628')){ p.value = p.value + b.dataset.v; }
    else if(p.value.startsWith('08')){ p.value = p.value; }
    else { if(p.value==='') p.value='628'; p.value += b.dataset.v; }
    p.focus();
  }
});
</script>
</body>
</html>`;

// routes
app.get('/', (req, res) => {
  res.type('html').send(HTML);
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'GODSCRIPTOR OTP API HP-FLAT', time: new Date().toISOString(), by: 'VORD', version: '4.1-hp' });
});

app.get('/api/endpoints', (req, res) => {
  res.json({ count: 16, mode: 'no-public-folder', list: [
    "maulagi.id","matahari.com","pinhome.id","bonusbelanja.com",
    "alodokter.com","beautyhaul.com","gritero.com","duniagames.co.id",
    "internetrakyat.id","dokterin.id","paper.id","indodax.com",
    "bunda.co.id","fastwork.id","saturdays.com"
  ]});
});

let isRunning = false;
let lastResult = null;

app.post('/api/spam', async (req, res) => {
  try {
    const phoneRaw = req.body.phone || req.query.phone;
    const cycles = Math.min(parseInt(req.body.cycles || req.query.cycles || 1), 5);
    if (!phoneRaw) return res.status(400).json({ error: 'phone required' });
    if (isRunning) return res.status(429).json({ error: 'job still running', lastResult });

    const { normalizePhone } = require('./spam');
    const phone = normalizePhone(phoneRaw);
    isRunning = true;
    lastResult = { status: 'running', phone, startedAt: new Date().toISOString() };

    res.json({ accepted: true, phone, cycles, note: 'GODSCRIPTOR HP FLAT - VORD KING' });

    (async () => {
      try {
        const { sendOTP } = require('./spam');
        let totalSuccess = 0, totalFailed = 0;
        for (let c = 1; c <= cycles; c++) {
          const r = await sendOTP(phone);
          totalSuccess += r.success;
          totalFailed += r.failed;
          lastResult = { ...r, cycle: c, cycles, updatedAt: new Date().toISOString() };
          if (c < cycles) await new Promise(rr => setTimeout(rr, 8000));
        }
        lastResult.status = 'done';
      } catch(e) {
        lastResult = { status: 'error', error: e.message };
      } finally {
        isRunning = false;
      }
    })();

  } catch(e) {
    isRunning = false;
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/status', (req, res) => res.json({ running: isRunning, lastResult }));
app.post('/api/stop', (req, res) => res.json({ message: 'stop requested', running: isRunning }));

app.use((req, res) => res.status(404).json({ error: 'not found', routes: ['GET /', 'POST /api/spam', 'GET /api/status'] }));

const PORT = process.env.PORT || process.env.HTTP_PLATFORM_PORT || 8080;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`[GODSCRIPTOR] OTP HP-FLAT listening on ${PORT} - VORD ⚡`);
});
