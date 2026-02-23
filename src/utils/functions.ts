/* eslint-disable prettier/prettier */
import { env } from '@src/env';
import { REFRESH_TOKEN, USER_ID } from '@src/styled';

import { CELLPHONE_REGEX, DEFAULT_SEO, DEFAULT_WEBSITE_NAME, ImageSize, LANDLINE_REGEX } from './constant';

export const getSEOData = (context: any, title: string, description?: string, options?: any) => {
  try {
    let auth = {};

    if (context?.query?.userID && context?.query?.refresh) {
      auth = {
        [USER_ID]: context?.query?.userID,
        [REFRESH_TOKEN]: context?.query?.refresh,
      };
    }

    return {
      data: {
        title:
          title.length > 0 ? `${title} | ${DEFAULT_WEBSITE_NAME}` : `${DEFAULT_SEO.title} | ${DEFAULT_WEBSITE_NAME}`,
        description: description || DEFAULT_SEO.description,
        canonicalUrl: DEFAULT_SEO.canonicalUrl,
        image: DEFAULT_SEO.ogTwitterImage,
        icon: DEFAULT_SEO.icon,
        brand: DEFAULT_WEBSITE_NAME,
        ...options,
      },
      auth,
    };
  } catch (error) {
    return {
      data: {
        ...DEFAULT_SEO,
      },
      auth: {},
    };
  }
};

export const isVietnamesePhoneNumber = (value: string): boolean => {
  if (!value) {
    return false;
  }

  const phoneNumber = formatPhoneNumber(value);
  // /([\+84|84|0]+(3|5|7|8|9|1[2|6|8|9]))+([0-9]{8})\b/.test(number); //eslint-disable-line
  return CELLPHONE_REGEX.test(phoneNumber) || LANDLINE_REGEX.test(phoneNumber);
};

export const formatPhoneNumber = (value: string): string => {
  if (!value) {
    return '';
  }

  const number = value.trim().split(' ').join('');
  switch (number[0]) {
    case '0':
      return number.replace('0', '+84');
    case '8':
      return `+${number}`;
    default:
      return number;
  }
};

// client side only
export function checkIsEnableCookie(): boolean {
  if (typeof window !== 'undefined') {
    return navigator.cookieEnabled;
  }
  return false;
}

export const getPreviousPath = (): string | null => {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem('prevPath');
  }
  return null;
};

export const saveCurrentPathAsPreviousPath = (pathname: string) => {
  if (checkIsEnableCookie() && typeof window !== 'undefined') {
    sessionStorage.setItem('prevPath', pathname);
  }
};

export const formatImageUrl = (url?: string, type?: 'xxs' | 'xs' | 'sm' | 'md' | 'lg') => {
  if (
    type &&
    url &&
    !url.includes('/master/') &&
    !url.includes('/video/') &&
    (url.includes('/category/') ||
      url.includes('/sub-category/') ||
      url.includes('/avatar/') ||
      url.includes('/logo/') ||
      url.includes('/product/') ||
      url.includes('/area/') ||
      url.includes('/branch/') ||
      url.includes('/product-object/') ||
      url.includes('/banner/') ||
      url.includes('/gallery/') ||
      url.includes('/blog/') ||
      url.includes('/certification/') ||
      url.includes('/image/'))
  ) {
    const index = url.lastIndexOf('.');
    return `${url.slice(0, index)}_s${ImageSize[type]}.${url.slice(index + 1)}`;
  }
  return url || '';
};

export const handleRedirectToEntity = (router: any, route: string) => {
  router.push(`${handlePreRedirect(router)}${route}`, undefined, { shallow: true });
};

export const handlePreRedirect = (router: any) => {
  if (router.pathname.indexOf('store/[storeID]') != -1) {
    return `/store/${router.query.storeID}`;
  }

  if (router.pathname.indexOf('collaborator/[collaboratorID]') != -1) {
    return `/collaborator/${router.query.collaboratorID}`;
  }
  return '';
};

export const handleRedirectSignIn = (router: any, path: string) => {
  if (typeof window !== 'undefined') {
    detectIncognito().then((result: any) => {
      if (result.isPrivate) {
        handleRedirectPopupSignIn(router, path);
      } else {
        router.push(
          `${env.hubtech.hubidentityWebApp}${path}?continue=${encodeURIComponent(
            `${env.hubtech.hubtechWebApp}${router.asPath}`
          )}`
        );
      }
    });
  }
};

