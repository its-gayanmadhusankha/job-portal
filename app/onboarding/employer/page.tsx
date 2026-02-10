'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/auth/auth-context';
import { createEmployerProfile } from '@/lib/auth/auth-helpers';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase/config';
import { Upload, Building2 } from 'lucide-react';

export default function EmployerOnboardingPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        companyName: '',
        companyDescription: '',
        companyLocation: '',
        companyWebsite: '',
        industry: '',
        companySize: '',
        logo: null as File | null
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type.startsWith('image/')) {
                setFormData({ ...formData, logo: file });
                setError('');
            } else {
                setError('Please upload an image file');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setError('');
        setLoading(true);

        try {
            let logoUrl = '';

            // Upload logo if provided
            if (formData.logo) {
                const storageRef = ref(storage, `logos/company_${user.id}/${formData.logo.name}`);
                await uploadBytes(storageRef, formData.logo);
                logoUrl = await getDownloadURL(storageRef);
            }

            // Create employer profile and company
            const result = await createEmployerProfile(user.id, user.email, {
                name: formData.companyName,
                description: formData.companyDescription,
                location: formData.companyLocation,
                website: formData.companyWebsite,
                industry: formData.industry,
                size: formData.companySize,
                logo: logoUrl
            });

            if (result.success) {
                router.push('/dashboard/employer?pending=true');
            } else {
                setError(result.error || 'Failed to create profile');
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred');
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex flex-col">
            <Header />

            <main className="flex-1 bg-gray-50 py-12">
                <div className="max-w-2xl mx-auto px-4">
                    <Card>
                        <div className="flex items-center gap-3 mb-6">
                            <Building2 className="w-8 h-8 text-blue-600" />
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Company Information</h1>
                                <p className="text-gray-600">Tell us about your company</p>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Company Name"
                                placeholder="Tech Solutions Lanka"
                                value={formData.companyName}
                                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                                required
                            />

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Company Description
                                </label>
                                <textarea
                                    rows={4}
                                    placeholder="Tell us about your company..."
                                    value={formData.companyDescription}
                                    onChange={(e) => setFormData({ ...formData, companyDescription: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    required
                                />
                            </div>

                            <Input
                                label="Location"
                                placeholder="Colombo, Sri Lanka"
                                value={formData.companyLocation}
                                onChange={(e) => setFormData({ ...formData, companyLocation: e.target.value })}
                                required
                            />

                            <Input
                                label="Website"
                                type="url"
                                placeholder="https://example.com"
                                value={formData.companyWebsite}
                                onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                            />

                            <Input
                                label="Industry"
                                placeholder="Information Technology"
                                value={formData.industry}
                                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                            />

                            <Input
                                label="Company Size"
                                placeholder="10-50 employees"
                                value={formData.companySize}
                                onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                            />

                            {/* Logo Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Company Logo (Optional)
                                </label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="logo-upload"
                                    />
                                    <label htmlFor="logo-upload" className="cursor-pointer">
                                        <span className="text-blue-600 hover:text-blue-700 font-medium">
                                            Choose a file
                                        </span>
                                        <span className="text-gray-600"> or drag and drop</span>
                                    </label>
                                    {formData.logo && (
                                        <p className="mt-2 text-sm text-gray-600">
                                            Selected: {formData.logo.name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <p className="text-sm text-yellow-800">
                                    <strong>Note:</strong> Your account will be reviewed by our admin team before you can post jobs. This usually takes 1-2 business days.
                                </p>
                            </div>

                            <Button
                                type="submit"
                                isLoading={loading}
                                className="w-full"
                            >
                                Submit for Review
                            </Button>
                        </form>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
}
