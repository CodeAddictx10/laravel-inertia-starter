<?php

declare(strict_types=1);

namespace App\Traits;

use Illuminate\Database\Eloquent\Casts\Attribute;

trait PriceAttribute
{
    /**
     * This convert price from kobo to naira
     */
    protected function price(): Attribute
    {
        return Attribute::make(
            get: fn (int $value) => (float) bcmath('div', [$value, 100], 2),
            set: fn (float|int $value) => (int) bcmath('mul', [$value, 100], 0)
        );
    }
}
