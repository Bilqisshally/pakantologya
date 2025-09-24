<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('ai_analyses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aquarium_id')->constrained()->onDelete('cascade');
            $table->string('image_path')->nullable();
            $table->json('detections')->nullable(); // boxes, scores, classes
            $table->json('behavior_summary')->nullable();
            $table->enum('alert_level', ['ok','notice','warning','critical'])->default('ok');
            $table->timestamp('analyzed_at')->useCurrent();
            $table->timestamps();
        });
    }
    public function down(){
        Schema::dropIfExists('ai_analyses');
    }
};
