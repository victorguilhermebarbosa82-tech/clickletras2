@echo off
cd /d "c:\Users\pcttr\.antigravity-ide\click-letras"

echo.
echo === Status atual ===
git status

echo.
echo === Adicionando script.js ===
git add script.js

echo.
echo === Status apos add ===
git status

echo.
echo === Fazendo commit ===
git commit -m "fix: corrigir validacao de vogais no jogo Meu Nome - adicionar vogais minusculas ao VOWEL_MAP, criar getBaseVowel() com normalizacao Unicode NFD, garantir deduplicacao e validacao independente de ordem"

echo.
echo === Fazendo push ===
git push origin main

echo.
echo === CONCLUIDO! ===
echo As alteracoes foram enviadas para o GitHub.
echo Se o site usa GitHub Pages, ele sera atualizado automaticamente em alguns minutos.
pause
