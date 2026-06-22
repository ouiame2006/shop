<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Product extends Model
{
    use HasFactory;
    protected $fillable = ['category_id', 'name', 'description', 'price', 'stock', 'image'];

    public function getImageAttribute($value)
    {
        if (!$value) return null;
        if (str_contains($value, 'http')) {
            return $value;
        }
        // If it already has /storage/, return it as is to avoid double prefixing
        if (str_starts_with($value, '/storage/') || str_starts_with($value, 'storage/')) {
            return str_starts_with($value, '/') ? $value : '/' . $value;
        }
        return Storage::url($value);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function favorites()
    {
        return $this->hasMany(Favorite::class);
    }

    public function cartItems()
    {
        return $this->hasMany(CartItem::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }
}
