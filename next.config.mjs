/** Static export: pages ship as plain HTML on Cloudflare Pages; the only
 * server code is the Pages Function in functions/api/inquiry.ts. */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
}

export default nextConfig
