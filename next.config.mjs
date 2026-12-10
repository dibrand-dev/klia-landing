/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [],
  },
  async headers() {
    return [
      {
        // Todo el sitio excepto /chat-soporte, que se embebe por iframe desde app.klia.com.ar
        source: '/((?!chat-soporte$).*)',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source: '/chat-soporte',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Content-Security-Policy', value: "frame-ancestors https://app.klia.com.ar" },
        ],
      },
    ]
  },
}

export default nextConfig
