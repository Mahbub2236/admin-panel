<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\PrivacyPolicy;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PrivacyPolicyController extends Controller
{
    public function index()
    {
        return Inertia::render('PrivacyPolicy/Index', [
            'policies' => PrivacyPolicy::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|array',
            'is_active' => 'boolean'
        ]);

        PrivacyPolicy::create($validated);

        return redirect()->back()->with('message', 'Privacy Policy Created Successfully');
    }

    public function update(Request $request, PrivacyPolicy $privacyPolicy)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'nullable|array',
            'is_active' => 'boolean'
        ]);

        $privacyPolicy->update($validated);

        return redirect()->back()->with('message', 'Privacy Policy Updated Successfully');
    }

    public function destroy(PrivacyPolicy $privacyPolicy)
    {
        $privacyPolicy->delete();
        return redirect()->back();
    }
}