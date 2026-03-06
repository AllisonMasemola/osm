<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\UserUploadController;
use App\Http\Controllers\Api\HealthController;

/**
 * API Routes
 *
 * These routes are prefixed with /api and have CORS enabled
 * for consumption by the Next.js frontend
 */

// Health check endpoint
Route::get('/health', [HealthController::class, 'index']);

Route::apiResource('users', UserController::class);
Route::apiResource('upload', UserUploadController::class);
