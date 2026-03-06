<?php

namespace App\Http\Requests\UsersUpload;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Rules\Unique;

class StoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'dob' => 'required|date|before:today',
            'file_content' => 'sometimes|string',
            'file_upload' => 'sometimes|file|mimes:jpg,jpeg,png,pdf|max:2048',
        ];
    }
}
