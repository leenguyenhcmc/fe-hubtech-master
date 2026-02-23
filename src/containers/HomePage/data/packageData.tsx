import { AwardFilledIcon } from '@src/components/Icons/package/AwardFilledIcon';
import { CollaboratorFilledIcon } from '@src/components/Icons/package/CollaboratorFilledIcon';
import { CoopFilledIcon } from '@src/components/Icons/package/CoopFilledIcon';
import { QRCodeFilledIcon } from '@src/components/Icons/package/QRCodeFilledIcon';
import { SettingFilledIcon } from '@src/components/Icons/package/SettingFilledIcon';
import { VegetableFilledIcon } from '@src/components/Icons/package/VegetableFilledIcon';
import { WardFilledIcon } from '@src/components/Icons/package/WardFilledIcon';
import { WebsiteFilledIcon } from '@src/components/Icons/package/WebsiteFilledIcon';

const viItems = [
  {
    title: 'Truy xuất nguồn gốc',
    color: '#39B54A',
    route: '/truy-xuat-nguon-goc',
    icon: <QRCodeFilledIcon />,
  },
  {
    title: 'Quản lý sản xuất',
    color: '#7CB518',
    route: '/quan-ly-san-xuat',
    icon: <VegetableFilledIcon />,
  },
  {
    title: 'Quản lý bán hàng',
    color: '#FBB02D',
    route: '/quan-ly-ban-hang',
    icon: <WebsiteFilledIcon />,
  },
  {
    title: 'Vận hành kho tổng',
    color: '#FB6107',
    route: '/van-hanh-kho-tong',
    icon: <SettingFilledIcon />,
  },
  {
    title: 'Xây dựng thương hiệu',
    color: '#DD2D4A',
    route: '/xay-dung-thuong-hieu',
    icon: <AwardFilledIcon />,
  },
  {
    title: 'Xây dựng Hợp Tác Xã Số',
    color: '#724CF9',
    route: '/xay-dung-hop-tac-xa-so',
    icon: <CoopFilledIcon />,
  },
  {
    title: 'Xây dựng cộng tác viên',
    color: '#4361EE',
    route: '/xay-dung-cong-tac-vien',
    icon: <CollaboratorFilledIcon />,
  },
  {
    title: 'Xây dựng Xã Nông Nghiệp Số',
    color: '#4CC9F0',
    route: '/xay-dung-xa-nong-nghiep-so',
    icon: <WardFilledIcon />,
  },
];

const enItems = [
  {
    title: 'Traceability',
    color: '#39B54A',
    route: '/truy-xuat-nguon-goc',
    icon: <QRCodeFilledIcon />,
  },
  {
    title: 'Production Management',
    color: '#7CB518',
    route: '/quan-ly-san-xuat',
    icon: <VegetableFilledIcon />,
  },
  {
    title: 'Sales Management',
    color: '#FBB02D',
    route: '/quan-ly-ban-hang',
    icon: <WebsiteFilledIcon />,
  },
  {
    title: 'Warehouse Operations',
    color: '#FB6107',
    route: '/van-hanh-kho-tong',
    icon: <SettingFilledIcon />,
  },
  {
    title: 'Brand Building',
    color: '#DD2D4A',
    route: '/xay-dung-thuong-hieu',
    icon: <AwardFilledIcon />,
  },
  {
    title: 'Digital Cooperative Development',
    color: '#724CF9',
    route: '/xay-dung-hop-tac-xa-so',
    icon: <CoopFilledIcon />,
  },
  {
    title: 'Collaborator Development',
    color: '#4361EE',
    route: '/xay-dung-cong-tac-vien',
    icon: <CollaboratorFilledIcon />,
  },
  {
    title: 'Digital Agriculture Village Development',
    color: '#4CC9F0',
    route: '/xay-dung-xa-nong-nghiep-so',
    icon: <WardFilledIcon />,
  },
];

const viPackageData: any = {
  title: 'Tất cả đều gói gọn trong HUB',
  description:
    'Dù bạn đang sản xuất, kinh doanh những sản phẩm nông sản, đặc sản nào, HUBTECH đều có thể hỗ trợ bạn quản lý sản xuất, tạo tem truy xuất nguồn gốc và xây dựng website bán hàng cho riêng mình.',
  items: viItems,
};

const enPackageData: any = {
  title: 'All in HUB',
  description:
    'Dù bạn đang sản xuất, kinh doanh những sản phẩm nông sản, đặc sản nào, HUBTECH đều có thể hỗ trợ bạn quản lý sản xuất, tạo tem truy xuất nguồn gốc và xây dựng website bán hàng cho riêng mình.',
  items: enItems,
};

export const packageData: any = {
  vi: viPackageData,
  en: enPackageData,
};
