import { Text } from 'farmhub-ui-core';

const customers = [
  {
    title: 'Quản trị tài nguyên',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_bac_tom_360_360.webp',
  },
  {
    title: 'Liên kết',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_bio_360_360.webp',
  },
  {
    title: 'Sản xuất',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_eco_dak_360_360.webp',
  },
  {
    title: 'Thu mua',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_farm_hub_360_360.webp',
  },
  {
    title: 'Bán hàng',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_gio_farm_360_360.webp',
  },
  // {
  //   title: 'Vận hành',
  //   image:
  //     'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_kata_farm_360_360.webp',
  // },
  {
    title: 'Vận hành',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_meron_farm_360_360.webp',
  },
  {
    title: 'Kế toán',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_uv_360_360.webp',
  },
  {
    title: 'Bán hàng',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_viet_farm_360_360.webp',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_grean_farm_360_360.webp',
  },
];

const users = [
  {
    title: 'Quản trị tài nguyên',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_an_phu_360_360.webp',
  },
  {
    title: 'Liên kết',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_anzen_food_360_360.webp',
  },
  {
    title: 'Sản xuất',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_dua-xanh-res_360_360.webp',
  },
  {
    title: 'Thu mua',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_green_food_360_360.webp',
  },
  {
    title: 'Bán hàng',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_joly_mart_360_360.webp',
  },
  {
    title: 'Vận hành',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_nam-an-market_360_360.webp',
  },
  {
    title: 'Kế toán',
    image:
      'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_nong_san_nha_que_360_360.webp',
  },
  {
    title: 'Bán hàng',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_tomita_360_360.webp',
  },
  {
    title: 'Bán hàng',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_xanh_sam_360_360.webp',
  },
];

const viCustomerData: any = {
  title: 'Khách hàng & Đơn vị đã sử dụng',
  description: (
    <Text weight="medium" color="secondary" styles={{ textAlign: 'center', padding: '0px 18px' }}>
      Hơn{' '}
      <Text color="main" weight="bold">
        40
      </Text>{' '}
      doanh nghiệp và hơn{' '}
      <Text color="main" weight="bold">
        15.000
      </Text>{' '}
      nông trại, cửa hàng và người tiêu dùng đã sử dụng hệ thống.
    </Text>
  ),
  customers,
  users,
};

const enCustomerData: any = {
  title: 'Customers Utilized',
  description: (
    <Text weight="medium" color="secondary" styles={{ textAlign: 'center', padding: '0px 18px' }}>
      Over{' '}
      <Text color="main" weight="bold">
        40
      </Text>{' '}
      enterprises and more than{' '}
      <Text color="main" weight="bold">
        15.000
      </Text>{' '}
      farms, stores, and consumers have used the system.
    </Text>
  ),
  customers,
  users,
};

export const customerData: any = {
  vi: viCustomerData,
  en: enCustomerData,
};
