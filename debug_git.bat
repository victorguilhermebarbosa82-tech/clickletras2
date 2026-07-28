@echo off
cd /d "c:\Users\pcttr\.antigravity-ide\click-letras"
echo === REMOTES === > debug.txt
git remote -v >> debug.txt 2>&1
echo === BRANCHES === >> debug.txt
git branch -vv >> debug.txt 2>&1
echo === LOG === >> debug.txt
git log -n 3 --oneline >> debug.txt 2>&1
