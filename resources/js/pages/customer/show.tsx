import AppLayout from "@/layouts/app-layout";
import { TUser } from "@/types";
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { CheckCircle, User, Car, ShoppingCart, CreditCard, MapPin, Package } from 'lucide-react';


export default function Show({ data }: { data: TUser }) {
  const breadcrumbs = [
      { title: 'Customers', href: route('customers.index') },
      { title: `${data.name}`, href: route('customers.show', { id: data.id }) },
  ];
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <div className="min-h-screen bg-background p-6 flex justify-start">
                <div className="max-w-7xl space-y-6">
                    {/* Main Profile Card */}
                    <Card className="p-8">
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                            {/* Profile Section */}
                            <div className="space-y-6">
                                <div className="flex flex-col items-center space-y-4 lg:items-start">
                                    <Avatar className="h-24 w-24">
                                        <AvatarFallback className="bg-muted text-2xl">SB</AvatarFallback>
                                    </Avatar>

                                    <div className="space-y-2 text-center lg:text-left">
                                        <div className="flex items-center justify-center gap-2 lg:justify-start">
                                            <h1 className="text-2xl font-semibold text-foreground">Samuel Banjo</h1>
                                            <CheckCircle className="text-success h-5 w-5 fill-current" />
                                        </div>
                                        <p className="text-muted-foreground">Sammybanjo1998@gmail.com</p>
                                        <p className="text-muted-foreground">+234 819 493 4032</p>
                                    </div>

                                    <div className="flex w-full gap-3">
                                        <Button variant="outline" className="flex-1">
                                            Disable Account
                                        </Button>
                                        <Button variant="destructive" className="flex-1">
                                            Button Here
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Other Info Section */}
                            <div className="space-y-6">
                                <h2 className="text-lg font-semibold text-foreground">OTHER INFO</h2>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <User className="h-5 w-5 text-muted-foreground" />
                                            <span className="text-muted-foreground">User ID</span>
                                        </div>
                                        <span className="font-semibold text-foreground">EASE1200902</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <Car className="h-5 w-5 text-muted-foreground" />
                                            <span className="text-muted-foreground">Total Service</span>
                                        </div>
                                        <span className="font-semibold text-foreground">250</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <ShoppingCart className="h-5 w-5 text-muted-foreground" />
                                            <span className="text-muted-foreground">Total Orders</span>
                                        </div>
                                        <span className="font-semibold text-foreground">120</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <CreditCard className="h-5 w-5 text-muted-foreground" />
                                            <span className="text-muted-foreground">Total Spent</span>
                                        </div>
                                        <span className="font-semibold text-foreground">₦ 190,000</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <MapPin className="h-5 w-5 text-muted-foreground" />
                                            <span className="text-muted-foreground">Region</span>
                                        </div>
                                        <span className="font-semibold text-foreground">Lagos, Nigeria</span>
                                    </div>
                                </div>
                            </div>

                            {/* Address Section */}
                            <div className="space-y-6">
                                <h2 className="text-lg font-semibold text-foreground">ADDRESS</h2>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Street</span>
                                        <span className="font-semibold text-foreground">Address Street</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">City</span>
                                        <span className="font-semibold text-foreground">Ikeja</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">State</span>
                                        <span className="font-semibold text-foreground">Lagos</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Transmission</span>
                                        <span className="font-semibold text-foreground">Auto</span>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-muted-foreground">Fuel</span>
                                        <span className="font-semibold text-foreground">Petrol</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>

                    {/* Tabs Section */}
                    <Tabs defaultValue="overview" className="w-full">
                        <TabsList className="grid w-full grid-cols-3 lg:w-fit lg:grid-cols-3">
                            <TabsTrigger value="overview" className="flex items-center gap-2">
                                <User className="h-4 w-4" />
                                Overview
                            </TabsTrigger>
                            <TabsTrigger value="services" className="flex items-center gap-2">
                                <Car className="h-4 w-4" />
                                Services
                            </TabsTrigger>
                            <TabsTrigger value="orders" className="flex items-center gap-2">
                                <Package className="h-4 w-4" />
                                Orders
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="overview" className="mt-6">
                            <Card className="p-6">
                                <h3 className="mb-4 text-lg font-semibold">User Overview</h3>
                                <p className="text-muted-foreground">Detailed overview information would be displayed here.</p>
                            </Card>
                        </TabsContent>

                        <TabsContent value="services" className="mt-6">
                            <Card className="p-6">
                                <h3 className="mb-4 text-lg font-semibold">Services History</h3>
                                <p className="text-muted-foreground">Service history and details would be displayed here.</p>
                            </Card>
                        </TabsContent>

                        <TabsContent value="orders" className="mt-6">
                            <Card className="p-6">
                                <h3 className="mb-4 text-lg font-semibold">Order History</h3>
                                <p className="text-muted-foreground">Order history and tracking information would be displayed here.</p>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>
        </AppLayout>
    );
}