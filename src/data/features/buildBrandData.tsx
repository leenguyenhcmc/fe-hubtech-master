import { convertToSlug } from '@src/utils';

export const viBuildBrandData = {
  id: convertToSlug('Xây dựng thương hiệu'),
  icon: 'AwardFilledIcon',
  feature: 'Xây dựng thương hiệu',
  title: 'Giải pháp nâng cao giá trị thương hiệu doanh nghiệp',
  description:
    'Tăng độ nhận diện thương hiệu, mở rộng cơ hội tiếp cận thị trường, dễ dàng kết nối với khách hàng và đối tác bằng khả năng liên kết chặt chẽ trên các nền tảng khác nhau.',
  image:
    'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_xay_dung_thuong_hieu_1024_1024_04.webp',
  color: '#DD2D4A',
  background: 'linear-gradient(#F7CAD2, #FADFE4)',
  keywords: 'Xây dựng thương hiệu, Website bán hàng, Kết nối Zalo OA, Facebook,SEO chuyên nghiệp, Ứng dụng bán hàng',
  workflows: [
    {
      icon: '',
      label: 'Tạo website bán hàng, thông tin',
    },
    {
      icon: 'area',
      label: 'Xây dựng OTP, domain riêng',
    },
    {
      icon: 'area',
      label: 'Màu sắc, nhận diện thương hiệu',
    },
    {
      icon: 'product',
      label: 'Xây dựng SEO chuyên nghiệp',
    },
    {
      icon: 'diary',
      label: 'Tạo ứng dụng di động riêng',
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
          'Nâng cao độ nhận diện thương hiệu đến nhiều khách hàng online và đối tác tiềm năng, tăng trưởng doanh số bán hàng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_10.webp',
      },
      services: [
        'Tuỳ chỉnh giao diện website đơn giản',
        'Tạo tên miền theo tên thương hiệu',
        'Tích hợp nhiều cổng thanh toán',
        'Chia sẻ mã QR đặt hàng',
      ],
    },
    {
      id: '2',
      label: 'Kết nối Zalo OA, Facebook',
      color: '#4385F5',
      content: {
        title: 'Kết nối Zalo OA, Facebook',
        description:
          'Cập nhật trạng thái đơn hàng, chương trình khuyến mãi, gửi thông báo tự động với nội dung được cá nhân hoá đến từng khách hàng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_11.webp',
      },
      services: ['Tuỳ chỉnh thông báo đơn giản', 'Đa dạng kịch bản tin nhắn mẫu', 'Thu thập phản hồi khách hàng'],
    },
    {
      id: '3',
      label: 'SEO chuyên nghiệp',
      color: '#4385F5',
      content: {
        title: 'SEO chuyên nghiệp',
        description:
          'Dễ dàng tùy chỉnh các thông tin SEO thương hiệu. Chia sẻ website qua nhiều nền tảng, tiếp cận hiệu quả đến những khách hàng mới.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_12.webp',
      },
      services: ['Tối ưu hoá tìm kiếm trên Google', 'Thêm tiêu đề và mô tả SEO', 'Cập nhật SEO icon và banner'],
    },
    {
      id: '4',
      label: 'Ứng dụng bán hàng',
      color: '#FAAF30',
      content: {
        title: 'Ứng dụng bán hàng',
        description:
          'Tạo ra trải nghiệm mua sắm tiện lợi và linh hoạt cho khách hàng, chương trình khuyến mãi, ưu đãi riêng cho từng khách.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_13.webp',
      },
      services: [
        'Mua hàng mọi lúc, mọi nơi',
        'Theo dõi trạng thái đơn hàng',
        'Chia sẻ sản phẩm qua mạng xã hội',
        'Tạo menu điện tử cho khách quen',
      ],
    },
  ],
};

export const enBuildBrandData = {
  id: convertToSlug('Xây dựng thương hiệu'),
  icon: 'AwardFilledIcon',
  feature: 'Brand Building',
  title: 'Solutions to enhance your brand value',
  description:
    'Increase brand awareness, expand market reach, and easily connect with customers and partners through seamless integration across various platforms.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_banner_xay_dung_thuong_hieu_1024_1024_en.webp',
  color: '#DD2D4A',
  background: 'linear-gradient(#F7CAD2, #FADFE4)',
  keywords: 'Xây dựng thương hiệu, Website bán hàng, Kết nối Zalo OA, Facebook,SEO chuyên nghiệp, Ứng dụng bán hàng',
  workflows: [
    {
      icon: '',
      label: 'Build an e-commerce website',
    },
    {
      icon: 'area',
      label: 'Develop a unique OTP and domain',
    },
    {
      icon: 'area',
      label: 'Create a brand identity with a distinctive color palette',
    },
    {
      icon: 'product',
      label: 'Build a professional SEO strategy',
    },
    {
      icon: 'diary',
      label: 'Develop a dedicated mobile app',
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
        description: 'Enhance brand visibility to a wider online audience and potential partners, boosting sales.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_10_en.webp',
      },
      services: [
        'Easily customize website interface',
        'Create a custom domain matching your brand name',
        'Integrate multiple payment gateways',
        'Share order QR codes',
      ],
    },
    {
      id: '2',
      label: 'Zalo OA and Facebook Integration',
      color: '#4385F5',
      content: {
        title: 'Zalo OA and Facebook Integration',
        description: 'Update order status, promotions, and send personalized automated messages to each customer.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_11_en.webp',
      },
      services: [
        'Easily customize notifications',
        'Diverse templates for message scenarios',
        'Collect customer feedback',
      ],
    },
    {
      id: '3',
      label: 'Professional SEO',
      color: '#4385F5',
      content: {
        title: 'Professional SEO',
        description: `Easily customize your brand's SEO information. Share your website across multiple platforms, effectively reaching new customers.`,
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_12_en.webp',
      },
      services: ['Optimize for Google search', 'Add SEO titles and descriptions', 'Update SEO icons and banners'],
    },
    {
      id: '4',
      label: 'Sales App',
      color: '#FAAF30',
      content: {
        title: 'Sales App',
        description:
          'Create a convenient and flexible shopping experience for customers, with personalized promotions and offers.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_xay_dung_thuong_hieu_1024_1024_13_en.webp',
      },
      services: [
        'Shop anytime, anywhere',
        'Track order status',
        'Share products on social media',
        'Create digital menus for regular customers',
      ],
    },
  ],
};

export const buildBrandData = {
  vi: viBuildBrandData,
  en: enBuildBrandData,
};
