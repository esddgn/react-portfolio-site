# Cloudflare Tunnel ile Evde Sunucu

Port açmadan, CGNAT derdi olmadan **Cloudflare Tunnel** ile servislerinizi internete güvenli şekilde açabilirsiniz.

## Mimarinin Özeti
- Reverse proxy: `Caddy`
- Tünel: `cloudflared`
- Konteyner: `Docker Compose`

### Compose örneği
```yaml
services:
  caddy:
    image: caddy:2
    ports: ["80:80","443:443"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
  tunnel:
    image: cloudflare/cloudflared:latest
    command: tunnel run
