import React from 'react';

import Heading from '@src/components/Heading';

import IntroItem from './components/IntroItem';
import { Wrapper } from './styles';

const Capacity = require('./assets/capacity.png');
const Mission = require('./assets/mission.png');
const Target = require('./assets/target.png');

const DATA = [
  {
    img: Target,
    title: 'TẦM NHÌN CHIẾN LƯỢC',
    descriptions: [
      'Trở thành nền tảng thương mại điện tử nông nghiệp minh bạch hàng đầu Việt Nam, nông dân - Nhà cung cấp có thể mua bán và dự báo sản lượng hàng hóa theo mùa vụ dễ dàng với nhà phân phối và cộng sự bán hàng thông qua nền tảng, minh bạch chất lượng bằng hệ thống truy xuất nguồn gốc.',
      'Tại HUBTECH chúng tôi hiểu rằng việc liên kết bán hàng dễ dàng giữa mọi người bằng sức mạnh công nghệ sẽ là động lực lớn mạnh phát triển nền nông nghiệp Việt Nam.',
    ],
  },
  {
    img: Capacity,
    title: 'SỨ MỆNH',
    descriptions: [
      'Trở thành nền tảng Kết nối Nông dân, đại lý và cộng sự bán hàng bán hàng. ',
      'Giúp nhà nông, nhà phân phối và cộng sự bán hàng nông sản sạch gia tăng thu nhập thông qua hệ thống sàn thương mại điện tử.',
      'Minh bạch hóa thông tin nông sản từ đó nâng cao chất lượng và lòng tin với người tiêu dùng thông qua hệ thống truy xuất nguồn gốc.',
    ],
  },
  {
    img: Mission,
    title: 'NĂNG LỰC CỐT LÕI',
    descriptions: [
      'Đội ngũ giàu kinh nghiệm trong lĩnh vực công nghệ, đã xây dựng giải pháp truy xuất nguồn gốc, sàn thương mại điện tử hỗ trợ cộng sự bán hàng hiệu quả cho nhà nông và nhà phân phối – cửa hàng.',
    ],
  },
];

const VisionAndMission = () => (
  <Wrapper>
    <div className="inner u-padding-horizontal u-content">
      <Heading title="Tầm nhìn & Sứ mệnh" />
      <div className="items-wrap">
        {DATA.map((item, index) => (
          <IntroItem {...item} />
        ))}
      </div>
    </div>
  </Wrapper>
);

export default VisionAndMission;
