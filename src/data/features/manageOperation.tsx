import { convertToSlug } from '@src/utils';

export const viManageOperation = {
  id: convertToSlug('Vận hành kho tổng'),
  icon: 'SettingFilledIcon',
  feature: 'Vận hành kho tổng',
  title: 'Giải pháp tối ưu cho chuỗi cung ứng Nông nghiệp',
  color: '#FB6107',
  background: 'linear-gradient(#FED8C1, #FFE7DA)',
  description:
    'Chuẩn hóa quy trình vận hành từ thu mua đến bán hàng, tối đa hóa năng suất, giảm thiểu 8% rủi ro vận hành và giảm hơn 15% chi phí vận hành.',
  image:
    'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_quan_ly_van_hanh_1024_1024_04.webp',
  keywords: 'Vận hành kho tổng, Dự báo sản lượng tự động, Thu mua tự động, Quản lý đơn hàng, Quản lý hoá đơn công nợ',
  workflows: [
    {
      icon: 'product',
      label: 'Dự báo hàng tự động',
    },
    {
      icon: 'area',
      label: 'Xử lý & theo dõi đơn hàng',
    },
    {
      icon: 'area',
      label: 'Phân ca / phân công nhân viên',
    },
    {
      icon: '',
      label: 'Đặt hàng & chia hàng tự động',
    },
    {
      icon: 'diary',
      label: 'Thống kế sản lượng khách đặt',
    },
  ],
  video: '',
  statisticSection: {
    titleCircle: '10+',
    descriptionCircle: 'Chuỗi cung ứng tham gia hệ thống',
    title: '1.200+',
    description: 'Mã SKU, sản phẩm của tất cả các chuỗi đang hoạt động trên hệ thống.',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/supplier/kata_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/farm_hub_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/eco_dak_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/xu_tien_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/phuoc_linh_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/ta_da_farm_300_300.png',
    ],
  },
  subFeatures: [
    {
      id: '1',
      label: 'Dự báo sản lượng tự động',
      color: '#FAAF30',
      content: {
        title: 'Dự báo sản lượng tự động',
        description:
          'Dự báo sản lượng tự động đến hàng ngàn khách hàng trong thời gian ngắn với các chính sách linh hoạt cho từng khách hàng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_10.webp',
      },
      services: ['Tự động tổng hợp số lượng báo', 'Thiết lập thời gian báo hàng', 'Cài đặt điều kiện dự báo'],
    },
    {
      id: '2',
      label: 'Thu mua tự động',
      color: '#4385F5',
      content: {
        title: 'Thu mua tự động',
        description:
          'Tự động đặt hàng đến nhiều nhà cung cấp, phân loại dựa trên các chỉ số về chất lượng sản phẩm, thời gian báo hàng và giao hàng.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_11.webp',
      },
      services: [
        'Phân loại các nhà cung cấp',
        'Thiết lập tự động thời gian thu mua',
        'Thống kê sản lượng khách đặt',
        'Đặt hàng đồng thời nhiều nhà cung cấp',
      ],
    },
    {
      id: '4',
      label: 'Quản lý hoá đơn công nợ',
      color: '#D6143C',
      content: {
        title: 'Quản lý hoá đơn công nợ',
        description:
          'Theo dõi và quản lý trực quan thu chi, hóa đơn, công nợ. Nắm bắt nhanh chóng tình hình tài chính, kiểm soát hiệu quả dòng tiền.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_12.webp',
      },
      services: ['Quản lý công nợ tập trung', 'Báo cáo kinh doanh hàng tháng', 'Tự động nhắc nợ khi đến hạn'],
    },
    {
      id: '3',
      label: 'Quản lý đơn hàng',
      color: '#4385F5',
      content: {
        title: 'Quản lý đơn hàng',
        description:
          'Xử lý đơn nhanh chóng và chính xác từ lúc nhận đơn hàng, thu mua hàng hóa, đóng gói cho đến khi giao hàng thành công.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_13.webp',
      },
      services: [
        'Cập nhật trạng thái đơn hàng',
        'Phân chia công việc cho nhân viên',
        'Tự động chia sản phẩm theo đơn',
        'Tích hợp đa dạng hóa đơn',
      ],
    },
  ],
};

