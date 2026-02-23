import {
  AmbitionIcon,
  ConsistentIcon,
  CooperateIcon,
  CreativeIcon,
  EnthusiasmIcon,
  UniteIcon,
} from '@src/components/Icons';
import { CoreValueInterface } from '@src/containers/CompanyPage/components/CoreValue/CoreValueItem/interfaces';

const viBannerSection = {
  title: 'Chúng tôi là HUB Technology',
  description:
    'Tại HUB Technology, chúng tôi khẳng định rằng các giải pháp công nghệ mà chúng tôi cung cấp sẽ tạo đột phá cho nền Nông nghiệp Việt Nam. Với đội ngũ nhân sự trẻ, tài năng, sáng tạo và tâm huyết.',
};

const enBannerSection = {
  title: 'We are HUB Technology',
  description:
    'At HUB Technology, we believe that our technology solutions will revolutionize Vietnamese agriculture. With our young, talented, creative, and passionate team.',
};

const viCoreValueItems: CoreValueInterface[] = [
  {
    icon: <ConsistentIcon />,
    title: 'Kiên định',
    description: 'Quyết liệt trong suy nghĩ, dứt khoát trong hành động, và theo đuổi đến cùng mục tiêu đã đề ra.',
  },
  {
    icon: <EnthusiasmIcon />,
    title: 'Tâm huyết',
    description:
      'Chinh phục mọi thử thách với sự tận tâm, trách nhiệm trong công việc. Quyết tâm, dồn sức để đạt kết quả tốt đẹp.',
  },
  {
    icon: <AmbitionIcon />,
    title: 'Hoài bão',
    description: 'Mọi thứ đều có thể. Học hỏi, khám phá đổi mới và tận hưởng những điều mới mẻ trong cuộc hành trình.',
  },
  {
    icon: <CooperateIcon />,
    title: 'Hợp tác',
    description:
      'Chung sức, hỗ trợ nhau trong công việc vì mục tiêu chung. Giúp đỡ, tạo điều kiện cho nhau cùng phát triển.',
  },
  {
    icon: <CreativeIcon />,
    title: 'Sáng tạo',
    description:
      'Luôn năng động, sáng tạo nhằm thích nghi với thị trường, tạo ra sự khác biệt, đáp ứng tối ưu nhu cầu khách hàng.',
  },
  {
    icon: <UniteIcon />,
    title: 'Đoàn kết',
    description:
      'Sự đoàn kết là sức mạnh gắn kết tập thể thành một khối, tạo nên sức mạnh tổng thể vì những thành công chung.',
  },
];

const enCoreValueItems: CoreValueInterface[] = [
  {
    icon: <ConsistentIcon />,
    title: 'Perseverance',
    description: 'Determined in thoughts, decisive in actions, and committed to achieving our goals.',
  },
  {
    icon: <EnthusiasmIcon />,
    title: 'Dedication',
    description:
      'Conquering all challenges with dedication and responsibility in work. Determined, focused to achieve good results.',
  },
  {
    icon: <AmbitionIcon />,
    title: 'Aspiration',
    description: 'Everything is possible. Learn, explore, innovate, and enjoy new things on the journey.',
  },
  {
    icon: <CooperateIcon />,
    title: 'Cooperation',
    description:
      'Working together, supporting each other in work for a common goal. Helping and creating conditions for each other to develop.',
  },
  {
    icon: <CreativeIcon />,
    title: 'Creativity',
    description:
      'Always dynamic, creative to adapt to the market, create differences, and optimally meet customer needs.',
  },
  {
    icon: <UniteIcon />,
    title: 'Unity',
    description:
      'Unity is the strength that binds the collective into a solid block, creating overall strength for common success.',
  },
];

