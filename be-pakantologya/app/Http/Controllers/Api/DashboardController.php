<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Aquarium;
use Carbon\Carbon;

class DashboardController extends Controller {
    public function status(Request $req, Aquarium $aquarium){
        $this->authorize('view',$aquarium);
        $reading = $aquarium->sensorReadings()->latest('recorded_at')->first();
        $ai = $aquarium->aiAnalyses()->latest('analyzed_at')->first();
        $fishCount = $reading?->fish_count ?? $aquarium->fish_count;
        $todayTotal = $aquarium->feedingLogs()->whereDate('happened_at', now()->toDateString())->sum('grams');
        $weekTotal = $aquarium->feedingLogs()->whereBetween('happened_at', [now()->startOfWeek(), now()->endOfWeek()])->sum('grams');
        return response()->json([
            'reading'=>$reading,
            'stream_url'=>$aquarium->stream_url,
            'fish_count'=>$fishCount,
            'ai'=>$ai,
            'today_total'=>$todayTotal,
            'week_total'=>$weekTotal
        ]);
    }
}
