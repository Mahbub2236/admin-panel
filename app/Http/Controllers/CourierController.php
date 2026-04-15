<?php

namespace App\Http\Controllers;

use App\Models\Courier; // নিশ্চিত করুন Courier মডেলটি আছে
use Illuminate\Http\Request;
use Inertia\Inertia;

class CourierController extends Controller
{
    public function index()
    {
        return Inertia::render('Couriers/Index', [
            'couriers' => Courier::latest()->get()
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'tracking_id' => 'required|string|unique:couriers',
            'status' => 'required|string',
        ]);

        Courier::create($validated);
        return redirect()->back()->with('message', 'Courier added successfully');
    }

    public function update(Request $request, $id)
    {
        $courier = Courier::findOrFail($id);
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'tracking_id' => 'required|string|unique:couriers,tracking_id,'.$id,
            'status' => 'required|string',
        ]);

        $courier->update($validated);
        return redirect()->back();
    }

    public function destroy($id)
    {
        Courier::findOrFail($id)->delete();
        return redirect()->back();
    }
}
