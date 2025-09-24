<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Aquarium;
use Carbon\Carbon;

class StatisticsController extends Controller {
    public function summary(Aquarium $aquarium){
        $this->authorize('view',$aquarium);
        $today = $aquarium->feedingLogs()->whereDate('happened_at', now()->toDateString())->sum('grams');
        $week = $aquarium->feedingLogs()->whereBetween('happened_at', [now()->startOfWeek(), now()->endOfWeek()])->sum('grams');
        $month = $aquarium->feedingLogs()->whereBetween('happened_at', [now()->startOfMonth(), now()->endOfMonth()])->sum('grams');
        return response()->json(['today'=>$today,'week'=>$week,'month'=>$month]);
    }
}
