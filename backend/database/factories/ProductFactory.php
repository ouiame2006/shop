<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;

class ProductFactory extends Factory
{
    private static int $index = 0;

    public function definition(): array
    {
        $products = [
            // Smartphones
            [
                'name'     => 'Apple iPhone 15 Pro - 256Go - Noir Titane',
                'price'    => 1299,
                'category' => 'Smartphones',
                'image'    => 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80',
                'stock'    => 25,
            ],
            [
                'name'     => 'Apple iPhone 15 Pro Max - 512Go - Or',
                'price'    => 1499,
                'category' => 'Smartphones',
                'image'    => 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',
                'stock'    => 18,
            ],
            [
                'name'     => 'Samsung Galaxy S24 Ultra - 256Go - Violet',
                'price'    => 1199,
                'category' => 'Smartphones',
                'image'    => 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80',
                'stock'    => 30,
            ],
            [
                'name'     => 'Samsung Galaxy S24+ - 128Go - Vert',
                'price'    => 999,
                'category' => 'Smartphones',
                'image'    => 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
                'stock'    => 22,
            ],
            [
                'name'     => 'Google Pixel 8 Pro - 128Go - Bleu',
                'price'    => 1099,
                'category' => 'Smartphones',
                'image'    => 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&q=80',
                'stock'    => 15,
            ],

            // PC Portables
            [
                'name'     => 'Apple MacBook Pro 14" M3 Pro - 18Go - 512Go',
                'price'    => 2199,
                'category' => 'PC Portables',
                'image'    => 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80',
                'stock'    => 12,
            ],
            [
                'name'     => 'Apple MacBook Air 15" M3 - 8Go - 256Go - Minuit',
                'price'    => 1499,
                'category' => 'PC Portables',
                'image'    => 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&q=80',
                'stock'    => 20,
            ],
            [
                'name'     => 'Dell XPS 15 - Intel Core i7 - 32Go - 1To',
                'price'    => 1899,
                'category' => 'PC Portables',
                'image'    => 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80',
                'stock'    => 10,
            ],
            [
                'name'     => 'ASUS ROG Zephyrus G14 - Ryzen 9 - RTX 4060',
                'price'    => 1699,
                'category' => 'PC Portables',
                'image'    => 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80',
                'stock'    => 8,
            ],
            [
                'name'     => 'Lenovo ThinkPad X1 Carbon Gen 11 - i7 - 16Go',
                'price'    => 1599,
                'category' => 'PC Portables',
                'image'    => 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
                'stock'    => 14,
            ],

            // Télévisions
            [
                'name'     => 'Samsung Neo QLED 65" 4K - QN65QN90C',
                'price'    => 1799,
                'category' => 'Télévisions',
                'image'    => 'https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=800&q=80',
                'stock'    => 7,
            ],
            [
                'name'     => 'LG OLED evo 55" 4K - C3 - 120Hz',
                'price'    => 1499,
                'category' => 'Télévisions',
                'image'    => 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=800&q=80',
                'stock'    => 9,
            ],
            [
                'name'     => 'Sony Bravia XR 75" 4K OLED - A95L',
                'price'    => 2999,
                'category' => 'Télévisions',
                'image'    => 'https://images.unsplash.com/photo-1461151304267-38535e780c79?w=800&q=80',
                'stock'    => 5,
            ],

            // Consoles & Jeux
            [
                'name'     => 'Sony PlayStation 5 - Édition Standard',
                'price'    => 549,
                'category' => 'Consoles & Jeux',
                'image'    => 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80',
                'stock'    => 20,
            ],
            [
                'name'     => 'Microsoft Xbox Series X - 1To',
                'price'    => 499,
                'category' => 'Consoles & Jeux',
                'image'    => 'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&q=80',
                'stock'    => 18,
            ],
            [
                'name'     => 'Nintendo Switch OLED - Blanc',
                'price'    => 349,
                'category' => 'Consoles & Jeux',
                'image'    => 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800&q=80',
                'stock'    => 35,
            ],
            [
                'name'     => 'Manette DualSense PS5 - Blanc',
                'price'    => 79,
                'category' => 'Consoles & Jeux',
                'image'    => 'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800&q=80',
                'stock'    => 50,
            ],

            // Accessoires High-Tech
            [
                'name'     => 'Apple AirPods Pro 2ème génération',
                'price'    => 279,
                'category' => 'Accessoires High-Tech',
                'image'    => 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80',
                'stock'    => 40,
            ],
            [
                'name'     => 'Sony WH-1000XM5 - Casque Bluetooth - Noir',
                'price'    => 399,
                'category' => 'Accessoires High-Tech',
                'image'    => 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
                'stock'    => 28,
            ],
            [
                'name'     => 'Apple Watch Series 9 - 45mm - Minuit',
                'price'    => 499,
                'category' => 'Accessoires High-Tech',
                'image'    => 'https://images.unsplash.com/photo-1434493907317-a46b5bc78a88?w=800&q=80',
                'stock'    => 22,
            ],
            [
                'name'     => 'Samsung Galaxy Watch 6 Classic - 47mm - Noir',
                'price'    => 429,
                'category' => 'Accessoires High-Tech',
                'image'    => 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
                'stock'    => 16,
            ],
        ];

        $product = $products[self::$index % count($products)];
        self::$index++;

        $category = Category::where('name', $product['category'])->first();

        return [
            'category_id' => $category->id,
            'name'        => $product['name'],
            'description' => $this->generateDescription($product['name']),
            'price'       => $product['price'],
            'stock'       => $product['stock'],
            'image'       => $product['image'],
        ];
    }

