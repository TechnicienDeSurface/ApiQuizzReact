# Quiz Interactif - React

Ce projet est une application de quiz dynamique développée avec React pour exploiter l'API Open Trivia Database. 

L'objectif principal est construire un quizz de type Kahoot avec une limite de temps entre les réponses.

## Table des matières

* Fonctionnalités
* Technologies utilisées
* Installation et configuration
* Architecture et Logique
* Gestion de l'API

## Fonctionnalités

### 1. Configuration du Quiz

L'écran d'accueil permet de paramétrer la session de jeu :
* Choix du nombre de questions (5 ou 10).
* Sélection de la catégorie parmi celles proposées par l'API.
* Sélection du niveau de difficulté (Facile, Moyen, Difficile).

### 2. Déroulement et Logique de Jeu

* **Récupération des données** : Chargement asynchrone avec indicateur visuel et gestion des erreurs de réseau.
* **Traitement des questions** : Mélange aléatoire des réponses (correctes et incorrectes) pour chaque question.
* **Minuterie** : Chronomètre de 15 secondes par question avec passage automatique à la question suivante en cas de dépassement du temps.
* **Suivi de progression** : Affichage du score en temps réel et du numéro de la question actuelle.

### 3. Écran de Résultats

* Affichage du score final cumulé.
* Message de synthèse personnalisé selon la performance de l'utilisateur.
* Possibilité de réinitialiser l'état de l'application pour recommencer une nouvelle partie.

## Technologies utilisées

* **React** : Bibliothèque JavaScript pour l'interface utilisateur.
* **Open Trivia DB** : API externe pour récupérer les questions.
* **CSS** : Pour gérer le style.
* **Typescript** : Pour le back-end du Quizz.

## Installation et configuration

### Prérequis
* Node.js
* npm

### Étapes d'installation

1. Cloner le projet : git clone [URL_DU_DEPOT]
2. Installation du projet : npm install
3. Pour run le projet : npm run dev
Enjoy !