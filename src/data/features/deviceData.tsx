const viItems = [
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubcheck/gallery/may-in-x-printer-D464B.jpg',
    name: 'Máy in XPrinter D464B',
    price: '1.650.000đ',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubcheck/gallery/May-in-tem-TE210.jpg',
    name: 'Máy in tem TE210',
    price: '3.150.000đ',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/device/device_print_paper_450_450.webp',
    name: 'Giấy in 500 lượt in (Cuộn)',
    price: '70.000đ',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/device/device_digital_balance_450_450.webp',
    name: 'Cân điện tử 40kg AWS',
    price: '2.790.000đ',
  },
];

const enItems = [
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubcheck/gallery/may-in-x-printer-D464B.jpg',
    name: 'XPrinter D464B',
    price: '1,650,000 VND',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubcheck/gallery/May-in-tem-TE210.jpg',
    name: 'TE210 Label Printer',
    price: '3,150,000 VND',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/device/device_print_paper_450_450.webp',
    name: 'Printing Paper (500 Prints, Roll)',
    price: '70,000 VND',
  },
  {
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/device/device_digital_balance_450_450.webp',
    name: 'AWS 40kg Electronic Scale',
    price: '2,790,000 VND',
  },
];

const viDeviceData = {
  label: 'THIẾT BỊ HỖ TRỢ',
  title: 'Công cụ hỗ trợ in tem ngay tại nhà, nhanh chóng, dễ sử dụng',
  items: viItems,
};

const enDeviceData = {
  label: 'Support Equipment',
  title: 'Tools for Printing Labels at Home Quickly and Easily',
  items: enItems,
};

export const deviceData: any = {
  vi: viDeviceData,
  en: enDeviceData,
};
