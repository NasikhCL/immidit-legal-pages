/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: the three pages are plain HTML, so this deploys anywhere
  // (Cloudflare Pages, S3, nginx) and ships no JavaScript to the reader.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
