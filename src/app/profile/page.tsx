"use client";

import AppLayout from "@/components/app-layout";
import { useAuth } from "@/hooks/use-auth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LogOut } from "lucide-react";
import { MobileHeader } from "@/components/app-sidebar";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
    return null;
  }

  return (
    <AppLayout>
      <MobileHeader />
      <div className="container mx-auto p-4 md:p-8">
        <div className="mb-8">
          <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground">
            User Profile
          </h1>
          <p className="mt-2 text-muted-foreground">
            Manage your account details.
          </p>
        </div>

        <Card className="mx-auto max-w-lg">
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center space-x-4">
              <Avatar className="h-20 w-20">
                <AvatarImage src={`https://avatar.vercel.sh/${user.email}.png`} alt={user.name} />
                <AvatarFallback className="text-3xl">{user.name?.[0].toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="space-y-1">
                <p className="text-xl font-semibold">{user.name}</p>
                <p className="text-muted-foreground">{user.email}</p>
              </div>
            </div>
            
            <Button 
                variant="outline"
                className="w-full"
                onClick={logout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Log Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
