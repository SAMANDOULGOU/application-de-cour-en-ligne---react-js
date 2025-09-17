<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Cours extends Model
{


    protected $fillable = [
        'title',
        'description',
        'image',
        'category',
        'instructor',
        'duration',
        'level',
        'rating',
        'isFollowed',
    ];
    //
}
