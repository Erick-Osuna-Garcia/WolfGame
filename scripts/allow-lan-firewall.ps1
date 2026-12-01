# Permite TCP 3000 para que los teléfonos de la WiFi de casa alcancen la web.
# El puerto 3001 (API) no se abre: Vite reenvía /api y /socket.io.
# Ejecutar una sola vez, en PowerShell como administrador:
#   powershell -ExecutionPolicy Bypass -File .\scripts\allow-lan-firewall.ps1

$ErrorActionPreference = "Stop"
$ruleName = "Werewolf Online LAN (TCP 3000)"

$identity = [Security.Principal.WindowsIdentity]::GetCurrent()
$principal = New-Object Security.Principal.WindowsPrincipal($identity)
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
  Write-Error "Ejecuta este script en PowerShell como administrador."
}

$existing = Get-NetFirewallRule -DisplayName $ruleName -ErrorAction SilentlyContinue
if ($existing) {
  Write-Host "La regla '$ruleName' ya existe. No se cambia nada."
  exit 0
}

New-NetFirewallRule `
  -DisplayName $ruleName `
  -Direction Inbound `
  -Protocol TCP `
  -LocalPort 3000 `
  -Action Allow `
  -Profile Private |
  Out-Null

Write-Host "Listo. Los teléfonos de la red privada pueden usar el puerto 3000."
