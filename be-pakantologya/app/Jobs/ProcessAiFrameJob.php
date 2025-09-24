<?php
namespace App\Jobs;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Aquarium;
use App\Models\AiAnalysis;
use Exception;

class ProcessAiFrameJob implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
    public $aquarium;
    public $imagePath;

    public function __construct(Aquarium $aquarium, string $imagePath){
        $this->aquarium = $aquarium;
        $this->imagePath = $imagePath;
    }

    public function handle(){
        // Placeholder: call external AI service or local model.
        // For now: create a dummy analysis with no detections.
        try {
            // Example: call AI endpoint - replace with actual integration
            // $result = (new AiService())->analyze(storage_path('app/'.$this->imagePath));
            $result = [
                'detections' => [], 
                'behavior_summary' => ['activity_score'=>0.5],
                'alert_level' => 'ok'
            ];
            AiAnalysis::create([
                'aquarium_id'=>$this->aquarium->id,
                'image_path'=>$this->imagePath,
                'detections'=>$result['detections'],
                'behavior_summary'=>$result['behavior_summary'],
                'alert_level'=>$result['alert_level'],
                'analyzed_at'=>now()
            ]);
        } catch (Exception $e){
            // create analysis with error meta
            AiAnalysis::create([
                'aquarium_id'=>$this->aquarium->id,
                'image_path'=>$this->imagePath,
                'detections'=>[],
                'behavior_summary'=>['error'=>$e->getMessage()],
                'alert_level'=>'notice',
                'analyzed_at'=>now()
            ]);
        }
    }
}
