import { Column } from 'farmhub-ui-core';
import React from 'react';

import NewFeatureSection from '@src/components/Commons/NewFeatureSection';
import { SegmentedInterface } from '@src/components/Commons/Segmented/interfaces';
import SolutionSection from '@src/components/Commons/SolutionSection';
import SupportSection from '@src/components/Commons/SupportSection';
import { theme } from '@src/styled';

import NewFeature from './components/NewFeatureSection';

const imgDebt = require('@src/assets/images/home/img_debt.png');
const imgManagePlan = require('@src/assets/images/home/img_manage_plan.png');

const supplierFeatures: SegmentedInterface[] = [
  {
    id: '2',
    label: 'Quản lý kế hoạch trồng trọt ',
    content: {
      title: 'Tối ưu quản lý kế hoạch trồng trọt và sản lượng',
      description:
        'Xây dựng quy trình quản lý kế hoạch trồng trọt theo quy mô đa dạng. Giúp nông dân - nhà cung cấp quản lý nông phẩm, hàng hóa và sản lượng tại trang trại, kho bãi, nhà máy đơn giản và dễ dàng. Cung cấp bộ công cụ kiểm soát toàn diện chi phí sản xuất - vật tư - con giống - thiết bị - nhân công, diện tích trồng trọt, ngày xuống giống và thu hoạch.',
      image: imgManagePlan,
    },
  },
  {
    id: '4',
    label: 'Quản lý công nợ',
    content: {
      title: 'Quản lý công nợ hiệu quả',
      description:
        'Dễ dàng quản lý thông tin và trạng thái đơn hàng. Doanh thu và công nợ của khách hàng được thống kê rõ ràng, chính xác giúp nông dân - nhà cung cấp - nhà sản xuất quản lý số lượng hàng hóa, hóa đơn và công nợ hiệu quả.',
      image: imgDebt,
    },
  },
];

const newFeatureData = {
  id: '',
  label: '',
  content: {
    title: 'Quản lý kế hoạch trồng trọt, sản xuất và sản lượng',
    description:
      'Xây dựng quy trình quản lý kế hoạch trồng trọt, sản xuất theo quy mô đa dạng. Giúp Nông dân - Nhà cung cấp quản lý hàng hóa và sản lượng tại trang trại, kho bãi và nhà máy đơn giản. Cung cấp bộ công cụ kiểm soát toàn diện trong trồng trọt và sản xuất.',
    image: imgManagePlan,
    statistic: [
      {
        icon: 'area',
        value: 'Số hóa quy trình',
      },
      {
        icon: 'certification',
        value: 'Số hóa chứng nhận',
      },
    ],
  },
};

const NewFeaturePage = () => (
  <Column alignItems="center" styles={{ gap: 64 }}>
    <NewFeature data={newFeatureData} />
    <NewFeatureSection color={theme.colors.primary.main} data={newFeatureData} />
    <SolutionSection
      id="supplier"
      position="left"
      title="NHÀ CUNG CẤP & NHÀ SẢN XUẤT"
      data={supplierFeatures}
      color="#FAAF30"
      background="#FDF4E8"
      type="supplier"
    />
    <SupportSection />
  </Column>
);

export default NewFeaturePage;
