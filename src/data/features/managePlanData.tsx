import { convertToSlug } from '@src/utils';

export const viManagePlanData = {
  id: convertToSlug('Quản lý sản xuất'),
  icon: 'VegetableFilledIcon',
  feature: 'Quản lý sản xuất',
  title: 'Tạo và quản lý kế hoạch sản xuất mọi lúc mọi nơi',
  description:
    'Thiết lập và tối ưu kế hoạch sản xuất, kiểm soát chặt chẽ toàn bộ chi phí, vật tư và nhân công. Đảm bảo chất lượng đầu vào và nâng cao năng suất đầu ra.',
  image:
    'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_quan_ly_san_xuat_1024_1024_04.webp',
  color: '#7CB518',
  background: 'linear-gradient(#DEEDC5, #EBF4DC)',
  keywords:
    'Quản lý sản xuất, Tạo kế hoạch sản xuất, Quản lý nhân viên, Quản lý chi phí sản xuất, Dự báo sản lượng thu hoạch',
  workflows: [
    {
      icon: 'area',
      label: 'Tạo kế hoạch sản xuất',
    },
    {
      icon: 'product',
      label: 'Phân công nhân viên',
    },
    {
      icon: '',
      label: 'Thêm vật tư, hạt giống',
    },
    {
      icon: 'diary',
      label: 'Thực hiện kế hoạch',
    },
    {
      icon: 'diary',
      label: 'Báo cáo, thống kê kế hoạch',
    },
  ],
  statisticSection: {
    titleCircle: '10+',
    descriptionCircle: 'Vườn trồng, vườn liên kết',
    title: '2.5 tấn',
    description: 'Sản phẩm các loại rau, củ, quả và trái cây được thu hoạch hằng ngày cung cấp cho thị trường',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/supplier/buoi_vipome_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/da_la_house_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/cp_green_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/donavi_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/du_du_acon_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/danny_green_300_300.png',
    ],
  },
  subFeatures: [
    {
      id: '1',
      label: 'Tạo kế hoạch sản xuất',
      color: '#FAAF30',
      content: {
        title: 'Tạo kế hoạch sản xuất',
        description:
          'Quản lý toàn bộ kế hoạch sản xuất, tự động cập nhật các nhật ký sản xuất vào thông tin truy xuất nguồn gốc sản phẩm.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_10.webp',
      },
      services: [
        'Thiết lập mùa vụ sản xuất',
        'Thiết lập quy trình sản xuất',
        'Dự kiến thời gian thu hoạch',
        'Quản lý quá trình sản xuất',
      ],
    },
    {
      id: '2',
      label: 'Quản lý nhân viên',
      color: '#FAAF30',
      content: {
        title: 'Quản lý nhân viên',
        description:
          'Phân chia công việc sát sao cho từng nhân viên để tối ưu quy trình sản xuất, hiệu quả với chi phí đề ra.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_11.webp',
      },
      services: ['Tự động nhắc giờ làm việc', 'Tính toán tiền công tự động', 'Cập nhật trạng thái công việc'],
    },
    {
      id: '4',
      label: 'Quản lý chi phí sản xuất',
      color: '#4385F5',
      content: {
        title: 'Quản lý chi phí sản xuất',
        description:
          'Kiểm soát chặt chẽ các chi phí ước tính và phát sinh trong quá trình sản xuất, tránh thoát nguồn tiền.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_12.webp',
      },
      services: ['Quản lý chi phí vật tư', 'Quản lý chi phí nhân công'],
    },
    {
      id: '5',
      label: 'Dự báo sản lượng thu hoạch',
      color: '#D6143C',
      content: {
        title: 'Dự báo sản lượng thu hoạch',
        description:
          'Tổng hợp sản lượng dự kiến gửi đến hàng ngàn khách hàng nhanh chóng và chính xác. Giảm thiểu nhân công và chi phí vận hành.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_13.webp',
      },
      services: ['Dự kiến thời gian và sản lượng', 'Chủ động gửi dự báo sản lượng', 'Cho phép pre-order (đặt trước)'],
    },
    {
      id: '6',
      label: 'Báo cáo, tổng hợp sản lượng',
      color: '#D6143C',
      content: {
        title: 'Báo cáo, tổng hợp sản lượng',
        description:
          'Thống kê chi tiết sản lượng thu hoạch, so sánh giá trị dự kiến và thực tế, giúp bạn đưa ra các biện pháp tối ưu cho mùa vụ kế tiếp.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_14.webp',
      },
      services: ['Xem lịch sử kế hoạch sản xuất', 'Đánh giá và tái sử dụng kế hoạch'],
    },
  ],
};

