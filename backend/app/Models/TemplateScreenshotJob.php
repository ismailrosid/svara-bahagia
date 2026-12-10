<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class TemplateScreenshotJob extends Model
{
    protected $table = 'template_screenshot_jobs';

    protected $fillable = [
        'template_id',
        'requested_by',
        'viewport',
        'screenshot_mode',
        'status',
        'error_message',
        'result_asset_id',
        'started_at',
        'completed_at',
    ];

    protected $casts = [
        'started_at' => 'datetime',
        'completed_at' => 'datetime',
    ];

    public function template(): BelongsTo
    {
        return $this->belongsTo(InvitationTemplate::class, 'template_id');
    }

    public function resultAsset(): BelongsTo
    {
        return $this->belongsTo(TemplateAsset::class, 'result_asset_id');
    }
}
