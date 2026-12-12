# TeleStack Technologies — Startup Web Platform (`telestacktech.com`)

Official Next.js 15 App Router website for **TeleStack Technologies** (`UDYAM-TN-16-0026610`), showcasing:

- **Full-Stack Engineering Capabilities**: Android & Android TV, iOS, Web Apps & SaaS, Desktop/Enterprise Software, Embedded Systems & IoT, and VoIP / SIP Telecom.
- **Interactive White-Label Softphone Simulator**: Live brand name, domain lock, palette switching, and mobile screen preview (`QR Login`, `BLF Roster`, `Dialer`, `Active Call`).
- **Project Scope Estimator**: Interactive platform & engagement picker sending structured architecture briefs directly to `aravinth@telestacktech.com`.
- **Client-Side SIP QR Provisioning Tool (`/qr-tool`)**: Zero-server QR generator producing PNG & JSON payloads compatible with TeleStack white-label softphones.

---

## Local Development (Requires Node.js 18.18+ or 20+)

```bash
cd telestack-web
npm install
npm run dev
```

Open `http://localhost:3000` (and `http://localhost:3000/qr-tool`).

Production build check:

```bash
npm run build
npm run start
```

---

## Deploy to Vercel (Recommended — Works Even Without Local Node.js)

1. Push the `telestack-web` folder (or parent repo) to a GitHub repository.
2. Open [vercel.com/new](https://vercel.com/new) and import your repository.
3. In **Configure Project**:
   - Set **Framework Preset** to `Next.js`.
   - If you pushed the full parent repo, set **Root Directory** to `telestack-web`.
4. Click **Deploy** — Vercel builds and hosts the Next.js site automatically on edge CDN.
5. Under **Project Settings → Domains**, add `telestacktech.com` and `www.telestacktech.com`, then add the exact `A` (`76.76.21.21`) and `CNAME` (`cname.vercel-dns.com`) DNS records in GoDaddy / your domain registrar.

## Custom Email (`aravinth@telestacktech.com` via Zoho Mail Free)

After connecting your domain to Vercel DNS, add Zoho Mail `MX`, `TXT` (SPF), and `TXT` (DKIM) records in your active DNS panel to receive and send business mail from `aravinth@telestacktech.com`.
