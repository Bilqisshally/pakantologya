<?php
namespace App\Jobs;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use App\Models\Aquarium;
use App\Models\FeedingLog;
use GuzzleHttp\Client;
use Exception;

class ExecuteFeedJob implements ShouldQueue {
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;
    public $aquarium;
    public $grams;
    public $userId;
    public $scheduleId;

    public function __construct(Aquarium $aquarium, int $grams, $userId = null, $scheduleId = null){
        $this->aquarium = $aquarium;
        $this->grams = $grams;
        $this->userId = $userId;
        $this->scheduleId = $scheduleId;
    }

    public function handle(){
        // Example: send HTTP POST to device endpoint defined in .env DEVICE_ENDPOINT
        $endpoint = config('services.device.endpoint') ?? env('DEVICE_ENDPOINT');
        try {
            if(!$endpoint) throw new Exception('Device endpoint not configured');
            $client = new Client(['timeout'=>5]);
            $resp = $client->post($endpoint, [
                'json'=>[
                    'aquarium_id'=>$this->aquarium->id,
                    'grams'=>$this->grams,
                ]
            ]);
            // log success
            FeedingLog::create([
                'aquarium_id'=>$this->aquarium->id,
                'schedule_id'=>$this->scheduleId,
                'triggered_by'=>$this->userId,
                'grams'=>$this->grams,
                'type'=>$this->scheduleId? 'scheduled' : 'manual',
                'meta'=>['response_status'=>$resp->getStatusCode()],
                'happened_at'=>now()
            ]);
        } catch (Exception $e){
            // log failure (still create log with meta)
            FeedingLog::create([
                'aquarium_id'=>$this->aquarium->id,
                'schedule_id'=>$this->scheduleId,
                'triggered_by'=>$this->userId,
                'grams'=>$this->grams,
                'type'=>$this->scheduleId? 'scheduled' : 'manual',
                'meta'=>['error'=>$e->getMessage()],
                'happened_at'=>now()
            ]);
            // optionally: dispatch notification
        }
    }
}
