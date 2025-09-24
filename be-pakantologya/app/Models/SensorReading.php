<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class SensorReading extends Model {
    use HasFactory;
    protected $fillable = ['aquarium_id','temperature','ph','fish_count','meta','recorded_at'];
    protected $casts = ['meta'=>'array','recorded_at'=>'datetime'];
    public function aquarium(){ return $this->belongsTo(Aquarium::class); }
}
