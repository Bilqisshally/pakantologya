<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class AiAnalysis extends Model {
    use HasFactory;
    protected $fillable = ['aquarium_id','image_path','detections','behavior_summary','alert_level','analyzed_at'];
    protected $casts = ['detections'=>'array','behavior_summary'=>'array','analyzed_at'=>'datetime'];
    public function aquarium(){ return $this->belongsTo(Aquarium::class); }
}
