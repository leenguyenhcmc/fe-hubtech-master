/* eslint-disable */
const withLess = require('@zeit/next-less');
const lessToJS = require('less-vars-to-js');
const fs = require('fs');
const path = require('path');
const withCSS = require('@zeit/next-css');
const withImages = require('next-images');
const { i18n } = require('./next-i18next.config');

// Where your antd-custom.less file lives
const themeVariables = lessToJS(fs.readFileSync(path.resolve(__dirname, './public/antd-custom.less'), 'utf8'));

if (process.env.NEXT_APP_ENV) {
  require('dotenv').config({ path: path.resolve(process.cwd(), '.env.' + process.env.NEXT_APP_ENV) });
} else {
  require('dotenv').config({ path: path.resolve(process.cwd(), '.env.dev') });
}

module.exports = withImages();

const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

module.exports = withBundleAnalyzer(
  withImages(
    withCSS(
      withLess({
        basePath: '',
        i18n,
        compress: true,
        reactStrictMode: true,
        experimental: {
          granularChunks: true,
          optimizePackageImports: ['@ant-design/icons', 'antd', 'farmhub-ui-core'],
        },
        lessLoaderOptions: {
          javascriptEnabled: true,
          modifyVars: themeVariables,
        },
        sassOptions: {
          includePaths: [path.join(__dirname, 'styles')],
        },
        publicRuntimeConfig: {
          PROXY_MODE: process.env.PROXY_MODE,
          API_URL: process.env.API_URL,
          API_KEY: process.env.API_KEY,
          STATIC_PATH: process.env.STATIC_PATH,
          NEXTAUTH_URL: process.env.NEXTAUTH_URL,
        },
        webpack: (config, { isServer }) => {
          if (isServer) {
            const antStyles = /antd\/.*?\/style.*?/;
            const origExternals = [...config.externals];
            config.externals = [
              (context, request, callback) => {
                if (request.match(antStyles)) return callback();
                if (typeof origExternals[0] === 'function') {
                  origExternals[0](context, request, callback);
                } else {
                  callback();
                }
              },
              ...(typeof origExternals[0] === 'function' ? [] : origExternals),
            ];

            config.module.rules.unshift({
              test: antStyles,
              use: 'null-loader',
            });
          } else {
            const chunkingDefaults = { minChunks: 10, reuseExistingChunk: true };
            config.optimization.splitChunks.cacheGroups.default = chunkingDefaults;
            config.optimization.splitChunks.minChunks = 10;
          }
          return config;
        },
        images: {
          writeToCacheDir: false,
          domains: ['storage.googleapis.com', 'user-asset-cdn.hubtech.asia', 'public-asset-cdn.hubtech.asia'],
          formats: ['image/webp'],
          // minimumCacheTTL: 3600,
          dangerouslyAllowSVG: true,
          deviceSizes: [360, 450, 750, 828, 1080, 1120],
          imageSizes: [360, 450, 750, 828, 1080, 1120],
        },

        // async headers() {
        //   return [
        //     {

        //       source: '/:all*(svg|jpg|png|jpeg)',
        //       locale: false,
        //       headers: [
        //         {
        //           key: 'Cache-Control',
        //           value: 'public, max-age=31536000, stale-while-revalidate=3600',
        //         }
        //       ],
        //     },
        //   ]
        // },
      })
    )
  )
);
