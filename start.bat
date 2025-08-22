@echo off
echo ========================================
echo        TeamTasks - Gestionnaire
echo ========================================
echo.
echo Demarrage du serveur local...
echo.
echo Votre application sera accessible sur :
echo http://localhost:8000
echo.
echo Appuyez sur Ctrl+C pour arreter le serveur
echo.
echo ========================================
echo.

REM Essayer Python 3 d'abord
python -m http.server 8000 2>nul
if %errorlevel% neq 0 (
    echo Python 3 non trouve, essai avec Python 2...
    python -m SimpleHTTPServer 8000 2>nul
    if %errorlevel% neq 0 (
        echo Python non trouve, essai avec Node.js...
        npx http-server -p 8000 2>nul
        if %errorlevel% neq 0 (
            echo Aucun serveur trouve.
            echo Veuillez installer Python ou Node.js.
            pause
        )
    )
)