export const handleRedirectPopupSignIn = (router: any, path: string) => {
  if (window) {
    const myWindow = window.open(
      `${env.hubtech.hubidentityWebApp}${path}?isPop=wClose&continue=${encodeURIComponent(
        `${env.hubtech.hubtechWebApp}${router.asPath}`
      )}`,
      '_blank',
      'toolbar=yes,scrollbars=yes,resizable=yes'
    );

    myWindow?.postMessage('message', `${env.hubtech.hubtechWebApp}${router.asPath}`);

    const response = (event: any) => {
      if (event!.origin == env.hubtech.hubidentityWebApp) {
        if (JSON.parse(event.data)) {
          const data = JSON.parse(event.data);
          if (Object.keys(data).includes('USER_ID') && data?.USER_ID) {
            localStorage.setItem(USER_ID, data.USER_ID);
          }

          if (Object.keys(data).includes('REFRESH_TOKEN') && data?.REFRESH_TOKEN) {
            localStorage.setItem(REFRESH_TOKEN, data.REFRESH_TOKEN);
          }
        }
      }
    };

    window.addEventListener('message', response);

    if (myWindow) {
      const timer = setInterval(() => {
        if (myWindow.closed) {
          clearInterval(timer);
          window.removeEventListener('message', response);
          window.location.reload();
        }
      }, 1000);
    }
  }
};

export const validateURL = (str: string) => {
  const pattern = new RegExp(
    '^(https?:\\/\\/)?' + // protocol
      '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|' + // domain name
      '((\\d{1,3}\\.){3}\\d{1,3}))' + // OR ip (v4) address
      '(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*' + // port and path
      '(\\?[;&a-z\\d%_.~+=-]*)?' + // query string
      '(\\#[-a-z\\d_]*)?$',
    'i'
  ); // fragment locator
  return !!pattern.test(str);
};

export const detectIncognito = function(): Promise<{
  isPrivate: boolean;
  browserName: string;
}> {
  return new Promise((resolve, reject) => {
    let browserName = 'Unknown';

    function __callback(isPrivate: any): void {
      resolve({
        isPrivate,
        browserName,
      });
    }

    function identifyChromium(): string {
      const ua = navigator.userAgent;
      if (ua.match(/Chrome/)) {
        if ((navigator as any).brave !== undefined) {
          return 'Brave';
        }
        if (ua.match(/Edg/)) {
          return 'Edge';
        }
        if (ua.match(/OPR/)) {
          return 'Opera';
        }
        return 'Chrome';
      }
      return 'Chromium';
    }

    function assertEvalToString(value: any): boolean {
      // eslint-disable-next-line no-eval
      return value === eval.toString().length;
    }

    function isSafari(): boolean {
      const v = navigator.vendor;
      return v !== undefined && v.indexOf('Apple') === 0 && assertEvalToString(37);
    }

    function isChrome(): boolean {
      const v = navigator.vendor;
      return v !== undefined && v.indexOf('Google') === 0 && assertEvalToString(33);
    }

    function isFirefox(): boolean {
      return (
        document.documentElement !== undefined &&
        (document as any).documentElement.style.MozAppearance !== undefined &&
        assertEvalToString(37)
      );
    }

    function isMSIE(): boolean {
      return (navigator as any).msSaveBlob !== undefined && assertEvalToString(39);
    }

    /**
     * Safari (Safari for iOS & macOS)
     * */

    // eslint-disable-next-line consistent-return
    function newSafariTest(): void {
      const tmp_name = String(Math.random());

      try {
        const db = window.indexedDB.open(tmp_name, 1);

        // eslint-disable-next-line func-names, consistent-return
        db.onupgradeneeded = function(i) {
          const res = db?.result;

          try {
            res
              .createObjectStore('test', {
                autoIncrement: true,
              })
              .put(new Blob());

            __callback(false);
          } catch (e) {
            let message = e;

            if (e instanceof Error) {
              message = e.message ?? e;
            }

            if (typeof message !== 'string') {
              return __callback(false);
            }

            const matchesExpectedError = /BlobURLs are not yet supported/.test(message);

            return __callback(matchesExpectedError);
          } finally {
            res.close();
            window.indexedDB.deleteDatabase(tmp_name);
          }
        };
      } catch (e) {
        return __callback(false);
      }
    }

    function oldSafariTest(): void {
      const openDB = (window as any).openDatabase;
      const storage = window.localStorage;
      try {
        openDB(null, null, null, null);
      } catch (e) {
        return __callback(true);
      }
      try {
        storage.setItem('test', '1');
        storage.removeItem('test');
      } catch (e) {
        return __callback(true);
      }
      return __callback(false);
    }

    function safariPrivateTest(): void {
      if (navigator.maxTouchPoints !== undefined) {
        newSafariTest();
      } else {
        oldSafariTest();
      }
    }

    /**
     * Chrome
     * */

    function getQuotaLimit(): number {
      const w = window as any;
      if (
        w.performance !== undefined &&
        w.performance.memory !== undefined &&
        w.performance.memory.jsHeapSizeLimit !== undefined
      ) {
        return (performance as any).memory.jsHeapSizeLimit;
      }
      return 1073741824;
    }

    // >= 76
    function storageQuotaChromePrivateTest(): void {
      (navigator as any).webkitTemporaryStorage.queryUsageAndQuota(
        (_: number, quota: number) => {
          const quotaInMib = Math.round(quota / (1024 * 1024));
          const quotaLimitInMib = Math.round(getQuotaLimit() / (1024 * 1024)) * 2;

          __callback(quotaInMib < quotaLimitInMib);
        },
        (e: any) => {
          reject(new Error(`detectIncognito somehow failed to query storage quota: ${e.message}`));
        }
      );
    }

    // 50 to 75
    function oldChromePrivateTest(): void {
      const fs = (window as any).webkitRequestFileSystem;
      const success = function() {
        __callback(false);
      };
      const error = function() {
        __callback(true);
      };
      fs(0, 1, success, error);
    }

    function chromePrivateTest(): void {
      if (self.Promise !== undefined && (self.Promise as any).allSettled !== undefined) {
        storageQuotaChromePrivateTest();
      } else {
        oldChromePrivateTest();
      }
    }

    /**
     * Firefox
     * */

    function firefoxPrivateTest(): void {
      __callback(navigator.serviceWorker === undefined);
    }

    /**
     * MSIE
     * */

    function msiePrivateTest(): void {
      __callback(window.indexedDB === undefined);
    }

    function main(): void {
      if (isSafari()) {
        browserName = 'Safari';
        safariPrivateTest();
      } else if (isChrome()) {
        browserName = identifyChromium();
        chromePrivateTest();
      } else if (isFirefox()) {
        browserName = 'Firefox';
        firefoxPrivateTest();
      } else if (isMSIE()) {
        browserName = 'Internet Explorer';
        msiePrivateTest();
      } else {
        reject(new Error('detectIncognito cannot determine the browser'));
      }
    }

    main();
  });
};

