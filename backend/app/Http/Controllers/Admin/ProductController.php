<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index()
    {
        return response()->json(Product::with('category')->latest()->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable',
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            $request->validate(['image' => 'image|max:2048']);
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $product = Product::create($data);

        return response()->json($product, 201);
    }

    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $request->validate([
            'category_id' => 'exists:categories,id',
            'name' => 'string|max:255',
            'description' => 'nullable|string',
            'price' => 'numeric|min:0',
            'stock' => 'integer|min:0',
            'image' => 'nullable',
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            $request->validate(['image' => 'image|max:2048']);
            if ($product->image && !str_contains($product->image, 'http')) {
                $oldPath = str_replace('/storage/', '', $product->image);
                Storage::disk('public')->delete($oldPath);
            }
            $data['image'] = $request->file('image')->store('products', 'public');
        } elseif ($request->image && is_string($request->image)) {
            // Clean the string to store only the relative path
            $img = $request->image;
            $img = str_replace(url('/storage/'), '', $img);
            $img = str_replace('/storage/', '', $img);
            $data['image'] = ltrim($img, '/');
        }

        $product->update($data);

        return response()->json($product);
    }

    public function destroy($id)
    {
        $product = Product::findOrFail($id);
        if ($product->image) {
            Storage::disk('public')->delete($product->image);
        }
        $product->delete();

        return response()->json(null, 204);
    }
}
