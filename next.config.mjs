/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
    config.plugins.push(
      new webpack.ProvidePlugin({
        $: "jquery",
        jQuery: "jquery",
        "window.jQuery": "jquery",
      })
    );
    return config;
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
        {
            protocol: 'https',
            hostname: 'images.pexels.com',
            port: '',
            pathname: '/**/*',
        },
        {
            protocol: 'https',
            hostname: 'dev.chapter1.finance',
            port: '',
            pathname: '/**/*',
        },
        {
            protocol: 'https',
            hostname: 'api.chapter1.finance',
            port: '',
            pathname: '/**/*',
        },
        {
            protocol: 'http',
            hostname: 'localhost',
            port: '3001',
            pathname: '/**/*',
        },
    ],
},
};

export default nextConfig;
