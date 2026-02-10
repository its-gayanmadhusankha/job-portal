'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { createUserAccount } from '@/lib/auth/auth-helpers';
import { UserRole } from '@/types';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Briefcase, Building2 } from 'lucide-react';

export default function RegisterPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<UserRole>(UserRole.JOB_SEEKER);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        const result = await createUserAccount(email, password, role);

        if (result.success) {
            // Redirect to onboarding based on role
            if (role === UserRole.JOB_SEEKER) {
                router.push('/onboarding/job-seeker');
            } else if (role === UserRole.EMPLOYER) {
                router.push('/onboarding/employer');
            }
        } else {
            setError(result.error || 'Failed to create account');
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h1>
                        <p className="text-gray-600 mb-6">Join JobHub Sri Lanka today</p>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Role Selection */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    I am a...
                                </label>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setRole(UserRole.JOB_SEEKER)}
                                        className={`p-4 border-2 rounded-lg transition-all ${role === UserRole.JOB_SEEKER
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <Briefcase className={`w-6 h-6 mx-auto mb-2 ${role === UserRole.JOB_SEEKER ? 'text-blue-600' : 'text-gray-400'
                                            }`} />
                                        <div className="text-sm font-medium">Job Seeker</div>
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setRole(UserRole.EMPLOYER)}
                                        className={`p-4 border-2 rounded-lg transition-all ${role === UserRole.EMPLOYER
                                                ? 'border-blue-600 bg-blue-50'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <Building2 className={`w-6 h-6 mx-auto mb-2 ${role === UserRole.EMPLOYER ? 'text-blue-600' : 'text-gray-400'
                                            }`} />
                                        <div className="text-sm font-medium">Employer</div>
                                    </button>
                                </div>
                            </div>

                            <Input
                                type="email"
                                label="Email Address"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />

                            <Input
                                type="password"
                                label="Password"
                                placeholder="At least 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <Input
                                type="password"
                                label="Confirm Password"
                                placeholder="Re-enter your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />

                            <Button
                                type="submit"
                                className="w-full"
                                isLoading={loading}
                            >
                                Create Account
                            </Button>
                        </form>

                        <div className="mt-6 text-center">
                            <p className="text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link href="/login" className="text-blue-600 hover:text-blue-700 font-medium">
                                    Sign in
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
