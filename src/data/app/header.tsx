import React from 'react';

import { DcoopFilledIcon, GuideFilledIcon } from '@src/components/Icons';
import { CareerFilledIcon } from '@src/components/Icons/CareerFilledIcon';
import { CompanyFillesIcon } from '@src/components/Icons/CompanyFillesIcon';
import { ImageFilledIcon } from '@src/components/Icons/ImageFilledIcon';
import { AwardFilledIcon } from '@src/components/Icons/package/AwardFilledIcon';
import { CollaboratorFilledIcon } from '@src/components/Icons/package/CollaboratorFilledIcon';
import { CoopFilledIcon } from '@src/components/Icons/package/CoopFilledIcon';
import { QRCodeFilledIcon } from '@src/components/Icons/package/QRCodeFilledIcon';
import { SettingFilledIcon } from '@src/components/Icons/package/SettingFilledIcon';
import { VegetableFilledIcon } from '@src/components/Icons/package/VegetableFilledIcon';
import { WardFilledIcon } from '@src/components/Icons/package/WardFilledIcon';
import { WebsiteFilledIcon } from '@src/components/Icons/package/WebsiteFilledIcon';
import { PolicyFilledIcon } from '@src/components/Icons/PolicyFilledIcon';
import { QuestionFilledIcon } from '@src/components/Icons/QuestionFilledIcon';
import { VideoFilledIcon } from '@src/components/Icons/VideoFilledIcon';

