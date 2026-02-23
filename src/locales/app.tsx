/* eslint-disable import/no-unresolved */
import { EnIcon, ViIcon } from '@src/components/Icons';

interface lang {
  language: string;
  english: string;
  vietnamese: string;
  icon: any;
}
const vi: lang = {
  language: 'VN',
  english: 'EN',
  vietnamese: 'VN',
  icon: <ViIcon />,
};

const en: lang = {
  language: 'EN',
  english: 'EN',
  vietnamese: 'VN',
  icon: <EnIcon />,
};

export const languageNavbar = {
  title: 'language',
  url: '',
  active: false,
  submenu: [
    {
      title: 'vietnamese',
      url: 'vi',
      icon: <ViIcon />,
    },
    {
      title: 'english',
      url: 'en',
      icon: <EnIcon />,
    },
  ],
};

export const headerTranslate: any = {
  vi,
  en,
};
