const viItems = [
  {
    label: 'Một nền tảng "Liên Kết" toàn diện',
    description:
      'Mang đến cho bạn hệ sinh thái toàn diện trong Nông Nghiệp, từ Sản xuất - Vận hành - Bán hàng, giúp quản trị tổ chức một cách có hệ thống và hiệu quả.',
    url: 'https://public-asset-cdn.hubtech.asia/website/hubtech/benefit/benefit_tich_hop_nen_tang_720_720.webp',
  },
  {
    label: 'Tự động hoá, tiết kiệm thời gian',
    description:
      'Tự động hóa các quy trình từ Dự báo sản lượng - Thu mua & Đặt hàng - Vận hành đơn hàng. Giảm thời gian, giảm sai sót, cải thiện năng suất.',
    url: 'https://public-asset-cdn.hubtech.asia/website/hubtech/benefit/benefit_tu_dong_hoa_720_720.webp',
  },
  {
    label: 'Xây dựng thương hiệu, tăng niềm tin',
    description:
      'Website được cá nhân hoá theo thương hiệu của doanh nghiệp. Dễ dàng chia sẻ qua Zalo OA, Facebook, Tiktok để tăng nhận diện thương hiệu.',
    url: 'https://public-asset-cdn.hubtech.asia/website/hubtech/benefit/benefit_dang_ky_website_720_720.webp',
  },
];

const enItems = [
  {
    label: 'A comprehensive "Linkage" Platform',
    description:
      'Bringing you a comprehensive ecosystem in Agriculture, from Production - Operations - Sales, helping manage your organization systematically and efficiently.',
    url: 'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/benefit/benefit_tich_hop_nen_tang_720_720_en_02.webp',
  },
  {
    label: 'Automation, Time Savings',
    description:
      'Automate processes from Yield Forecasting - Purchasing & Ordering - Order Fulfillment. Reduce time, minimize errors, and improve productivity.',
    url: 'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/benefit/benefit_tu_dong_hoa_720_720_en_02.webp',
  },
  {
    label: 'Brand Building, Increase Trust',
    description: `The website is personalized according to the company's brand. Easily share through Zalo OA, Facebook, TikTok to increase brand recognition.`,
    url: 'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/benefit/benefit_dang_ky_website_720_720_en_02.webp',
  },
];

const viBenefitData: any = {
  title: 'Từ nay công việc quản lý của bạn sẽ',
  statistic: [
    {
      type: 'DECREASE',
      value: '8%',
      label: 'sai sót công việc',
    },
    {
      type: 'DECREASE',
      value: '30%',
      label: 'chi phí vận hành',
    },
    {
      type: 'INCREASE',
      value: '10%',
      label: 'doanh số bán hàng',
    },
  ],
  items: viItems,
};

const enBenefitData: any = {
  title: 'From now on, your management tasks will',
  statistic: [
    {
      type: 'DECREASE',
      value: '8%',
      label: 'work errors',
    },
    {
      type: 'DECREASE',
      value: '30%',
      label: 'operating costs',
    },
    {
      type: 'INCREASE',
      value: '10%',
      label: 'sales revenue',
    },
  ],
  items: enItems,
};

export const benefitData: any = {
  vi: viBenefitData,
  en: enBenefitData,
};
