import {
  DiaryOutlineIcon,
  MenuOutlineIcon,
  ObjectOutlineIcon,
  ProcessOutlineIcon,
  ProductOutlineIcon,
  SeasonOutlineIcon,
  UserOutlineIcon,
  WebsiteOutlineIcon,
} from '@src/components/Icons';
import { convertToSlug } from '@src/utils';

import {
  buildBrandSEOData,
  enBuildBrandData,
  enBuildBrandSection,
  viBuildBrandData,
  viBuildBrandSection,
} from './buildBrandData';
import {
  buildCollaboratorSEOData,
  enBuildCollaboratorData,
  enBuildCollaboratorSection,
  viBuildCollaboratorData,
  viBuildCollaboratorSection,
} from './buildCollaboratorData';
import {
  digitalCooperativeSEOData,
  enDigitalCooperativeData,
  enDigitalCooperativeSection,
  viDigitalCooperativeData,
  viDigitalCooperativeSection,
} from './digitalCooperativeData';
import {
  enManageOperationData,
  enManageOperationSection,
  manageOperationSEOData,
  viManageOperationData,
  viManageOperationSection,
} from './manageOperationData';
import {
  enManageSaleData,
  enManageSaleSection,
  manageSaleSEOData,
  viManageSaleData,
  viManageSaleSection,
} from './manageSaleData';
import {
  enSeedOriginData,
  enSeedOriginSection,
  seedOriginSEOData,
  viSeedOriginData,
  viSeedOriginSection,
} from './seedOriginData';
import { enSettingData, enSettingSection, settingSEOData, viSettingData, viSettingSection } from './settingData';

const viGuideSection: any[] = [
  ...viSettingSection,
  ...viBuildBrandSection,
  ...viSeedOriginSection,
  ...viManageSaleSection,
  ...viManageOperationSection,
  ...viDigitalCooperativeSection,
  ...viBuildCollaboratorSection,
];

const enGuideSection: any[] = [
  ...enSettingSection,
  ...enBuildBrandSection,
  ...enSeedOriginSection,
  ...enManageSaleSection,
  ...enManageOperationSection,
  ...enDigitalCooperativeSection,
  ...enBuildCollaboratorSection,
];

export const guideSection: any = {
  vi: viGuideSection,
  en: enGuideSection,
};

export const guideSEOData: any[] = [
  {
    id: convertToSlug('Thiết lập chung'),
    title: 'Thiết lập chung',
    description: `Tạo và quản lý thông tin về tài khoản người dùng, các thực thể trong chuỗi, các danh mục hàng hóa và sản phẩm, tăng sự tiện lợi và độ chính xác trong công tác quản trị và vận hành.`,
  },
  {
    id: convertToSlug('Truy xuất nguồn gốc'),
    title: 'Truy xuất nguồn gốc',
    description: `Gia tăng thương hiệu - bảo vệ thương hiệu cho doanh nghiệp.`,
  },
  {
    id: convertToSlug('Quản lý sản xuất'),
    title: 'Quản lý sản xuất',
    description: `Đảm bảo đầu ra và ổn định cho nhà cung cấp.`,
  },
  {
    id: convertToSlug('Vận hành kho tổng'),
    title: 'Sản phẩm',
    description: `Giải pháp liên kết, quản lý nhà cung cấp và khách hàng.`,
  },
  {
    id: convertToSlug('Quản lý bán hàng'),
    title: 'Quản lý bán hàng',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến nhật ký.`,
  },
  {
    id: convertToSlug('Xây dựng thương hiệu'),
    title: 'Mùa vụ',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến mùa vụ.`,
  },
  {
    id: convertToSlug('Xây dựng Hợp Tác Xã Số'),
    title: 'Đối tượng',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến đối tượng.`,
  },
  {
    id: convertToSlug('Xây dựng cộng tác viên'),
    title: 'Quy trình',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến quy trình.`,
  },
];

