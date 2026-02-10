/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        domains: ['firebasestorage.googleapis.com'],
    },
    // Disable static optimization for pages that use Firebase
    experimental: {
        serverActions: {
            bodySizeLimit: '5mb',
        },
    },
};

module.exports = nextConfig;
