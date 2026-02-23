import { Column } from 'farmhub-ui-core';
import React from 'react';

import Banner, { BannerDataType } from '@src/components/Commons/Banner';
import StatisticSection from '@src/components/Commons/StatisticSection';
import SupportSection from '@src/components/Commons/SupportSection';

import TemplateSection from './components/TemplateSection';

const data: BannerDataType = {
  title: 'Xây dựng mô hình kinh doanh',
  description:
    'Nông dân - Nhà cung cấp, Cửa hàng, Chuỗi cửa hàng, Cộng tác viên, Doanh nghiệp thực phẩm, Trung tâm cộng đồng khi tham gia vào HUBTECH sẽ tuân theo các chính sách, quy định và các quy chế riêng.',
  image: 'https://clickup.com/images/plans/enterprise/cu-enterprise.png',
};

const TemplatePage = () => (
  <Column alignItems="center" styles={{ gap: 64 }}>
    <Banner title={data.title} description={data.description} image={data.image} />
    <StatisticSection
      data={{
        titleCircle: '95%',
        descriptionCircle: 'NGƯỜI DÙNG CHUYỂN ĐỔI HIỆU QUẢ',
        title: '680+',
        description: 'Nhà cung cấp, nhà phân phối, cộng tác viên, người tiêu dùng hoạt động tăng trưởng',
        avatars: [
          'https://public-asset-cdn.hubtech.asia/logo/supplier/kata_farm_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/supplier/eco_dak_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/supplier/nam_an_market_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/agency/xanh_sam_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/collaborator/root_organic_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/collaborator/co_tam_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/collaborator/tomita_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/agency/organic_food_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/agency/organica_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/supplier/xu_tien_farm_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/supplier/phuoc_linh_farm_300_300.png',
          'https://public-asset-cdn.hubtech.asia/logo/supplier/ta_da_farm_300_300.png',
        ],
      }}
    />
    <TemplateSection />
    <SupportSection />
  </Column>
);

export default TemplatePage;
