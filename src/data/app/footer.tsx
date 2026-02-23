import { FacebookFilledIcon, YoutubeFilledIcon } from '@src/components/Icons';

export const contact = [
  {
    icon: <FacebookFilledIcon width="24px" height="24px" color="#FFFFFF" />,
    link: 'https://www.facebook.com/hubtech.asia',
  },
  {
    icon: <YoutubeFilledIcon width="24px" height="24px" color="#FFFFFF" />,
    link: 'https://www.youtube.com/@hubtechasia',
  },
];

const viSupportData = {
  label: 'Hỗ trợ',
  items: [
    {
      label: 'Bảo mật',
      route: '/chinh-sach/bao-mat-thong-tin',
    },
    {
      label: 'Giải quyết khiếu nại',
      route: '/chinh-sach/giai-quyet-khieu-nai',
    },
    {
      label: 'Quy định hàng hóa cấm',
      route: '/chinh-sach/quy-dinh-hang-hoa-cam',
    },
    {
      label: 'Chính sách đổi trả',
      route: '/chinh-sach/chinh-sach-doi-tra',
    },
  ],
};

const enSupportData = {
  label: 'Support',
  items: [
    {
      label: 'Security',
      route: '/chinh-sach/bao-mat-thong-tin',
    },
    {
      label: 'Complaint Resolution',
      route: '/chinh-sach/giai-quyet-khieu-nai',
    },
    {
      label: 'Prohibited Goods Regulations',
      route: '/chinh-sach/quy-dinh-hang-hoa-cam',
    },
    {
      label: 'Return Policy',
      route: '/chinh-sach/chinh-sach-doi-tra',
    },
  ],
};

const viActivityData = {
  label: 'Hoạt động',
  items: [
    {
      label: 'Điều khoản & Dịch vụ',
      route: '/chinh-sach/dieu-khoan-chung',
    },
    {
      label: 'Quy chế hoạt động',
      route: '/chinh-sach/giai-quyet-khieu-nai',
    },
    {
      label: 'Quy định hàng hóa cấm',
      route: '/chinh-sach/quy-dinh-hang-hoa-cam',
    },
  ],
};

const enActivityData = {
  label: 'Activities',
  items: [
    {
      label: 'Terms & Services',
      route: '/chinh-sach/dieu-khoan-chung',
    },
    {
      label: 'Operating Regulations',
      route: '/chinh-sach/giai-quyet-khieu-nai',
    },
    {
      label: 'Rights and Responsibilities',
      route: '/chinh-sach/quy-dinh-hang-hoa-cam',
    },
  ],
};

const viProductData = {
  label: 'Sản phẩm',
  items: [],
};

const enProductData = {
  label: 'Products',
  items: [],
};

const viLibraryData = {
  label: 'Thu viện',
  items: [],
};

const enLibraryData = {
  label: 'Library',
  items: [],
};

export const viFooterData = {
  description:
    'Quy trình hóa và tự động hoá toàn diện tổ chức từ khâu sản xuất đến vận hành và bán hàng. Xây dựng thương hiệu và cá nhân hóa thương hiệu tổ chức dễ dàng với bản sắc độc bản.',
  supportData: viSupportData,
  activityData: viActivityData,
  productData: viProductData,
  libraryData: viLibraryData,
  license:
    'Bản quyền thuộc về Công ty Cổ phần Công nghệ HUB - MSDN: 0317124371. Mọi hành vi sao chép đều là phạm pháp nếu không có sự cho phép bằng văn bản của chúng tôi.',
  address: '34 Hồng Hà, Phường 2, Quận Tân Bình, Thành phố Hồ Chí Minh.',
};

export const enFooterData = {
  description:
    'Standardize the process and fully automate your organization from production to operations and sales. Build and personalize your brand with a unique identity easily.',
  supportData: enSupportData,
  activityData: enActivityData,
  productData: enProductData,
  libraryData: enLibraryData,
  license:
    'Copyright © HUB Technology Joint Stock Company - BUSINESS REGISTRATION CODE: 0317124371. Any unauthorized copying is illegal without our written permission.',
  address: '34 Hong Ha, Ward 2, Tan Binh District, Ho Chi Minh City',
};

export const footerData: any = {
  vi: viFooterData,
  en: enFooterData,
};
