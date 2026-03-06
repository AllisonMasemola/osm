<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserUpload;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;
use App\Http\Requests\UsersUpload\StoreRequest;
use App\Http\Requests\UsersUpload\UpdateRequest;

/**
 * User API Controller
 *
 * Handles CRUD operations for users via RESTful API
 * Follows Laravel best practices with proper validation and error handling
 */
class UserUploadController extends Controller
{
    /**
     * Display a listing of users
     *
     * @return JsonResponse
     */
    public function index(): JsonResponse
    {
        try {
            // Select users and return the values from the selected columns
            $users = UserUpload::select(['id', 'name', 'dob', 'file_upload', 'file_content', 'created_at'])
                ->latest()
                ->get();

            // Send the result back to the frontend as a json sting
            return response()->json([
                'success' => true,
                'data' => $users,
                'message' => 'User data retrieved successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to retrieve user data',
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
            $validated = $request->validated();

            if ($request->hasFile('file_upload')) {
                $path = $request->file('file_upload')->store('user-uploads', 'public');
                $validated['file_upload'] = $path;
            }

            $user = UserUpload::create($validated); // Insert the request inside the database

            return response()->json([
                'success' => true,
                'data' => $user->only(['id', 'name', 'dob', 'file_upload', 'file_content', 'created_at']),
                'message' => 'User created successfully'
            ], 201);

        } catch (\Exception $e) {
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
            $user = UserUpload::findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => $user->only(['id', 'name', 'dob', 'file_upload', 'file_content', 'created_at']),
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
            $user = UserUpload::findOrFail($id);
            $validated = $request->validated();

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
                'data' => $user->only(['id', 'name', 'dob', 'file_upload', 'file_content', 'created_at']),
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
            $user = UserUpload::findOrFail($id);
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
