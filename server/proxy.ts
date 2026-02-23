// eslint-disable-next-line @typescript-eslint/ban-types
const devProxy: { [key: string]: {} } = {
  '/api': {
    target: 'https://api.nasa.gov',
    pathRewrite: { '^/api': '' },
    changeOrigin: true,
  },
};

export default devProxy;
