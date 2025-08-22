#!/bin/bash

echo "========================================"
echo "        TeamTasks - Gestionnaire"
echo "========================================"
echo ""
echo "Demarrage du serveur local..."
echo ""
echo "Votre application sera accessible sur :"
echo "http://localhost:8000"
echo ""
echo "Appuyez sur Ctrl+C pour arreter le serveur"
echo ""
echo "========================================"
echo ""

# Essayer Python 3 d'abord
if command -v python3 &> /dev/null; then
    echo "Utilisation de Python 3..."
    python3 -m http.server 8000
elif command -v python &> /dev/null; then
    echo "Utilisation de Python..."
    python -m http.server 8000
elif command -v node &> /dev/null; then
    echo "Utilisation de Node.js..."
    npx http-server -p 8000
else
    echo "Aucun serveur trouve."
    echo "Veuillez installer Python ou Node.js."
    read -p "Appuyez sur Entree pour continuer..."
fi
