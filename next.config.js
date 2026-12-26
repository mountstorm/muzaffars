/** @type {import('next').NextConfig} */
const nextConfig = {
  // The homepage is the static chess site in public/knight.
  rewrites: async () => ({
    beforeFiles: [
      { source: '/', destination: '/knight/index.html' },
      { source: '/favicon.ico', destination: '/knight/favicon.ico' }
    ]
  }),
  // Pages from the previous design.
  redirects: async () => [
    { source: '/projects/:path*', destination: '/#projects', permanent: true },
    { source: '/about', destination: '/#education', permanent: true },
    { source: '/contact', destination: '/#contact', permanent: true },
    { source: '/gallery', destination: '/', permanent: true },
    {
      source: '/resume',
      destination: '/Muzaffar-Khaydarov-Resume.pdf',
      permanent: true
    }
  ]
};

export default nextConfig;
