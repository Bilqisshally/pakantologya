<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class FeedingLog extends Model {
    use HasFactory;
    protected $fillable = ['aquarium_id','schedule_id','triggered_by','grams','type','happened_at','meta'];
    protected $casts = ['meta'=>'array','happened_at'=>'datetime'];
    public function aquarium(){ return $this->belongsTo(Aquarium::class); }
    public function schedule(){ return $this->belongsTo(FeedingSchedule::class,'schedule_id'); }
}
