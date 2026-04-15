<?php

namespace App\Http\Controllers;

use App\Models\FAQ;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FAQController extends Controller
{
    public function index()
    {
        return Inertia::render('faq/index', [
            'faqs' => FAQ::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'question' => 'required|string',
            'answer' => 'required|string',
            'is_active' => 'boolean',
        ]);

        FAQ::create($data);

        return redirect()->back();
    }

    public function update(Request $request, FAQ $faq)
    {
        $data = $request->validate([
            'question' => 'required|string',
            'answer' => 'required|string',
            'is_active' => 'boolean',
        ]);

        $faq->update($data);

        return redirect()->back();
    }

    public function destroy(FAQ $faq)
    {
        $faq->delete();
        return redirect()->back();
    }
}
