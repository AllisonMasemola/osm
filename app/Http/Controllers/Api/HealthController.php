<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

/**
 * Health Check Controller
 * 
 * Provides endpoints to check API and database health
 */
class HealthController extends Controller
{
  /**
   * Check API health status
   * 
   * @return JsonResponse
   */
  public function index(): JsonResponse
  {
    try {
      // Check database connection
      DB::connection()->getPdo();
      $dbStatus = 'connected';
    } catch (\Exception $e) {
      $dbStatus = 'disconnected';
    }

    return response()->json([
      'status' => 'ok',
      'message' => 'Laravel API is running',
      'timestamp' => now()->toIso8601String(),
      'database' => $dbStatus,
      'environment' => config('app.env'),
    ]);
  }
}
