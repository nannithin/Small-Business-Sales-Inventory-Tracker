import nextPWA from 'next-pwa';
const isDev = process.env.NODE_ENV === "development";

/** @type {import('next').NextConfig} */
const withPWA = nextPWA({
  dest: 'public',
  disable: isDev,
  register: true,
  skipWaiting: true,
});

const nextConfig = {
  reactStrictMode: true,
};

export default withPWA(nextConfig);
