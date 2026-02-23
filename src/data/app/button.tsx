import { ChatOutlineIcon, VideoOutlineIcon } from '@src/components/Icons';

const viButtonData: any = {
  registerNow: 'Đăng ký ngay',
  demo: 'Nhận Demo',
  start: 'Bắt đầu ngay',
  login: 'Đăng nhập',
  register: 'Đăng ký',
  logout: 'Đăng xuất',
  buy: 'Mua ngay',
  join: 'Tham gia ngay',
  apply: 'Ứng tuyển ngay',
  next: 'Tiếp theo',
  back: 'Quay lại',
};

const enButtonData: any = {
  registerNow: 'Register Now',
  demo: 'Get Demo',
  start: 'Start Now',
  login: 'Login',
  register: 'Register',
  logout: 'Logout',
  buy: 'Buy Now',
  join: 'Join us now',
  apply: 'Apply now',
  next: 'Next',
  back: 'Back',
};

export const buttonData: any = {
  vi: viButtonData,
  en: enButtonData,
};

const viActionData: any[] = [
  {
    id: '',
    route: '/cau-hoi-thuong-gap',
    icon: <ChatOutlineIcon />,
    title: 'Giải đáp nhanh',
    description: 'Xem tài liệu hỗ trợ',
    detail: 'Chi tiết',
  },
  {
    id: '',
    route: '/tao-lich-demo',
    icon: <VideoOutlineIcon />,
    title: 'Nhận demo trực tiếp',
    description: 'Xem tài liệu hỗ trợ',
    detail: 'Chi tiết',
  },
];

const enActionData: any[] = [
  {
    id: '',
    route: '/cau-hoi-thuong-gap',
    icon: <ChatOutlineIcon />,
    title: 'Quick answers',
    description: 'View support documents',
    detail: 'Detail',
  },
  {
    id: '',
    route: '/tao-lich-demo',
    icon: <VideoOutlineIcon />,
    title: 'Get a live demo',
    description: 'View support documents',
    detail: 'Detail',
  },
];

export const actionData: any = {
  vi: viActionData,
  en: enActionData,
};
