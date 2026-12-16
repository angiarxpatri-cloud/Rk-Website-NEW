# Cloudflare Tunnel

See `windows-server-deployment.md` for the staged deployment and DNS rollback procedures and `cloudflare-security.md` for access and caching safeguards. Verify existing hostname and tunnel ownership first; do not expose MongoDB/RDP/VNC, do not change existing hostname bindings without approval, and preserve MX/SPF/DKIM/DMARC. Use approved HTTPS hostname, noindex staging, private cache bypass, and approved admin access. `/api/ready` must pass locally before external exposure. No Cloudflare changes were performed.
