<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('sensor_readings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aquarium_id')->constrained()->onDelete('cascade');
            $table->float('temperature')->nullable();
            $table->float('ph')->nullable();
            $table->integer('fish_count')->nullable();
            $table->json('meta')->nullable();
            $table->timestamp('recorded_at')->useCurrent();
            $table->timestamps();
        });
    }
    public function down(){
        Schema::dropIfExists('sensor_readings');
    }
};
