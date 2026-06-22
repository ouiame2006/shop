<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Message;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Admin
        User::factory()->create([
            'name' => 'Admin OuinoStore',
            'email' => 'admin@shop.com',
            'password' => Hash::make('password'),
            'is_admin' => true,
            'profile_photo' => 'https://ui-avatars.com/api/?name=Admin+Ouino+Store&background=4f46e5&color=fff',
            'phone' => '+212 600 000 000',
            'address' => 'Avenue de la Ligue Arabe, Casablanca',
        ]);

        // Categories (Electronics specific)
        $categories = [
            ['name' => 'Smartphones'],
            ['name' => 'PC Portables'],
            ['name' => 'Télévisions'],
            ['name' => 'Consoles & Jeux'],
            ['name' => 'Accessoires High-Tech'],
        ];

        foreach ($categories as $cat) {
            Category::create($cat);
        }

        $allCategories = Category::all();

        // Clients
        $clients = User::factory(10)->create([
            'profile_photo' => 'https://ui-avatars.com/api/?background=random',
        ]);

        // Products — 20 produits fixes (1 par entrée de la factory)
        $products = Product::factory(20)->create();

        // Orders
        Order::factory(15)->recycle($clients)->create()->each(function ($order) use ($products) {
            OrderItem::factory(rand(1, 4))->create([
                'order_id' => $order->id,
                'product_id' => $products->random()->id,
            ]);
        });

        // Messages
        Message::factory(20)->recycle($clients)->create();
    }
}
