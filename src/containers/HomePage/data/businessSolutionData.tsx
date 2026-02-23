import { FarmOutlineIcon, ForecastOutlineIcon, OperationOutlineIcon, OrderOutlineIcon } from '@src/components/Icons';

const viItems = [
  {
    title: 'Quản lý đơn hàng',
    description:
      'Nhận và chốt đơn nhanh chóng, theo dõi tình trạng đơn mọi lúc, mọi nơi. Giảm thiểu tất cả rủi ro vận đơn.',
    icon: <FarmOutlineIcon />,

    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_quan_ly_don_hang_1024_1024_02.webp',
  },
  {
    title: 'Vận hành kho tổng',
    description:
      'Tự động hoá từ quản lý đơn hàng, tồn kho, nhân viên, vận chuyển, hoá đơn đến công nợ tích hợp trên một nền tảng.',
    icon: <OperationOutlineIcon />,
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_quan_ly_van_hanh_1024_1024_02.webp',
  },
  {
    title: 'Dự báo sản lượng tự động',
    description:
      'Dự báo sản lượng đến hàng ngàn khách hàng cùng một lúc với chính sách dự báo linh hoạt theo nhóm khách hàng khác nhau.',
    icon: <ForecastOutlineIcon />,
    image:
      'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_du_bao_san_luong_tu_dong_1024_1024_03.webp',
  },
  {
    title: 'Thu mua tự động',
    description:
      'Tự động đặt hàng đến nhiều nhà cung cấp được phân loại dựa theo chất lượng sản phẩm, thời gian báo hàng và giao hàng.',
    icon: <OrderOutlineIcon />,
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_thu_mua_tu_dong_1024_1024_03.webp',
  },
];

const enItems = [
  {
    title: 'Order Management',
    description:
      'Receive and confirm orders quickly, track order status anytime, anywhere. Minimize all shipping risks.',
    icon: <FarmOutlineIcon />,

    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_quan_ly_don_hang_1024_1024_en.webp',
  },
  {
    title: 'Warehouse Operations',
    description:
      'Automate from order management, inventory, staff, shipping, invoicing, to integrated accounts receivable on a single platform.',
    icon: <OperationOutlineIcon />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_quan_ly_van_hanh_1024_1024_en.webp',
  },
  {
    title: 'Automated Yield Forecasting',
    description:
      'Forecast yields to thousands of customers simultaneously with flexible forecasting policies tailored to different customer groups.',
    icon: <ForecastOutlineIcon />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_du_bao_san_luong_tu_dong_1024_1024_en.webp',
  },
  {
    title: 'Automated Purchasing',
    description:
      'Automatically place orders with multiple suppliers categorized by product quality, lead time, and delivery time.',
    icon: <OrderOutlineIcon />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_thu_mua_tu_dong_1024_1024_en.webp',
  },
];

const enBusinessSolutionData: any = {
  label: 'COMPREHENSIVE SOLUTION FOR',
  title: 'Cooperatives - Enterprises',
  description:
    'A comprehensive management solution for Cooperatives - Enterprises, from production management, warehouse operations, to sales management.',
  items: enItems,
  background: 'linear-gradient(#FEE7C0, #FEEFD5)',
};

const viBusinessSolutionData: any = {
  label: 'GIẢI PHÁP DÀNH CHO',
  title: 'Hợp Tác Xã - Doanh nghiệp',
  description:
    'Giải pháp quản trị toàn diện cho Hợp Tác Xã - Doanh nghiệp từ quản lý sản xuất, Vận hành kho tổng đến quản lý bán hàng.',
  items: viItems,
  background: 'linear-gradient(#FEE7C0, #FEEFD5)',
};

export const businessSolutionData: any = {
  en: enBusinessSolutionData,
  vi: viBusinessSolutionData,
};
