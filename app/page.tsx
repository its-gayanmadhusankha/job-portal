'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Search, MapPin, Briefcase, Building2, Users, TrendingUp } from 'lucide-react';
import { JobCategory } from '@/types';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'IT', icon: '💻', count: 245 },
    { name: 'Accounting', icon: '📊', count: 128 },
    { name: 'Marketing', icon: '📱', count: 156 },
    { name: 'Healthcare', icon: '🏥', count: 89 },
    { name: 'Education', icon: '📚', count: 112 },
    { name: 'Design', icon: '🎨', count: 94 },
    { name: 'Data', icon: '📈', count: 167 },
    { name: 'Business', icon: '💼', count: 203 },
  ];

  const featuredJobs = [
    {
      id: '1',
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Lanka',
      location: 'Colombo',
      type: 'Full-time',
      salary: 'LKR 150,000 - 250,000',
      isRemote: true,
    },
    {
      id: '2',
      title: 'Marketing Manager',
      company: 'Digital Marketing Hub',
      location: 'Kandy',
      type: 'Full-time',
      salary: 'LKR 100,000 - 150,000',
      isRemote: false,
    },
    {
      id: '3',
      title: 'UI/UX Designer',
      company: 'Creative Studio',
      location: 'Galle',
      type: 'Contract',
      salary: 'LKR 80,000 - 120,000',
      isRemote: true,
    },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/jobs?search=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Find Your Dream Job in Sri Lanka
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto">
                Connect with top employers and discover opportunities that match your skills and ambitions
              </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-2 flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center px-4">
                  <Search className="w-5 h-5 text-gray-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Job title, keywords, or company"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3 outline-none text-gray-900"
                  />
                </div>
                <Button type="submit" size="lg" className="md:w-auto">
                  Search Jobs
                </Button>
              </div>
            </form>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="text-3xl font-bold">1,200+</div>
                <div className="text-blue-100">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">350+</div>
                <div className="text-blue-100">Companies</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">5,000+</div>
                <div className="text-blue-100">Job Seekers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">2,800+</div>
                <div className="text-blue-100">Hired</div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              Browse by Category
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/jobs?category=${category.name}`}
                  className="group"
                >
                  <Card hover className="text-center cursor-pointer">
                    <div className="text-4xl mb-3">{category.icon}</div>
                    <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600">{category.count} jobs</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Jobs */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Featured Jobs</h2>
              <Link href="/jobs">
                <Button variant="outline">View All Jobs</Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredJobs.map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`}>
                  <Card hover className="h-full cursor-pointer">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900 mb-1 hover:text-blue-600 transition-colors">
                          {job.title}
                        </h3>
                        <p className="text-gray-600 flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {job.company}
                        </p>
                      </div>
                      {job.isRemote && <Badge variant="info">Remote</Badge>}
                    </div>

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {job.location}
                      </div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4" />
                        {job.type}
                      </div>
                      <div className="font-semibold text-gray-900 mt-3">
                        {job.salary}
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join thousands of job seekers and employers on JobHub Sri Lanka
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/register">
                <Button size="lg" variant="secondary">
                  Find a Job
                </Button>
              </Link>
              <Link href="/register">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600">
                  Post a Job
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