    private function generateDescription(string $name): string
    {
        $descriptions = [
            'Apple iPhone'    => "Découvrez la puissance du chip Apple Silicon dans un design premium. Appareil photo professionnel, autonomie exceptionnelle et écran Super Retina XDR pour une expérience inégalée.",
            'Samsung Galaxy S' => "Le summum de la technologie Samsung : écran Dynamic AMOLED 2X, système photo révolutionnaire avec zoom 100x et charge ultra-rapide 45W.",
            'Google Pixel'    => "L'IA de Google au service de la photo. Computational photography, Assistant intégré et mises à jour garanties 7 ans.",
            'MacBook Pro'     => "Puissance professionnelle avec la puce Apple M3 Pro. Écran Liquid Retina XDR, autonomie jusqu'à 18h et connectivité complète.",
            'MacBook Air'     => "Légèreté et performance avec la puce Apple M3. Le laptop le plus vendu au monde, sans ventilateur et silencieux.",
            'Dell XPS'        => "Design ultra-fin avec des performances de workstation. Écran InfinityEdge, processeur Intel Core de dernière génération.",
            'ASUS ROG'        => "Gaming laptop haute performance avec GPU NVIDIA RTX. Écran 165Hz, système de refroidissement ROG Intelligent Cooling.",
            'Lenovo ThinkPad' => "Fiabilité légendaire pour les professionnels. Clavier primé, sécurité renforcée et autonomie toute la journée.",
            'Samsung Neo QLED' => "Technologie Mini LED pour des noirs profonds et des blancs éclatants. Processeur Neural Quantum 4K et son Dolby Atmos.",
            'LG OLED'         => "Pixels auto-éclairants pour un contraste infini. Processeur α9 Gen6 AI, HDMI 2.1 et compatible avec tous les formats HDR.",
            'Sony Bravia'     => "Technologie QD-OLED pour des couleurs parfaites. Processeur Cognitive XR, Acoustic Surface Audio et Google TV intégré.",
            'PlayStation'     => "La console next-gen de Sony. SSD ultra-rapide, ray-tracing en temps réel, DualSense avec retour haptique et 4K/120fps.",
            'Xbox Series X'   => "La console la plus puissante de Microsoft. 12 téraflops, Quick Resume, Game Pass Ultimate et rétrocompatibilité totale.",
            'Nintendo Switch' => "Jouez où vous voulez, quand vous voulez. Écran OLED 7 pouces, Joy-Con polyvalents et bibliothèque de jeux exclusifs.",
            'DualSense'       => "Manette révolutionnaire avec retour haptique adaptatif et gâchettes à résistance variable pour une immersion totale.",
            'AirPods Pro'     => "Réduction de bruit active de nouvelle génération, audio spatial personnalisé et puce H2 pour une qualité sonore exceptionnelle.",
            'Sony WH-1000XM5' => "Le meilleur casque à réduction de bruit du marché. 30h d'autonomie, 8 micros et qualité audio Hi-Res certifiée.",
            'Apple Watch'     => "Votre compagnon santé et fitness. Détection de crash, ECG, oxymètre de pouls et autonomie 18h avec watchOS 10.",
            'Samsung Galaxy Watch' => "Smartwatch premium avec Wear OS. Suivi santé avancé, GPS intégré, NFC pour les paiements et autonomie 40h.",
        ];

        foreach ($descriptions as $keyword => $desc) {
            if (str_contains($name, $keyword)) {
                return $desc;
            }
        }

        return "Produit high-tech de dernière génération offrant des performances exceptionnelles et un design soigné pour répondre à toutes vos exigences.";
    }
}