export const removeAuthRouter = (router: any) => {
  const originRedirect = router.asPath;
  const isRedirect = originRedirect.split('?').length > 1;
  const newRedirect =
    originRedirect.split('?').length > 1
      ? `${originRedirect.split('?')[0]}${
          originRedirect
            .split('?')[1]
            .split('&')
            .filter((item: any) => !(item.includes('userID') || item.includes('refresh'))).length > 0
            ? '?'
            : ''
        }${originRedirect
          .split('?')[1]
          .split('&')
          .filter((item: any) => !(item.includes('userID') || item.includes('refresh')))}`
      : originRedirect.split('?')[0];

  if (isRedirect) {
    router.replace(newRedirect);
  }
};

export const convertToSlug = (text: string) => {
  const a = 'àáäâãåăæąçćčđďèéěėëêęğǵḧìíïîįłḿǹńňñòóöôœøṕŕřßşśšșťțùúüûǘůűūųẃẍÿýźžż·/_,:;';
  const b = 'aaaaaaaaacccddeeeeeeegghiiiiilmnnnnooooooprrsssssttuuuuuuuuuwxyyzzz------';
  const p = new RegExp(a.split('').join('|'), 'g');
  const formatText = text
    .toString()
    .toLowerCase()
    .replace(/á|à|ả|ạ|ã|ă|ắ|ằ|ẳ|ẵ|ặ|â|ấ|ầ|ẩ|ẫ|ậ/gi, 'a')
    .replace(/é|è|ẻ|ẽ|ẹ|ê|ế|ề|ể|ễ|ệ/gi, 'e')
    .replace(/i|í|ì|ỉ|ĩ|ị/gi, 'i')
    .replace(/ó|ò|ỏ|õ|ọ|ô|ố|ồ|ổ|ỗ|ộ|ơ|ớ|ờ|ở|ỡ|ợ/gi, 'o')
    .replace(/ú|ù|ủ|ũ|ụ|ư|ứ|ừ|ử|ữ|ự/gi, 'u')
    .replace(/ý|ỳ|ỷ|ỹ|ỵ/gi, 'y')
    .replace(/đ/gi, 'd')
    .replace(/\s+/g, '-')
    .replace(p, c => b.charAt(a.indexOf(c)))
    .replace(/&/g, '-and-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');

  return `${formatText}`;
};
