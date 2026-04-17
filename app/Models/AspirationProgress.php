<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AspirationProgress extends Model
{
    protected $fillable = ['aspiration_id', 'progress_note'];

    // Kita matikan update_at karena progres biasanya hanya dicatat (created)
    public const UPDATED_AT = null; 

    public function aspiration()
    {
        return $this->belongsTo(Aspiration::class);
    }
}