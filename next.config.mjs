/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  ...(process.env.NODE_ENV !== 'production' && { distDir: '.next_dev' }),
};

export default nextConfig;