export const enManagePlanData = {
  id: convertToSlug('Quản lý sản xuất'),
  icon: 'VegetableFilledIcon',
  feature: 'Production Management',
  title: 'Create and manage production plans anytime, anywhere',
  description:
    'Establish and optimize production plans, strictly control all costs, materials and labor. Ensure input quality and improve output productivity.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_banner_quan_ly_san_xuat_1024_1024_en.webp',
  color: '#7CB518',
  background: 'linear-gradient(#DEEDC5, #EBF4DC)',
  keywords:
    'Quản lý sản xuất, Tạo kế hoạch sản xuất, Quản lý nhân viên, Quản lý chi phí sản xuất, Dự báo sản lượng thu hoạch',
  workflows: [
    {
      icon: 'area',
      label: 'Create a production plan',
    },
    {
      icon: 'product',
      label: 'Assign employees',
    },
    {
      icon: '',
      label: 'More supplies, seeds',
    },
    {
      icon: 'diary',
      label: 'Implement the plan',
    },
    {
      icon: 'diary',
      label: 'Reports, plan statistics',
    },
  ],
  statisticSection: {
    titleCircle: '10+',
    descriptionCircle: 'Vườn trồng, vườn liên kết',
    title: '2.5 tấn',
    description: 'Sản phẩm các loại rau, củ, quả và trái cây được thu hoạch hằng ngày cung cấp cho thị trường',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/supplier/buoi_vipome_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/da_la_house_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/cp_green_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/donavi_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/du_du_acon_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/supplier/danny_green_300_300.png',
    ],
  },
  subFeatures: [
    {
      id: '1',
      label: 'Create a production plan',
      color: '#FAAF30',
      content: {
        title: 'Create a production plan',
        description:
          'Manage the entire production plan, automatically update production logs into product traceability information.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_10_en.webp',
      },
      services: [
        'Setting up the production season',
        'Setting up the production process',
        'Estimated harvest time',
        'Production process management',
      ],
    },
    {
      id: '2',
      label: 'Employee management',
      color: '#FAAF30',
      content: {
        title: 'Employee management',
        description:
          'Divide the work closely for each employee to optimize the production process, effectively with the set cost.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_11_en.webp',
      },
      services: ['Automatic reminders for working hours', 'Automatic wage calculation', 'Update your job status'],
    },
    {
      id: '4',
      label: 'Production cost management',
      color: '#4385F5',
      content: {
        title: 'Production cost management',
        description:
          'Strictly control the estimated and incurred costs in the production process, avoiding money loss.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_12_en.webp',
      },
      services: ['Material cost management', 'Manage labor costs'],
    },
    {
      id: '5',
      label: 'Forecast of harvest output',
      color: '#D6143C',
      content: {
        title: 'Forecast of harvest output',
        description:
          'Summarize the expected output to thousands of customers quickly and accurately. Minimize labor and operating costs.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_13_en.webp',
      },
      services: ['Estimated time and output', 'Proactively send output forecasts', 'Pre-order allowed'],
    },
    {
      id: '6',
      label: 'Reporting and summarizing output',
      color: '#D6143C',
      content: {
        title: 'Reporting and summarizing output',
        description:
          'Detailed statistics on harvest yields, comparing expected and actual values, help you make optimal measures for the next season.',
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/feature/feature_image_quan_ly_san_xuat_1024_1024_14_en.webp',
      },
      services: ['View production plan history', 'Plan evaluation and reuse'],
    },
  ],
};

export const managePlanData = {
  vi: viManagePlanData,
  en: enManagePlanData,
};
