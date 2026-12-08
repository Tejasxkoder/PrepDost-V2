#!/usr/bin/env bash
# One-time setup for a fresh Ubuntu 22.04 / 24.04 server. Run as root:
#   DEPLOY_PUBKEY="ssh-ed25519 AAAA... github-actions-deploy" bash vps-setup.sh
set -euo pipefail
: "${DEPLOY_PUBKEY:?set DEPLOY_PUBKEY to the PUBLIC key that matches the VPS_SSH_KEY secret}"

curl -fsSL https://get.docker.com | sh

id deploy >/dev/null 2>&1 || adduser --disabled-password --gecos "" deploy
usermod -aG docker deploy
install -d -m 700 -o deploy -g deploy /home/deploy/.ssh
printf '%s\n' "$DEPLOY_PUBKEY" > /home/deploy/.ssh/authorized_keys
chown deploy:deploy /home/deploy/.ssh/authorized_keys && chmod 600 /home/deploy/.ssh/authorized_keys
install -d -o deploy -g deploy /opt/prepdost

# only SSH + web ports are reachable (Mongo / API / Next.js are never published)
ufw allow OpenSSH
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 443/udp
ufw --force enable

echo "Done. Next: copy .env to /opt/prepdost/.env, then push to main."
