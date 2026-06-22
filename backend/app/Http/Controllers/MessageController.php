<?php

namespace App\Http\Controllers;

use App\Models\Message;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index(Request $request)
    {
        $messages = $request->user()->messages()->latest()->get();
        return response()->json($messages);
    }

    public function store(Request $request)
    {
        $request->validate([
            'content' => 'required|string',
        ]);

        $message = $request->user()->messages()->create([
            'content' => $request->content,
            'is_from_admin' => false,
        ]);

        return response()->json($message, 201);
    }
}
