'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/lib/auth/auth-context';
import { createJobSeekerProfile } from '@/lib/auth/auth-helpers';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase/config';
import { Upload, Plus, X } from 'lucide-react';

export default function JobSeekerOnboardingPage() {
    const router = useRouter();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        location: '',
        skills: [] as string[],
        cv: null as File | null
    });

    const [skillInput, setSkillInput] = useState('');

    const addSkill = () => {
        if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
            setFormData({
                ...formData,
                skills: [...formData.skills, skillInput.trim()]
            });
            setSkillInput('');
        }
    };

    const removeSkill = (skill: string) => {
        setFormData({
            ...formData,
            skills: formData.skills.filter(s => s !== skill)
        });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            if (file.type === 'application/pdf') {
                setFormData({ ...formData, cv: file });
                setError('');
            } else {
                setError('Please upload a PDF file');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;

        setError('');
        setLoading(true);

        try {
            let cvUrl = '';
            let cvFileName = '';

            // Upload CV if provided
            if (formData.cv) {
                const storageRef = ref(storage, `cvs/${user.id}/${formData.cv.name}`);
                await uploadBytes(storageRef, formData.cv);
                cvUrl = await getDownloadURL(storageRef);
                cvFileName = formData.cv.name;
            }

            // Create profile
            const result = await createJobSeekerProfile(user.id, {
                name: formData.name,
                phone: formData.phone,
                location: formData.location,
                skills: formData.skills,
                education: [],
                experience: [],
                cvUrl,
                cvFileName
            });

            if (result.success) {
                router.push('/dashboard/job-seeker');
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
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Complete Your Profile</h1>
                        <p className="text-gray-600 mb-6">Tell us about yourself to get started</p>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <Input
                                label="Full Name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />

                            <Input
                                label="Phone Number"
                                type="tel"
                                placeholder="+94 77 123 4567"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            />

                            <Input
                                label="Location"
                                placeholder="Colombo, Sri Lanka"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />

                            {/* Skills */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Skills
                                </label>
                                <div className="flex gap-2 mb-2">
                                    <Input
                                        placeholder="Add a skill (e.g., React, Python)"
                                        value={skillInput}
                                        onChange={(e) => setSkillInput(e.target.value)}
                                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                    />
                                    <Button type="button" onClick={addSkill}>
                                        <Plus className="w-4 h-4" />
                                    </Button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {formData.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                                        >
                                            {skill}
                                            <button
                                                type="button"
                                                onClick={() => removeSkill(skill)}
                                                className="hover:text-blue-900"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* CV Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Upload CV (PDF)
                                </label>
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                    <input
                                        type="file"
                                        accept=".pdf"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="cv-upload"
                                    />
                                    <label htmlFor="cv-upload" className="cursor-pointer">
                                        <span className="text-blue-600 hover:text-blue-700 font-medium">
                                            Choose a file
                                        </span>
                                        <span className="text-gray-600"> or drag and drop</span>
                                    </label>
                                    {formData.cv && (
                                        <p className="mt-2 text-sm text-gray-600">
                                            Selected: {formData.cv.name}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => router.push('/')}
                                    className="flex-1"
                                >
                                    Skip for Now
                                </Button>
                                <Button
                                    type="submit"
                                    isLoading={loading}
                                    className="flex-1"
                                >
                                    Complete Profile
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </main>

            <Footer />
        </div>
    );
}
