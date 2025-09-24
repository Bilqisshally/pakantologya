<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Aquarium;
use App\Models\FeedingSchedule;

class FeedingScheduleController extends Controller {
    public function index(Aquarium $aquarium){
        $this->authorize('view',$aquarium);
        return response()->json($aquarium->feedingSchedules()->orderBy('time')->get());
    }

    public function store(Request $r, Aquarium $aquarium){
        $this->authorize('update',$aquarium);
        $data = $r->validate([
            'time'=>'required',
            'grams'=>'required|integer|min:1',
            'repeat'=>'nullable|string',
            'custom_days'=>'nullable|array',
            'label'=>'nullable|string',
            'enabled'=>'nullable|boolean'
        ]);
        $data['aquarium_id'] = $aquarium->id;
        $schedule = FeedingSchedule::create($data);
        return response()->json($schedule,201);
    }

    public function update(Request $r, FeedingSchedule $schedule){
        $this->authorize('update',$schedule->aquarium);
        $data = $r->validate([
            'time'=>'nullable',
            'grams'=>'nullable|integer|min:1',
            'repeat'=>'nullable|string',
            'custom_days'=>'nullable|array',
            'label'=>'nullable|string',
            'enabled'=>'nullable|boolean'
        ]);
        $schedule->update($data);
        return response()->json($schedule);
    }

    public function destroy(FeedingSchedule $schedule){
        $this->authorize('update',$schedule->aquarium);
        $schedule->delete();
        return response()->json(['deleted'=>true]);
    }
}
