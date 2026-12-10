<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\Storage;

class TemplateAsset extends Model
{
    protected $table = 'template_assets';

    protected $fillable = [
        'template_id',
        'asset_type',
        'file_path',
        'mime_type',
        'file_size',
        'width',
        'height',
        'viewport',
        'is_primary',
        'created_by',
    ];

    protected $casts = [
        'is_primary' => 'boolean',
        'file_size' => 'integer',
        'width' => 'integer',
        'height' => 'integer',
    ];

    protected $appends = ['url'];

    public function getUrlAttribute(): string
    {
        return url('/api/public/media/' . ltrim($this->file_path, '/'));
    }

    public function template(): BelongsTo
    {
        return $this->belongsTo(InvitationTemplate::class, 'template_id');
    }
}
