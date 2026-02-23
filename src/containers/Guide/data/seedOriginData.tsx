import { convertToSlug } from '@src/utils';

export const viSeedOriginSection: any[] = [
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Tạo vùng sản xuất'),
    title: 'Vùng sản xuất',
    description:
      'Tạo, chỉnh sửa hoặc xoá/ẩn vùng sản xuất, cung cấp các thông tin về vùng sản xuất hiển thị trên website',
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Tạo quy trình sản xuất'),
    title: 'Quy trình',
    description: 'Quản lý và theo dõi các quy trình sản xuất từ khâu chuẩn bị đến khâu xuất/bán thành phẩm.',
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Tạo đối tượng'),
    id: convertToSlug('Tạo đối tượng'),
    title: 'Đối tượng',
    description: 'Chia nhỏ vùng sản xuất thành các đối tượng để quản lý và giám sát sản phẩm theo từng mùa vụ.',
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Nhật ký sản xuất'),
    id: convertToSlug('Tạo nhật ký trồng trọt'),
    title: 'Nhật ký sản xuất',
    description:
      'Theo dõi và cập nhật liên tục các thông tin trong suốt quá trình sản xuất, đảm bảo tính minh bạch và đem lại sự an tâm cho người dùng.',
  },
];

export const enSeedOriginSection: any[] = [
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Tạo vùng sản xuất'),
    title: 'Production Area',
    description:
      'Create, edit, or delete/hide production areas, providing information about production areas displayed on the website.',
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Tạo quy trình sản xuất'),
    title: 'Process',
    description: 'Manage and monitor production processes from preparation to finished product output/sales.',
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Tạo đối tượng'),
    id: convertToSlug('Tạo đối tượng'),
    title: 'Subject',
    description: 'Divide production areas into subjects to manage and monitor products according to each season.',
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Nhật ký sản xuất'),
    id: convertToSlug('Tạo nhật ký trồng trọt'),
    title: 'Production Log',
    description:
      'Continuously monitor and update information throughout the production process, ensuring transparency and providing peace of mind for users.',
  },
];

