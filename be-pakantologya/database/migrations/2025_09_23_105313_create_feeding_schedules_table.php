<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('feeding_schedules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aquarium_id')->constrained()->onDelete('cascade');
            $table->time('time');
            $table->integer('grams')->default(5);
            $table->string('repeat')->default('daily'); // daily, weekdays, weekend, custom
            $table->json('custom_days')->nullable(); // [1,3,5]
            $table->boolean('enabled')->default(true);
            $table->string('label')->nullable();
            $table->timestamps();
        });
    }
    public function down(){
        Schema::dropIfExists('feeding_schedules');
    }
};
