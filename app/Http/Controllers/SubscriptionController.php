<?php

namespace App\Http\Controllers;

use App\Models\Subscription;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubscriptionController extends Controller
{
    public function index()
    {
        return Inertia::render('Subscriptions/Index', [
            'subscriptions' => Subscription::with('user')->latest()->get()
        ]);
    }

    public function update(Request $request, $id)
    {
        $subscription = Subscription::findOrFail($id);
        
        $request->validate([
            'status' => 'required|string',
        ]);

        $subscription->update(['status' => $request->status]);

        return redirect()->back()->with('message', 'Subscription status updated');
    }

    public function destroy($id)
    {
        Subscription::findOrFail($id)->delete();
        return redirect()->back();
    }
}