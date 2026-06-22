<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index()
    {
        // Get unique users who have sent messages
        $users = User::whereHas('messages')->with(['messages' => function($query) {
            $query->latest();
        }])->get();

        return response()->json($users);
    }

    public function show($userId)
    {
        $messages = Message::where('user_id', $userId)->orderBy('created_at', 'asc')->get();
        return response()->json($messages);
    }

    public function reply(Request $request, $userId)
    {
        $request->validate([
            'content' => 'required|string',
        ]);

        $message = Message::create([
            'user_id' => $userId,
            'content' => $request->content,
            'is_from_admin' => true,
        ]);

        return response()->json($message, 201);
    }
}
