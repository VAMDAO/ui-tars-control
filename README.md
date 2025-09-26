# @vam/ui-tars-control (⚔️♾️ SR-113)

Canonical control layer for Agent TARS (UI-TARS v2.0).
Node.js ≥ 22, TypeScript core.

## Quickstart
```bash
export ORBIS_USER=ubuntu
export FAH_KEY=$HOME/.ssh/id_ed25519
export ORBIS_TOKEN=REDACTED
export ORBIS_HOST=your-ubuntu-host

npm i
npm run build
npx ui-tars remote $ORBIS_HOST
npx ui-tars browser

# You should be here:
pwd   # expect: /home/orbis/projects/ui-tars-control

# Finish the remaining files
cat > README.md <<'MD'
# @vam/ui-tars-control (⚔️♾️ SR-113)
Canonical control layer for Agent TARS (UI-TARS v2.0). Node.js ≥ 22, TypeScript core.

## Quickstart
```bash
export ORBIS_USER=ubuntu
export FAH_KEY=$HOME/.ssh/id_ed25519
export ORBIS_TOKEN=REDACTED
export ORBIS_HOST=your-ubuntu-host

npm i
npm run build
node dist/cli.js remote $ORBIS_HOST
node dist/cli.js browser

