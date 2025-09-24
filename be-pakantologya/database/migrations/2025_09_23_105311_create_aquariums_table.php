<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(){
        Schema::create('aquariums', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('name')->default('My Aquarium');
            $table->string('location')->nullable();
            $table->string('stream_url')->nullable();
            $table->integer('fish_count')->default(0);
            $table->enum('mode', ['auto','manual'])->default('auto');
            $table->timestamps();
        });
    }
    public function down(){
        Schema::dropIfExists('aquariums');
    }
};
