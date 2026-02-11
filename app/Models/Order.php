<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = ['restaurant_table_id', 'total_price'];

    public function items() {
        return $this->hasMany(OrderItem::class);
    }

    public function table() {
        return $this->belongsTo(RestaurantTable::class, 'restaurant_table_id');
    }
}
