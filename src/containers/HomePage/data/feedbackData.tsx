const viItems = [
  {
    title: 'Meron Farm',
    color: '#EA6223',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_meron_farm_360_360.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_meron_farm_1024_1024_02.webp',
    content:
      'Sử dụng các giải pháp của HUB đã giúp Meron Farm mở rộng quy mô kênh bán hàng một cách dễ dàng hơn và tiếp cận một lượng lớn khách hàng. Lợi nhuận hàng tháng cũng đạt được sự tăng trưởng đáng kể so với phương pháp làm việc thủ công trước đây.',
    actor: 'Anh Dư - Co-founder/CEO Meron Farm',
    website: 'https://meronfarm.vn',
  },
  {
    title: 'Grean Farm',
    color: '#38B50C',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feedback/feedback_avatar_grean_farm_160_160.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_grean_farm_1024_1024_02.webp',
    content:
      'Nhận ra rằng việc tiếp cận khách hàng chỉ thông qua sản phẩm là chưa đủ, chúng tôi đã áp dụng nền tảng HUB để xây dựng thương hiệu cho nông sản hữu cơ của mình. Bây giờ, khách hàng của Greanfarm không cần phải đến cửa hàng mà vẫn có thể dễ dàng đặt mua sản phẩm từ nhà thông qua website và quản lý đơn hàng dễ dàng hơn, điều này thật tiện lợi.',
    actor: 'Anh Hoàng - Đại diện Grean Farm',
    website: 'https://greanfarm.vn',
  },
  {
    title: 'HTX Quảng Phú',
    color: '#F4992D',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feedback/feedback_avatar_quang_phu_160_160.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_htx_quang_phu_1024_1024_02.webp',
    content:
      'Sử dụng nền tảng HUB không chỉ giúp chúng tôi quản lý chặt chẽ kế hoạch sản xuất mà còn tăng cường độ nhận diện thương hiệu, giúp sản phẩm của chúng tôi được nhiều khách hàng trên cả nước biết đến.',
    actor: 'Cô Mai - Chủ tịch HTX Quảng Phú.',
    website: 'https://htxquangphu.asia',
  },
  {
    title: 'Bác Tôm',
    color: '#752D1D',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feedback/feedback_avatar_bac_tom_160_160.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_bac_tom_1024_1024.webp',
    content:
      'Nền tảng HUB giúp chúng tôi quản lý chặt chẽ thông tin nhà cung cấp cũng như các chi nhánh của mình, đồng thời tối ưu hoá các quy trình trong việc vận hành kinh doanh, vì các công việc hầu như được thực hiện một cách tự động.',
    actor: 'Anh Chiến - Chủ chuỗi 20 cửa hàng Bác Tôm',
    website: 'https://bactom.asia',
  },
];

const enItems = [
  {
    title: 'Meron Farm',
    color: '#EA6223',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_avatar_meron_farm_360_360.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_meron_farm_1024_1024_02.webp',
    content: `Using HUB's solutions has helped Meron Farm easily scale up our sales channels and reach a large number of customers. Monthly profits have also seen significant growth compared to our previous manual working methods.`,
    actor: 'Mr.Du - Co-founder/CEO, Meron Farm',
    website: 'https://meronfarm.vn',
  },
  {
    title: 'Grean Farm',
    color: '#38B50C',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feedback/feedback_avatar_grean_farm_160_160.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_grean_farm_1024_1024_02.webp',
    content: `Realizing that reaching customers through products alone is not enough, we have adopted the HUB platform to build the brand for our organic agricultural products. Now, Greanfarm's customers can easily order products directly from the farm through our website and manage their orders more conveniently, which is truly convenient.`,
    actor: 'Mr. Hoang - Representative of Green Farm',
    website: 'https://greanfarm.vn',
  },
  {
    title: 'HTX Quảng Phú',
    color: '#F4992D',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feedback/feedback_avatar_quang_phu_160_160.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_htx_quang_phu_1024_1024_02.webp',
    content:
      'Using the HUB platform not only helps us tightly manage our production plans but also enhances brand visibility, allowing our products to be known by many customers across the country.',
    actor: 'Ms. Mai - President of Quang Phu Cooperative',
    website: 'https://htxquangphu.asia',
  },
  {
    title: 'Bác Tôm',
    color: '#752D1D',
    avatar: 'https://public-asset-cdn.hubtech.asia/website/hubtech/feedback/feedback_avatar_bac_tom_160_160.webp',
    image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/customer/customer_bac_tom_1024_1024.webp',
    content:
      'The HUB platform helps us tightly manage supplier information and our branches, while also optimizing business operations processes, as most tasks are performed automatically.',
    actor: 'Mr. Chien - Owner of 20 Clean Food Stores Bac Tom',
    website: 'https://bactom.asia',
  },
];

export const viFeedbackData: any = {
  title: 'Đánh giá từ khách hàng',
  description:
    'Dù bạn đang sản xuất, kinh doanh những sản phẩm nông sản, đặc sản nào, HUBTECH đều có thể hỗ trợ bạn quản lý sản xuất, tạo tem truy xuất nguồn gốc và xây dựng website bán hàng cho riêng mình.',
  items: viItems,
};

export const enFeedbackData: any = {
  title: 'Customer Reviews',
  description:
    'Whether you are producing or selling agricultural products or specialties, HUBTECH can assist you in managing production, creating traceability labels, and building a personalized sales website.',
  items: enItems,
};

export const feedbackData: any = {
  vi: viFeedbackData,
  en: enFeedbackData,
};
