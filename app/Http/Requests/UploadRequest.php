<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Contracts\Validation\Validator;
use Illuminate\Http\Exceptions\HttpResponseException;

/**
 * UploadRequest — Form Request Validation
 *
 * Centralises validation rules so the controller stays clean.
 * On failure, returns a JSON 422 response instead of an HTML redirect,
 * which is what the frontend axios client expects.
 */
class UploadRequest extends FormRequest
{
    /**
     * All API requests are authorised — add auth logic here if needed later.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Validation rules mirror the frontend UserFormType fields.
     */
    public function rules(): array
    {
        return [
            'name'         => ['required', 'string', 'max:255'],
            'dob'          => ['required', 'date', 'before:today'],
            // File is limited to max 10 MB
            'file_upload'  => ['nullable', 'file', 'mimes:pdf,jpg,jpeg,png,gif,bmp,tiff', 'max:10240'],
            'file_content' => ['nullable', 'string'],
        ];
    }

    /**
     * Human-readable field labels used in error messages.
     */
    public function attributes(): array
    {
        return [
            'name'         => 'full name',
            'dob'          => 'date of birth',
            'file_upload'  => 'uploaded file',
            'file_content' => 'extracted text',
        ];
    }

    /**
     * Override the default error response so the frontend always gets JSON,
     * even if the request is missing the Accept: application/json header.
     */
    protected function failedValidation(Validator $validator): never
    {
        throw new HttpResponseException(
            response()->json([
                'message' => 'The given data was invalid.',
                'errors'  => $validator->errors(),
            ], 422)
        );
    }
}
