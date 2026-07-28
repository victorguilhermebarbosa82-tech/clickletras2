@echo off
cd /d "c:\Users\pcttr\.antigravity-ide\click-letras"
git status > check_status.txt 2>&1
git log -n 2 >> check_status.txt 2>&1
git remote -v >> check_status.txt 2>&1
