<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class RestaurantTable extends Model
{
    // Dozvoljavamo Laravelu da upisuje podatke u ove kolone
    protected $fillable = ['table_number', 'x_pos', 'y_pos', 'status'];
}
