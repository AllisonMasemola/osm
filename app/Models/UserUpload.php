<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserUpload extends Model
{
    protected $fillable = [
        'name',
        'dob',
        'file_upload',
        'file_content',
    ];
}
