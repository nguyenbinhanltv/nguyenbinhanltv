---
title: "How to Secure Nginx with Let's Encrypt TLS on Ubuntu"
published: 2024-10-28
updated: 2026-12-10
description: "Production-ready walkthrough for issuing free Let's Encrypt TLS certificates with Certbot on Ubuntu Nginx, configuring UFW, and verifying automatic renewal."
image: "./cover.jpeg"
tags: ["Nginx", "SSL", "Ubuntu", "Security", "DevOps"]
category: "DevOps & Security"
draft: false
---

Let's Encrypt is a free, automated Certificate Authority (CA) that makes provisioning and renewing **TLS/SSL certificates** straightforward in production. Combined with **Certbot's Nginx plugin**, you can enable HTTPS, enforce HTTP-to-HTTPS redirects, and automate 90-day certificate rotation in minutes.

:::tip[Production Best Practice]
Always configure a dedicated Nginx server block per domain (`/etc/nginx/sites-available/example.com`) rather than editing the default file. This keeps multi-service hosts isolated and makes rollbacks trivial.
:::

## Prerequisites

Before starting, make sure your Ubuntu host has:

- A `sudo`-enabled non-root user and `ufw` firewall configured.
- A registered domain name (`example.com`) with DNS `A` records pointing both `example.com` and `www.example.com` to your server's public IPv4 address.
- Nginx installed with an active server block at `/etc/nginx/sites-available/example.com`.

## Step 1 — Install Certbot via Snap

The Certbot maintainers recommend the official **Snap** distribution so you always stay current with ACME protocol updates. First ensure `snapd` is up to date and remove any stale `apt` version:

```bash title="Install & link Certbot"
sudo snap install core && sudo snap refresh core
sudo apt remove -y certbot
sudo snap install --classic certbot
sudo ln -sf /snap/bin/certbot /usr/bin/certbot
```

## Step 2 — Verify Your Nginx Server Block

Certbot discovers the target virtual host by matching the `server_name` directive inside your Nginx configuration. Inspect your domain config:

```bash
sudo nano /etc/nginx/sites-available/example.com
```

Confirm your `server_name` lists every domain and subdomain you want covered by the certificate:

```nginx title="/etc/nginx/sites-available/example.com"
server {
    listen 80;
    listen [::]:80;
    server_name example.com www.example.com;

    root /var/www/example.com/html;
    index index.html;
}
```

Validate syntax and reload Nginx cleanly:

```bash
sudo nginx -t && sudo systemctl reload nginx
```

## Step 3 — Allow HTTPS Through UFW

Check your current firewall rules:

```bash
sudo ufw status
```

Switch from the HTTP-only profile to **`Nginx Full`** (ports 80 and 443) so ACME HTTP-01 challenges and HTTPS traffic both pass:

```bash title="Update UFW rules"
sudo ufw allow 'Nginx Full'
sudo ufw delete allow 'Nginx HTTP'
sudo ufw status
```

```text title="Expected UFW output"
Status: active

To                         Action      From
--                         ------      ----
OpenSSH                    ALLOW       Anywhere
Nginx Full                 ALLOW       Anywhere
OpenSSH (v6)               ALLOW       Anywhere (v6)
Nginx Full (v6)            ALLOW       Anywhere (v6)
```

## Step 4 — Issue the TLS Certificate

Run Certbot with the `--nginx` plugin to obtain the certificate and automatically wire up HTTPS redirects:

```bash
sudo certbot --nginx -d example.com -d www.example.com
```

After entering your operations email and accepting the terms of service, Certbot saves your certificate chain and private key under `/etc/letsencrypt/live/example.com/`:

- `fullchain.pem` — Server certificate + intermediate chain
- `privkey.pem` — Private key (keep root-only permissions `0600`)

:::warning[Check Behind CDN / Reverse Proxy]
If your domain sits behind Cloudflare proxy (orange cloud) or AWS CloudFront, make sure the upstream origin TLS mode is set to **Full (Strict)** once Certbot succeeds—otherwise you can trigger redirect loops.
:::

## Step 5 — Verify Automatic Renewal

Let's Encrypt certificates expire every **90 days**. The Snap package automatically installs a `systemd` timer that checks twice daily and renews certificates within 30 days of expiration.

Verify the timer is active:

```bash
sudo systemctl status snap.certbot.renew.timer
```

Run an end-to-end renewal simulation without modifying live certificates:

```bash
sudo certbot renew --dry-run
```

If the dry run exits with zero errors, your automated TLS lifecycle is production-ready.

## Production Hardening Checklist

- **Test TLS grade**: Run your domain against [Qualys SSL Labs](https://www.ssllabs.com/ssltest/) and confirm **TLS 1.2 / 1.3** only.
- **Enable HSTS**: Add `add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;` once HTTPS is verified across all subdomains.
- **Monitor expiry**: Pair Certbot with **Grafana / Blackbox Exporter** (or CloudWatch Synthetics) to alert if any certificate drops below 14 days remaining.
