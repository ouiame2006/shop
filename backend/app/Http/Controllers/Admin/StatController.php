<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;

class StatController extends Controller
{
    public function index()
    {
        $stats = [
            'total_revenue' => Order::where('status', 'delivered')->sum('total_price'),
            'total_orders' => Order::count(),
            'total_products' => Product::count(),
            'total_users' => User::where('is_admin', false)->count(),
            'low_stock_products' => Product::where('stock', '<', 5)->count(),
            'recent_orders' => Order::with('user')->latest()->take(5)->get(),
        ];

        return response()->json($stats);
    }
}