export const enManageOperation = {
  id: convertToSlug('Vận hành kho tổng'),
  icon: 'SettingFilledIcon',
  feature: 'Central Warehouse Management',
  title: 'The optimal solution for Agricultural Supply Chains',
  color: '#FB6107',
  background: 'linear-gradient(#FED8C1, #FFE7DA)',
  description:
    'Standardize operational processes from procurement to sales, maximize productivity, reduce operational risks by 8% and cut operational costs by over 15%.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_banner_quan_ly_van_hanh_1024_1024_en.webp',
  keywords: 'Vận hành kho tổng, Dự báo sản lượng tự động, Thu mua tự động, Quản lý đơn hàng, Quản lý hoá đơn công nợ',
  workflows: [
    {
      icon: 'product',
      label: 'Automated Demand Forecasting',
    },
    {
      icon: 'area',
      label: 'Order Processing & Tracking',
    },
    {
      icon: 'area',
      label: 'Shift Scheduling & Staff Allocation',
    },
    {
      icon: '',
      label: 'Automated Ordering & Inventory Allocation',
    },
    {
      icon: 'diary',
      label: 'Customer Order Volume Statistics',
    },
  ],
  video: '',
  statisticSection: {
    titleCircle: '10+',
    descriptionCircle: 'Chuỗi cung ứng tham gia hệ thống',
    title: '1.200+',
    description: 'Mã SKU, sản phẩm của tất cả các chuỗi đang hoạt động trên hệ thống.',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/supplier/kata_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/farm_hub_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/eco_dak_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/xu_tien_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/phuoc_linh_farm_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/ta_da_farm_300_300.png',
    ],
  },
  subFeatures: [
    {
      id: '1',
      label: 'Automated Demand Forecasting',
      color: '#FAAF30',
      content: {
        title: 'Automated Demand Forecasting',
        description:
          'Forecast demand for thousands of customers in a short time with flexible policies for each customer.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_10_en.webp',
      },
      services: [
        'Automatically aggregate reported quantities',
        'Set reporting time',
        'Configure forecasting conditions',
      ],
    },
    {
      id: '2',
      label: 'Automated Purchasing',
      color: '#4385F5',
      content: {
        title: 'Automated Purchasing',
        description:
          'Automatically place orders to multiple suppliers, categorized based on product quality, lead time, and delivery time.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_11_en.webp',
      },
      services: [
        'Supplier categorization',
        'Automatically set purchasing time',
        'Customer order volume statistics',
        'Place orders to multiple suppliers simultaneously',
      ],
    },
    {
      id: '4',
      label: 'Accounts Receivable Management',
      color: '#D6143C',
      content: {
        title: 'Accounts Receivable Management',
        description:
          'Visually track and manage income, expenses, invoices, and accounts receivable. Quickly grasp the financial situation and effectively control cash flow.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_12_en.webp',
      },
      services: [
        'Centralized accounts receivable management',
        'Monthly business reports',
        'Automatic debt reminders upon maturity',
      ],
    },
    {
      id: '3',
      label: 'Order Management',
      color: '#4385F5',
      content: {
        title: 'Order Management',
        description:
          'Process orders quickly and accurately from order receipt, procurement, packaging, to successful delivery.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_van_hanh_1024_1024_13_en.webp',
      },
      services: [
        'Update order status',
        'Assign tasks to employees',
        'Automatically allocate products to orders',
        'Integrate various invoices',
      ],
    },
  ],
};

export const manageOperation = {
  vi: viManageOperation,
  en: enManageOperation,
};
