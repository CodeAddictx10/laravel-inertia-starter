'use client';

import { Cross2Icon, DownloadIcon } from '@radix-ui/react-icons';
import { Table } from '@tanstack/react-table';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTableViewOptions } from './data-table-view-options';

interface DataTableToolbarProps<TData> {
    table: Table<TData>;
    caption?: React.ReactNode;
}

export function DataTableToolbar<TData>({ table, caption }: DataTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0;
    const selectedRows = table.getFilteredSelectedRowModel().rows;
    const hasSelectedRows = selectedRows.length > 0;

    const exportSelectedRows = () => {
        if (selectedRows.length === 0) return;

        // Get visible columns (excluding selection column)
        const visibleColumns = table.getAllColumns().filter(column => 
            column.getCanHide() && column.getIsVisible() && column.id !== 'select'
        );

        // Create CSV header
        const headers = visibleColumns.map(column => column.columnDef.header as string).join(',');
        
        // Create CSV rows
        const csvRows = selectedRows.map(row => {
            return visibleColumns.map(column => {
                const cellValue = row.getValue(column.id);
                // Handle different data types and escape commas
                const value = typeof cellValue === 'string' ? `"${cellValue.replace(/"/g, '""')}"` : cellValue;
                return value;
            }).join(',');
        });

        // Combine header and rows
        const csvContent = [headers, ...csvRows].join('\n');
        
        // Create and download file
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `exported-data-${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex items-center justify-between pt-4">
            {caption || <div className="text-2xl font-semibold"></div>} 

            <div className="flex items-center space-x-2">
                <div className="flex flex-1 items-center space-x-2">
                    <Input
                        placeholder="Filter records..."
                        onChange={(event) => table.setGlobalFilter(String(event.target.value))}
                        className="h-12 w-[150px] lg:w-[250px]"
                    />
                    {isFiltered && (
                        <Button variant="ghost" onClick={() => table.resetColumnFilters()} className="h-8 px-2 lg:px-3">
                            Reset
                            <Cross2Icon className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                    {hasSelectedRows && (
                        <Button 
                            variant="outline" 
                            onClick={exportSelectedRows}
                            className="h-12 px-2 lg:px-3 bg-accent text-accent-foreground"
                        >
                            Export ({selectedRows.length})
                            <DownloadIcon className="ml-2 h-4 w-4" />
                        </Button>
                    )}
                </div>
                <DataTableViewOptions table={table} />
            </div>
        </div>
    );
}
