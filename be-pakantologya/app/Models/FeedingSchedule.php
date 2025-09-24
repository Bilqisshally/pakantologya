<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class FeedingSchedule extends Model {
    use HasFactory;
    protected $fillable = ['aquarium_id','time','grams','repeat','custom_days','enabled','label'];
    protected $casts = ['custom_days'=>'array','time'=>'string','enabled'=>'boolean'];
    public function aquarium(){ return $this->belongsTo(Aquarium::class); }
}
