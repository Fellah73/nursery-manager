# 🎭 Roles and Permissions — Crèche Management System

Ce fichier décrit les différents rôles présents dans la plateforme de gestion de crèche, ainsi que leurs permissions et responsabilités.

---

## 👩‍💼 1. Administrateur

**Responsabilités :**
- Gérer les utilisateurs (parents, éducateurs)
- Ajouter / modifier / supprimer les enfants
- Gérer les groupes / classes
- Générer les factures
- Accéder à toutes les statistiques
- Gérer les paramètres globaux de la plateforme

**Permissions :**
- ✅ CRUD enfants
- ✅ CRUD utilisateurs
- ✅ Gestion des factures
- ✅ Planning général
- ✅ Messagerie globale
- ✅ Supervision complète

---

## 🧑‍🏫 2. Éducateur / Assistant

**Responsabilités :**
- Marquer la présence des enfants
- Planifier les activités
- Rédiger les rapports journaliers
- Ajouter des photos/vidéos d'activités
- Gérer les incidents et alertes

**Permissions :**
- ✅ Voir les enfants de sa classe
- ✅ Marquer présence/absence
- ✅ Rédiger rapports journaliers
- ✅ Accès planning éducatif
- ✅ Envoyer messages aux parents
- ❌ Pas d'accès à la facturation

---

## 👨‍👩‍👧 3. Parent / Tuteur

**Responsabilités :**
- Suivre les activités de son enfant
- Consulter les rapports et présences
- Accéder aux factures et paiements
- Envoyer des messages à l’équipe pédagogique

**Permissions :**
- ✅ Voir infos enfant personnel
- ✅ Consulter les factures et payer
- ✅ Lire les rapports d'activités
- ✅ Envoyer des demandes d’absence / messages
- ❌ Pas d'accès aux autres enfants

---

## 🧾 4. Comptable (optionnel)

**Responsabilités :**
- Gérer la facturation et les paiements
- Suivre les retards de paiement
- Générer les bilans

**Permissions :**
- ✅ Gérer factures
- ✅ Consulter paiements
- ✅ Exporter données comptables
- ❌ Pas d'accès aux données pédagogiques

---

## 🩺 5. Personnel Médical (optionnel)

**Responsabilités :**
- Gérer les dossiers médicaux des enfants
- Suivre les vaccins / allergies
- Enregistrer les incidents médicaux

**Permissions :**
- ✅ Voir fiche santé enfants
- ✅ Gérer les alertes médicales
- ❌ Pas d'accès aux rapports pédagogiques ou financiers
