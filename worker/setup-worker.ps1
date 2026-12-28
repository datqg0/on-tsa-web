# Script tương tác deploy Cloudflare Worker AI Proxy cho ÔnTSA.vn (an toàn, KHÔNG lưu API key vào file hay Git!)
# Chạy từ thư mục gốc repo:  powershell -ExecutionPolicy Bypass -File worker\setup-worker.ps1

$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
  Write-Host "=== 1/4: Dang nhap Cloudflare (se mo trinh duyet) ===" -ForegroundColor Cyan
  npx --yes wrangler login

  Write-Host "`n=== 2/4: Nhap GEMINI_API_KEY (lay tai https://aistudio.google.com/app/apikey) ===" -ForegroundColor Cyan
  npx --yes wrangler secret put GEMINI_API_KEY

  $addGroq = Read-Host "`nBan co muon them GROQ_API_KEY khong? (y/N)"
  if ($addGroq -match '^[yY]') {
    Write-Host "Lay tai https://console.groq.com/keys" -ForegroundColor Yellow
    npx --yes wrangler secret put GROQ_API_KEY
  }

  $addKiro = Read-Host "`nBan co muon them KIRO_BASE_URL va KIRO_API_KEY khong? (y/N)"
  if ($addKiro -match '^[yY]') {
    npx --yes wrangler secret put KIRO_BASE_URL
    npx --yes wrangler secret put KIRO_API_KEY
  }

  Write-Host "`n=== 3/4: Deploy Cloudflare Worker ===" -ForegroundColor Cyan
  npx --yes wrangler deploy

  Write-Host "`n=== 4/4: Xong! ===" -ForegroundColor Green
  Write-Host "Hay copy URL https://on-tsa-ai-proxy.<ten>.workers.dev o tren va dan vao:" -ForegroundColor Green
  Write-Host "  1) #/cai-dat tren web https://datqg0.github.io/on-tsa-web/, HOAC"
  Write-Host "  2) Gui URL do lai de gan mac dinh vao js/config.js -> defaultProxyUrl!"
} finally {
  Pop-Location
}
