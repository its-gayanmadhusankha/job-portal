import Link from 'next/link';
import { Briefcase } from 'lucide-react';

export const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Briefcase className="w-6 h-6 text-blue-500" />
                            <span className="text-lg font-bold text-white">JobHub<span className="text-blue-500">LK</span></span>
                        </div>
                        <p className="text-sm text-gray-400">
                            Sri Lanka's premier job portal connecting talented professionals with leading employers.
                        </p>
                    </div>

                    {/* For Job Seekers */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">For Job Seekers</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/jobs" className="hover:text-blue-500 transition-colors">Browse Jobs</Link></li>
                            <li><Link href="/register" className="hover:text-blue-500 transition-colors">Create Profile</Link></li>
                            <li><Link href="/companies" className="hover:text-blue-500 transition-colors">Companies</Link></li>
                        </ul>
                    </div>

                    {/* For Employers */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">For Employers</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/register" className="hover:text-blue-500 transition-colors">Post a Job</Link></li>
                            <li><Link href="/register" className="hover:text-blue-500 transition-colors">Employer Sign Up</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/" className="hover:text-blue-500 transition-colors">About Us</Link></li>
                            <li><Link href="/" className="hover:text-blue-500 transition-colors">Contact</Link></li>
                            <li><Link href="/" className="hover:text-blue-500 transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-400">
                    <p>&copy; {new Date().getFullYear()} JobHub Sri Lanka. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};