const viEmployeeItems = [
  {
    key: '1',
    title: 'Quản lý',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_thien_ly_450_450_01.png',
        name: 'Nguyễn Thiên Lý',
        position: 'Founder & CEO',
      },
      {
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/employee/ung_kim_phuong_450_450_01.png',
        name: 'Ứng Kim Phượng',
        position: 'Co-Founder & CSO',
      },
      {
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/employee/vu_thi_trang_450_450_01.png',
        name: 'Vũ Thị Trang',
        position: 'Co-Founder & CMO',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/trinh_nhat_sinh_450_450_01.png',
        name: 'Trịnh Nhất Sinh',
        position: 'Co-Founder & Product Manager',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_khanh_linh_450_450_01.png',
        name: 'Trần Khánh Linh',
        position: 'Project Manager',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/vo_kong_kiet_450_450_01.png',
        name: 'Võ Kông Kiệt',
        position: 'Dev Team Leader',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/pham_ngoc_son_450_450_01.png',
        name: 'Phạm Ngọc Sơn',
        position: 'Technical Leader',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/do_cao_huy_450_450_01.png',
        name: 'Đỗ Cao Huy',
        position: 'Test Team Leader',
      },
    ],
  },
  {
    key: '2',
    title: 'Nhóm phát triển',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/phan_trong_nhat_450_450_01.png',
        name: 'Phan Trọng Nhật',
        position: 'Fullstack Developer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_duc_anh_450_450_01.png',
        name: 'Trần Đức Anh',
        position: 'Fullstack Developer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_tien_trung_450_450_01.png',
        name: 'Nguyễn Tiến Trung',
        position: 'DevOps',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_van_linh_450_450_01.png',
        name: 'Nguyễn Văn Linh',
        position: 'DevOps',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_uyen_450_450_01.png',
        name: 'Nguyễn Uyên',
        position: 'Business Process Consultant',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_thi_ly_450_450_01.png',
        name: 'Trần Thị Lý',
        position: 'Fullstack Developer',
      },
    ],
  },
  {
    key: '3',
    title: 'Thiết kế & Marketing',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/le_nguyen_khang_450_450_01.png',
        name: 'Lê Nguyễn Khang',
        position: 'Designer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/duong_my_thuy_450_450_01.png',
        name: 'Dương Mỹ Thuỳ',
        position: 'Designer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/shinohara_ai_450_450_01.png',
        name: 'Shinohara Ai',
        position: 'Marketing',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/doan_thi_thuyen_trang_450_450_01.png',
        name: 'Đoàn Thị Thuyên Trang',
        position: 'Content Writer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_phuong_anh_truc_450_450_01.png',
        name: 'Nguyễn Phương Anh Trúc',
        position: 'Content Writer',
      },
    ],
  },
  {
    key: '5',
    title: 'Kiểm thử phần mềm',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/vo_thi_ngoc_anh_450_450_01.png',
        name: 'Võ Thị Ngọc Ánh',
        position: 'Tester',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/ngo_thi_quy_450_450_01.png',
        name: 'Ngô Thị Quý',
        position: 'Tester',
      },
    ],
  },
  {
    key: '6',
    title: 'Hành chính nhân sự',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/le_thi_thuy_na_450_450_01.png',
        name: 'Lê Thị Thuý Na',
        position: 'HR',
      },
    ],
  },
];

