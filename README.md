# Patroai Landing (PT/EN) — Railway

## Rodar local
```bash
npm install
npm start
# http://localhost:3000
```

## Deploy no Railway via GitHub
1. Suba este repositório no GitHub
2. Railway → New Project → Deploy from GitHub Repo
3. Ele executa `npm start` automaticamente

## Rotas
- `/` redireciona automaticamente para `/pt/` ou `/en/` (Accept-Language), respeitando cookie `lang=pt|en`
- `/health` healthcheck

## Conectar domínio depois (Hostinger)
No Railway: Settings → Domains → add `patroai.com` e `www.patroai.com`  
No Hostinger DNS:
- A (@) → alvo/IP que o Railway indicar na tela de domínio
- CNAME (www) → `patroai.com`
