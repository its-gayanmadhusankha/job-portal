'use client';

import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Building2, MapPin, Users, ExternalLink } from 'lucide-react';

export default function CompaniesPage() {
    // Mock companies data
    const companies = [
        {
            id: '1',
            name: 'Tech Solutions Lanka',
            logo: '',
            industry: 'Information Technology',
            location: 'Colombo',
            size: '50-100 employees',
            jobCount: 12,
            description: 'Leading software development company in Sri Lanka'
        },
        {
            id: '2',
            name: 'Digital Marketing Hub',
            logo: '',
            industry: 'Marketing',
            location: 'Kandy',
            size: '10-50 employees',
            jobCount: 8,
            description: 'Full-service digital marketing agency'
        },
        {
            id: '3',
            name: 'Creative Studio',
            logo: '',
            industry: 'Design',
            location: 'Galle',
            size: '10-50 employees',
            jobCount: 5,
            description: 'Award-winning design and branding studio'
        },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-6">Browse Companies</h1>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {companies.map((company) => (
                            <Card key={company.id} hover className="cursor-pointer">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Building2 className="w-8 h-8 text-gray-400" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-lg text-gray-900 mb-1 truncate">
                                            {company.name}
                                        </h3>
                                        <p className="text-sm text-gray-600">{company.industry}</p>
                                    </div>
                                </div>

                                <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                                    {company.description}
                                </p>

                                <div className="space-y-2 text-sm text-gray-600 mb-4">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4" />
                                        {company.location}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4" />
                                        {company.size}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center pt-4 border-t">
                                    <Badge variant="info">{company.jobCount} open positions</Badge>
                                    <Link href={`/companies/${company.id}`} className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1">
                                        View Profile
                                        <ExternalLink className="w-3 h-3" />
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
