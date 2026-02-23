import * as pkg from '../package.json';

/**
 * Environment variables
 */
export const env = {
  node: process.env.NEXT_APP_ENV || 'development',
  isProduction: process.env.NEXT_APP_ENV === 'production',
  isTest: process.env.NEXT_APP_ENV === 'test',
  isDevelopment: process.env.NEXT_APP_ENV === 'development',
  app: {
    name: process.env.APP_NAME,
    version: pkg.version,
    host: process.env.APP_HOST,
    schema: process.env.APP_SCHEMA,
    routePrefix: process.env.APP_ROUTE_PREFIX,
    port: process.env.APP_PORT,
  },
  hubtech: {
    pushLogService: process.env.NEXT_PUBLIC_HUBTECH_PUSH_LOG_SERVICE,
    identityService: process.env.NEXT_PUBLIC_HUBTECH_IDENTITY_SERVICE,
    entityService: process.env.NEXT_PUBLIC_HUBTECH_ENTITY_SERVICE,
    uploadService: process.env.NEXT_PUBLIC_HUBTECH_UPLOAD_SERVICE,
    notificationService: process.env.NEXT_PUBLIC_HUBTECH_NOTIFICATION_SERVICE,
    chatService: process.env.NEXT_PUBLIC_HUBTECH_CHAT_SERVICE,
    chatWSService: process.env.NEXT_PUBLIC_HUBTECH_CHAT_WS_SERVICE,
    notificationWSService: process.env.NEXT_PUBLIC_HUBTECH_NOTIFICATION_WS_SERVICE,
    hubhubWebApp: process.env.NEXT_PUBLIC_HUBTECH_HUBHUB_WEB_APP,
    hubidentityWebApp: process.env.NEXT_PUBLIC_HUBTECH_HUBIDENTITY_WEB_APP,
    hubtechWebApp: process.env.NEXT_PUBLIC_HUBTECH_HUBTECH_WEB_APP,
    hubcheckWebApp: process.env.NEXT_PUBLIC_HUBTECH_HUBCHECK_WEB_APP,
    hubcheckShortLinkWebApp: process.env.NEXT_PUBLIC_HUBTECH_HUBCHECK_SHORT_LINK_WEB_APP,
    hubsupplyWebApp: process.env.NEXT_PUBLIC_HUBTECH_HUBSUPPLY_WEB_APP,
    adminWebApp: process.env.NEXT_PUBLIC_HUBTECH_ADMIN_WEB_APP,
    mobileAppCHPlay: process.env.NEXT_PUBLIC_HUBTECH_WEB_APP_CH_PLAY,
  },
  google: {
    apiKey: process.env.NEXT_PUBLIC_HUBTECH_GOOGLE_MAP_API_KEY,
    googleMapService: process.env.NEXT_PUBLIC_HUBTECH_GOOGLE_MAP_SERVICE,
    clientID: process.env.NEXT_PUBLIC_HUBTECH_GOOGLE_CLIENT_ID,
  },
  facebook: {
    appID: process.env.NEXT_PUBLIC_HUBTECH_FACEBOOK_APP_ID,
  },
};
