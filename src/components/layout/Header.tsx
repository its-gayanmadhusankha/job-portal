'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth/auth-context';
import { Button } from '@/components/ui/Button';
import { UserRole } from '@/types';
import { Briefcase, LogOut, User, LayoutDashboard } from 'lucide-react';

export const Header = () => {
    const { user, signOut } = useAuth();

    const getDashboardLink = () => {
        if (!user) return '/login';
        switch (user.role) {
            case UserRole.JOB_SEEKER:
                return '/dashboard/job-seeker';
            case UserRole.EMPLOYER:
                return '/dashboard/employer';
            case UserRole.ADMIN:
                return '/admin';
            default:
                return '/';
        }
    };

    return (
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <Briefcase className="w-8 h-8 text-blue-600" />
                        <span className="text-xl font-bold text-gray-900">JobHub<span className="text-blue-600">LK</span></span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        <Link href="/jobs" className="text-gray-700 hover:text-blue-600 transition-colors">
                            Jobs
                        </Link>
                        <Link href="/companies" className="text-gray-700 hover:text-blue-600 transition-colors">
                            Companies
                        </Link>
                    </nav>

                    {/* Auth Section */}
                    <div className="flex items-center gap-3">
                        {user ? (
                            <>
                                <Link href={getDashboardLink()}>
                                    <Button variant="ghost" size="sm">
                                        <LayoutDashboard className="w-4 h-4 mr-2" />
                                        Dashboard
                                    </Button>
                                </Link>
                                <Button variant="outline" size="sm" onClick={signOut}>
                                    <LogOut className="w-4 h-4 mr-2" />
                                    Sign Out
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login">
                                    <Button variant="ghost" size="sm">Sign In</Button>
                                </Link>
                                <Link href="/register">
                                    <Button size="sm">Get Started</Button>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};
