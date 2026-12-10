<?php

namespace App\Jobs;

use App\Models\InvitationTemplate;
use App\Models\TemplateAsset;
use App\Models\TemplateScreenshotJob;
use App\Services\TemplateRegistryWhitelist;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\Process\Process;

class CaptureTemplateScreenshotJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $timeout = 90;

    public function __construct(
        public int $jobId,
        public int $scrollY = 0,
        public bool $openCover = false
    ) {
    }

    public function handle(): void
    {
        $job = TemplateScreenshotJob::find($this->jobId);
        if (!$job) {
            return;
        }

        $template = InvitationTemplate::find($job->template_id);
        if (!$template) {
            $job->update([
                'status' => 'failed',
                'error_message' => 'Template tidak ditemukan.',
                'completed_at' => now(),
            ]);
            return;
        }

        if (!TemplateRegistryWhitelist::isValid($template->registry_key)) {
            $job->update([
                'status' => 'failed',
                'error_message' => "Registry key '{$template->registry_key}' tidak terdaftar atau tidak valid.",
                'completed_at' => now(),
            ]);
            return;
        }

        $job->update([
            'status' => 'processing',
            'started_at' => now(),
            'error_message' => null,
        ]);

        try {
            $frontendBase = rtrim(env('FRONTEND_PREVIEW_BASE_URL', 'http://localhost:5173'), '/');
            $parsed = parse_url($frontendBase);
            $host = $parsed['host'] ?? '';
            if (!in_array($host, ['localhost', '127.0.0.1'], true)) {
                throw new \RuntimeException('Preview host tidak diizinkan oleh kebijakan keamanan SSRF.');
            }

            $previewUrl = "{$frontendBase}/template-preview/{$template->slug}?screenshot=1&registry=" . urlencode($template->registry_key);

            $relDir = "templates/{$template->slug}/screenshots";
            Storage::disk('public')->makeDirectory($relDir);
            $filename = 'original-' . now()->format('YmdHis') . '-' . Str::random(5) . '.jpg';
            $relPath = "{$relDir}/{$filename}";
            $absPath = Storage::disk('public')->path($relPath);

            $workerScript = base_path('../scripts/screenshot-worker.mjs');
            if (!file_exists($workerScript)) {
                throw new \RuntimeException('Playwright worker script tidak ditemukan.');
            }

            $env = array_merge($_ENV, $_SERVER, [
                'SystemRoot' => getenv('SystemRoot') ?: 'C:\\Windows',
                'WINDIR' => getenv('WINDIR') ?: 'C:\\Windows',
                'TEMP' => getenv('TEMP') ?: sys_get_temp_dir(),
                'TMP' => getenv('TMP') ?: sys_get_temp_dir(),
                'USERPROFILE' => getenv('USERPROFILE') ?: (getenv('HOMEDRIVE') . getenv('HOMEPATH')),
                'LOCALAPPDATA' => getenv('LOCALAPPDATA') ?: ((getenv('USERPROFILE') ?: '') . '\\AppData\\Local'),
                'PATH' => getenv('PATH') ?: '',
            ]);
            // Filter to scalar string values only for Symfony Process
            $cleanEnv = [];
            foreach ($env as $k => $v) {
                if (is_string($k) && is_scalar($v)) {
                    $cleanEnv[$k] = (string) $v;
                }
            }

            $process = new Process(
                [
                    'node',
                    $workerScript,
                    '--url=' . $previewUrl,
                    '--viewport=' . $job->viewport,
                    '--mode=' . $job->screenshot_mode,
                    '--scrollY=' . max(0, $this->scrollY),
                    '--openCover=' . ($this->openCover ? '1' : '0'),
                    '--out=' . $absPath,
                ],
                base_path('..'),
                $cleanEnv
            );
            $process->setTimeout(75);
            $process->run();

            if (!$process->isSuccessful() || !file_exists($absPath)) {
                $err = trim($process->getErrorOutput() ?: $process->getOutput() ?: 'Playwright gagal mengambil screenshot.');
                throw new \RuntimeException($err);
            }

            $meta = @json_decode(trim($process->getOutput()), true);
            $imgInfo = @getimagesize($absPath);
            $width = (int) ($meta['width'] ?? ($imgInfo[0] ?? 0));
            $height = (int) ($meta['height'] ?? ($imgInfo[1] ?? 0));
            $fileSize = (int) filesize($absPath);

            $asset = TemplateAsset::create([
                'template_id' => $template->id,
                'asset_type' => 'original_screenshot',
                'file_path' => $relPath,
                'mime_type' => 'image/jpeg',
                'file_size' => $fileSize,
                'width' => $width,
                'height' => $height,
                'viewport' => $job->viewport,
                'is_primary' => false,
                'created_by' => $job->requested_by,
            ]);

            $template->update([
                'last_screenshot_at' => now(),
            ]);

            $job->update([
                'status' => 'completed',
                'result_asset_id' => $asset->id,
                'completed_at' => now(),
            ]);
        } catch (\Throwable $e) {
            $job->update([
                'status' => 'failed',
                'error_message' => Str::limit($e->getMessage(), 1000),
                'completed_at' => now(),
            ]);
        }
    }
}
