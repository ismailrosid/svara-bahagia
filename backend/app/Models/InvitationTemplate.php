<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class InvitationTemplate extends Model
{
    use SoftDeletes;

    protected $table = 'invitation_templates';

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'category',
        'registry_key',
        'thumbnail',
        'catalogue_thumbnail_path',
        'preview_url',
        'description',
        'tier',
        'template_type',
        'price',
        'badge',
        'is_featured',
        'sort_order',
        'status',
        'last_screenshot_at',
        'published_at',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'price' => 'integer',
        'sort_order' => 'integer',
        'last_screenshot_at' => 'datetime',
        'published_at' => 'datetime',
    ];

    public function assets(): HasMany
    {
        return $this->hasMany(TemplateAsset::class, 'template_id')->orderBy('created_at')->orderBy('id');
    }

    public function screenshotJobs(): HasMany
    {
        return $this->hasMany(TemplateScreenshotJob::class, 'template_id')->orderByDesc('created_at');
    }
}
