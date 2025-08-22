# TeamTasks - Gestion de Tâches d'Équipe

Une application web moderne et intuitive pour la gestion de tâches en équipe, développée avec HTML, CSS et JavaScript vanilla.

## 🚀 Fonctionnalités

### ✨ Gestion des Tâches
- **Ajout de tâches** : Créez facilement de nouvelles tâches avec titre, description, priorité, date limite et assignation
- **Modification** : Éditez les tâches existantes en un clic
- **Suppression** : Supprimez les tâches avec confirmation
- **Statuts** : Gérez le cycle de vie des tâches (À faire → En cours → Terminé)

### 🔍 Filtrage et Recherche
- **Filtre par statut** : Affichez les tâches selon leur état
- **Filtre par priorité** : Triez par niveau d'urgence (Basse, Moyenne, Haute)
- **Filtre par assigné** : Trouvez rapidement les tâches d'un membre spécifique
- **Filtre par date** : Visualisez les tâches d'aujourd'hui, de la semaine ou en retard

### 📊 Tableau de Bord
- **Statistiques en temps réel** : Nombre total de tâches, en attente, en cours et terminées
- **Interface intuitive** : Design moderne avec animations fluides
- **Responsive** : Compatible avec tous les appareils (desktop, tablette, mobile)

### 💾 Persistance des Données
- **Stockage local** : Vos tâches sont sauvegardées dans le navigateur
- **Données d'exemple** : L'application se lance avec des tâches de démonstration
- **Synchronisation** : Les modifications sont appliquées instantanément

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique et accessible
- **CSS3** : Styles modernes avec variables CSS, Flexbox et Grid
- **JavaScript ES6+** : Programmation orientée objet et gestion d'état
- **Font Awesome** : Icônes vectorielles
- **LocalStorage** : Persistance des données côté client

## 📱 Compatibilité

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Mobile responsive

## 🚀 Installation et Utilisation

### Option 1 : Utilisation Directe
1. Téléchargez tous les fichiers du projet
2. Ouvrez `index.html` dans votre navigateur
3. L'application se lance automatiquement avec des données d'exemple

### Option 2 : Serveur Local (Recommandé)
1. Ouvrez un terminal dans le dossier du projet
2. Lancez un serveur HTTP local :

```bash
# Avec Python 3
python -m http.server 8000

# Avec Python 2
python -m SimpleHTTPServer 8000

# Avec Node.js
npx http-server

# Avec PHP
php -S localhost:8000
```

3. Ouvrez votre navigateur et allez sur `http://localhost:8000`

## 📖 Guide d'Utilisation

### Créer une Nouvelle Tâche
1. Remplissez le formulaire en haut de la page
2. Ajoutez un titre (obligatoire)
3. Complétez la description, priorité, date limite et assignation
4. Cliquez sur "Ajouter la tâche"

### Modifier une Tâche
1. Cliquez sur l'icône d'édition (crayon) de la tâche
2. Le formulaire se remplit automatiquement avec les données existantes
3. Modifiez les champs souhaités
4. Cliquez sur "Modifier la tâche"

### Changer le Statut
1. Utilisez le menu déroulant dans chaque tâche
2. Sélectionnez le nouveau statut (À faire, En cours, Terminé)
3. Le changement est appliqué immédiatement

### Filtrer les Tâches
1. Utilisez les filtres dans la section "Filtres"
2. Combinez plusieurs critères pour affiner votre recherche
3. Les résultats se mettent à jour en temps réel

### Supprimer une Tâche
1. Cliquez sur l'icône de suppression (poubelle)
2. Confirmez la suppression dans la modal
3. La tâche est supprimée définitivement

## 🎨 Personnalisation

### Modifier les Couleurs
Éditez les variables CSS dans `style.css` :

```css
:root {
    --primary-color: #4f46e5;    /* Couleur principale */
    --success-color: #10b981;    /* Couleur de succès */
    --warning-color: #f59e0b;    /* Couleur d'avertissement */
    --danger-color: #ef4444;     /* Couleur de danger */
}
```

### Ajouter de Nouvelles Fonctionnalités
Le code est modulaire et bien structuré. Vous pouvez facilement :
- Ajouter de nouveaux champs aux tâches
- Créer de nouveaux types de filtres
- Implémenter des notifications push
- Ajouter la synchronisation avec un serveur

## 🔧 Structure du Code

```
TeamTasks/
├── index.html          # Structure HTML principale
├── style.css           # Styles CSS et animations
├── script.js           # Logique JavaScript et gestion d'état
└── README.md           # Documentation du projet
```

### Architecture JavaScript
- **Classe TeamTasks** : Gestionnaire principal de l'application
- **Gestion d'état** : Stockage local et synchronisation
- **Événements** : Gestion des interactions utilisateur
- **Rendu** : Mise à jour dynamique de l'interface

## 🐛 Dépannage

### Problèmes Courants

**L'application ne se lance pas**
- Vérifiez que tous les fichiers sont présents
- Ouvrez la console du navigateur pour voir les erreurs
- Assurez-vous que JavaScript est activé

**Les tâches ne se sauvegardent pas**
- Vérifiez que le localStorage est disponible
- Essayez de vider le cache du navigateur
- Testez dans un autre navigateur

**Problèmes d'affichage**
- Vérifiez que CSS est bien chargé
- Testez en mode responsive
- Vérifiez la compatibilité du navigateur

## 🤝 Contribution

Ce projet est open source ! N'hésitez pas à :
- Signaler des bugs
- Proposer des améliorations
- Contribuer au code
- Partager vos idées

## 📄 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer.

## 🙏 Remerciements

- **Font Awesome** pour les icônes
- **CSS Grid et Flexbox** pour la mise en page
- **LocalStorage API** pour la persistance des données

---

**TeamTasks** - Simplifiez la gestion de vos projets d'équipe ! 🚀