const enEmployeeItems = [
  {
    key: '1',
    title: 'Management',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_thien_ly_450_450_01.png',
        name: 'Nguyễn Thiên Lý',
        position: 'Founder & CEO',
      },
      {
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/employee/ung_kim_phuong_450_450_01.png',
        name: 'Ứng Kim Phượng',
        position: 'Co-Founder & CSO',
      },
      {
        image:
          'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/employee/vu_thi_trang_450_450_01.png',
        name: 'Vũ Thị Trang',
        position: 'Co-Founder & CMO',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/trinh_nhat_sinh_450_450_01.png',
        name: 'Trịnh Nhất Sinh',
        position: 'Co-Founder & Product Manager',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_khanh_linh_450_450_01.png',
        name: 'Trần Khánh Linh',
        position: 'Project Manager',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/vo_kong_kiet_450_450_01.png',
        name: 'Võ Kông Kiệt',
        position: 'Dev Team Leader',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/pham_ngoc_son_450_450_01.png',
        name: 'Phạm Ngọc Sơn',
        position: 'Technical Leader',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/do_cao_huy_450_450_01.png',
        name: 'Đỗ Cao Huy',
        position: 'Test Team Leader',
      },
    ],
  },
  {
    key: '2',
    title: 'Development team',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/phan_trong_nhat_450_450_01.png',
        name: 'Phan Trọng Nhật',
        position: 'Fullstack Developer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_duc_anh_450_450_01.png',
        name: 'Trần Đức Anh',
        position: 'Fullstack Developer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_tien_trung_450_450_01.png',
        name: 'Nguyễn Tiến Trung',
        position: 'DevOps',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_van_linh_450_450_01.png',
        name: 'Nguyễn Văn Linh',
        position: 'DevOps',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_uyen_450_450_01.png',
        name: 'Nguyễn Uyên',
        position: 'Business Process Consultant',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/tran_thi_ly_450_450_01.png',
        name: 'Trần Thị Lý',
        position: 'Fullstack Developer',
      },
    ],
  },
  {
    key: '3',
    title: 'Design & Marketing',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/le_nguyen_khang_450_450_01.png',
        name: 'Lê Nguyễn Khang',
        position: 'Designer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/duong_my_thuy_450_450_01.png',
        name: 'Dương Mỹ Thuỳ',
        position: 'Designer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/shinohara_ai_450_450_01.png',
        name: 'Shinohara Ai',
        position: 'Marketing',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/doan_thi_thuyen_trang_450_450_01.png',
        name: 'Đoàn Thị Thuyên Trang',
        position: 'Content Writer',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/nguyen_phuong_anh_truc_450_450_01.png',
        name: 'Nguyễn Phương Anh Trúc',
        position: 'Content Writer',
      },
    ],
  },
  {
    key: '5',
    title: 'Software testing',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/vo_thi_ngoc_anh_450_450_01.png',
        name: 'Võ Thị Ngọc Ánh',
        position: 'Tester',
      },
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/ngo_thi_quy_450_450_01.png',
        name: 'Ngô Thị Quý',
        position: 'Tester',
      },
    ],
  },
  {
    key: '6',
    title: 'Human Resources',
    employees: [
      {
        image: 'https://public-asset-cdn.hubtech.asia/website/hubtech/employee/le_thi_thuy_na_450_450_01.png',
        name: 'Lê Thị Thuý Na',
        position: 'HR',
      },
    ],
  },
];

const viCoreValueSection = {
  label: 'GIÁ TRỊ CỐT LÕI',
  title: 'Xây dựng HUBTECH',
  items: viCoreValueItems,
};

const enCoreValueSection = {
  label: 'CORE VALUES',
  title: 'Building HUBTECH',
  items: enCoreValueItems,
};

const viStorySection = {
  label: 'CÂU CHUYỆN',
  title: 'HUB Technology được hình thành như thế nào?',
  description:
    'HUB Technology được thành lập bởi các bạn sinh viên công nghệ thông tin mang trong mình nhiều hoài bão, ước mơ và một tình yêu to lớn đối với Nông nghiệp nước nhà. Hiểu được sự khó khăn, vất vả của những người Nông dân, chúng tôi đã mang đến những giải pháp tiện lợi để giúp đỡ những người làm nông nghiệp.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/introduce/introduce_img_cauchuyen_850_850_01_vn.webp',
};

const enStorySection = {
  label: 'THE STORY',
  title: 'How was HUB Technology formed?',
  description:
    'HUB Technology was founded by Information Technology students with big dreams and a great love for Vietnamese agriculture. Understanding the difficulties and hardships of farmers, we have brought convenient solutions to help farmers.',
  image:
    'https://storage.googleapis.com/hubtech-prod-public-asset/website/hubtech/introduce/introduce_img_cauchuyen__850_85001.webp',
};

const viEmployeeSection = {
  label: 'ĐỘI NGŨ',
  title: 'Gặp gỡ đội ngũ tài năng',
  items: viEmployeeItems,
};

const enEmployeeSection = {
  label: 'OUR TEAM',
  title: 'Meet our talented team',
  items: enEmployeeItems,
};

const viCompanyData = {
  bannerSection: viBannerSection,
  coreValueSection: viCoreValueSection,
  storySection: viStorySection,
  employeeSection: viEmployeeSection,
};

const enCompanyData = {
  bannerSection: enBannerSection,
  coreValueSection: enCoreValueSection,
  storySection: enStorySection,
  employeeSection: enEmployeeSection,
};

export const companyData: any = {
  vi: viCompanyData,
  en: enCompanyData,
};
