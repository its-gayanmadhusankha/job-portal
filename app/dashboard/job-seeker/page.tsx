'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/lib/auth/auth-context';
import { UserRole } from '@/types';
import { Briefcase, FileText, Bookmark, User, TrendingUp } from 'lucide-react';

export default function JobSeekerDashboard() {
    const router = useRouter();
    const { user, loading } = useAuth();

    useEffect(() => {
        if (!loading && (!user || user.role !== UserRole.JOB_SEEKER)) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return null;
    }

    const stats = [
        { label: 'Applications', value: '12', icon: FileText, color: 'text-blue-600' },
        { label: 'Saved Jobs', value: '8', icon: Bookmark, color: 'text-green-600' },
        { label: 'Profile Views', value: '45', icon: TrendingUp, color: 'text-purple-600' },
    ];

    const recentApplications = [
        {
            id: '1',
            jobTitle: 'Senior Full Stack Developer',
            company: 'Tech Solutions Lanka',
            appliedAt: '2 days ago',
            status: 'pending'
        },
        {
            id: '2',
            jobTitle: 'UI/UX Designer',
            company: 'Creative Studio',
            appliedAt: '1 week ago',
            status: 'shortlisted'
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
                        <p className="text-gray-600">Here's what's happening with your job search</p>
                    </div>

                    {/* Stats */}
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                        {stats.map((stat) => (
                            <Card key={stat.label}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                                        <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                                    </div>
                                    <stat.icon className={`w-12 h-12 ${stat.color}`} />
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Recent Applications */}
                            <Card>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xl font-semibold">Recent Applications</h2>
                                    <Link href="/dashboard/job-seeker/applications">
                                        <Button variant="ghost" size="sm">View All</Button>
                                    </Link>
                                </div>

                                <div className="space-y-3">
                                    {recentApplications.map((app) => (
                                        <div key={app.id} className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{app.jobTitle}</h3>
                                                    <p className="text-sm text-gray-600">{app.company}</p>
                                                </div>
                                                <Badge variant={app.status === 'shortlisted' ? 'success' : 'default'}>
                                                    {app.status}
                                                </Badge>
                                            </div>
                                            <p className="text-sm text-gray-500">Applied {app.appliedAt}</p>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Recommended Jobs */}
                            <Card>
                                <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
                                <div className="space-y-3">
                                    <Link href="/jobs/1" className="block border border-gray-200 rounded-lg p-4 hover:border-blue-500 transition-colors">
                                        <h3 className="font-semibold text-gray-900 mb-1">Frontend Developer</h3>
                                        <p className="text-sm text-gray-600 mb-2">Digital Agency LK</p>
                                        <div className="flex gap-2">
                                            <Badge variant="info" size="sm">Remote</Badge>
                                            <Badge size="sm">IT</Badge>
                                        </div>
                                    </Link>
                                </div>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Profile Completion */}
                            <Card>
                                <h3 className="font-semibold mb-3">Profile Completion</h3>
                                <div className="mb-3">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span>75% Complete</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                                    </div>
                                </div>
                                <Link href="/dashboard/job-seeker/profile">
                                    <Button variant="outline" size="sm" className="w-full">
                                        Complete Profile
                                    </Button>
                                </Link>
                            </Card>

                            {/* Quick Actions */}
                            <Card>
                                <h3 className="font-semibold mb-3">Quick Actions</h3>
                                <div className="space-y-2">
                                    <Link href="/jobs">
                                        <Button variant="outline" className="w-full justify-start">
                                            <Briefcase className="w-4 h-4 mr-2" />
                                            Browse Jobs
                                        </Button>
                                    </Link>
                                    <Link href="/dashboard/job-seeker/saved-jobs">
                                        <Button variant="outline" className="w-full justify-start">
                                            <Bookmark className="w-4 h-4 mr-2" />
                                            Saved Jobs
                                        </Button>
                                    </Link>
                                    <Link href="/dashboard/job-seeker/profile">
                                        <Button variant="outline" className="w-full justify-start">
                                            <User className="w-4 h-4 mr-2" />
                                            Edit Profile
                                        </Button>
                                    </Link>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
