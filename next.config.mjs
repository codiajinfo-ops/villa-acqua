/** @type {import('next').NextConfig} */
const nextConfig = {
    // Enable remote images for lh3.googleusercontent.com and others if needed
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'lh3.googleusercontent.com',
            },
        ],
    },
};

export default nextConfig;
