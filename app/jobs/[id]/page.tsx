'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { MapPin, Briefcase, Building2, DollarSign, Clock, Bookmark, Share2, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/auth/auth-context';
import { UserRole } from '@/types';

export default function JobDetailsPage() {
    const params = useParams();
    const router = useRouter();
    const { user } = useAuth();
    const [showApplyModal, setShowApplyModal] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    // Mock job data - in production, fetch from Firestore
    const job = {
        id: params.id,
        title: 'Senior Full Stack Developer',
        company: 'Tech Solutions Lanka',
        companyLogo: '',
        location: 'Colombo',
        type: 'Full-time',
        salary: 'LKR 150,000 - 250,000',
        isRemote: true,
        category: 'IT',
        experienceLevel: 'Senior',
        postedAt: '2 days ago',
        description: `We are looking for an experienced Full Stack Developer to join our growing team. You will be responsible for developing and maintaining web applications using modern technologies.`,
        responsibilities: [
            'Design and develop scalable web applications',
            'Collaborate with cross-functional teams',
            'Write clean, maintainable code',
            'Participate in code reviews',
            'Mentor junior developers'
        ],
        requirements: [
            '5+ years of experience in full stack development',
            'Strong knowledge of React, Node.js, and TypeScript',
            'Experience with cloud platforms (AWS/GCP)',
            'Excellent problem-solving skills',
            'Good communication skills'
        ],
        benefits: [
            'Competitive salary',
            'Health insurance',
            'Flexible working hours',
            'Remote work options',
            'Professional development opportunities'
        ]
    };

    const handleApply = () => {
        if (!user) {
            router.push('/login');
            return;
        }
        if (user.role !== UserRole.JOB_SEEKER) {
            alert('Only job seekers can apply to jobs');
            return;
        }
        setShowApplyModal(true);
    };

    const handleSave = () => {
        if (!user) {
            router.push('/login');
            return;
        }
        setIsSaved(!isSaved);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    {/* Back Button */}
                    <Link href="/jobs" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6">
                        <ArrowLeft className="w-4 h-4 mr-1" />
                        Back to Jobs
                    </Link>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Main Content */}
                        <div className="lg:col-span-2 space-y-6">
                            <Card>
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.title}</h1>
                                        <p className="text-lg text-gray-600 flex items-center gap-2">
                                            <Building2 className="w-5 h-5" />
                                            {job.company}
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        {job.isRemote && <Badge variant="info">Remote</Badge>}
                                        <Badge>{job.category}</Badge>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <MapPin className="w-5 h-5" />
                                        <div>
                                            <div className="text-xs text-gray-500">Location</div>
                                            <div className="font-medium">{job.location}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Briefcase className="w-5 h-5" />
                                        <div>
                                            <div className="text-xs text-gray-500">Job Type</div>
                                            <div className="font-medium">{job.type}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <DollarSign className="w-5 h-5" />
                                        <div>
                                            <div className="text-xs text-gray-500">Salary</div>
                                            <div className="font-medium text-sm">{job.salary}</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Clock className="w-5 h-5" />
                                        <div>
                                            <div className="text-xs text-gray-500">Posted</div>
                                            <div className="font-medium">{job.postedAt}</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t pt-6">
                                    <h2 className="text-xl font-semibold mb-3">Job Description</h2>
                                    <p className="text-gray-700 leading-relaxed">{job.description}</p>
                                </div>

                                <div className="border-t pt-6 mt-6">
                                    <h2 className="text-xl font-semibold mb-3">Responsibilities</h2>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                                        {job.responsibilities.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="border-t pt-6 mt-6">
                                    <h2 className="text-xl font-semibold mb-3">Requirements</h2>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                                        {job.requirements.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="border-t pt-6 mt-6">
                                    <h2 className="text-xl font-semibold mb-3">Benefits</h2>
                                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                                        {job.benefits.map((item, index) => (
                                            <li key={index}>{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            </Card>
                        </div>

                        {/* Sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="sticky top-20">
                                <div className="space-y-3">
                                    <Button className="w-full" size="lg" onClick={handleApply}>
                                        Apply Now
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        onClick={handleSave}
                                    >
                                        <Bookmark className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
                                        {isSaved ? 'Saved' : 'Save Job'}
                                    </Button>
                                    <Button variant="ghost" className="w-full">
                                        <Share2 className="w-4 h-4 mr-2" />
                                        Share
                                    </Button>
                                </div>

                                <div className="border-t mt-6 pt-6">
                                    <h3 className="font-semibold mb-4">About the Company</h3>
                                    <div className="text-sm text-gray-600 space-y-2">
                                        <p>Tech Solutions Lanka is a leading software development company in Sri Lanka.</p>
                                        <Link href="/companies/1" className="text-blue-600 hover:text-blue-700 font-medium">
                                            View Company Profile →
                                        </Link>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </main>

            {/* Apply Modal */}
            <Modal
                isOpen={showApplyModal}
                onClose={() => setShowApplyModal(false)}
                title="Apply for this Job"
                size="lg"
            >
                <div className="space-y-4">
                    <p className="text-gray-600">
                        You are applying for <strong>{job.title}</strong> at <strong>{job.company}</strong>
                    </p>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Cover Letter (Optional)
                        </label>
                        <textarea
                            rows={6}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Tell the employer why you're a great fit for this role..."
                        />
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm text-blue-800">
                            Your profile and CV will be automatically included with your application.
                        </p>
                    </div>
                </div>

                <div className="flex gap-3 mt-6">
                    <Button variant="outline" onClick={() => setShowApplyModal(false)} className="flex-1">
                        Cancel
                    </Button>
                    <Button onClick={() => {
                        alert('Application submitted!');
                        setShowApplyModal(false);
                    }} className="flex-1">
                        Submit Application
                    </Button>
                </div>
            </Modal>

            <Footer />
        </div>
    );
}
