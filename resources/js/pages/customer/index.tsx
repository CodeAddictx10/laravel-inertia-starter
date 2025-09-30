import { columns, User } from './columns';
import { DataTable } from '@/components/table/data-table';
import { Badge } from '@/components/ui/badge';
import AppLayout from '@/layouts/app-layout';

const breadcrumbs = [
    { title: 'Customers', href: route('customers.index') },
];

export default function Index({ data }: { data: User[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="p-4">
                <DataTable
                    columns={columns}
                    data={data}
                    caption={
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-2">
                                <p className="text-2xl font-semibold">Users</p>
                                <Badge variant="outline" className="text-gray-800 font-normal">
                                    {data.length} in total
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">Below is a list of all users registered</p>
                        </div>
                    }
                />
            </div>
        </AppLayout>
    );
}
