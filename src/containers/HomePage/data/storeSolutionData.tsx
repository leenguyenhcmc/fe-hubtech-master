import {
  BrandOutlineIcon,
  ChannelOutlineIcon,
  MarketingOutlineIcon,
  WholesaleMenuOutlineIcon,
} from '@src/components/Icons';

const viItems = [
  {
    title: 'Xây dựng thương hiệu',
    description:
      'Xây dựng thương hiệu riêng với màu sắc cho website và ứng dụng, tạo khác biệt và nhận dạng thương hiệu với khách hàng.',
    icon: <BrandOutlineIcon />,

    image:
      'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_xay_dung_thuong_hieu_1024_1024_04.webp',
  },
  {
    title: 'Tạo website bán hàng',
    description:
      'Xây dựng website trong 2 phút chia sẻ cửa hàng qua Zalo, Facebook, Tik Tok, SMS tăng khả năng tiếp cận khách hàng.',
    icon: <ChannelOutlineIcon />,
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_ban_hang_da_kenh_1024_1024_02.webp',
  },
  {
    title: 'Xây dựng cộng tác viên',
    description:
      'Website bán hàng được tạo tự động cho cộng tác viên. Quản lý chiết khấu, đơn hàng, doanh thu cộng tác viên chính xác.',
    icon: <WholesaleMenuOutlineIcon />,
    image:
      'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_xay_dung_cong_tac_vien_1024_1024_03.webp',
  },
  {
    title: 'Thiết lập chương trình Marketing',
    description:
      'Tăng doanh số với các công cụ như Coupon, mã giảm giá, combo khuyến mãi, nhóm mua chung, menu đặt hàng cá nhân hóa.',
    icon: <MarketingOutlineIcon />,
    image:
      'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_bo_cong_cu_marketing_1024_1024_03.webp',
  },
];

const enItems = [
  {
    title: 'Brand Building',
    description:
      'Create a unique brand with customized colors for the website and application, distinguishing and recognizing your brand with customers.',
    icon: <BrandOutlineIcon />,

    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_xay_dung_thuong_hieu_1024_1024_en.webp',
  },
  {
    title: 'Create Sales Website',
    description:
      'Build a website in 2 minutes and share the store through Zalo, Facebook, TikTok, SMS to increase customer reach.',
    icon: <ChannelOutlineIcon />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_ban_hang_da_kenh_1024_1024_en.webp',
  },
  {
    title: 'Build Collaborators',
    description:
      'Sales websites are automatically created for collaborators. Accurately manage discounts, orders, and collaborator revenue.',
    icon: <WholesaleMenuOutlineIcon />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_xay_dung_cong_tac_vien_1024_1024_en.webp',
  },
  {
    title: 'Set Up Marketing Programs',
    description:
      'Boost sales with tools such as coupons, discount codes, promotional combos, group buying, and personalized order menus.',
    icon: <MarketingOutlineIcon />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_bo_cong_cu_marketing_1024_1024_en.webp',
  },
];

const viStoreSolutionData: any = {
  label: 'GIẢI PHÁP DÀNH CHO',
  title: 'Cửa hàng - Chuỗi cửa hàng',
  description:
    'Tiếp cận khách hàng tiềm năng hiệu quả. Dễ dàng theo dõi và vận hành đơn hàng, tự động cập nhật thu chi và công nợ.',
  items: viItems,
  background: 'linear-gradient(#FED0B5, #FEDFCD)',
};

const enStoreSolutionData: any = {
  label: 'COMPREHENSIVE SOLUTION FOR',
  title: 'Stores - Store Chains',
  description:
    'Effectively reach potential customers. Easily monitor and manage orders, automatically update income, expenses, and accounts payable.',
  items: enItems,
  background: 'linear-gradient(#FED0B5, #FEDFCD)',
};

export const storeSolutionData: any = {
  vi: viStoreSolutionData,
  en: enStoreSolutionData,
};
