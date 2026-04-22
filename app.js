const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

const htmlPage = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hola Mundo — DevOps CI/CD</title>
  <link href="https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;700&display=swap" rel="stylesheet">
  <style>
    *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --bg: #05080f; --card: #0d1220; --border: #1a2235;
      --text: #e8edf5; --muted: #4a5568;
      --green: #00e5a0; --blue: #3b82f6; --orange: #f97316;
    }
    body {
      font-family: 'Epilogue', sans-serif;
      background: var(--bg); color: var(--text);
      min-height: 100vh; display: flex;
      align-items: center; justify-content: center;
      overflow: hidden; position: relative;
    }
    body::before {
      content: ''; position: fixed; inset: 0;
      background-image: radial-gradient(circle, #1a2235 1px, transparent 1px);
      background-size: 32px 32px; opacity: 0.5; z-index: 0;
    }
    .orb { position: fixed; border-radius: 50%; filter: blur(80px); opacity: 0.15; z-index: 0; animation: float 8s ease-in-out infinite; }
    .orb-1 { width: 400px; height: 400px; background: var(--green); top: -100px; left: -100px; }
    .orb-2 { width: 300px; height: 300px; background: var(--blue); bottom: -80px; right: -80px; animation-delay: -3s; }
    .orb-3 { width: 200px; height: 200px; background: var(--orange); top: 50%; right: 15%; animation-delay: -5s; }
    @keyframes float { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-30px) scale(1.05)} }
    .card {
      position: relative; z-index: 1; background: var(--card);
      border: 1px solid var(--border); border-radius: 24px;
      padding: 56px 64px; max-width: 640px; width: 90%; text-align: center;
      box-shadow: 0 0 0 1px rgba(255,255,255,0.03), 0 40px 80px rgba(0,0,0,0.6);
      animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) both;
    }
    @keyframes slideUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
    .badge {
      display: inline-flex; align-items: center; gap: 8px;
      background: rgba(0,229,160,0.1); border: 1px solid rgba(0,229,160,0.25);
      border-radius: 100px; padding: 6px 16px; font-size: 12px;
      font-family: monospace; color: var(--green); letter-spacing: 1px;
      margin-bottom: 32px; animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.1s both;
    }
    .dot { width:7px; height:7px; background:var(--green); border-radius:50%; animation: pulse 2s ease-in-out infinite; }
    @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.8)} }
    h1 {
      font-size: clamp(48px, 8vw, 80px); font-weight: 700; line-height: 1;
      margin-bottom: 16px; animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.2s both;
    }
    h1 .line1 { display: block; color: var(--text); }
    h1 .line2 {
      display: block;
      background: linear-gradient(90deg, var(--green), var(--blue));
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .subtitle { color: var(--muted); font-size: 15px; font-weight: 300; margin-bottom: 36px; animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
    .tags { display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 36px; animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.4s both; }
    .tag { background: rgba(255,255,255,0.04); border: 1px solid var(--border); border-radius: 8px; padding: 7px 14px; font-family: monospace; font-size: 12px; color: #8899aa; transition: all 0.2s; }
    .tag:hover { background: rgba(255,255,255,0.08); color: var(--text); transform: translateY(-2px); }
    .tag.g { border-color: rgba(0,229,160,0.3); color: var(--green); }
    .tag.b { border-color: rgba(59,130,246,0.3); color: var(--blue); }
    .tag.o { border-color: rgba(249,115,22,0.3); color: var(--orange); }
    .divider { border: none; border-top: 1px solid var(--border); margin: 0 0 28px; animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.45s both; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) 0.5s both; }
    .info-item { background: rgba(255,255,255,0.02); border: 1px solid var(--border); border-radius: 10px; padding: 14px 16px; text-align: left; }
    .info-label { font-family: monospace; font-size: 10px; color: var(--muted); letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 4px; }
    .info-value { font-size: 13px; color: var(--text); font-weight: 500; }
    .info-value.green { color: var(--green); }
  </style>
</head>
<body>
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="orb orb-3"></div>
  <div class="card">
    <div class="badge"><span class="dot"></span>DEPLOYED · PRODUCTION</div>
    <h1><span class="line1">Hola</span><span class="line2">Mundo!</span></h1>
    <p class="subtitle">Práctica Final DevOps — CI/CD con GitHub Actions</p>
    <div class="tags">
      <span class="tag g">Node.js</span>
      <span class="tag b">Docker</span>
      <span class="tag o">GitHub Actions</span>
      <span class="tag g">Render</span>
      <span class="tag b">Express</span>
      <span class="tag o">Jest</span>
    </div>
    <hr class="divider">
    <div class="info-grid">
      <div class="info-item"><div class="info-label">Estado</div><div class="info-value green">✓ Funcionando</div></div>
      <div class="info-item"><div class="info-label">Entorno</div><div class="info-value" id="env">production</div></div>
      <div class="info-item"><div class="info-label">Servidor</div><div class="info-value">Express 4.x</div></div>
      <div class="info-item"><div class="info-label">Hora</div><div class="info-value" id="time">--</div></div>
    </div>
  </div>
  <script>
    document.getElementById('env').textContent = window.location.hostname === 'localhost' ? 'development' : 'production';
    const pad = n => String(n).padStart(2,'0');
    function tick() {
      const d = new Date();
      document.getElementById('time').textContent = pad(d.getHours())+':'+pad(d.getMinutes())+':'+pad(d.getSeconds());
    }
    tick(); setInterval(tick, 1000);
  </script>
</body>
</html>`;

app.get('/', (req, res) => {
  res.send(htmlPage);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
  });
}

module.exports = app;