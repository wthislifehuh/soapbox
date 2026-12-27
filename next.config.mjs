/** @type {import('next').NextConfig} */
const nextConfig = {
  // The app lives at /soapbox so another site can serve it with a rewrite; the prefix keeps the two apps' build files apart.
  assetPrefix: "/soapbox-static",
  async redirects() {
    return [{ source: "/", destination: "/soapbox", permanent: false }];
  },
};

export default nextConfig;
