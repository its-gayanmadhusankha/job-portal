'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useAuth } from '@/lib/auth/auth-context';
import { UserRole } from '@/types';
import { Briefcase, Users, FileText, Plus, AlertCircle } from 'lucide-react';

export default function EmployerDashboard() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user, loading } = useAuth();
    const isPending = searchParams.get('pending') === 'true';

    useEffect(() => {
        if (!loading && (!user || user.role !== UserRole.EMPLOYER)) {
            router.push('/login');
        }
    }, [user, loading, router]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!user) {
        return null;
    }

    // Mock data - in production, fetch from Firestore
    const stats = [
        { label: 'Active Jobs', value: '5', icon: Briefcase, color: 'text-blue-600' },
        { label: 'Total Applications', value: '34', icon: Users, color: 'text-green-600' },
        { label: 'Pending Review', value: '12', icon: FileText, color: 'text-yellow-600' },
    ];

    const activeJobs = [
        {
            id: '1',
            title: 'Senior Full Stack Developer',
            status: 'approved',
            applications: 12,
            postedAt: '2 days ago'
        },
        {
            id: '2',
            title: 'Marketing Manager',
            status: 'pending',
            applications: 0,
            postedAt: '1 day ago'
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Pending Approval Notice */}
                    {isPending && (
                        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="font-semibold text-yellow-900 mb-1">Account Under Review</h3>
                                <p className="text-sm text-yellow-800">
                                    Your employer account is currently being reviewed by our admin team. You'll be able to post jobs once your account is approved. This usually takes 1-2 business days.
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
                            <p className="text-gray-600">Manage your jobs and applications</p>
                        </div>
                        <Link href="/dashboard/employer/jobs/new">
                            <Button>
                                <Plus className="w-4 h-4 mr-2" />
                                Post New Job
                            </Button>
                        </Link>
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
                            {/* Active Jobs */}
                            <Card>
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xl font-semibold">Your Job Posts</h2>
                                    <Link href="/dashboard/employer/jobs">
                                        <Button variant="ghost" size="sm">View All</Button>
                                    </Link>
                                </div>

                                <div className="space-y-3">
                                    {activeJobs.map((job) => (
                                        <div key={job.id} className="border border-gray-200 rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-2">
                                                <div>
                                                    <h3 className="font-semibold text-gray-900">{job.title}</h3>
                                                    <p className="text-sm text-gray-500">Posted {job.postedAt}</p>
                                                </div>
                                                <Badge variant={job.status === 'approved' ? 'success' : 'warning'}>
                                                    {job.status}
                                                </Badge>
                                            </div>
                                            <div className="flex justify-between items-center mt-3">
                                                <span className="text-sm text-gray-600">
                                                    {job.applications} applications
                                                </span>
                                                <div className="flex gap-2">
                                                    <Link href={`/dashboard/employer/jobs/${job.id}/applicants`}>
                                                        <Button variant="outline" size="sm">View Applicants</Button>
                                                    </Link>
                                                    <Link href={`/dashboard/employer/jobs/${job.id}/edit`}>
                                                        <Button variant="ghost" size="sm">Edit</Button>
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </Card>

                            {/* Recent Applications */}
                            <Card>
                                <h2 className="text-xl font-semibold mb-4">Recent Applications</h2>
                                <div className="space-y-3">
                                    <div className="border border-gray-200 rounded-lg p-4">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-semibold text-gray-900">John Doe</h3>
                                                <p className="text-sm text-gray-600">Applied for Senior Full Stack Developer</p>
                                                <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm">View CV</Button>
                                                <Button size="sm">Shortlist</Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1 space-y-6">
                            {/* Company Profile */}
                            <Card>
                                <h3 className="font-semibold mb-3">Company Profile</h3>
                                <p className="text-sm text-gray-600 mb-3">
                                    Keep your company information up to date
                                </p>
                                <Link href="/dashboard/employer/company">
                                    <Button variant="outline" size="sm" className="w-full">
                                        Edit Profile
                                    </Button>
                                </Link>
                            </Card>

                            {/* Quick Actions */}
                            <Card>
                                <h3 className="font-semibold mb-3">Quick Actions</h3>
                                <div className="space-y-2">
                                    <Link href="/dashboard/employer/jobs/new">
                                        <Button variant="outline" className="w-full justify-start">
                                            <Plus className="w-4 h-4 mr-2" />
                                            Post a Job
                                        </Button>
                                    </Link>
                                    <Link href="/dashboard/employer/jobs">
                                        <Button variant="outline" className="w-full justify-start">
                                            <Briefcase className="w-4 h-4 mr-2" />
                                            Manage Jobs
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
