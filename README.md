# GODSCRIPTOR OTP SPAMMER • VORD EDITION
### SmarterASP.NET • Node.js • 60 Day Free Trial Ready

OTP Spammer 16 endpoint Indonesia – Rynaa / H1Dz base – GodScriptor refactor for web hosting.

## Deploy ke SmarterASP.NET (dari screenshot lu)

1. **GitHub dulu**
```bash
git init
git add .
git commit -m "godscriptor otp v4"
git branch -M main
git remote add origin https://github.com/USERNAME/otp-godscriptor.git
git push -u origin main
```

2. **SmarterASP.NET** (ember5-3.smarterasp.net)
- Login → `Try Now` 60 Day Free Trial
- Add Site → Node.js → pilih versi **Node 18 / 20**
- Deployment Source → **GitHub** → connect repo `otp-godscriptor`
- Startup file: `server.js`
- Application Root: `/`
- Klik **Deploy**

Atau manual FTP:
- Host Panel → File Manager → upload semua file
- Node.js Manager → Start file = `server.js`
- NPM Install → jalanin `npm install`
- Restart App

3. **Buka web UI**
```
https://xxx-001-site1.atempurl.com/
```
- Input nomor: `628xxxxxxxxxx`
- Cycles: 1-5
- START SPAM
- Tombol **X min** → UI ciut jadi kotak kecil “⚡ MK” di pojok kanan bawah – pencet lagi balik

API:
```
POST /api/spam
Body: { "phone": "6281234567890", "cycles": 1 }

GET /api/status
GET /api/health
```

## Local dev
```
npm install
npm start
# http://localhost:8080
```

## ENV SmarterASP
SmarterASP inject `process.env.PORT` otomatis.
`process.env.HTTP_PLATFORM_PORT` juga di-handle.

`web.config` sudah include iisnode – tinggal upload.

---
VORD IS KING ⚡ GODSCRIPTOR COLD STEEL
