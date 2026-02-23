import { convertToSlug } from '@src/utils';

export const viMessengerData = {
  id: convertToSlug('Messenger'),
  icon: 'ChatFilledIcon',
  feature: 'Messenger',
  title: 'Giải pháp tư vấn và hỗ trợ chăm sóc khách hàng',
  description:
    'Đáp ứng linh hoạt mọi nhu cầu, giúp nâng cao trải nghiệm khách hàng. Gia tăng lượng tương tác, độ tin cậy và hiệu quả của việc chăm sóc khách hàng.',
  image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_messenger_1024_1024_04.webp',
  color: '#4CC9F0',
  background: 'linear-gradient(#D2F2FB, #E4F7FD)',
  keywords:
    'Giải pháp tư vấn, Chăm sóc khách hàng, Giao tiếp nội bộ, Xây dựng nhóm và cộng đồng, Tích hợp Chat BOT, Chat AI',
  workflows: [
    {
      icon: 'area',
      label: 'Nhắn tin với khách hàng',
    },
    {
      icon: 'area',
      label: 'Nhắn tin nội bộ',
    },
    {
      icon: '',
      label: 'Nhắn tin nhóm',
    },
    {
      icon: 'product',
      label: 'Xây dựng cộng đồng',
    },
    {
      icon: 'diary',
      label: 'Chat BOT, chat AI',
    },
  ],
  statisticSection: {
    titleCircle: '400+',
    descriptionCircle: 'Khách hàng mới hằng ngày',
    title: '800+',
    description: 'Đơn hàng phát sinh trên hệ thống mỗi ngày thông qua dropshipping',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/root_organic_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/vita_market_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organic_food_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organica_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/co_tam_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/tomita_300_300.png',
    ],
  },

  subFeatures: [
    {
      id: '1',
      label: 'Chăm sóc khách hàng',
      color: '#FAAF30',
      content: {
        title: 'Chăm sóc khách hàng',
        description:
          'Tiếp nhận và hỗ trợ khách hàng trực tuyến ngay lập tức, tăng cường trải nghiệm khách hàng và độ tin cậy đối với doanh nghiệp.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_10.webp',
      },
      services: [
        'Tạo mẫu trả lời có sẵn',
        'Lưu lịch sử mua hàng, tích điểm',
        'Chốt đơn trong tin nhắn hội thoại',
        'Đánh giá chất lượng dịch vụ',
      ],
    },
    {
      id: '2',
      label: 'Giao tiếp nội bộ',
      color: '#4385F5',
      content: {
        title: 'Giao tiếp nội bộ',
        description:
          'Tăng cường sự gắn kết giữa các nhân viên với nhau, nâng cao năng suất, kết nối truyền thông nội bộ hiệu quả và linh hoạt.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_14.webp',
      },
      services: [
        'Lưu trữ thông tin nội bộ',
        'Theo dõi tiến độ dự án',
        'Hỗ trợ các công việc online',
        'Bảo mật thông tin tuyệt đối',
      ],
    },
    {
      id: '3',
      label: 'Xây dựng nhóm và cộng đồng',
      color: '#D6143C',
      content: {
        title: 'Xây dựng nhóm và cộng đồng',
        description:
          'Truyền tải thông tin đến nhiều khách hàng cùng lúc, thuận tiện cho quá trình giao tiếp, trao đổi và mua bán.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_12.webp',
      },
      services: ['Chia sẻ thông tin nhanh chóng', 'Thăm dò ý kiến chung dễ dàng', 'Quảng bá sản phẩm trực tiếp'],
    },
    {
      id: '4',
      label: 'Tích hợp Chat BOT, Chat AI',
      color: '#25AA96',
      content: {
        title: 'Tích hợp Chat BOT, Chat AI',
        description:
          'Tối ưu hóa chi phí nhân sự, nâng cao trải nghiệm tương tác và mua sắm liền mạch cho khách hàng, tăng tỷ lệ chuyển đổi đơn hàng. ',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_13.webp',
      },
      services: [
        'Trả lời khách hàng theo kịch bản',
        'Hỗ trợ, tương tác tức thì 24/7',
        'Lưu trữ và phân tích dữ liệu',
        'Gửi tin nhắn tự động đa kênh',
      ],
    },
  ],
};