const viGuideData: any[] = [
  {
    id: convertToSlug('Thiết lập chung'),
    icon: <UserOutlineIcon />,
    title: 'Thiết lập chung',
    description: `Tạo và quản lý thông tin về tài khoản người dùng, các thực thể trong chuỗi, các danh mục hàng hóa và sản phẩm, tăng sự tiện lợi và độ chính xác trong công tác quản trị và vận hành. `,
  },
  {
    id: convertToSlug('Truy xuất nguồn gốc'),
    icon: <WebsiteOutlineIcon />,
    title: 'Truy xuất nguồn gốc',
    description: `Gia tăng thương hiệu - bảo vệ thương hiệu cho doanh nghiệp.`,
  },
  {
    id: convertToSlug('Quản lý sản xuất'),
    icon: <MenuOutlineIcon />,
    title: 'Quản lý sản xuất',
    description: `Đảm bảo đầu ra và ổn định cho nhà cung cấp.`,
  },
  {
    id: convertToSlug('Vận hành kho tổng'),
    icon: <ProductOutlineIcon />,
    title: 'Vận hành kho tổng',
    description: `Giải pháp liên kết, quản lý nhà cung cấp và khách hàng.`,
  },
  {
    id: convertToSlug('Quản lý bán hàng'),
    icon: <DiaryOutlineIcon />,
    title: 'Quản lý bán hàng',
    description: `Tối ưu hoạt động bán hàng với đa dạng thương hiệu.`,
  },
  {
    id: convertToSlug('Xây dựng Hợp Tác Xã Số'),
    icon: <SeasonOutlineIcon />,
    title: 'Xây dựng Hợp Tác Xã Số',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến mùa vụ.`,
  },
  {
    id: convertToSlug('Xây dựng thương hiệu'),
    icon: <ObjectOutlineIcon />,
    title: 'Xây dựng thương hiệu',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến đối tượng.`,
  },
  {
    id: convertToSlug('Xây dựng cộng tác viên'),
    icon: <ProcessOutlineIcon />,
    title: 'Xây dựng cộng tác viên',
    description: `Nội dung bao gồm cách quản lý các thông tin liên quan đến quy trình.`,
  },
];

const enGuideData: any[] = [
  {
    id: convertToSlug('Thiết lập chung'),
    icon: <UserOutlineIcon />,
    title: 'General Setup',
    description: `Create and manage user accounts, entities in the chain, product and goods categories, enhancing efficiency and accuracy in administration and operation.`,
  },
  {
    id: convertToSlug('Truy xuất nguồn gốc'),
    icon: <WebsiteOutlineIcon />,
    title: 'Origin tracing',
    description: `Increase brand value - protect your business brand.`,
  },
  {
    id: convertToSlug('Quản lý sản xuất'),
    icon: <MenuOutlineIcon />,
    title: 'Production management',
    description: `Ensure output stability for suppliers.`,
  },
  {
    id: convertToSlug('Vận hành kho tổng'),
    icon: <ProductOutlineIcon />,
    title: 'Central warehouse operation',
    description: `Integrated solution for managing suppliers and customers.`,
  },
  {
    id: convertToSlug('Quản lý bán hàng'),
    icon: <DiaryOutlineIcon />,
    title: 'Sales management',
    description: `Optimize sales operations with multiple brands.`,
  },
  {
    id: convertToSlug('Xây dựng Hợp Tác Xã Số'),
    icon: <SeasonOutlineIcon />,
    title: 'Building a Digital Cooperative',
    description: `Content includes management of seasonal information.`,
  },
  {
    id: convertToSlug('Xây dựng thương hiệu'),
    icon: <ObjectOutlineIcon />,
    title: 'Brand building',
    description: `Content includes management of target audience information.`,
  },
  {
    id: convertToSlug('Xây dựng cộng tác viên'),
    icon: <ProcessOutlineIcon />,
    title: 'Building partnerships',
    description: `Content includes management of process-related information.`,
  },
];

export const guideData: any = {
  vi: viGuideData,
  en: enGuideData,
};

export const postSEOData: any[] = [
  ...settingSEOData,
  ...seedOriginSEOData,
  ...manageOperationSEOData,
  ...manageSaleSEOData,
  ...buildBrandSEOData,
  ...digitalCooperativeSEOData,
  ...buildCollaboratorSEOData,
];

const viPostData: any[] = [
  ...viSettingData,
  ...viSeedOriginData,
  ...viManageOperationData,
  ...viManageSaleData,
  ...viBuildBrandData,
  ...viDigitalCooperativeData,
  ...viBuildCollaboratorData,
];

const enPostData: any[] = [
  ...enSettingData,
  ...enSeedOriginData,
  ...enManageOperationData,
  ...enManageSaleData,
  ...enBuildBrandData,
  ...enDigitalCooperativeData,
  ...enBuildCollaboratorData,
];

export const postData: any = {
  vi: viPostData,
  en: enPostData,
};

const viGuidePage: any = {
  title: 'Tài liệu hỗ trợ',
  description:
    'Tra cứu nguồn gốc sản phẩm giúp bạn truy xuất các thông tin chi tiết bao gồm giấy phép, chứng nhận, thông tin đơn vị sản xuất và toàn bộ quy trình sản xuất.',
};

const enGuidePage: any = {
  title: 'Supporting Documents',
  description:
    'Trace product origins to access detailed information including licenses, certifications, manufacturer details, and the entire production process.',
};

export const guidePage: any = {
  vi: viGuidePage,
  en: enGuidePage,
};
