@echo off
chcp 65001 >nul
title ZONA MORTA 3D — Servidor Multiplayer
echo ========================================================
echo   ZONA MORTA 3D — SERVIDOR MULTIPLAYER (CO-OP ^& PVP)
echo ========================================================
echo.
where node >nul 2>nul
if %errorlevel% neq 0 (
  echo [ERRO] Node.js nao encontrado! Instale em https://nodejs.org
  pause
  exit /b 1
)
node "%~dp0server.js"
pause