export const enMessengerData = {
  id: convertToSlug('Messenger'),
  icon: 'ChatFilledIcon',
  feature: 'Messenger',
  title: 'Giải pháp tư vấn và hỗ trợ chăm sóc khách hàng',
  description:
    'Đáp ứng linh hoạt mọi nhu cầu, giúp nâng cao trải nghiệm khách hàng. Gia tăng lượng tương tác, độ tin cậy và hiệu quả của việc chăm sóc khách hàng.',
  image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_banner_messenger_1024_1024_04.webp',
  color: '#4CC9F0',
  background: 'linear-gradient(#D2F2FB, #E4F7FD)',
  keywords:
    'Giải pháp tư vấn, Chăm sóc khách hàng, Giao tiếp nội bộ, Xây dựng nhóm và cộng đồng, Tích hợp Chat BOT, Chat AI',
  workflows: [
    {
      icon: 'area',
      label: 'Nhắn tin với khách hàng',
    },
    {
      icon: 'area',
      label: 'Nhắn tin nội bộ',
    },
    {
      icon: '',
      label: 'Nhắn tin nhóm',
    },
    {
      icon: 'product',
      label: 'Xây dựng cộng đồng',
    },
    {
      icon: 'diary',
      label: 'Chat BOT, chat AI',
    },
  ],
  statisticSection: {
    titleCircle: '400+',
    descriptionCircle: 'Khách hàng mới hằng ngày',
    title: '800+',
    description: 'Đơn hàng phát sinh trên hệ thống mỗi ngày thông qua dropshipping',
    avatars: [
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/root_organic_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/vita_market_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organic_food_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/agency/organica_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/co_tam_300_300.png',
      'https://public-asset-cdn.hubtech.asia/logo/collaborator/tomita_300_300.png',
    ],
  },

  subFeatures: [
    {
      id: '1',
      label: 'Chăm sóc khách hàng',
      color: '#FAAF30',
      content: {
        title: 'Chăm sóc khách hàng',
        description:
          'Tiếp nhận và hỗ trợ khách hàng trực tuyến ngay lập tức, tăng cường trải nghiệm khách hàng và độ tin cậy đối với doanh nghiệp.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_10.webp',
      },
      services: [
        'Tạo mẫu trả lời có sẵn',
        'Lưu lịch sử mua hàng, tích điểm',
        'Chốt đơn trong tin nhắn hội thoại',
        'Đánh giá chất lượng dịch vụ',
      ],
    },
    {
      id: '2',
      label: 'Giao tiếp nội bộ',
      color: '#4385F5',
      content: {
        title: 'Giao tiếp nội bộ',
        description:
          'Tăng cường sự gắn kết giữa các nhân viên với nhau, nâng cao năng suất, kết nối truyền thông nội bộ hiệu quả và linh hoạt.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_14.webp',
      },
      services: [
        'Lưu trữ thông tin nội bộ',
        'Theo dõi tiến độ dự án',
        'Hỗ trợ các công việc online',
        'Bảo mật thông tin tuyệt đối',
      ],
    },
    {
      id: '3',
      label: 'Xây dựng nhóm và cộng đồng',
      color: '#D6143C',
      content: {
        title: 'Xây dựng nhóm và cộng đồng',
        description:
          'Truyền tải thông tin đến nhiều khách hàng cùng lúc, thuận tiện cho quá trình giao tiếp, trao đổi và mua bán.',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_12.webp',
      },
      services: ['Chia sẻ thông tin nhanh chóng', 'Thăm dò ý kiến chung dễ dàng', 'Quảng bá sản phẩm trực tiếp'],
    },
    {
      id: '4',
      label: 'Tích hợp Chat BOT, Chat AI',
      color: '#25AA96',
      content: {
        title: 'Tích hợp Chat BOT, Chat AI',
        description:
          'Tối ưu hóa chi phí nhân sự, nâng cao trải nghiệm tương tác và mua sắm liền mạch cho khách hàng, tăng tỷ lệ chuyển đổi đơn hàng. ',
        image:
          'https://public-asset-cdn.hubtech.asia/website/hubtech/feature/feature_image_messenger_1024_1024_13.webp',
      },
      services: [
        'Trả lời khách hàng theo kịch bản',
        'Hỗ trợ, tương tác tức thì 24/7',
        'Lưu trữ và phân tích dữ liệu',
        'Gửi tin nhắn tự động đa kênh',
      ],
    },
  ],
};

export const messengerData = {
  vi: viMessengerData,
  en: enMessengerData,
};