export const viMenu: any = [
  {
    label: 'Sản phẩm',
    route: '/features',
    subMenu: [
      {
        label: 'Truy xuất nguồn gốc',
        description: 'Gia tăng thương hiệu - Bảo vệ thương hiệu',
        route: '/truy-xuat-nguon-goc',
        icon: <QRCodeFilledIcon width="28px" height="28px" />,
        color: '#4FFF67',
        background: '#39B54A',
      },
      {
        label: 'Quản lý sản xuất',
        description: 'Đảm bảo đầu ra và ổn định cho nhà cung cấp',
        route: '/quan-ly-san-xuat',
        icon: <VegetableFilledIcon width="28px" height="28px" />,
        color: '#FFC24D',
        background: '#7CB518',
      },
      {
        label: 'Quản lý bán hàng',
        description: 'Tối ưu hoạt động bán hàng với đa dạng thương hiệu',
        route: '/quan-ly-ban-hang',
        icon: <WebsiteFilledIcon width="28px" height="28px" />,
        color: '#FF2E9F',
        background: '#FBB02D',
      },
      {
        label: 'Vận hành kho tổng',
        description: 'Giải pháp liên kết, quản lý nhà cung cấp và khách hàng',
        route: '/van-hanh-kho-tong',
        icon: <SettingFilledIcon width="28px" height="28px" />,
        color: '#FF2E9F',
        background: '#FB6107',
      },
      {
        label: 'Xây dựng thương hiệu',
        description: 'Nâng cao thương hiệu doanh nghiệp, chăm sóc khách hàng',
        route: '/xay-dung-thuong-hieu',
        icon: <AwardFilledIcon width="28px" height="28px" />,
        color: '#FF57E4',
        background: '#DD2D4A',
      },
      {
        label: 'Xây dựng Hợp Tác Xã Số',
        description: 'Hỗ trợ Hợp Tác Xã Số nâng cao thương hiệu sản phẩm',
        route: '/xay-dung-hop-tac-xa-so',
        icon: <CoopFilledIcon width="28px" height="28px" />,
        color: '#7000FF',
        background: '#724CF9',
      },
      {
        label: 'Xây dựng cộng tác viên',
        description: 'Tiết kiệm chi phí, chủ động nguồn cung, tăng doanh thu',
        route: '/xay-dung-cong-tac-vien',
        icon: <CollaboratorFilledIcon width="28px" height="28px" />,
        color: '#3B5AFC',
        background: '#4361EE',
      },
      {
        label: 'Xây dựng Xã Nông Nghiệp Số',
        description: 'Hỗ trợ Xã Nông Nghiệp nâng cao thương hiệu sản phẩm',
        route: '/xay-dung-xa-nong-nghiep-so',
        icon: <WardFilledIcon width="28px" height="28px" />,
        color: '#41FFD2',
        background: '#4CC9F0',
      },
    ],
  },
  {
    label: 'Liên hệ tư vấn',
    route: '/lien-he-tu-van',
    subMenu: [],
  },
  {
    label: 'Thư viện',
    route: '/company',
    subMenu: [
      {
        label: 'DCO.OP - Hợp Tác Xã Số',
        description: 'Giới thiệu dự án Hợp Tác Xã Số hợp tác với cơ quan, tổ chức địa phương',
        route: 'https://hoptacxaso.asia/',
        icon: <DcoopFilledIcon width="28px" height="28px" />,
        color: '#7000FF',
        background: '#39B54A',
        isProject: true,
      },
      {
        label: 'Giới thiệu công ty',
        description: 'Giới thiệu thông tin công ty và các hoạt động nổi bật',
        route: '/gioi-thieu',
        icon: <CompanyFillesIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Hình ảnh & Video',
        description: 'Lưu giữ những khoảnh khắc hàng ngày, team building',
        route: '/hinh-anh&video',
        icon: <ImageFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Tuyển dụng',
        description: 'Cơ hội phát triển nghề nghiệp và đồng hành cùng với công ty',
        route: '/tuyen-dung',
        icon: <CareerFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Hướng dẫn sử dụng',
        description: 'Tài liệu hướng đẫn các tính năng sản phẩm của hệ thống',
        route: '/huong-dan',
        icon: <GuideFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Tạo lịch Demo',
        description: 'Lên lịch demo sản phẩm với đội ngũ chăm sóc khách hàng',
        route: '/tao-lich-demo',
        icon: <VideoFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Câu hỏi thường gặp',
        description: 'Giải đáp những câu hỏi thường gặp của khách hàng',
        route: '/cau-hoi-thuong-gap',
        icon: <QuestionFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Chính sách',
        description: 'Chính sách bảo mật, giải quyết khiếu nại, quy định sử dụng hệ thống',
        route: '/chinh-sach',
        icon: <PolicyFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
    ],
  },
];

export const enMenu: any = [
  {
    label: 'Products',
    route: '/features',
    subMenu: [
      {
        label: 'Traceability',
        description: 'Enhance brand value - Protect brand',
        route: '/truy-xuat-nguon-goc',
        icon: <QRCodeFilledIcon width="28px" height="28px" />,
        color: '#4FFF67',
        background: '#39B54A',
      },
      {
        label: 'Production Management',
        description: 'Ensure output stability for suppliers',
        route: '/quan-ly-san-xuat',
        icon: <VegetableFilledIcon width="28px" height="28px" />,
        color: '#FFC24D',
        background: '#7CB518',
      },
      {
        label: 'Sales Management',
        description: 'Optimize sales operations with diverse brands',
        route: '/quan-ly-ban-hang',
        icon: <WebsiteFilledIcon width="28px" height="28px" />,
        color: '#FF2E9F',
        background: '#FBB02D',
      },
      {
        label: 'Warehouse Operations',
        description: 'Integrated solutions for managing suppliers and customers',
        route: '/van-hanh-kho-tong',
        icon: <SettingFilledIcon width="28px" height="28px" />,
        color: '#FF2E9F',
        background: '#FB6107',
      },
      {
        label: 'Brand Building',
        description: 'Enhance corporate brand, customer care',
        route: '/xay-dung-thuong-hieu',
        icon: <AwardFilledIcon width="28px" height="28px" />,
        color: '#FF57E4',
        background: '#DD2D4A',
      },
      {
        label: 'Digital Cooperative Development',
        description: 'Support Digital Cooperatives in enhancing product brands',
        route: '/xay-dung-hop-tac-xa-so',
        icon: <CoopFilledIcon width="28px" height="28px" />,
        color: '#7000FF',
        background: '#724CF9',
      },
      {
        label: 'Collaborator Development',
        description: 'Save costs, proactively manage supply, increase revenue',
        route: '/xay-dung-cong-tac-vien',
        icon: <CollaboratorFilledIcon width="28px" height="28px" />,
        color: '#3B5AFC',
        background: '#4361EE',
      },
      {
        label: 'Digital Agriculture Village Development',
        description: 'Support Agricultural Villages in enhancing product brands',
        route: '/xay-dung-xa-nong-nghiep-so',
        icon: <WardFilledIcon width="28px" height="28px" />,
        color: '#41FFD2',
        background: '#4CC9F0',
      },
    ],
  },
  {
    label: 'Contact for Consultation',
    route: '/lien-he-tu-van',
    subMenu: [],
  },
  {
    label: 'Library',
    route: '/company',
    subMenu: [
      {
        label: 'DCO.OP - Digital Cooperative - Project',
        description:
          'Introducing the Digital Cooperative project in collaboration with local authorities and organizations',
        route: 'https://hoptacxaso.asia/',
        icon: <DcoopFilledIcon width="28px" height="28px" />,
        color: '#7000FF',
        background: '#39B54A',
        isProject: true,
      },
      {
        label: 'Company Introduction',
        description: 'Introduction of company information and notable activities',
        route: '/gioi-thieu',
        icon: <CompanyFillesIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Photos & Videos',
        description: 'Capture daily moments, team building',
        route: '/hinh-anh&video',
        icon: <ImageFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Recruitment',
        description: 'Career development opportunities and working with the company',
        route: '/tuyen-dung',
        icon: <CareerFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'User Guide',
        description: 'Documentation on product features of the system',
        route: '/huong-dan',
        icon: <GuideFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Schedule a Demo',
        description: 'Schedule a product demo with our customer care team',
        route: '/tao-lich-demo',
        icon: <VideoFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Frequently Asked Questions',
        description: 'Address common customer questions',
        route: '/cau-hoi-thuong-gap',
        icon: <QuestionFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
      {
        label: 'Policies',
        description: 'Privacy policy, complaint resolution, system usage regulations',
        route: '/chinh-sach',
        icon: <PolicyFilledIcon width="28px" height="28px" />,
        color: '#39B54A',
        background: '#39B54A',
      },
    ],
  },
];

const enSupport = {
  label: 'Customer Support',
  description: 'Contact us for free 24/7 support',
};

const viSupport = {
  label: 'Hỗ trợ khách hàng',
  description: 'Liên hệ với chúng tôi để được hỗ trợ 24/7 miễn phí',
};

export const support: any = {
  vi: viSupport,
  en: enSupport,
};

export const menu: any = {
  vi: viMenu,
  en: enMenu,
};
