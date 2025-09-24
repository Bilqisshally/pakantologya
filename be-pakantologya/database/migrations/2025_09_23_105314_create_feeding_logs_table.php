<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('feeding_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aquarium_id')->constrained()->onDelete('cascade');
            $table->foreignId('schedule_id')->nullable()->constrained('feeding_schedules')->onDelete('set null');
            $table->foreignId('triggered_by')->nullable()->constrained('users')->onDelete('set null');
            $table->integer('grams');
            $table->enum('type', ['manual','scheduled','ai_recommendation'])->default('scheduled');
            $table->timestamp('happened_at')->useCurrent();
            $table->json('meta')->nullable();
            $table->timestamps();
        });
    }
    public function down(){
        Schema::dropIfExists('feeding_logs');
    }
};
