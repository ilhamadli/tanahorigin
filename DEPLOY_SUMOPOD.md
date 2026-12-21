# Deploying Tanah Origin Indonesia to Sumopod VPS

## 1. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your real domain, contact info, SMTP credentials, and optional Cloudflare Turnstile / GA4 keys:

```bash
cp .env.example .env
nano .env
```

## 2. Replace the Placeholder Company Profile PDF
When your final Company Profile Deck PDF is ready, replace:
```
public/docs/Tanah-Origin-Company-Profile-v1.pdf
```

## 3. Deploy with Docker Compose (Recommended on Sumopod VPS)
```bash
docker compose up -d --build
```
The production Next.js standalone server listens on port `3000`.

## 4. Connect Domain & HTTPS (SSL)
Point your domain's `A` record to your Sumopod VPS IP, then reverse-proxy port `3000` with **Caddy** (automatic HTTPS) or **Nginx + Certbot** (or deploy directly via Sumopod's Dokploy/Coolify dashboard using the included `Dockerfile`).

Example Caddyfile:
```caddy
tanahorigin.com, www.tanahorigin.com {
    reverse_proxy localhost:3000
}
```
