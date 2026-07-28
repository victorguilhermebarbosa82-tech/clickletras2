@echo off
cd /d "c:\Users\pcttr\.antigravity-ide\click-letras"
echo === Adicionando arquivos ===
git add index.html script.js style.css
echo === Status ===
git status
echo === Fazendo commit ===
git commit -m "Initial commit - Click Letras project"
echo === Renomeando branch ===
git branch -M main
echo === Fazendo push ===
git push -u origin main
echo.
echo === CONCLUIDO! ===
pause
