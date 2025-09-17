<?php

namespace App\Http\Controllers;

use App\Models\Cours;
use App\Models\Course;
use Illuminate\Http\Request;

class CoursController extends Controller
{
    // Liste de tous les cours
    public function index()
    {
        return response()->json(Cours::all(), 200);
    }

    // Créer un cours
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'nullable|string',
            'category'    => 'required|string',
            'instructor'  => 'required|string',
            'duration'    => 'required|string',
            'level'       => 'required|in:Débutant,Intermédiaire,Avancé',
            'rating'      => 'nullable|numeric|min:0|max:5',
            'isFollowed'  => 'boolean'
        ]);

        $course = Cours::create($validated);

        return response()->json($course, 201);
    }

    // Afficher un seul cours
    public function show($id)
    {
        $course = Cours::find($id);

        if (!$course) {
            return response()->json(['message' => 'Cours non trouvé'], 404);
        }

        return response()->json($course, 200);
    }

    // Modifier un cours
    public function update(Request $request, $id)
    {
        $course = Cours::find($id);

        if (!$course) {
            return response()->json(['message' => 'Cours non trouvé'], 404);
        }

        $validated = $request->validate([
            'title'       => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'image'       => 'nullable|string',
            'category'    => 'sometimes|string',
            'instructor'  => 'sometimes|string',
            'duration'    => 'sometimes|string',
            'level'       => 'sometimes|in:Débutant,Intermédiaire,Avancé',
            'rating'      => 'nullable|numeric|min:0|max:5',
            'isFollowed'  => 'boolean'
        ]);

        $course->update($validated);

        return response()->json($course, 200);
    }

    // Supprimer un cours
    public function destroy($id)
    {
        $course = Cours::find($id);

        if (!$course) {
            return response()->json(['message' => 'Cours non trouvé'], 404);
        }

        $course->delete();

        return response()->json(['message' => 'Cours supprimé'], 200);
    }
}
