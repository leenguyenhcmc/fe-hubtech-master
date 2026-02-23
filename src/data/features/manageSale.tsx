import { convertToSlug } from '@src/utils';

export const viManageSale = {
  id: convertToSlug('Quản lý bán hàng'),
  icon: 'WebsiteFilledIcon',
  feature: 'Quản lý bán hàng',
  title: 'Mở rộng quy mô kinh doanh và quản lý bán hàng tập trung',
  description:
    'Tự động cập nhật, xử lý đơn hàng đa kênh trên cùng một nền tảng, theo dõi tình trạng đơn hàng mọi lúc mọi nơi và giảm thiểu các rủi ro vận đơn.',
  image:
    'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_quan_ly_ban_hang_1024_1024_04.webp',
  color: '#FBB02D',
  background: 'linear-gradient(#FEEBCA, #FFF3DF)',
  keywords: 'Quản lý bán hàng, Website bán hàng, Menu đặt hàng sỉ, Bộ công cụ marketing, Tổng hợp, báo cáo bán hàng',
  workflows: [
    {
      icon: 'area',
      label: 'Xây dựng website bán hàng',
    },
    {
      icon: 'area',
      label: 'Tạo chính sách giá, dự báo',
    },
    {
      icon: 'product',
      label: 'Tạo chương trình Marketing',
    },
    {
      icon: '',
      label: 'Nhận & Xử lý đơn hàng',
    },
    {
      icon: 'diary',
      label: 'Báo cáo doanh thu & Công nợ',
    },
  ],
  statisticSection: {
    titleCircle: '8+',
    descriptionCircle: 'Sàn hoạt động hiệu quả',
    title: '703+',
    description: 'Giao dịch phát sinh trên hệ thống sàn nội bộ hằng ngày',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/supplier/kata_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/farm_hub_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/kamereo_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/khai_nguyen_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/univers_farm_organics_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/happy_farm_300_300.png',
    ],
  },
  subFeatures: [
    {
      id: '1',
      label: 'Website bán hàng',
      color: '#FAAF30',
      content: {
        title: 'Website bán hàng',
        description:
          'Có ngay website bán hàng chỉ với 1 chạm, dễ dàng tiếp cận khách hàng, tăng trưởng doanh thu và tăng độ nhận diện thương hiệu.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_10.webp',
      },
      services: [
        'Cá nhân hoá website bán hàng',
        'Tuỳ chỉnh website bán hàng đơn giản',
        'Phương thức thanh toán đa đạng',
      ],
    },
    {
      id: '2',
      label: 'Menu đặt hàng',
      color: '#FAAF30',
      content: {
        title: 'Menu đặt hàng',
        description: 'Menu sản phẩm được cá nhân hoá, tuỳ biến linh hoạt theo từng khách hàng riêng biệt.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_11.webp',
      },
      services: ['Cập nhật dự báo sản lượng', 'Cài đặt nhiều chính sách giá', 'Chia sẻ menu thông qua mã QR'],
    },
    {
      id: '4',
      label: 'Thiết lập chương trình marketing',
      color: '#4385F5',
      content: {
        title: 'Thiết lập chương trình marketing',
        description:
          'Thu hút khách hàng với đa dạng chương trình marketing, giúp tăng tỷ lệ chốt đơn và khách hàng tiềm năng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_12.webp',
      },
      services: [
        'Tạo coupon cho từng chiến dịch',
        'Tạo chính sách nhóm mua chung',
        'Tạo mã giảm giá, combo khuyến mãi',
        'Tạo menu đặt hàng điện tử',
      ],
    },
    {
      id: '3',
      label: 'Tổng hợp, báo cáo bán hàng',
      color: '#4385F5',
      content: {
        title: 'Tổng hợp, báo cáo bán hàng',
        description:
          'Nắm bắt toàn bộ thông tin đơn hàng, thu chi, công nợ từ nhiều kênh bán hàng khác nhau trên cùng một nền tảng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_13.webp',
      },
      services: ['Tổng hợp đơn hàng từ các kênh', 'Tính toán thu chi, công nợ', 'Xuất dữ liệu báo cáo ra Excel'],
    },
  ],
};

export const enManageSale = {
  id: convertToSlug('Quản lý bán hàng'),
  icon: 'WebsiteFilledIcon',
  feature: 'Sales Management',
  title: 'Business Expansion and Centralized Sales Management',
  description:
    'Automatically update, process omnichannel orders on the same platform, track order status anytime, anywhere, and minimize bill of lading risks.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_banner_quan_ly_ban_hang_1024_1024_en.webp',
  color: '#FBB02D',
  background: 'linear-gradient(#FEEBCA, #FFF3DF)',
  keywords: 'Quản lý bán hàng, Website bán hàng, Menu đặt hàng sỉ, Bộ công cụ marketing, Tổng hợp, báo cáo bán hàng',
  workflows: [
    {
      icon: 'area',
      label: 'Building a sales website',
    },
    {
      icon: 'area',
      label: 'Creating price policies and forecasts',
    },
    {
      icon: 'product',
      label: 'Create a Marketing Program',
    },
    {
      icon: '',
      label: 'Order Pickup & Processing',
    },
    {
      icon: 'diary',
      label: 'Revenue & Debt Statement',
    },
  ],
  statisticSection: {
    titleCircle: '8+',
    descriptionCircle: 'Sàn hoạt động hiệu quả',
    title: '703+',
    description: 'Giao dịch phát sinh trên hệ thống sàn nội bộ hằng ngày',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/supplier/kata_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/farm_hub_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/kamereo_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/khai_nguyen_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/univers_farm_organics_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/happy_farm_300_300.png',
    ],
  },
  subFeatures: [
    {
      id: '1',
      label: 'Sales website',
      color: '#FAAF30',
      content: {
        title: 'Sales website',
        description:
          'Have a sales website with just 1 touch, easily reach customers, grow revenue and increase brand awareness.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_10_en.webp',
      },
      services: ['Personalize your sales website', 'Simple sales website customization', 'Diversified payment methods'],
    },
    {
      id: '2',
      label: 'Order menu',
      color: '#FAAF30',
      content: {
        title: 'Order menu',
        description: 'The product menu is personalized, flexibly customized according to each individual customer.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_11_en.webp',
      },
      services: ['Updating production forecasts', 'Install multiple pricing policies', 'Share the menu via QR code'],
    },
    {
      id: '4',
      label: 'Setting up a marketing program',
      color: '#4385F5',
      content: {
        title: 'Setting up a marketing program',
        description:
          'Attract customers with a variety of marketing programs, helping to increase the closing rate and number of potential customers.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_12_en.webp',
      },
      services: [
        'Create coupons for each campaign',
        'Create group buying policies',
        'Create discount codes, promotional combos',
        'Create an electronic order menu',
      ],
    },
    {
      id: '3',
      label: 'Sales Consolidation and Reporting',
      color: '#4385F5',
      content: {
        title: 'Sales Consolidation and Reporting',
        description:
          'Capture comprehensive information on orders, income, expenses, and accounts receivable from various sales channels on a single platform.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_ban_hang_1024_1024_13_en.webp',
      },
      services: [
        'Consolidate orders from different channels',
        'Calculate income, expenses, and accounts receivable',
        'Export report data to Excel',
      ],
    },
  ],
};

export const manageSale = {
  vi: viManageSale,
  en: enManageSale,
};
