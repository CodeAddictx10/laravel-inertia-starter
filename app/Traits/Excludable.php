<?php

declare(strict_types=1);

namespace App\Traits;

use Illuminate\Database\Eloquent\Builder;

trait Excludable
{
    /**
     * Exclude an array of elements from the select query.
     *
     * @param  array<int, string>|null  $columns
     * @return mixed
     */
    public function scopeExclude(Builder $query, ?array $columns = null): Builder
    {
        return $query->addSelect(array_diff($this->getTableColumns(), (array) ($columns ?? $this->exclude)));
    }

    /**
     * Get the array of columns
     *
     * @return array<int, string>
     */
    private function getTableColumns(): array
    {
        return cache()->store('file')->remember('exclude:'.$this->getTable(), 60 * 60 * 24 * 7, fn () => $this->getConnection()->getSchemaBuilder()->getColumnListing($this->getTable()));
    }
}
