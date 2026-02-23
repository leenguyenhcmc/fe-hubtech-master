import { convertToSlug } from '@src/utils';

export const viBuildCollaboratorData = {
  id: convertToSlug('Xây dựng cộng tác viên'),
  icon: 'CollaboratorFilledIcon',
  feature: 'Xây dựng cộng tác viên',
  title: 'Xây dựng Cộng tác viên',
  description:
    'Mở rộng mạng lưới bán hàng, gia tăng doanh số, giảm chi phí nhân sự cố định và rủi ro tồn kho. Phân loại cộng tác viên theo nhiều chính sách để dễ dàng quản lý.',
  image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_cong_tac_vien_1024_1024_04.webp',
  color: '#4361EE',
  background: 'linear-gradient(#D0D8FB, #E3E7FD)',
  keywords:
    'Xây dựng Cộng tác viên, Đăng ký đơn giản, nhanh chóng, Website bán hàng miễn phí, Trang quản lý cộng tác viên, Chiết khấu cho cộng tác viên',
  workflows: [
    {
      icon: 'area',
      label: 'Xây chính sách giá bán, dự báo',
    },
    {
      icon: 'area',
      label: 'Xây dựng chính sách chiết khấu',
    },
    {
      icon: 'product',
      label: 'Liên kết & tạo menu đặt hàng',
    },
    {
      icon: '',
      label: 'Nhận & Xử lý đơn hàng cộng tác',
    },
    {
      icon: 'diary',
      label: 'Báo cáo doanh thu & Công nợ',
    },
  ],
  statisticSection: {
    titleCircle: '400+',
    descriptionCircle: 'Khách hàng mới hằng ngày',
    title: '800+',
    description: 'Đơn hàng phát sinh trên hệ thống mỗi ngày thông qua dropshipping',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/root_organic_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/vita_market_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organic_food_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organica_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/co_tam_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/tomita_300_300.png',
    ],
  },

  subFeatures: [
    {
      id: '1',
      label: 'Đăng ký đơn giản, nhanh chóng',
      color: '#FAAF30',
      content: {
        title: 'Đăng ký đơn giản, nhanh chóng',
        description:
          'Hoàn thành việc đăng ký trở thành cộng tác viên dễ dàng với 3 bước: Tạo tài khoản - Liên kết đối tác - Lựa chọn sản phẩm.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_10.webp',
      },
      services: [
        'Thao tác trên mọi thiết bị',
        'Liên kết đối tác nhanh chóng',
        'Tự động đồng bộ sản phẩm liên kết',
        'Không cần lưu kho, không lo vận chuyển',
      ],
    },
    {
      id: '4',
      label: 'Website bán hàng được tạo tự động, miễn phí',
      color: '#25AA96',
      content: {
        title: 'Website bán hàng được tạo tự động, miễn phí',
        description:
          'Tạo website bán hàng miễn phí với bộ công cụ marketing có sẵn trên hệ thống, cá nhân hoá cho từng cộng tác viên.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_11.webp',
      },
      services: [
        'Tên miền được cá nhân hoá',
        'Tuỳ biến website bán hàng đơn giản',
        'Liên kết với Shopee, TikTok, Lazada',
        'Tích hợp cổng thanh toán',
      ],
    },
    {
      id: '3',
      label: 'Trang quản lý cộng tác viên',
      color: '#D6143C',
      content: {
        title: 'Trang quản lý cộng tác viên',
        description: 'Lưu trữ thông tin của cộng tác viên và thống kê, theo dõi hiệu suất bán hàng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_12.webp',
      },
      services: ['Tổng hợp các đơn CTV đã tạo', 'Theo dõi hiệu suất và báo cáo', 'Theo dõi tình trạng đơn hàng'],
    },
    {
      id: '2',
      label: 'Chiết khấu cho cộng tác viên',
      color: '#4385F5',
      content: {
        title: 'Chiết khấu cho cộng tác viên',
        description:
          'Ghi nhận chiết khấu đơn hàng và minh bạch trong việc quản lý thông tin, thanh toán cho cộng tác viên.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_13.webp',
      },
      services: ['Đa dạng chính sách chiết khấu', 'Thống kê, báo cáo chiết khấu', 'Rút tiền bằng nhiều phương thức'],
    },
  ],
};

export const enBuildCollaboratorData = {
  id: convertToSlug('Xây dựng cộng tác viên'),
  icon: 'CollaboratorFilledIcon',
  feature: 'Build Affiliate Network',
  title: 'Build Affiliate Network',
  description:
    'Expand your sales network, increase sales, reduce fixed labor costs and inventory risks. Categorize affiliates based on various policies for easy management.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_banner_cong_tac_vien_1024_1024_en.webp',
  color: '#4361EE',
  background: 'linear-gradient(#D0D8FB, #E3E7FD)',
  keywords:
    'Xây dựng Cộng tác viên, Đăng ký đơn giản, nhanh chóng, Website bán hàng miễn phí, Trang quản lý cộng tác viên, Chiết khấu cho cộng tác viên',
  workflows: [
    {
      icon: 'area',
      label: 'Price setting and forecasting',
    },
    {
      icon: 'area',
      label: 'Discount policy development',
    },
    {
      icon: 'product',
      label: 'Linkage and order menu creation',
    },
    {
      icon: '',
      label: 'Receiving and processing affiliate orders',
    },
    {
      icon: 'diary',
      label: 'Revenue and accounts receivable reporting',
    },
  ],
  statisticSection: {
    titleCircle: '400+',
    descriptionCircle: 'Khách hàng mới hằng ngày',
    title: '800+',
    description: 'Đơn hàng phát sinh trên hệ thống mỗi ngày thông qua dropshipping',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/root_organic_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/vita_market_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organic_food_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organica_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/co_tam_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/tomita_300_300.png',
    ],
  },

  subFeatures: [
    {
      id: '1',
      label: 'Simple and quick registration',
      color: '#FAAF30',
      content: {
        title: 'Simple and quick registration',
        description:
          'Easily become an affiliate in 3 simple steps: Create an account - Link a partner - Choose products.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_10_en.webp',
      },
      services: [
        'Operate on any device',
        'Quick partner linking',
        'Automatic synchronization of linked products',
        'No need for inventory, no shipping worries',
      ],
    },
    {
      id: '4',
      label: 'Free, automated Sale website',
      color: '#25AA96',
      content: {
        title: 'Free, automated Sale website',
        description: 'Create a free e-commerce website with built-in marketing tools, personalized for each affiliate.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_11_en.webp',
      },
      services: [
        'Customized domain name',
        'Easily customize your e-commerce website',
        'Integrate with Shopee, TikTok, Lazada',
        'Integrate payment gateway',
      ],
    },
    {
      id: '3',
      label: 'Affiliate Management Dashboard',
      color: '#D6143C',
      content: {
        title: 'Affiliate Management Dashboard',
        description: 'Stores affiliate information and tracks sales performance.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_12_en.webp',
      },
      services: [
        'Consolidates all orders created by affiliates.',
        'Tracks performance and generates reports.',
        'Monitors order status.',
      ],
    },
    {
      id: '2',
      label: 'Affiliate commissions',
      color: '#4385F5',
      content: {
        title: 'Affiliate commissions',
        description:
          'Accurately records order commissions and ensures transparency in managing affiliate information and payments.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_cong_tac_vien_1024_1024_13_en.webp',
      },
      services: ['Diverse commission policies', 'Commission statistics and reporting', 'Multiple withdrawal methods'],
    },
  ],
};

export const buildCollaboratorData = {
  vi: viBuildCollaboratorData,
  en: enBuildCollaboratorData,
};