export const seedOriginSEOData: any[] = [
  {
    id: convertToSlug('Tạo vùng sản xuất'),
    title: 'Tạo vùng sản xuất',
    description: `Hướng dẫn người dùng cách tạo tài khoản nông trại, khởi tạo các dữ liệu cơ bản của sản phẩm bằng cách lấy dữ liệu có sẵn trên hệ thống.`,
  },
  {
    id: convertToSlug('Chỉnh sửa vùng sản xuất'),
    title: 'Chỉnh sửa vùng sản xuất',
    description: `Hướng dẫn người dùng đăng nhập sau khi đã tạo tài khoản và khởi tạo dữ liệu cho tài khoản nông trại của mình.`,
  },
  {
    id: convertToSlug('Ẩn/ xóa vùng sản xuất'),
    title: 'Ẩn/ xóa vùng sản xuất',
    description: `Hướng dẫn người dùng cách thiết lập lại mật khẩu mới trường hợp quên mật khẩu của tài khoản. `,
  },
  {
    id: convertToSlug('Tạo quy trình sản xuất'),
    title: 'Tạo quy trình sản xuất',
    description: `Hướng dẫn người dùng cách đặt lịch hẹn demo để tìm hiểu về các giải pháp nâng cao, hỗ trợ doanh nghiệp vận hành và quản trị chuỗi cung ứng của mình.`,
  },
  {
    id: convertToSlug('Chỉnh sửa quy trình sản xuất'),
    title: 'Chỉnh sửa quy trình sản xuất',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Xóa/ ẩn quy trình sản xuất'),
    title: 'Xóa/ ẩn quy trình sản xuất',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Thêm mới công đoạn'),
    title: 'Thêm mới công đoạn',
    description: `Hướng dẫn người dùng liên hệ và đặt câu hỏi cho bộ phận CSKH để nhận tư vấn tìm hiểu về tính năng của sản phẩm và các gói giải pháp.`,
  },
  {
    id: convertToSlug('Chỉnh sửa công đoạn'),
    title: 'Chỉnh sửa công đoạn',
    description: `Hướng dẫn người dùng truy cập website bán hàng sau khi khởi tạo tài khoản thành công.`,
  },
  {
    id: convertToSlug('Xóa công đoạn'),
    title: 'Xóa công đoạn',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Tạo đối tượng'),
    title: 'Tạo đối tượng',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Chỉnh sửa đối tượng'),
    title: 'Chỉnh sửa đối tượng',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Ẩn/ xóa đối tượng'),
    title: 'Ẩn/ xóa đối tượng',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Thêm mới mùa vụ'),
    title: 'Thêm mới mùa vụ',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Chỉnh sửa mùa vụ'),
    title: 'Chỉnh sửa mùa vụ',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Tạo nhật ký trồng trọt'),
    title: 'Tạo nhật ký trồng trọt',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
  {
    id: convertToSlug('Chỉnh sửa nhật ký sản xuất'),
    title: 'Chỉnh sửa nhật ký sản xuất',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
  },
];

export const viSeedOriginData: any[] = [
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Tạo vùng sản xuất'),
    title: 'Tạo vùng sản xuất',
    description: `Hướng dẫn người dùng cách tạo tài khoản nông trại, khởi tạo các dữ liệu cơ bản của sản phẩm bằng cách lấy dữ liệu có sẵn trên hệ thống.`,
    content: {
      desktop: `
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.&nbsp;</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Ấn &ldquo;Th&ecirc;m mới&rdquo; để tạo v&ugrave;ng sản xuất mới.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Nhập c&aacute;c th&ocirc;ng tin của v&ugrave;ng sản xuất &gt; Ấn &ldquo;Tiếp theo&rdquo;.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;Tạo mới&rdquo; để tạo chứng nhận cho v&ugrave;ng trồng (nếu c&oacute;).</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">5. Ấn &ldquo;Tạo ngay&rdquo; để tạo v&ugrave;ng trồng mới</span></span></span></p>      
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Ấn &ldquo;Tạo mới&rdquo; tại g&oacute;c tr&ecirc;n b&ecirc;n phải.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Th&ecirc;m th&ocirc;ng tin v&ugrave;ng trồng: H&igrave;nh ảnh, t&ecirc;n m&atilde; v&agrave; loại v&ugrave;ng.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;Th&ecirc;m mới&rdquo; để tạo v&ugrave;ng sản xuất</span></span></span></p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Chỉnh sửa vùng sản xuất'),
    title: 'Chỉnh sửa vùng sản xuất',
    description: `Hướng dẫn người dùng đăng nhập sau khi đã tạo tài khoản và khởi tạo dữ liệu cho tài khoản nông trại của mình.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại v&ugrave;ng sản xuất muốn chỉnh sửa, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/0EKGXZXTXoy5hDV88XihLrUFhyJO1UbU7JmHBtFiBXLh8Yf7EeNvCSdUAdRxIcy9zd92RP6EOW4FU9bHjqjoQ8a0tvnhmWibKB5-XX2bOlAu-qRtjpwyw6YplCGlzt0m_07sq8p-fPE520qac8YPdlQ" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chỉnh sửa c&aacute;c th&ocirc;ng tin về v&ugrave;ng trồng v&agrave; chứng nhận (nếu c&oacute;).</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;Ho&agrave;n th&agrave;nh&rdquo; để lưu chỉnh sửa.</span></span></span></p>      
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại v&ugrave;ng sản xuất muốn chỉnh sửa, ấn &ldquo;Chỉnh sửa&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chỉnh sửa c&aacute;c th&ocirc;ng tin v&ugrave;ng trồng: H&igrave;nh ảnh, t&ecirc;n m&atilde; v&agrave; loại v&ugrave;ng.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;Cập nhật&rdquo; để lưu chỉnh sửa</span></span></span></p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Ẩn/ xóa vùng sản xuất'),
    title: 'Ẩn/ xóa vùng sản xuất',
    description: `Hướng dẫn người dùng cách thiết lập lại mật khẩu mới trường hợp quên mật khẩu của tài khoản. `,
    content: {
      desktop: `
      <h1 style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>Ẩn/hiển thị v&ugrave;ng sản xuất</strong></span></span></span></h1>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại v&ugrave;ng sản xuất muốn ẩn.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chọn ẩn/hiển thị v&ugrave;ng sản xuất.</span></span></span></p>
      <p style="text-align:justify">&nbsp;</p>
      <h1 style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>X&oacute;a v&ugrave;ng sản xuất</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại v&ugrave;ng sản xuất muốn x&oacute;a &gt; Ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/56E831rFPTImxHAFtn7FwomNwROCa1VvIFqN6M45s_xPhQppBvm64FXLMnEheh5LKTcegomcSSRYQt-nk81O6_2PkByE0RU3I8q_zRohjAziqRH3WTNDhVjusxKfJsSTkyotgRK599sBkgC83ZTdlrk" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;X&oacute;a v&ugrave;ng sản xuất&quot; &gt; Ấn &ldquo;X&aacute;c nhận&rdquo; để x&oacute;a v&ugrave;ng sản xuất.</span></span></span></p>
      <p>&nbsp;</p>
      `,
      mobile: `
      <h1 style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>Ẩn/ hiển thị v&ugrave;ng sản xuất</strong></span></span></span></h1>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại v&ugrave;ng sản xuất muốn ẩn Ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/8ODHTr5sYw_p_rtBe6OKg1Sbmiw8sBXonZcJ7qTdBg6-ecTCbaEl_GIGsJZTZbXScUwlx7O21_lQv-eIvsS3q64vVmI2gPY63cON-TKWYkNsCJvyLs-v37Aza-HM7lVtF0Zo4vtsOWmNC5l2GnAPjnI" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chọn ẩn/ hiển thị v&ugrave;ng sản xuất.</span></span></span></p>
      <p>&nbsp;</p>
      <h1 style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>X&oacute;a v&ugrave;ng sản xuất</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;V&ugrave;ng sản xuất&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại v&ugrave;ng sản xuất muốn x&oacute;a &gt; Ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/8ODHTr5sYw_p_rtBe6OKg1Sbmiw8sBXonZcJ7qTdBg6-ecTCbaEl_GIGsJZTZbXScUwlx7O21_lQv-eIvsS3q64vVmI2gPY63cON-TKWYkNsCJvyLs-v37Aza-HM7lVtF0Zo4vtsOWmNC5l2GnAPjnI" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;X&oacute;a v&ugrave;ng sản xuất&quot;.</span></span></span></p>
      <p>&nbsp;</p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Tạo quy trình sản xuất'),
    title: 'Tạo quy trình sản xuất',
    description: `Hướng dẫn người dùng cách đặt lịch hẹn demo để tìm hiểu về các giải pháp nâng cao, hỗ trợ doanh nghiệp vận hành và quản trị chuỗi cung ứng của mình.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Ấn &ldquo;Th&ecirc;m mới&quot; ở g&oacute;c tr&ecirc;n b&ecirc;n phải để tạo quy tr&igrave;nh mới.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Nhập th&ocirc;ng tin t&ecirc;n, thời gian ho&agrave;n th&agrave;nh dự kiến của quy tr&igrave;nh &gt; Ấn &quot;Tiếp theo&quot; để tạo c&aacute;c c&ocirc;ng đoạn trong quy tr&igrave;nh.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Nhập t&ecirc;n, th&ocirc;ng tin m&ocirc; tả v&agrave; thời gian ho&agrave;n th&agrave;nh dự kiến của c&ocirc;ng đoạn &gt; Ấn &quot;Tiếp theo&quot; v&agrave; tạo c&ocirc;ng đoạn tiếp theo cho đến c&ocirc;ng đoạn cuối của quy tr&igrave;nh.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">5. Ấn &quot;Lưu lại&quot; để tạo quy tr&igrave;nh</span></span></span></p>
      <p>&nbsp;</p>     
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Chỉnh sửa quy trình sản xuất'),
    title: 'Chỉnh sửa quy trình sản xuất',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại quy tr&igrave;nh sản xuất muốn chỉnh sửa &gt; Ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/wKtoEbhrNPoFR7UcV27Gnr68DivcNhgAK59Ozn-sZO4j704TTchbO0U8KG7A-_um3xYk9hVVYWb2skv4bUScDOKCOSrbd503dp8ua5pzheM6xoah7qJqJhTINwqV3x6smTFNJ1iCbG_yYz-nRauCRYs" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. X&oacute;a, th&ecirc;m hoặc chỉnh sửa th&ocirc;ng tin trong quy tr&igrave;nh.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;Lưu lại&rdquo; để lưu c&aacute;c thay đổi.</span></span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Xóa/ ẩn quy trình sản xuất'),
    title: 'Xóa/ ẩn quy trình sản xuất',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <h1 style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>Ẩn/hiển thị quy tr&igrave;nh sản xuất</strong></span></span></span></h1>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. T&igrave;m kiếm quy tr&igrave;nh sản xuất muốn ẩn.</span></span></span></p>
      <p style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chọn ẩn/hiển thị quy tr&igrave;nh sản xuất.</span></span></span><br />
      &nbsp;</p>
      <h1 style="text-align:justify"><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>X&oacute;a quy tr&igrave;nh sản xuất</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. T&igrave;m kiếm quy tr&igrave;nh sản xuất muốn x&oacute;a &gt; Ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/KA3b_ohL4VigKQ6-Ou8aP6AE0haIOzbIWvdxpvmX43GRWCLMMR9WMGrRHeMMV1yO6oJzs-ZuMdMxDi7cyEg5uf9NCCSdVkdDPQ09J2iudvP1ICHU8Aw0MpELw0-eEYhovZnEcWDxn3C31_k-9iedwgA" style="height:16px; width:16px" /></span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;X&oacute;a quy tr&igrave;nh&quot; &gt; Ấn &ldquo;X&aacute;c nhận&rdquo; x&oacute;a quy tr&igrave;nh sản xuất</span></span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Thêm mới công đoạn'),
    title: 'Thêm mới công đoạn',
    description: `Hướng dẫn người dùng liên hệ và đặt câu hỏi cho bộ phận CSKH để nhận tư vấn tìm hiểu về tính năng của sản phẩm và các gói giải pháp.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại quy tr&igrave;nh muốn th&ecirc;m mới c&ocirc;ng đoạn, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/LszgBInvvVdg07JCjDinAZ5E_pGLEATM06wwlzL_TT6SsZDbwKhjDoYGkjRZimn-5rXfOngL25C8ZZUDcSOeixQkUxzcs0TTpb07BVjoIzdki3jPnYb1glF8ABgwsjHPo1UfYOukiO3N_XzLQM3Qp08" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">. C&ocirc;ng đoạn mới sẽ được tạo ngay sau c&ocirc;ng đoạn thực hiện theo t&aacute;c ấn &ldquo;Th&ecirc;m mới c&ocirc;ng đoạn&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Nhập c&aacute;c th&ocirc;ng tin về c&ocirc;ng đoạn mới tạo &gt; Ấn &ldquo;Tiếp theo&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &quot;Lưu lại&quot; để th&ecirc;m mới c&ocirc;ng đoạn.</span></span></span></p>
      <p>&nbsp;</p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Chỉnh sửa công đoạn'),
    title: 'Chỉnh sửa công đoạn',
    description: `Hướng dẫn người dùng truy cập website bán hàng sau khi khởi tạo tài khoản thành công.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại quy tr&igrave;nh muốn chỉnh sửa c&ocirc;ng đoạn, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/arSqvbLkPH7my-NLz_Q5whon2_o1n6Ae62phy2_wroNx_N2DV3sMayBC3D_DqlAmbgfgzmKBoWvZerCtMZ72nuwnk9F-HVHfD_OdUDH_-VXohYXQeVTkdxyU4xD11hHgvHVVOAIStd0TdckUfL6OtWg" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn chọn c&ocirc;ng đoạn muốn chỉnh sửa &gt; Chỉnh sửa c&aacute;c th&ocirc;ng tin của c&ocirc;ng đoạn đ&oacute; &gt; Ấn &ldquo;Tiếp theo&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &quot;Lưu lại&quot; để lưu c&aacute;c thay đổi</span></span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Xóa công đoạn'),
    title: 'Xóa công đoạn',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Quy tr&igrave;nh&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại quy tr&igrave;nh muốn xo&aacute; c&ocirc;ng đoạn, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/GfIQoIf5Nd_Xi8SqYOGbefB5kSrKYdxog00crcgwcafNv6k_lGgM3eHTp7BvJ91Ulpirk9Be_YjotDTouEEUhYTKxNbuK4ZcMK6AxXL1A1NYmEcyL6dWZNz7UZnVugvpIAQ2WJMc2-V5Kqy-Q-BD3oA" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Tại c&ocirc;ng đoạn muốn xo&aacute;, ấn &ldquo;Xo&aacute;&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &quot;X&aacute;c nhận&quot; để x&oacute;a c&ocirc;ng đoạn</span></span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Tạo đối tượng'),
    title: 'Tạo đối tượng',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Ấn k&yacute; hiệu &quot;Th&ecirc;m mới&quot; ở g&oacute;c tr&ecirc;n b&ecirc;n phải để tạo đối tượng mới.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Th&ecirc;m th&ocirc;ng tin h&igrave;nh ảnh, t&ecirc;n đối tượng, loại đối tượng, sản phẩm được trồng tr&ecirc;n đối tượng, v&ugrave;ng sản xuất v&agrave; quy tr&igrave;nh sản xuất.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &quot;Lưu lại&quot; để tạo đối tượng mới.</span></span></span></p>
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Ấn &ldquo;Th&ecirc;m mới&quot; ở g&oacute;c tr&ecirc;n b&ecirc;n phải để tạo đối tượng mới.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Th&ecirc;m th&ocirc;ng tin h&igrave;nh ảnh, t&ecirc;n đối tượng, loại đối tượng, sản phẩm được trồng tr&ecirc;n đối tượng, v&ugrave;ng sản xuất v&agrave; quy tr&igrave;nh sản xuất.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &quot;Tạo mới&quot; để tạo đối tượng.</span></span></span></p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Chỉnh sửa đối tượng'),
    title: 'Chỉnh sửa đối tượng',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng muốn chỉnh sửa &gt; Ấn &ldquo;Chỉnh sửa&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chỉnh sửa c&aacute;c th&ocirc;ng tin về đối tượng &gt; Ấn &ldquo;Lưu lại&rdquo; để lưu c&aacute;c thay đổi.</span></span></span></p>
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng muốn chỉnh sửa m&ocirc; tả &gt; Ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/Q8xIANHhmH5PBPpp7c8oJnmuc07JhiDp6sOcZqjXcPwxS9FfjF6rREGACCrmZ7K5L0hUxczvh6v4wb23GdGHSBTirGB8H3XrRrDX35GrQvRso_GMJfFIQSDrSl2OYsfVgmRkqUhOg0Z-FgMp3uNVGIg" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> &gt; Ấn &ldquo;Chỉnh sửa m&ocirc; tả&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chỉnh sửa nội dung m&ocirc; tả về đối tượng sản xuất &gt; Ấn &quot;Cập nhật&quot; để lưu c&aacute;c thay đổi.</span></span></span></p>
      <p>&nbsp;</p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Ẩn/ xóa đối tượng'),
    title: 'Ẩn/ xóa đối tượng',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <h1><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>X&oacute;a đối tượng</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. T&igrave;m kiếm đối tượng muốn x&oacute;a &gt; Ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/gsGD3VG42esTN5oVkln7W0avcrBDrTKWOTR7R_1lpeKJfYP9qQrb-a2TYQQkX-LvJ948Gi0sMmLXTaDHpiMOlZBgwMMYjd_voXVW4Z5TcM9GpzV-_jrscdowCCw48ef6qcHvEvPPUrN2N6zzKc8J2DA" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;X&oacute;a đối tượng&quot; &gt; Ấn &ldquo;X&aacute;c nhận&rdquo; để x&oacute;a đối tượng.</span></span></span></p>
      <p>&nbsp;</p>
      <h1><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>Ẩn/ hiển thị đối tượng&nbsp;</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. T&igrave;m kiếm đối tượng muốn ẩn/ hiển thị &gt; Ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/gsGD3VG42esTN5oVkln7W0avcrBDrTKWOTR7R_1lpeKJfYP9qQrb-a2TYQQkX-LvJ948Gi0sMmLXTaDHpiMOlZBgwMMYjd_voXVW4Z5TcM9GpzV-_jrscdowCCw48ef6qcHvEvPPUrN2N6zzKc8J2DA" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;Ẩn/ hiển thị&rdquo; đối tượng</span></span></span></p>
      <p>&nbsp;</p>
      `,
      mobile: `
      <h1><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>X&oacute;a đối tượng</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng muốn x&oacute;a &gt; Ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/l70JlVRX1ds9D5Zy9D7MAujzDOEJj9i68M_xdPObE7W7_UZHQLq2tMo62i0ZhTsCiDPakkRNneP6pdYVAKowQflUQc9x0D_yl3N2d43Y6YvtSByDwNuy_b4M1R18deg0TYCBqMKU0-srw0dXc0xck8w" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;X&oacute;a đối tượng&quot;.</span></span></span><br />
      &nbsp;</p>
      <h1><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><strong>Ẩn/hiển thị đối tượng&nbsp;</strong></span></span></span></h1>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng muốn ẩn/hiển thị &gt; Ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/l70JlVRX1ds9D5Zy9D7MAujzDOEJj9i68M_xdPObE7W7_UZHQLq2tMo62i0ZhTsCiDPakkRNneP6pdYVAKowQflUQc9x0D_yl3N2d43Y6YvtSByDwNuy_b4M1R18deg0TYCBqMKU0-srw0dXc0xck8w" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &quot;Ẩn/hiển thị&rdquo; đối tượng.</span></span></span></p>
      <p>&nbsp;</p>
      <p>&nbsp;</p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Thêm mới mùa vụ'),
    title: 'Thêm mới mùa vụ',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng cần th&ecirc;m mới m&ugrave;a vụ, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/-o4PHtmYntOx-FIQFMoWYo5VgeN_uAU_woA1aSM_euBPW2UVngRIn-E12RLDB6P-pjR-sTQ8edDm7ppGyCOvpTv91zunAR2O0rZXgUEZbKB9oFdsdOs4l3u25dreppp-2hl0zXI73HMxrJgKwVVtm7C_rl6T8tpOzU0CR1YHEijJa_J-s3yAxZdqWowSaQ" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &ldquo;Danh s&aacute;ch m&ugrave;a vụ&rdquo; &gt; Ấn &ldquo;Th&ecirc;m mới&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Nhập t&ecirc;n m&ugrave;a vụ, m&atilde; SKU, sản phẩm, v&ugrave;ng sản xuất, quy tr&igrave;nh, ng&agrave;y bắt đầu.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &ldquo;Lưu lại&rdquo; để th&ecirc;m mới m&ugrave;a vụ</span></span></span></p>
      <p>&nbsp;</p>
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng muốn chỉnh sửa m&ugrave;a vụ &gt; Ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/zPrEPGCvJJ2k5hnXkOla07HW_JGYqGtzkwslHkvW6X7jXQ8uMUKVgQCA-m8xwXC27PJSj9Rpma_R0wDkg2FrHPIrduHJOMVYNR8CB6hEY3Ghbi_cugFKdk4H8Bbx1NJ-QEIvOdHd0fTEJ4oHDa1mYWQ" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> &gt; Chọn &ldquo;M&ugrave;a vụ&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Tại m&ugrave;a vụ muốn chỉnh sửa, ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/f2Yx3GWJa36Eslh9ASHt0oxSGBUO2zVP2Qnk99vcmlPJsDgqY-nvBgE0iKabyKHyLPeRL4s4-JMNcC3wyUGSq_9-lGutuEOvUd2k9WCsi99vsV2_GP5CdRcaHWebPPC1HLikV9Obn6dT-HWNBR5GL5w" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> tại m&ugrave;a vụ đ&oacute; &gt; Chọn &ldquo;Chỉnh sửa m&ugrave;a vụ&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Chỉnh sửa th&ocirc;ng tin của m&ugrave;a vụ &gt; Ấn &ldquo;Lưu thay đổi&rdquo; để lưu c&aacute;c thay đổi.</span></span></span></p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Chỉnh sửa mùa vụ'),
    title: 'Chỉnh sửa mùa vụ',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng cần chỉnh sửa m&ugrave;a vụ, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/9HrTgCOx4YWLlNGC37t0e238gGe0UNNVCkKBjfgpyaoAjDa7kpQDy46z-rwmEZNTP9aazw9410zu0VxysnyeESj_aYgY6ge3GTXITomoYYn62TcYDgcN8NxGPo4QnU3Mmx_Qr4ThY4gZvcVE2e7cTMY" style="height:16px; width:16px" /></span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Ấn &ldquo;Danh s&aacute;ch m&ugrave;a vụ&rdquo; &gt; Tại m&ugrave;a vụ cần chỉnh sửa, ấn &ldquo;Chỉnh sửa&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Chỉnh sửa c&aacute;c th&ocirc;ng tin của m&ugrave;a vụ.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">5. Bấm &ldquo;Lưu lại&rdquo; để lưu c&aacute;c thay đổi.</span></span></span></p>      
      `,
      mobile: `

      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Nhật ký sản xuất'),
    id: convertToSlug('Tạo nhật ký trồng trọt'),
    title: 'Tạo nhật ký trồng trọt',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng cần tạo nhật k&yacute; trồng trọt, ấn &ldquo;Th&ecirc;m nhật k&yacute;&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chọn m&ugrave;a vụ, bước thực hiện, nhập t&ecirc;n nhật k&yacute;, m&ocirc; tả về nhật k&yacute;, h&igrave;nh ảnh, thời gian.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;X&aacute;c nhận&rdquo; để tạo nhật k&yacute; trồng trọt.</span></span></span></p>
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. Tại đối tượng cần tạo nhật k&yacute; trồng trọt, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/AFN4Okfd9mAiD7ndW72-JKv2deBD6ijBbyuGDn0AEALDCPcUK6oNFPZ20Z4FpAsCqoNXSd_qq80sCrqV7MwO96R0HzOcwPvXX8z3XZm0T-FeAwT6wQRo1NCba7sCmE2ctkZZE4vxerptfSBXDEJiUIQ" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> &gt; ấn &ldquo;Th&ecirc;m nhật k&yacute;&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chọn m&ugrave;a vụ, bước thực hiện, nhập t&ecirc;n nhật k&yacute;, m&ocirc; tả về nhật k&yacute;, h&igrave;nh ảnh, thời gian.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Ấn &ldquo;Th&ecirc;m nhật k&yacute;&rdquo; để tạo nhật k&yacute; trồng trọt.</span></span></span></p>
      <p>&nbsp;</p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Nhật ký sản xuất'),
    id: convertToSlug('Chỉnh sửa nhật ký sản xuất'),
    title: 'Chỉnh sửa nhật ký sản xuất',
    description: `Hướng dẫn người dùng chỉnh sửa bố cục của website bán hàng để hiển thị các nội dung về sản phẩm, chứng nhận và menu đặt hàng theo mong muốn.`,
    content: {
      desktop: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. T&igrave;m kiếm đối tượng muốn chỉnh sửa nhật k&yacute;, ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/GeVjVnnGT0kBoo4ZfV-_oPKF-MzxTILJTuXwtWwjzNCmlaN4-x7X07_u4fAmH1Qqv3aD0jXpZfpPJQYxhKJKPJpGkZ4AJlZQBhMMkyh7OrSARvXIRkTBvDk6ZiyS57VfyOWWmX23drTe3PNknCT7L1c" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> tại đối tượng đ&oacute;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Chuyển sang &ldquo;Danh s&aacute;ch m&ugrave;a vụ&rdquo; &gt; Tại m&ugrave;a vụ muốn chỉnh sửa nhật k&yacute;, ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/w-6IXRpTqaU1HGvVIjZNpJ8hXzZWCl3nAh0vuE4qyYsnbtu7WSoe_VavLFFB5NHjWfQP8R4hwjQNEnagyf8_9nm6JJHuGHqI9NaJD66Z3VBJFnot0BBiU5TttkXGeUwkgWqR73qehaQrK8pHmgmGwR4" style="height:20px; width:21px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">để xem nhật k&yacute;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Tại mỗi c&ocirc;ng đoạn, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/GeVjVnnGT0kBoo4ZfV-_oPKF-MzxTILJTuXwtWwjzNCmlaN4-x7X07_u4fAmH1Qqv3aD0jXpZfpPJQYxhKJKPJpGkZ4AJlZQBhMMkyh7OrSARvXIRkTBvDk6ZiyS57VfyOWWmX23drTe3PNknCT7L1c" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> để chỉnh sửa hoặc ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/AS1ns8H2-4WbT_jI3vCQ5oXn_iMGD4uD9XLqN8u3spHcgVOvmrxWgZdo1F57AlQertvcbYeuwu_fIDTc1ZmnnlvNiUtQKMf1yDWxcTfdfq_P8cRHaoU9RhkU_B_NAW6270UFe__LxioxSe3AmpKP6aA" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">&nbsp; để x&oacute;a nội dung khỏi nhật k&yacute;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">5. Ấn &ldquo;X&aacute;c nhận&rdquo; để lưu chỉnh sửa.</span></span></span></p>
      <p>&nbsp;</p>
      `,
      mobile: `
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">1. Tại trang quản trị, v&agrave;o mục &ldquo;Đối tượng&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">2. T&igrave;m kiếm đối tượng muốn chỉnh sửa nhật k&yacute;, ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/7OAqwtY_1nu02Zoyj1FMeAPSbl7p2N4etisoETBlPC1vk2Avnt-vOeTC4H3T93TGVCfhzwDdRZOOj6fgJGWqA_W7XggesAqg-QcQlJILZDtb57SEQmBvWdLIDVaEc1LD4mS-NcrFnYnSu2gvL78_CPI" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> tại đối tượng đ&oacute; &gt; Chọn &ldquo;M&ugrave;a vụ&rdquo;</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">3. Tại m&ugrave;a vụ muốn chỉnh sửa nhật k&yacute;, ấn k&yacute; hiệu </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/7OAqwtY_1nu02Zoyj1FMeAPSbl7p2N4etisoETBlPC1vk2Avnt-vOeTC4H3T93TGVCfhzwDdRZOOj6fgJGWqA_W7XggesAqg-QcQlJILZDtb57SEQmBvWdLIDVaEc1LD4mS-NcrFnYnSu2gvL78_CPI" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">&nbsp; &gt; Chọn &ldquo;xem nhật k&yacute;&rdquo;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">4. Tại mỗi c&ocirc;ng đoạn, ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/G52SdxlssiQXHy5BT2vl5nxgGVKqT1hKd3dYw-Aj7p73pxQZSd88w12mp1fQYF0GQzBIGLpEoohIRkZ5_waM4y74TQOY7g0cXVn9JgjBzH2PiNwcKzKGNpzqHWgyT_JT0776i5MkTweWhAxhis-vChc" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"> để chỉnh sửa hoặc ấn </span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000"><img src="https://lh7-us.googleusercontent.com/amkPxC2Luw610C_qqfmHHZye3jfbe6O7lQtwwjIScqEiWfS-u6IDym9JCCXfK_zlH1YaAhqw4FRoO-ivRJrBELsd-XXkH-DHxbMSNHYdzazSogWc9f1QFaqbQ72QI_gsLJiftoOyKzwgZ0i-udAE3YY" style="height:16px; width:16px" /></span></span></span><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">&nbsp; để x&oacute;a nội dung khỏi nhật k&yacute;.</span></span></span></p>
      <p><span style="font-size:12pt"><span style="font-family:Arial,sans-serif"><span style="color:#000000">5. Ấn &ldquo;Cập nhật&rdquo; để lưu chỉnh sửa.</span></span></span></p>
      `,
    },
  },
];

export const enSeedOriginData: any[] = [
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Tạo vùng sản xuất'),
    title: 'Create Production Area',
    description: `Guide users on how to create a farm account, initialize basic product data by retrieving existing data from the system.`,
    content: {
      desktop: `
      <p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to “Production Area.”</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Click "Add New" to create a new production area.</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Enter the information for the production area &gt; Click “Next.”</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Create New" to create certification for the cultivation area (if any).</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">5. Click "Create Now" to create a new cultivation area.</span></span></p>      
      `,
      mobile: `
      <p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to “Production Area.”</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Click "Create New" at the top right corner.</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Add cultivation area information: Image, name code, and type of area.</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Add New" to create the production area.</span></span></p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Chỉnh sửa vùng sản xuất'),
    title: 'Edit Production Area',
    description: `Guide users on how to log in after creating an account and initializing data for their farm account.`,
    content: {
      desktop: `
      <p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to “Production Area.”</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the production area you want to edit, click .</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Edit the information about the cultivation area and certification (if any).</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Complete" to save changes.</span></span></p>      
      `,
      mobile: `
      <p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to “Production Area.”</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the production area you want to edit, click “Edit.”</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Edit the information about the cultivation area: Image, name code, and type of area.</span></span></p>
<p style="line-height:1.38;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:11pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Update" to save changes.</span></span></p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Vùng sản xuất'),
    id: convertToSlug('Ẩn/ xóa vùng sản xuất'),
    title: 'Hide/Delete Production Area',
    description: `Guide users on how to reset their password if they forget it.`,
    content: {
      desktop: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Hide/Show Production Area</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Production Area."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the production area you want to hide.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Choose to hide/show the production area.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Delete Production Area</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Production Area."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the production area you want to delete &gt; Click the icon .</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Delete Production Area" &gt; Click “Confirm” to delete the production area.</span></span></p>
      `,
      mobile: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Hide/Show Production Area</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Production Area."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the production area you want to hide, click the icon .</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Choose to hide/show the production area.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Delete Production Area</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Production Area."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the production area you want to delete &gt; Click the icon .</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Delete Production Area."</span></span></p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Tạo quy trình sản xuất'),
    title: 'Create Production Process',
    description: `Guide users on how to schedule a demo appointment to explore advanced solutions that support their business operations and supply chain management.`,
    content: {
      desktop: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Click "Add New" in the top right corner to create a new process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Enter the name, estimated completion time of the process &gt; Click "Next" to create the steps in the process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Enter the name, description, and estimated completion time of each step &gt; Click "Next" and create subsequent steps until the final step of the process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">5. Click "Save" to create the process.</span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Chỉnh sửa quy trình sản xuất'),
    title: 'Edit Production Process',
    description: `Guide users on how to adjust the layout of their e-commerce website to display product information, certifications, and order menus as desired.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Select the production process you want to edit &gt; Click the edit icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Delete, add, or modify information in the process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Save" to apply the changes.</span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Xóa/ ẩn quy trình sản xuất'),
    title: 'Delete/Hide Production Process',
    description: `Guide users on how to modify the layout of their e-commerce website to display product information, certifications, and order menus as desired.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Hide/Show Production Process</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Find the production process you want to hide.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Choose to hide/show the production process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Delete Production Process</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Find the production process you want to delete &gt; Click the delete icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Delete process" &gt; Click "Confirm" to delete the production process.</span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Thêm mới công đoạn'),
    title: 'Add New Step',
    description: `Guide users on how to contact and ask questions to the Customer Service department to receive advice on exploring product features and solution packages.`,
    content: {
      desktop: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the process where you want to add a new step, click the add icon. The new step will be created immediately after the step you are currently working on by clicking "Add new step."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Enter the details for the new step &gt; Click "Next."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Save" to add the new step.</span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Chỉnh sửa công đoạn'),
    title: 'Edit Step',
    description: `Guide users on how to access the sales website after successfully creating an account.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the process where you want to edit a step, click the edit icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Select the step you want to edit &gt; Edit the details of that step &gt; Click "Next."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Save" to save the changes.</span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Quy trình'),
    id: convertToSlug('Xóa công đoạn'),
    title: 'Delete Step',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Process."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the process where you want to delete a step, click the delete icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. For the step you want to delete, click "Delete."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Confirm" to delete the step.</span></span></p>
      `,
      mobile: ``,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Tạo đối tượng'),
    title: 'Create Entity',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Click the "Add New" icon in the top right corner to create a new entity.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Add information such as images, entity name, entity type, products grown on the entity, production area, and production process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Save" to create the new entity.</span></span></p>
      `,
      mobile: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Tap "Add New" in the top right corner to create a new entity.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Add information such as images, entity name, entity type, products grown on the entity, production area, and production process.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Tap "Create" to create the entity.</span></span></p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Chỉnh sửa đối tượng'),
    title: 'Edit Entity',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity you want to edit, click "Edit."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Edit the information about the entity &gt; Click "Save" to save the changes.</span></span></p>
      `,
      mobile: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity you want to edit the description for, tap the entity &gt; Tap "Edit Description."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Edit the description of the production entity &gt; Tap "Update" to save the changes.</span></span></p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Ẩn/ xóa đối tượng'),
    title: 'Hide/Delete Entity',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Delete Entity:</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Search for the entity you want to delete &gt; Click the delete icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Delete Entity" &gt; Click "Confirm" to delete the entity.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Hide/Show Entity:</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Search for the entity you want to hide/show &gt; Click the hide/show icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Hide/Show" for the entity.</span></span></p>
      `,
      mobile: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Delete Entity:</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity you want to delete &gt; Tap the delete icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Tap “Delete Entity.”</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">Hide/Show Entity:</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity you want to hide/show &gt; Tap the hide/show icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Tap "Hide/Show" for the entity.</span></span></p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Thêm mới mùa vụ'),
    title: 'Add New Season',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity you want to add a new season to, click the add icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Season List" &gt; Click "Add New."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Enter the season name, SKU code, product, production area, process, and start date.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">5. Click "Save" to add the new season.</span></span></p>
      `,
      mobile: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity you want to add a new season to &gt; Tap the add icon &gt; Select "Season."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. For the season you want to edit, tap the edit icon for that season &gt; Select "Edit Season."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Edit the season information &gt; Tap "Save Changes" to save the changes.</span></span></p>      
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Đối tượng'),
    id: convertToSlug('Chỉnh sửa mùa vụ'),
    title: 'Edit Season',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity where you need to edit the season, click the edit icon.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Click "Season List" &gt; For the season you need to edit, click "Edit."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Edit the season information.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">5. Click "Save" to save the changes.</span></span></p>     
      `,
      mobile: `

      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Nhật ký sản xuất'),
    id: convertToSlug('Tạo nhật ký trồng trọt'),
    title: 'Create Cultivation Log',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity where you need to create a cultivation log, click "Add Log."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Select the season, execution step, enter the log name, description, images, and time.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Confirm" to create the cultivation log.</span></span></p>
      `,
      mobile: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. For the entity where you need to create a cultivation log, click the plus icon &gt; click "Add Log."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Select the season, execution step, enter the log name, description, images, and time.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. Click "Add Log" to create the cultivation log.</span></span></p>
      `,
    },
  },
  {
    guideID: convertToSlug('Truy xuất nguồn gốc'),
    sectionID: convertToSlug('Nhật ký sản xuất'),
    id: convertToSlug('Chỉnh sửa nhật ký sản xuất'),
    title: 'Edit Cultivation Log',
    description: `Guide users on how to edit the layout of the sales website to display product information, certifications, and ordering menu according to their preferences.`,
    content: {
      desktop: `
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Search for the entity where you want to edit the log, click the icon for that entity.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. Switch to "Season List" &gt; For the season where you want to edit the log, click the icon to view the log.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. In each step, click the icon to edit or the icon to delete content from the log.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">5. Click "Confirm" to save changes.</span></span></p>
      `,
      mobile: `
      <p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">1. On the admin page, go to "Entities."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">2. Search for the entity where you want to edit the log, click the icon for that entity &gt; Select "Season."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">3. For the season where you want to edit the log, click the icon &gt; Select "View Log."</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">4. In each step, click the icon to edit or the icon to delete content from the log.</span></span></p>
<p style="background-color:#ffffff;line-height:2.057142857142857;margin-bottom:0pt;margin-top:0pt;" dir="ltr"><span style="background-color:transparent;color:#000000;font-family:Arial,sans-serif;font-size:10.5pt;"><span style="font-style:normal;font-variant:normal;font-weight:400;text-decoration:none;vertical-align:baseline;white-space:pre-wrap;">5. Click "Update" to save changes.</span></span></p>
      `,
    },
  },
];
