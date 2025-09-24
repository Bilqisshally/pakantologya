<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Aquarium extends Model {
    use HasFactory;
    protected $fillable = ['user_id','name','location','stream_url','fish_count','mode'];

    public function user(){ return $this->belongsTo(User::class); }
    public function sensorReadings(){ return $this->hasMany(SensorReading::class); }
    public function feedingSchedules(){ return $this->hasMany(FeedingSchedule::class); }
    public function feedingLogs(){ return $this->hasMany(FeedingLog::class); }
    public function aiAnalyses(){ return $this->hasMany(AiAnalysis::class); }
}
