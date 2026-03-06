<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

/**
 * Upload Model
 *
 * Represents a single user submission from the frontend upload form.
 *
 * @property int         $id
 * @property string      $name
 * @property string      $dob           Date of birth (YYYY-MM-DD)
 * @property string|null $file_upload   Stored path relative to the public disk
 * @property string|null $file_content  OCR-extracted text from the uploaded file
 * @property \Carbon\Carbon $created_at
 * @property \Carbon\Carbon $updated_at
 */
class Upload extends Model
{
    use HasFactory;

    protected $table = 'uploads';

    /**
     * Mass-assignable fields.
     * These map directly to the columns written by UploadController::store().
     */
    protected $fillable = [
        'name',
        'dob',
        'file_upload',
        'file_content',
    ];

    /**
     * Cast dob to a Carbon date so callers can call ->dob->diffInYears(now())
     * if they ever need server-side age calculation.
     */
    protected $casts = [
        'dob' => 'date:Y-m-d',
    ];
}
