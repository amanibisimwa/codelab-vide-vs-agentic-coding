import { Rocket, Github, Cloud, Cpu, CheckCircle2, Sparkles, Wand2 } from 'lucide-react';

export const stepsList = [
  { id: 1, title: 'Introduction', slug: 'introduction', icon: Rocket },
  { id: 2, title: 'Cloud & Billing', slug: 'cloud-billing', icon: Wand2 },
  { id: 3, title: 'Prototype avec AI Studio', slug: 'prototype-ai-studio', icon: Sparkles },
  { id: 4, title: 'Push sur GitHub', slug: 'push-github', icon: Github },
  { id: 5, title: 'Déployer sur Cloud Run', slug: 'deploy-cloud-run', icon: Cloud },
  { id: 6, title: 'Codage agentique', slug: 'agentic-coding', icon: Cpu },
  { id: 7, title: 'Déploiement avec Antigravity', slug: 'deploy-antigravity', icon: CheckCircle2 },
  { id: 8, title: 'Conclusion', slug: 'conclusion', icon: CheckCircle2 },
];

export const sequentialPrompts = [
  {
    title: "Prompt 1 : Contexte, Persona et Landing Page",
    code: `**Agis comme un Senior Product Designer & Developer Expert, UX Strategist et FinTech Specialist.**
Ta mission globale est de concevoir un prototype interactif mobile-first de l'application **PesaFlow**, une solution de gestion de dépenses mensuelle individuelle, adaptée aux réalités africaines (offline support, mobile-first, revenus irréguliers).

**Vision produit :**
L'app permet de comprendre son argent en temps réel, planifier son mois, suivre chaque dépense, éviter d'être à court d'argent et développer une discipline d'épargne. Elle répond à : “Où va mon argent et comment mieux le contrôler avec PesaFlow ?”

**Positionnement :**
- Simple > complet
- Actionnable > analytique
- Mobile-first obligatoire mais responsive (desktop et tablette)
- Faible friction d’usage quotidien

**Instructions pour cette étape 1 :**
Pour le moment, ne génère **que la Landing Page**. Elle doit expliquer l'objectif de l'application de manière claire et attrayante, et inclure un Call to Action (CTA) "Commencer" fonctionnel qui préparera l'accès à l'application. N'intègre pas encore l'appli complète, focalise-toi sur une UI de présentation parfaite en 4 sections (Hero section, features, CTA and footer).`
  },
  {
    title: "Prompt 2 : Authentification",
    code: `**À partir du code précédent, intègre l'étape d'authentification.**

Lorsque l'utilisateur clique sur le CTA de la Landing Page, il doit être redirigé vers une page de connexion/inscription.

**Cahier des charges pour l'authentification :**
1. Propose une interface de connexion simple.
2. Intègre un bouton pour l'authentification avec un compte Google et une option par lien Email, Text Input et un bouton "Se connecter".
3. Mets en place la structure logique pour la gestion des sessions d'authentification utilisateur (simule le fait de savoir si l'utilisateur est connecté ou non).
4. Si la connexion réussit, prépare la redirection vers l'étape suivante (qui sera l'onboarding pour un nouvel utilisateur).

Note: Focalise-toi juste sur l'implémentation de l'authentification, pas d'autres fonctionnalités pour le moment.`
  },
  {
    title: "Prompt 3 : Onboarding",
    code: `**L'utilisateur est maintenant authentifié. S'il s'agit de sa première connexion, il doit passer par l'Onboarding. Code cet UX Flow (très court). Pas d'autres fonctionnalités, juste l'Onboarding.**

**Étape 1 :** Saisie du revenu mensuel (ou estimation).
**Étape 2 :** Sélection d'une règle budgétaire :
- Soit le modèle **50/30/20** : l'application génère automatiquement (à l'étape 3) des catégories prédéfinies et modifiables (Dîme, Nourriture, Transport, Logement, Santé, Électricité & Eau, Communication, Scolarité, Loisirs, Épargne, Imprévus, Shopping, Autres).
- Soit le modèle **Personnalisé** : l'utilisateur ajoute manuellement ses lignes budgétaires (désignation, type : besoin/envie/épargne, montant, et le pourcentage se calcule/saisit manuellement).
**Étape 3 :** Validation des lignes budgétaires par catégorie et définition d’un objectif d’épargne (optionnel).

Crée une interface fluide, mobile-first responsive tablette, desktop, mobile, avec des transitions douces entre ces 3 étapes.`
  },
  {
    title: "Prompt 4 : Home Page, Navigation et Structure UI",
    code: `**L'onboarding est terminé. Crée maintenant juste la structure globale de l'application (Home Page) avec sa navigation.**

**Instructions UI/UX :**
1. Mets en place un layout responsive : utilise une **Bottom Navigation** pour la version mobile et un **Side Panel** pour la version desktop/tablette.
2. Intègre une Toolbar en haut (Top bar).
3. Le menu de navigation doit contenir les onglets suivants :
   - Dashboard
   - Budget
   - Dépenses
   - Épargne

Pour cette étape, crée uniquement la structure, le routage et l'interface (les coquilles vides). Assure-toi que la navigation entre les vues fonctionne parfaitement.

Note: Juste l'UI, pas encore la logique métier.`
  },
  {
    title: "Prompt 5 : Fonctionnalités du Dashboard",
    code: `**Maintenant, implémente le contenu de la page "Dashboard" (écran principal). Son objectif est la compréhension immédiate.**

**Logique métier à intégrer :**
- Solde = Revenu - Dépenses
- % dépense = Dépenses / Revenu
- Épargne possible = Solde - dépenses essentielles estimées

**Éléments à afficher :**
1. Une "Carte principale" avec le Solde restant.
2. Revenu total du mois, Dépenses totales, et Épargne actuelle.
3. Une barre de progression mensuelle.
4. Un mini-résumé par type de catégories (Besoin, Envie et Épargne).
5. Une liste des dernières dépenses.
6. Un graphique (line chart) comparant les montants des lignes budgétaires par rapport au mois précédent.

**Alertes intelligentes (UI) :**
- > 70 % du budget utilisé → Affiche un Warning.
- Dépassement → Affiche une Alerte critique.
- Faible épargne → Affiche une Suggestion.`
  },
  {
    title: "Prompt 6 : Fonctionnalités de Budget",
    code: `**Passons à l'onglet "Budget".**

**Cahier des charges :**
1. Ajoute un moyen de créer un nouveau budget mensuel (en réutilisant le processus de l'onboarding) ou de dupliquer le budget du mois précédent pour le mois actuel.
2. Ajoute un tableau responsive pour visualiser la liste des budgets par mois.
3. Les colonnes du tableau doivent include : Date (mois/année), Statut (actif/non actif), et Type de budget (personnel ou 50/30/20).

Garde un design épuré utilisant des "Cards" pour bien délimiter les zones d'information.`
  },
  {
    title: "Prompt 7 : Fonctionnalités de Dépenses",
    code: `**Pour terminer, développe l'onglet "Dépenses". La fonction principale ici est l'ajout ultra rapide.**

**Cahier des charges :**
1. Intègre un bouton flottant (Floating Action Button - FAB) "+ Ajouter" visible facilement en mobile.
2. Au clic, ouvre un formulaire minimal (boîte de dialogue/modal) contenant :
   - Montant.
   - Catégorie (liste de sélection basée sur les lignes budgétaires du mois actif).
   - Date (par défaut à aujourd’hui).
   - Moyen de paiement (Cash, Mobile Money, Banque).
   - Note/Libellé (champ texte obligatoire).
3. Sur la page elle-même, affiche un tableau responsive listant les dépenses avec les colonnes : Date, Libellé, Ligne budgétaire, Montant, Solde par ligne budgétaire.
4. Ajoute une fonctionnalité de filtre par catégorie et par mois en haut du tableau.`
  },
  {
    title: "Prompt 8 : Persistance, Session & Devises",
    code: `**Finalise l'application en intégrant la persistance réelle, la gestion multicritère et la session utilisateur.**

**Cahier des charges final :**
1. **Gestion de session intelligente :** Implémente une vérification au chargement. Si l'utilisateur est déjà connecté et qu'il a déjà complété son onboarding, redirige-le directement vers la page d'accueil/Dashboard (ne plus lui montrer l'onboarding).
2. **Implémentation Firestore complète :** Connecte tous les modules (Dashboard, Budget, Dépenses et Épargne) à Firestore pour la sauvegarde et la récupération des données en temps réel. La logique métier calculée (solde, pourcentages, alertes) doit se baser sur les données réelles de la base.
3. **Gestion des devises :** Ajoute un moyen pour l'utilisateur de modifier et basculer entre les devises (**USD, CDF, RWF ou XOF**). Assure-toi que les symboles monétaires sont mis à jour partout dans l'interface en fonction du choix.
4. **Optimisation finale :** Vérifie que toutes les interactions sont fluides et que le passage entre les vues Dashboard, Budget et Dépenses reflète instantanément les derniers changements effectués par l'utilisateur.`
  }
];
