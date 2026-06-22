# E-commerce Shop (Laravel + React)

## Stack
- **Backend**: Laravel 11 API + Sanctum
- **Frontend**: React 18 + Vite + Bootstrap 5 + Axios
- **Base de données**: MySQL

## Installation

### 1. Backend
```bash
cd backend
composer install
php artisan key:generate
# Configurez votre .env (DB_DATABASE, DB_USERNAME, DB_PASSWORD)
php artisan migrate --seed
php artisan serve
```

### 2. Frontend
```bash
cd frontend-shop
npm install
npm run dev
```

## Comptes de Test
- **Admin**: `admin@shop.com` / `password`
- **Clients**: 10 clients générés aléatoirement (voir base de données)

## Fonctionnalités
- Authentification complète (Sanctum)
- Gestion du profil client
- Catalogue de produits avec filtres (catégorie, prix, recherche)
- Système de favoris et panier
- Validation de commande avec gestion des stocks
- Messagerie en temps réel (négociation de prix entre client et admin)
- Dashboard Admin (Statistiques, CRUD Produits/Utilisateurs/Commandes)
