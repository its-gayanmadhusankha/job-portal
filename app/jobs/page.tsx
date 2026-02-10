'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Spinner } from '@/components/ui/Spinner';
import { EmptyState } from '@/components/ui/EmptyState';
import { MapPin, Briefcase, Building2, Search, Filter } from 'lucide-react';
import { JobCategory, JobType, ExperienceLevel } from '@/types';

export default function JobsPage() {
    const [loading, setLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedType, setSelectedType] = useState('');
    const [selectedLevel, setSelectedLevel] = useState('');
    const [isRemote, setIsRemote] = useState(false);

    // Mock jobs data - in production, fetch from Firestore
    const jobs = [
        {
            id: '1',
            title: 'Senior Full Stack Developer',
            company: 'Tech Solutions Lanka',
            location: 'Colombo',
            type: 'Full-time',
            salary: 'LKR 150,000 - 250,000',
            isRemote: true,
            category: 'IT',
            postedAt: '2 days ago'
        },
        {
            id: '2',
            title: 'Marketing Manager',
            company: 'Digital Marketing Hub',
            location: 'Kandy',
            type: 'Full-time',
            salary: 'LKR 100,000 - 150,000',
            isRemote: false,
            category: 'Marketing',
            postedAt: '1 week ago'
        },
        {
            id: '3',
            title: 'UI/UX Designer',
            company: 'Creative Studio',
            location: 'Galle',
            type: 'Contract',
            salary: 'LKR 80,000 - 120,000',
            isRemote: true,
            category: 'Design',
            postedAt: '3 days ago'
        },
    ];

    const categoryOptions = [
        { value: '', label: 'All Categories' },
        ...Object.values(JobCategory).map(cat => ({ value: cat, label: cat }))
    ];

    const typeOptions = [
        { value: '', label: 'All Types' },
        ...Object.values(JobType).map(type => ({ value: type, label: type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) }))
    ];

    const levelOptions = [
        { value: '', label: 'All Levels' },
        ...Object.values(ExperienceLevel).map(level => ({ value: level, label: level.charAt(0).toUpperCase() + level.slice(1) }))
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Jobs</h1>

                    <div className="grid lg:grid-cols-4 gap-6">
                        {/* Filters Sidebar */}
                        <aside className="lg:col-span-1">
                            <Card>
                                <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                                    <Filter className="w-5 h-5" />
                                    Filters
                                </h2>

                                <div className="space-y-4">
                                    <Select
                                        label="Category"
                                        options={categoryOptions}
                                        value={selectedCategory}
                                        onChange={(e) => setSelectedCategory(e.target.value)}
                                    />

                                    <Select
                                        label="Job Type"
                                        options={typeOptions}
                                        value={selectedType}
                                        onChange={(e) => setSelectedType(e.target.value)}
                                    />

                                    <Select
                                        label="Experience Level"
                                        options={levelOptions}
                                        value={selectedLevel}
                                        onChange={(e) => setSelectedLevel(e.target.value)}
                                    />

                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="remote"
                                            checked={isRemote}
                                            onChange={(e) => setIsRemote(e.target.checked)}
                                            className="w-4 h-4 text-blue-600 rounded"
                                        />
                                        <label htmlFor="remote" className="text-sm text-gray-700">
                                            Remote only
                                        </label>
                                    </div>

                                    <Button variant="outline" className="w-full" onClick={() => {
                                        setSelectedCategory('');
                                        setSelectedType('');
                                        setSelectedLevel('');
                                        setIsRemote(false);
                                    }}>
                                        Clear Filters
                                    </Button>
                                </div>
                            </Card>
                        </aside>

                        {/* Jobs List */}
                        <div className="lg:col-span-3">
                            {/* Search */}
                            <div className="mb-6">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search jobs..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            {/* Results */}
                            {loading ? (
                                <div className="flex justify-center py-12">
                                    <Spinner size="lg" />
                                </div>
                            ) : jobs.length === 0 ? (
                                <EmptyState
                                    icon={<Briefcase className="w-16 h-16" />}
                                    title="No jobs found"
                                    description="Try adjusting your filters or search query"
                                />
                            ) : (
                                <div className="space-y-4">
                                    {jobs.map((job) => (
                                        <Link key={job.id} href={`/jobs/${job.id}`}>
                                            <Card hover className="cursor-pointer">
                                                <div className="flex justify-between items-start mb-3">
                                                    <div>
                                                        <h3 className="font-semibold text-lg text-gray-900 mb-1 hover:text-blue-600 transition-colors">
                                                            {job.title}
                                                        </h3>
                                                        <p className="text-gray-600 flex items-center gap-1">
                                                            <Building2 className="w-4 h-4" />
                                                            {job.company}
                                                        </p>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        {job.isRemote && <Badge variant="info">Remote</Badge>}
                                                        <Badge>{job.category}</Badge>
                                                    </div>
                                                </div>

                                                <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" />
                                                        {job.location}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Briefcase className="w-4 h-4" />
                                                        {job.type}
                                                    </div>
                                                </div>

                                                <div className="flex justify-between items-center">
                                                    <div className="font-semibold text-gray-900">
                                                        {job.salary}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        Posted {job.postedAt}
                                                    </div>
                                                </div>
                                            </Card>
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
