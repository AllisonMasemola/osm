<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use App\Http\Requests\Users\StoreRequest;
use App\Http\Requests\Users\UpdateRequest;

/**
 * User API Controller
 *
 * Handles CRUD operations for users via RESTful API
 * Follows Laravel best practices with proper validation and error handling
 */
class UserController extends Controller
{
  /**
   * Display a listing of users
   *
   * @return JsonResponse
   */
  public function index(): JsonResponse
  {
    try {
      // Return all users from the database
      $users = User::select(['id', 'name', 'email', 'created_at'])
        ->latest()
        ->get();

      return response()->json([
        'success' => true,
        'data' => $users,
        'message' => 'Users retrieved successfully'
      ]);
    } catch (\Exception $e) {
      return response()->json([
        'success' => false,
        'message' => 'Failed to retrieve users',
        'error' => $e->getMessage()
      ], 500);
    }
  }

  /**
   * Store a newly created user
   *
   * @param Request $request
   * @return JsonResponse
   */
  public function store(StoreRequest $request): JsonResponse
  {
    try {
      // Create user
      // NOTE: I cast the password so that Laravel will automatically hash it using the mutator defined in the User model
        $user = User::create($request->validated());

      return response()->json([
        'success' => true,
        'data' => $user->only(['id', 'name', 'email', 'created_at']),
        'message' => 'User created successfully'
      ], 201);

    } catch (\Exception $e) {
      //  return an error
      return response()->json([
        'success' => false,
        'message' => 'Failed to create user',
        'error' => $e->getMessage()
      ], 500);
    }
  }

  /**
   * Display the specified user
   *
   * @param int $id
   * @return JsonResponse
   */
  public function show(int $id): JsonResponse
  {
    try {
      $user = User::findOrFail($id);

      return response()->json([
        'success' => true,
        'data' => $user->only(['id', 'name', 'email', 'created_at']),
        'message' => 'User retrieved successfully'
      ]);

    } catch (\Exception $e) {
      return response()->json([
        'success' => false,
        'message' => 'Failed to retrieve user',
        'error' => $e->getMessage()
      ], 500);
    }
  }

  /**
   * Update the specified user
   *
   * @param Request $request
   * @param int $id
   * @return JsonResponse
   */
  public function update(UpdateRequest $request, int $id): JsonResponse
  {
    try {
      $user = User::findOrFail($id);

      // Validate incoming request
      $validated = $request->validate();

      // Update user fields
      if (isset($validated['name'])) {
        $user->name = $validated['name'];
      }
      if (isset($validated['email'])) {
        $user->email = $validated['email'];
      }
      if (isset($validated['password'])) {
        $user->password = Hash::make($validated['password']);
      }

      $user->save();

      return response()->json([
        'success' => true,
        'data' => $user->only(['id', 'name', 'email', 'created_at']),
        'message' => 'User updated successfully'
      ]);

    } catch (ValidationException $e) {
      return response()->json([
        'success' => false,
        'message' => 'Validation failed',
        'errors' => $e->errors()
      ], 422);

    } catch (\Exception $e) {
      return response()->json([
        'success' => false,
        'message' => 'Failed to update user',
        'error' => $e->getMessage()
      ], 500);
    }
  }

  /**
   * Remove the specified user
   *
   * @param int $id
   * @return JsonResponse
   */
  public function destroy(int $id): JsonResponse
  {
    try {
      $user = User::findOrFail($id);
      $user->delete();

      return response()->json([
        'success' => true,
        'message' => 'User deleted successfully'
      ]);

    } catch (\Exception $e) {
      return response()->json([
        'success' => false,
        'message' => 'Failed to delete user',
        'error' => $e->getMessage()
      ], 500);
    }
  }
}
