import {
  ForecastOutlineIcon,
  QRCodeOutlineIcon,
  VegetableOutlineIcon,
  WebsiteOutlineIcon,
} from '@src/components/Icons';

const viItems = [
  {
    title: 'Quản lý sản xuất',
    description:
      'Quản lý chặt chẽ kế hoạch sản xuất từ gieo trồng đến thu hoạch. Đảm bảo đầu vào, nhân lực và nâng cao năng suất sản xuất.',
    icon: <VegetableOutlineIcon width="28px" height="28px" />,
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_quan_ly_san_xuat_1024_1024_02.webp',
  },
  {
    title: 'Truy xuất nguồn gốc',
    description:
      'Cập nhật thông tin vùng trồng, quy trình sản xuất, nhật ký chính xác. Tạo tem truy xuất dễ dàng với đa dạng mẫu tem.',
    icon: <QRCodeOutlineIcon width="28px" height="28px" />,
    image:
      'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_truy_xuat_nguon_goc_1024_1024_02.webp',
  },
  {
    title: 'Dự báo sản lượng chủ động',
    description:
      'Dự báo sản lượng chỉ với 1 chạm, giúp khách hàng cập nhật thông tin liên tục, nhanh chóng, kịp thời và chính xác.',
    icon: <ForecastOutlineIcon width="28px" height="28px" />,
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_du_bao_san_luong_1024_1024_02.webp',
  },
  {
    title: 'Website bán hàng',
    description:
      'Tùy chỉnh website bán hàng theo màu sắc thương hiệu cá nhân, tiếp cận nhiều khách hàng online dễ dàng.',
    icon: <WebsiteOutlineIcon width="28px" height="28px" />,
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/solution/solution_website_ban_hang_1024_1024_02.webp',
  },
];

const enItems = [
  {
    title: 'Production Management',
    description:
      'Tightly manage the production plan from planting to harvest. Ensure inputs, manpower, and enhance production productivity.',
    icon: <VegetableOutlineIcon width="28px" height="28px" />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_quan_ly_san_xuat_1024_1024_en_02.webp',
  },
  {
    title: 'Traceability',
    description:
      'Update information on planting areas, production processes, and accurate logs. Easily create traceability labels with a variety of label templates.',
    icon: <QRCodeOutlineIcon width="28px" height="28px" />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_truy_xuat_nguon_goc_1024_1024_en_02.webp',
  },
  {
    title: 'Proactive Yield Forecasting',
    description:
      'Forecast yields with just one touch, helping customers receive continuous, fast, timely, and accurate information.',
    icon: <ForecastOutlineIcon width="28px" height="28px" />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_du_bao_san_luong_1024_1024_en_02.webp',
  },
  {
    title: 'Sales Website',
    description: 'Customize the sales website according to your unique brand, easily reach more online customers.',
    icon: <WebsiteOutlineIcon width="28px" height="28px" />,
    image:
      'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/solution/solution_website_ban_hang_1024_1024_en_02.webp',
  },
];

const viFarmSolutionData: any = {
  label: 'GIẢI PHÁP DÀNH CHO',
  title: 'Nông dân - Nông trại',
  background: 'linear-gradient(#D8E9BA, #E5F0D1)',
  description:
    'Số hóa quy trình sản xuất, cập nhật thông tin về vùng trồng, mùa vụ, công đoạn, loại cây trồng và thời gian sản xuất tương ứng.',
  items: viItems,
};

const enFarmSolutionData: any = {
  label: 'COMPREHENSIVE SOLUTION FOR',
  title: 'Farmers - Farms',
  background: 'linear-gradient(#D8E9BA, #E5F0D1)',
  description:
    'Digitize the production process, update information about planting areas, seasons, stages, types of crops, and corresponding production times.',
  items: enItems,
};

export const farmSolutionData: any = {
  vi: viFarmSolutionData,
  en: enFarmSolutionData,
};
