/** @type {import('next').NextConfig} */
const nextConfig = {
  // The homepage is the static chess site in public/knight.
  rewrites: async () => ({
    beforeFiles: [{ source: '/', destination: '/knight/index.html' }]
  }),
  images: {
    // All imagery is served from /public. Add a remote pattern here only when
    // a real external source is introduced.
    unoptimized: false
  }
};

export default nextConfig;
