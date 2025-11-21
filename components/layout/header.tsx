'use client';

import { Bell, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

interface DashboardHeaderProps {
    user?: {
        name?: string;
        email?: string;
    };
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
    const initials = user?.name
        ?.split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase() || 'U';

    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-700 bg-slate-900/95 backdrop-blur supports-[backdrop-filter]:bg-slate-900/60 px-6">
            {/* Search */}
            <div className="flex items-center flex-1 max-w-md">
                <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <Input
                        type="search"
                        placeholder="Search transactions..."
                        className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-400"
                    />
                </div>
            </div>

            {/* Right section */}
            <div className="flex items-center space-x-4">
                <Button
                    variant="ghost"
                    size="icon"
                    className="text-slate-400 hover:text-white hover:bg-slate-800/50"
                >
                    <Bell className="h-5 w-5" />
                </Button>

                <div className="flex items-center space-x-3">
                    <div className="text-right">
                        <p className="text-sm font-medium text-white">{user?.name || 'User'}</p>
                        <p className="text-xs text-slate-400">{user?.email}</p>
                    </div>
                    <Avatar className="h-10 w-10 bg-gradient-to-br from-purple-500 to-pink-500">
                        <AvatarFallback className="bg-transparent text-white font-semibold">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </header>
    );
}
