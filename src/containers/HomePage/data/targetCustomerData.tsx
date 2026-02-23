import { MoneyCollectFilled } from '@ant-design/icons';

import { DiaryFilledIcon, DisplayFilledIcon, QRCodeFilledIcon } from '@src/components/Icons';

const viTabs = [
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_farm_450_450.webp',
      title: 'Nông dân',
      color: '#39B54A',
      background: '#EBF8ED',
    },
    content: {
      title: 'Không còn ghi chép trên sổ sách vì',
      description:
        'Đã có công cụ quản lý thông tin sản xuất, lưu trữ nhật ký sản xuất điện tử và website giới thiệu nông trại.',
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/target_customer/customer_nong_dan_1024_1024.webp',
      items: [
        {
          icon: <DiaryFilledIcon />,
          label: 'Tăng niềm tin tới khách hàng',
        },
        {
          icon: <DisplayFilledIcon />,
          label: 'Tạo nhật ký dễ dàng',
        },
        {
          icon: <MoneyCollectFilled />,
          label: 'Nâng cao giá trị sản phẩm',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Tiếp cận nhiều khách hàng',
        },
      ],
    },
  },
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_business_450_450.png',
      title: 'Doanh nghiệp',

      color: '#DD2D4A',
      background: '#FCEAED',
    },
    content: {
      title: 'Quản trị hiệu quả, gia tăng nhận diện',
      description: 'Chuẩn hóa toàn diện quy trình sản xuất - vận hành - bán hàng và xây dựng thương hiệu độc bản.',
      image:
        'https://public-asset-cdn.hubtech.asia/website/hubtech/target_customer/customer_doanh_nghiep_1024_1024.webp',
      items: [
        {
          icon: <QRCodeFilledIcon />,
          label: 'Tăng độ nhận diện thương hiệu',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Tăng trưởng doanh số bán hàng',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Quản trị rủi ro, giảm thiểu sai sót',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Nâng cao trải nghiệm khách hàng',
        },
      ],
    },
  },
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_coop_450_450.webp',
      title: 'Hợp Tác Xã',
      color: '#fbb02d',
      background: '#FFF7EA',
    },
    content: {
      title: 'Quản lý sản xuất, tối ưu vận hành',
      description:
        'Công cụ quản lý kế hoạch sản xuất chặt chẽ, giúp vận hành hiệu quả, sử dụng tốt nguồn lực, tiết kiệm chi phí.',
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/target_customer/customer_hop_tac_xa_1024_1024.webp',
      items: [
        {
          icon: <QRCodeFilledIcon />,
          label: 'Quản lý kế hoạch sản xuất',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Quản lý ngày công của nông dân',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Vận đơn hàng nhanh và hiệu quả',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Quản lý từ xa mọi lúc, mọi nơi',
        },
      ],
    },
  },
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_store_450_450.webp',
      title: 'Cửa hàng',
      color: '#724CF9',
      background: '#F1EDFE',
    },
    content: {
      title: 'Tăng khách hàng, vận đơn nhanh',
      description:
        'Gửi menu đặt hàng đến khách hàng qua mã QR tạo tự động, đặt hàng tới nhà cung cấp nhanh chóng, giảm sai sót.',
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/target_customer/customer_cua_hang_1024_1024.webp',
      items: [
        {
          icon: <QRCodeFilledIcon />,
          label: 'Xây dựng thương hiệu độc bản',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Tạo nhanh menu đặt hàng',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Kết nối cực dễ qua mã QR code',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Quản lý cửa hàng từ xa, tiện lợi',
        },
      ],
    },
  },
];

const enTabs = [
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_farm_450_450.webp',
      title: 'Farmers',
      color: '#39B54A',
      background: '#EBF8ED',
    },
    content: {
      title: 'No more manual record-keeping because',
      description:
        'You now have a production information management tool, electronic production log storage, and a website to showcase your farm.',
      image:
        'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/target_customer/customer_nong_dan_1024_1024_02_en.webp',
      items: [
        {
          icon: <DiaryFilledIcon />,
          label: 'Increase customer trust',
        },
        {
          icon: <DisplayFilledIcon />,
          label: 'Create logs easily',
        },
        {
          icon: <MoneyCollectFilled />,
          label: 'Enhance product value',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Reach more customers',
        },
      ],
    },
  },
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_business_450_450.png',
      title: 'Businesses',

      color: '#DD2D4A',
      background: '#FCEAED',
    },
    content: {
      title: 'Effective management, increased visibility',
      description:
        'Standardize the entire process of production - operations - sales and build a unique brand identity.',
      image:
        'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/target_customer/customer_doanh_nghiep_1024_1024_02_en.webp',
      items: [
        {
          icon: <QRCodeFilledIcon />,
          label: 'Increase brand visibility',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Boost sales growth',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Manage risks, minimize errors',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Enhance customer experience',
        },
      ],
    },
  },
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_coop_450_450.webp',
      title: 'Cooperatives',
      color: '#fbb02d',
      background: '#FFF7EA',
    },
    content: {
      title: 'Production management, optimized operations',
      description:
        'A tool for precise production planning management, helping ensure effective operations, optimal resource use, and cost savings.',
      image:
        'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/target_customer/customer_hop_tac_xa_1024_1024_02_en.webp',
      items: [
        {
          icon: <QRCodeFilledIcon />,
          label: 'Manage production plans',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: `Manage farmers' working days`,
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Process orders quickly and efficiently',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Remote management anytime, anywhere',
        },
      ],
    },
  },
  {
    head: {
      image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/avatars/target_customer_store_450_450.webp',
      title: 'Stores',
      color: '#724CF9',
      background: '#F1EDFE',
    },
    content: {
      title: 'Increase customers, fast order processing',
      description:
        'Send order menus to customers via automatically generated QR codes, place orders with suppliers quickly, and reduce errors.',
      image:
        'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/target_customer/customer_cua_hang_1024_1024_02_en.webp',
      items: [
        {
          icon: <QRCodeFilledIcon />,
          label: 'Build a unique brand identity',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Quickly create order menus',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Easily connect through QR codes',
        },
        {
          icon: <QRCodeFilledIcon />,
          label: 'Convenient remote store management',
        },
      ],
    },
  },
];

const viTargetCustomerData: any = {
  title: 'Hơn 40 doanh nghiệp và hơn 15.000 tổ chức và người tiêu dùng đã sử dụng',
  description:
    'Hàng ngàn Khách hàng đã ứng dụng hệ thống HUBTECH trong kinh doanh và sản xuất, đạt hiệu quả cao trong việc quản lý, vận hành và phân phối.',
  tabs: viTabs,
};

const enTargetCustomerData: any = {
  title: 'Over 40 businesses and more than 15,000 organizations and consumers have used it',
  description:
    'Thousands of customers have implemented the HUBTECH system in their business and production, achieving high efficiency in management, operations, and distribution.',
  tabs: enTabs,
};

export const targetCustomerData: any = {
  vi: viTargetCustomerData,
  en: enTargetCustomerData,
};
