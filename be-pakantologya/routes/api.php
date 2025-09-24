<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\FeedingScheduleController;
use App\Http\Controllers\Api\FeedingControlController;
use App\Http\Controllers\Api\AiMonitoringController;
use App\Http\Controllers\Api\StatisticsController;

// 🔹 Auth (tanpa middleware, bisa diakses bebas)
Route::post('/signup', [AuthController::class, 'signup']);
Route::post('/login', [AuthController::class, 'login']);

// 🔹 Protected routes (butuh login / Sanctum token)
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', function () {
        return Auth::user();
    });

    Route::post('/logout', function (Request $request) {
        $request->user()->tokens()->delete();
        return response()->json(['message' => 'Logout berhasil']);
    });

    // Aquarium Routes
    Route::get('/aquariums/{aquarium}/status', [DashboardController::class,'status']);

    Route::get('/aquariums/{aquarium}/schedules', [FeedingScheduleController::class,'index']);
    Route::post('/aquariums/{aquarium}/schedules', [FeedingScheduleController::class,'store']);
    Route::put('/schedules/{schedule}', [FeedingScheduleController::class,'update']);
    Route::delete('/schedules/{schedule}', [FeedingScheduleController::class,'destroy']);

    Route::post('/aquariums/{aquarium}/feed', [FeedingControlController::class,'trigger']);
    Route::get('/aquariums/{aquarium}/feeding/history', [FeedingControlController::class,'history']);
    Route::get('/aquariums/{aquarium}/feeding/graph', [FeedingControlController::class,'graph']);

    Route::post('/aquariums/{aquarium}/ai/frame', [AiMonitoringController::class,'pushFrame']);
    Route::get('/aquariums/{aquarium}/ai/latest', [AiMonitoringController::class,'latest']);
    Route::get('/aquariums/{aquarium}/ai/alerts', [AiMonitoringController::class,'alerts']);

    Route::get('/aquariums/{aquarium}/stats', [StatisticsController::class,'summary']);
});
