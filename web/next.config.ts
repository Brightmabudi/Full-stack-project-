/** @type {import('next').NextConfig} */
const nextConfig = {
  // We use the 'web' directory as the root for our frontend code
  // This helps when deploying the whole project (monorepo style)
  // reactStrictMode is usually true in production setup but we keep it false for maximum compatibility
  reactStrictMode: false, 
  
  images: {
    remotePatterns: [
      {
        // This is a wild card to allow images from any secure (https) source.
        // It's convenient for dev and demos, but should be narrowed down in final production.
        protocol: 'https',
        hostname: '**', 
        pathname: '**',
      },
      // You can remove the remotePatterns block entirely if you only ever use local images
    ],
  },
};

module.exports = nextConfig;