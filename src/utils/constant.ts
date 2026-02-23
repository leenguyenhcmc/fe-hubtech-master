import { env } from '@src/env';

export const DEFAULT_WIDTH_AS_NUMBER = 1120;

export const DEFAULT_SEO = {
  title: 'Xây Dựng Hệ Thống Công Nghệ Toàn Diện Theo Thương Hiệu',
  icon: 'https://public-asset-cdn.hubtech.asia/website/hubtech/logo/logo_hub.png',
  description: `Tối ưu quản trị chi phí và rủi ro, đồng hành trong việc tăng trưởng doanh số. Mở rộng thị trường trong nước và xuất khẩu Nông Sản Việt ra toàn thế giới.`,
  canonicalUrl: env.hubtech.hubtechWebApp!,
  ogTwitterImage: 'https://public-asset-cdn.hubtech.asia/website/hubtech/seo_banners/hub_seo_banner_1200_630.png',
  ogImageUrl: 'https://public-asset-cdn.hubtech.asia/website/hubtech/seo_banners/hub_seo_banner_1200_630.png',
  ogType: 'article',
};

export const DEFAULT_WEBSITE_NAME = `HUBTECH.ASIA`;
export const DEFAULT_LOGO_SKELETON_THUMBNAIL =
  'https://public-asset-cdn.hubtech.asia/master/skeleton/logo_skeleton_320_320_01.webp';
export const DEFAULT_LOGO = require('@src/assets/images/logo/logo.png');

export enum DEVICES {
  DESKTOP,
  TABLET,
  MOBILE,
}

export const ACTIVE_STATUS = {
  ACTIVATE: 0,
  DEACTIVATE: 1,
};

export const LANDLINE_REGEX = /((^(\+84|84|0){1})(2([0-9]{1,2})))+([0-9]{8})$/;
export const CELLPHONE_REGEX = /((^(\+84|84|0){1})([0-9]{1,2}))+([0-9]{8})$/;

export const PLACEHOLDER_EMAIL_OR_PHONE = 'Địa chỉ Email/ SĐT';
export const MESSAGE_REQUIRED_EMAIL_OR_PHONE = 'Vui lòng nhập Email/ SĐT!';
export const MESSAGE_INVALID_EMAIL_OR_PHONE = 'Số điện thoại hoặc email không hợp lệ!';

export const HARDCODE_OTP_UUID = 'f499bf02-432d-11ed-b878-0242ac120002';
export const HARDCODE_OTP_EMAIL = 'test@gmail.com';

export const PASSWORD_PATTERN = /^\S{6,20}$/g; // length from 6 to 20 character, not include spacing
export const MESSAGE_INVALID_PASSWORD = 'Độ dài từ 6 đến 20 ký tự, không chứa khoảng trắng';

// Message

export const ERROR_USER_NOT_FOUND = 'user not found';

export const ENTITY: { [key: string]: number } = {
  USER: 0,
  FARM: 1,
  STORE: 2,
  COLLABORATOR: 3,
  WAREHOUSE: 4,
  TRANSPORT: 5,
  VOLUNTEER: 6,
};

export const ImageSize = {
  xxs: 160,
  xs: 450,
  sm: 720,
  md: 1080,
  lg: 1920,
};
