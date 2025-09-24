<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Aquarium;
use App\Models\AiAnalysis;
use App\Jobs\ProcessAiFrameJob;

class AiMonitoringController extends Controller {
    public function pushFrame(Request $r, Aquarium $aquarium){
        $this->authorize('update',$aquarium);
        $r->validate(['image'=>'required|image|max:5120']); // limit 5MB
        $path = $r->file('image')->store('ai_frames');
        // queue job to process
        ProcessAiFrameJob::dispatch($aquarium, $path);
        return response()->json(['status'=>'queued','path'=>$path]);
    }

    public function latest(Aquarium $aquarium){
        $this->authorize('view',$aquarium);
        return response()->json($aquarium->aiAnalyses()->latest('analyzed_at')->first());
    }

    public function alerts(Aquarium $aquarium){
        $this->authorize('view',$aquarium);
        $alerts = $aquarium->aiAnalyses()->whereIn('alert_level',['notice','warning','critical'])->orderByDesc('analyzed_at')->paginate(20);
        return response()->json($alerts);
    }
}
