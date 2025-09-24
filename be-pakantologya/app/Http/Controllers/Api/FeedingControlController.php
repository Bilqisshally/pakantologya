<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Aquarium;
use App\Models\FeedingLog;
use App\Jobs\ExecuteFeedJob;
use Illuminate\Support\Facades\Auth;

class FeedingControlController extends Controller {
    public function trigger(Request $r, Aquarium $aquarium){
        $this->authorize('update',$aquarium);
        $data = $r->validate([
            'grams'=>'required|integer|min:1',
            'type'=>'nullable|in:manual,scheduled,ai_recommendation',
            'schedule_id'=>'nullable|integer'
        ]);
        // dispatch job to execute feed
    ExecuteFeedJob::dispatch($aquarium, (int)$data['grams'], Auth::user()?->id, $data['schedule_id'] ?? null);
        return response()->json(['status'=>'queued']);
    }

    public function history(Aquarium $aquarium){
        $this->authorize('view',$aquarium);
        $logs = $aquarium->feedingLogs()->orderByDesc('happened_at')->paginate(20);
        return response()->json($logs);
    }

    public function historyByUser($userId){
        // optional: admin-only
    }

    public function graph(Aquarium $aquarium, Request $r){
        $this->authorize('view',$aquarium);
        $range = $r->get('range','7d'); // 7d / 30d / today
        $start = match($range){
            'today'=>now()->startOfDay(),
            '30d'=>now()->subDays(30),
            default=>now()->subDays(7)
        };
        $series = $aquarium->feedingLogs()
            ->where('happened_at','>=',$start)
            ->selectRaw('DATE(happened_at) as date, SUM(grams) as total')
            ->groupBy('date')
            ->orderBy('date')
            ->get();
        return response()->json($series);
    }
}
