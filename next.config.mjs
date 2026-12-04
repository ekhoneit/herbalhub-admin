/** @type {import('next').NextConfig} */
const nextConfig = {
    // Docker builds set NEXT_STANDALONE=1: a self-contained server instead of all node_modules.
    // Nixpacks builds are unaffected.
    ...(process.env.NEXT_STANDALONE === "1" && { output: "standalone" }),
    eslint: {
        ignoreDuringBuilds: true,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**",
                pathname: "/**",
            },
        ],
    },
};

export default nextConfig;