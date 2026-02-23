"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// eslint-disable-next-line @typescript-eslint/ban-types
const devProxy = {
    '/api': {
        target: 'https://api.nasa.gov',
        pathRewrite: { '^/api': '' },
        changeOrigin: true,
    },
};
exports.default = devProxy;
//# sourceMappingURL=proxy.js.map