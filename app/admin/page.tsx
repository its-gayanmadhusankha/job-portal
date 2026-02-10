'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/lib/auth/auth-context';
import { UserRole } from '@/types';
import { Users, Briefcase, FileText, Shield, CheckCircle, XCircle } from 'lucide-react';

export default function AdminDashboard() {
    const router = useRouter();
    const { user, loading } = useAuth();

    useEffect(() => {
        if (!loading && (!user || user.role !== UserRole.ADMIN)) {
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
        { label: 'Total Users', value: '5,234', icon: Users, color: 'text-blue-600' },
        { label: 'Active Jobs', value: '1,200', icon: Briefcase, color: 'text-green-600' },
        { label: 'Applications', value: '2,800', icon: FileText, color: 'text-purple-600' },
        { label: 'Pending Reviews', value: '15', icon: Shield, color: 'text-yellow-600' },
    ];

    const pendingEmployers = [
        {
            id: '1',
            companyName: 'Tech Solutions Lanka',
            email: 'contact@techsolutions.lk',
            submittedAt: '2 days ago'
        },
        {
            id: '2',
            companyName: 'Digital Marketing Hub',
            email: 'info@digitalmarketing.lk',
            submittedAt: '1 day ago'
        },
    ];

    const pendingJobs = [
        {
            id: '1',
            title: 'Senior Developer',
            company: 'Tech Solutions Lanka',
            postedAt: '1 day ago'
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                        <p className="text-gray-600">Manage users, jobs, and applications</p>
                    </div>

                    {/* Stats */}
                    <div className="grid md:grid-cols-4 gap-6 mb-8">
                        {stats.map((stat) => (
                            <Card key={stat.label}>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                                    </div>
                                    <stat.icon className={`w-10 h-10 ${stat.color}`} />
                                </div>
                            </Card>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-6">
                        {/* Pending Employers */}
                        <Card>
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold">Pending Employer Approvals</h2>
                                <Link href="/admin/employers">
                                    <Button variant="ghost" size="sm">View All</Button>
                                </Link>
                            </div>

                            <div className="space-y-3">
                                {pendingEmployers.map((employer) => (
                                    <div key={employer.id} className="border border-gray-200 rounded-lg p-4">
                                        <div className="mb-3">
                                            <h3 className="font-semibold text-gray-900">{employer.companyName}</h3>
                                            <p className="text-sm text-gray-600">{employer.email}</p>
                                            <p className="text-xs text-gray-500 mt-1">Submitted {employer.submittedAt}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" className="flex-1">
                                                <CheckCircle className="w-4 h-4 mr-1" />
                                                Approve
                                            </Button>
                                            <Button size="sm" variant="danger" className="flex-1">
                                                <XCircle className="w-4 h-4 mr-1" />
                                                Reject
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>

                        {/* Pending Jobs */}
                        <Card>
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-semibold">Pending Job Approvals</h2>
                                <Link href="/admin/jobs">
                                    <Button variant="ghost" size="sm">View All</Button>
                                </Link>
                            </div>

                            <div className="space-y-3">
                                {pendingJobs.map((job) => (
                                    <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                                        <div className="mb-3">
                                            <h3 className="font-semibold text-gray-900">{job.title}</h3>
                                            <p className="text-sm text-gray-600">{job.company}</p>
                                            <p className="text-xs text-gray-500 mt-1">Posted {job.postedAt}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" className="flex-1">
                                                View Details
                                            </Button>
                                            <Button size="sm" className="flex-1">
                                                <CheckCircle className="w-4 h-4 mr-1" />
                                                Approve
                                            </Button>
                                            <Button size="sm" variant="danger" className="flex-1">
                                                <XCircle className="w-4 h-4 mr-1" />
                                                Reject
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>

                    {/* Quick Links */}
                    <div className="mt-6">
                        <Card>
                            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                            <div className="grid md:grid-cols-3 gap-3">
                                <Link href="/admin/users">
                                    <Button variant="outline" className="w-full">
                                        <Users className="w-4 h-4 mr-2" />
                                        Manage Users
                                    </Button>
                                </Link>
                                <Link href="/admin/employers">
                                    <Button variant="outline" className="w-full">
                                        <Shield className="w-4 h-4 mr-2" />
                                        Review Employers
                                    </Button>
                                </Link>
                                <Link href="/admin/jobs">
                                    <Button variant="outline" className="w-full">
                                        <Briefcase className="w-4 h-4 mr-2" />
                                        Review Jobs
                                    </Button>
                                </Link>
                            </div>
                        </Card>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
