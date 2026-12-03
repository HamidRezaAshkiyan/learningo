#Requires -Version 7.0
$ErrorActionPreference = 'Stop'

Set-Location -Path $PSScriptRoot

if (-not (Test-Path -Path 'node_modules')) {
    Write-Host 'Installing dependencies...' -ForegroundColor Cyan
    npm install
}

Write-Host 'Starting Learningo API (http://localhost:3001) and Web App (http://localhost:5173)...' -ForegroundColor Green
npm run dev
