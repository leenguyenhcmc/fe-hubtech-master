import { convertToSlug } from '@src/utils';

const viFaqsData: any[] = [
  {
    id: convertToSlug('Website bán hàng'),
    title: 'Tổng quan',
    items: [
      {
        question: 'HUBTECH là ai?',
        answer: `
          HUBTECH là công ty công nghệ cung cấp giải pháp trong lĩnh vực Nông nghiệp. Chúng tôi cung cấp các sản phẩm công cụ, sản phẩm hỗ trợ các doanh nghiệp, Hợp Tác Xã và nông dân giảm thiểu thời gian, chi phí, hạn chế rủi ro trong quá trình trao đổi. Một số sản phẩm của HUBTECH:
            - Truy xuất nguồn gốc
            - Quản lý sản xuất
            - Quản lý bán hàng
            - Xây dựng cộng tác viên
            - Xây dựng thương hiệu
            Liên hệ với chúng tôi thông qua hotline, email hoặc điền form tư vấn để nhận hỗ trợ chọn gói sản phẩm phù hợp.
          `,
      },
      {
        question: 'Ai có thể sử dụng sản phẩm của công ty HUBTECH?',
        answer:
          'HUBTECH hướng đến cung cấp các sản phẩm, giải pháp quản lý cho các doanh nghiệp vừa và nhỏ, Hợp Tác Xã và nông dân trong lĩnh vực Nông nghiệp',
      },
      {
        question: 'Tôi có thể dùng thử sản phẩm của HUBTECH không?',
        answer:
          'Hệ thống của HUBTECH cung cấp gói Starter cho phép người dùng sử dụng miễn phí một số tính năng. Người dùng có thể trải nghiệm hệ thống của chúng tôi trước khi nâng cấp gói Pro hoặc Enterprise. Truy cập Bảng giá để biết thêm thông tin các gói sản phẩm và các tính năng hỗ trợ.',
      },
      {
        question: 'Sự khác biệt giữa gói Pro và Enterprise?',
        answer:
          'Gói Pro và Enterprise giống nhau về các bộ tính năng. Nhưng gói Enterprise không giới hạn về một số tài nguyên như số lượng mã hàng, số lượng chi nhánh, menu đặt hàng,v.v Truy cập Bảng giá để xem chi tiết các gói hoặc liên hệ với chúng tôi để được tư vấn lựa chọn gói phù hợp.',
      },
      {
        question: 'Hệ thống áp dụng cho mô hình kinh doanh nào?',
        answer:
          'Hệ thống của chúng tôi có khả năng điều chỉnh và xây dựng mô hình theo mô hình kinh doanh của doanh nghiệp. Nghĩa là hệ thống của chúng tôi có thể được tùy chỉnh để phù hợp với nhu cầu cụ thể của doanh nghiệp của bạn.',
      },
      {
        question: 'Thực thể là gì?',
        answer:
          'Thực thể là một đối tượng nông trại, cửa hàng hoặc chi nhánh được số hóa lên hệ thống, để người dùng có thể dễ dàng quản lý và các đối tượng có thể trao đổi trên hệ thống một cách nhanh chóng, tiện lợi.',
      },
    ],
  },
  {
    id: convertToSlug('Truy xuất nguồn gốc'),
    title: 'Truy xuất nguồn gốc',
    items: [
      {
        question: 'Làm thế nào để truy xuất nguồn gốc trên hệ thống?',
        answer:
          'Hệ thống hỗ trợ người dùng nạp nhật ký sản xuất cho sản phẩm, đối tượng theo mẫu nhanh chóng hoặc có thể tùy chỉnh theo mong muốn. Sau đó, tự động tạo tem truy xuất miễn phí, khách hàng chỉ cần quét mã QR trên tem để thấy các thông tin truy xuất nguồn gốc của sản phẩm.',
      },
      {
        question: 'Những ai có thể tạo tem truy xuất nguồn gốc trên hệ thống của HUBTECH?',
        answer: `
        Các đối tượng thuộc lĩnh vực nông nghiệp - từ nông dân, chủ nông trại đến doanh nghiệp nông sản và thực phẩm chế biến, đều có thể tạo tem truy xuất nguồn gốc sản phẩm miễn phí trên hệ thống của HUBTECH.
          `,
      },
      {
        question: 'Tính năng truy xuất nguồn gốc có mất phí không?',
        answer:
          'Hệ thống cung cấp tính năng truy xuất nguồn gốc hoàn toàn miễn phí. Bằng cách đơn giản chỉ cần sử dụng thiết bị di động và máy in tem, bạn có khả năng tạo ra các tem truy xuất nguồn gốc sản phẩm một cách dễ dàng và tiện lợi. Nếu bạn quan tâm đến truy xuất nguồn gốc, truy cập đường dẫn https://hoptacxaso.asia/ để tạo truy xuất nguồn gốc miễn phí.',
      },
    ],
  },
  {
    id: convertToSlug('Quản lý sản xuất'),
    title: 'Quản lý sản xuất',
    items: [
      {
        question: 'Giải pháp quản lý sản xuất giúp gì cho người dùng?',
        answer: `
        Giải pháp quản lý sản xuất giúp người dùng quản lý hoạt động sản xuất, chất lượng và sản lượng từ nhà cung cấp. Hỗ trợ nông trại thiết lập và theo dõi kế hoạch sản xuất. 
          `,
      },
      {
        question: 'Tôi có thể theo dõi và quản lý quy trình sản xuất của các nhà cung cấp không?',
        answer: `
        Nhờ công cụ Kế hoạch sản xuất, người dùng có thể theo dõi các quy trình, hoạt động và nhật ký của nông trại. Mọi thông tin từ nông trại sẽ được đổ về người dùng theo dõi quản lý tại trực thể trung tâm.
          `,
      },
      {
        question: 'Tôi có thể tạo truy xuất nguồn gốc trên hệ thống như thế nào?',
        answer:
          'Tại các nông trại, vùng trồng sẽ có người nhập thông tin vùng trồng, đối tượng, mùa vụ và nhật ký trồng trọt lên hệ thống. Người dùng ở trung tâm sẽ quản lý được các thông tin được nhập lên và xuất ra các mã QR code chứa thông tin truy xuất trong đó.',
      },
      {
        question: 'Khách hàng có thể thấy thông tin truy xuất nguồn gốc sản phẩm của tôi không?',
        answer:
          'Người dùng sẽ nạp thông tin truy xuất và xuất ra một con tem dưới dạng mã QR code. Khi khách hàng muốn tra cứu thông tin thì quét mã QR code, sẽ xuất hiện các thông tin truy xuất được người dùng nhập lên trước đó.',
      },
      {
        question: 'Tôi có thể nhận được thông tin dự báo sản lượng từ các nhà cung cấp không?',
        answer:
          'Nhà cung cấp sẽ báo hàng thông qua tính năng dự báo sản lượng đến khách hàng. Tạo một thực thể nhà cung cấp và liên kết với thực thể của người dùng, nhà cung cấp sẽ báo hàng qua menu dự báo để báo số lượng đến người dùng.',
      },
      {
        question:
          'Tôi có các cửa hàng và vùng trồng, tôi đưa thông tin sản phẩm lên các cửa hàng và vùng trồng này như thế nào?',
        answer:
          'Người dùng chỉ cần tạo sản phẩm một lần tại trang quản trị ở trung tâm, sau đó đồng bộ sản phẩm đến các cửa hàng và vùng trồng của mình. Toàn bộ thông tin về sản phẩm được thống nhất và đồng bộ lên các đối tượng khác nhanh chóng.',
      },
    ],
  },
  {
    id: convertToSlug('Vận hành kho tổng'),
    title: 'Vận hành kho tổng',
    items: [
      {
        question: 'Tôi có thể quản lý hàng hóa thu mua từ nhiều nhà cung cấp không?',
        answer: `
        Người dùng có thể quản lý hàng hóa thu mua từ nhiều nhà cung cấp bằng cách quản lý danh sách nhà cung cấp, xây dựng các tiêu chí đánh giá nhà cung cấp, đánh giá và lựa chọn nhà cung cấp phù hợp nhờ các công cụ của HUBTECH.
          `,
      },
      {
        question:
          'Tôi mua một sản phẩm từ nhiều nhà cung cấp, tôi có thể quy hai mã hàng đó về một mã hàng trên hệ thống không?',
        answer: `
        Người dùng sử dụng tính năng liên kết để liên kết với mã hàng mong muốn. Một mã hàng có thể liên kết với nhiều mã hàng từ nhiều nhà cung cấp, số lượng dự báo sẽ được cộng dồn từ tất cả nhà cung cấp báo có hàng.
          `,
      },
      {
        question: 'Có tính năng nào hỗ trợ tôi trong việc thu mua hàng của nhà cung cấp không?',
        answer:
          'Hệ thống có tính năng Đặt hàng tự động hỗ trợ người dùng đánh giá mức độ ưu tiên đặt hàng nhà cung cấp, sau đó thực hiện tự động từ nhà cung cấp theo mức độ ưu tiên đã được thiết lập.',
      },
      {
        question: 'Hệ thống có hỗ trợ báo sản lượng đến khách hàng không?',
        answer:
          'Người dùng có thể dự báo sản lượng hàng cho tất cả các khách hàng trên hệ thống. Hệ thống còn cho phép người dùng  tạo các chính sách báo hàng để thiết lập báo hàng cho khách hàng theo mức độ ưu tiên, báo hàng thủ công, báo hàng tự động đến tất cả khách hàng.',
      },
      {
        question: 'Tôi muốn quản lý các đơn hàng chi nhánh của tôi bán cho khách hàng.',
        answer:
          'Người dùng có thể quản lý và vận hành mọi đơn hàng bán của chi nhánh, các đơn cộng tác của cộng tác viên tại thực thể trung tâm. Tất cả đơn hàng bán từ thực thể khác người dùng đều có thể xem và quản lý tại trung tâm.',
      },
    ],
  },
  {
    id: convertToSlug('Quản lý bán hàng'),
    title: 'Quản lý bán hàng',
    items: [
      {
        question: 'Hệ thống có hỗ trợ xây dựng hệ thống cộng tác viên không?',
        answer: `
        Hệ thống hỗ trợ xây dựng  và quản lý mô hình cộng tác viên. Đồng thời tính toán các doanh thu, chiết khấu đơn hàng và công nợ các đơn cộng tác.
          `,
      },
      {
        question: 'Tôi có thể tạo nhiều mức giá trên hệ thống không?',
        answer: `
        Hệ thống cho phép người dùng tạo nhiều chính sách giá với các mức giá khác nhau. Việc tạo chính sách cũng dễ dàng khi người dùng chỉ cần điền thông tin sản phẩm và giá theo form mẫu và import lên hệ thống.
          `,
      },
      {
        question: 'Sau một thời gian, giá cả thay đổi, tôi có thể chỉnh sửa giá nhanh chóng không?',
        answer:
          'Để sửa giá trên hệ thống, người dùng có thể chỉnh sửa thông qua file excel và import hoặc làm mới chính sách trên hệ thống một cách nhanh chóng và tiện lợi.',
      },
      {
        question: 'Tôi có rất nhiều đơn đặt hàng, tôi có thể chia hàng cho các khách hàng nhanh chóng không?',
        answer:
          'Hệ thống hỗ trợ người dùng chia hàng nhanh cho tất cả đơn hàng của khách hàng. Bảng chia hàng nâng cao cho phép tùy chỉnh các thông số hiển thị và thao tác chia hàng dễ dàng, nhanh chóng.',
      },
      {
        question: 'Tôi muốn quản lý nhân sự của tôi trong việc vận hành đơn hàng đến khách hàng.',
        answer:
          'Người dùng sử dụng tính năng phân công nhân viên quản lý đơn hàng để phân công cho các nhân sự của mình. Các thao tác xử lý đơn sẽ được theo dõi và ghi lại ở chi tiết đơn hàng. Người dùng có thể quản lý sát sao các hoạt động của nhân sự trên đơn hàng.',
      },
    ],
  },
  {
    id: convertToSlug('Xây dựng thương hiệu'),
    title: 'Xây dựng thương hiệu',
    items: [
      {
        question: 'Tôi muốn đăng ký tên miền thương hiệu.',
        answer: `
        Khi đăng ký sử dụng hệ thống của HUBTECH, người dùng sẽ được cung cấp sẵn một trang quản trị và một website bán hàng. HUBTECH hỗ trợ người dùng đăng ký tên miền thương hiệu cho website của mình. Liên hệ với chúng tôi để được tư vấn chi tiết.
          `,
      },
      {
        question: 'Tôi muốn kết nối Zalo OA.',
        answer: `
        Kết nối Zalo OA giành cho các doanh nghiệp muốn xây dựng thương hiệu và đưa thông tin đến khách hàng của minh. Liên hệ với HUBTECH để được hỗ trợ tư vấn và cài đặt Zalo OA.
          `,
      },
      {
        question: 'Tôi muốn xây dựng một website bán hàng mang thương hiệu riêng.',
        answer:
          'Sở hữu một website bán hàng mang thương hiệu riêng giúp bạn tiếp cận khách hàng dễ dàng hơn. Để xây dựng một website bán hàng mang thương hiệu riêng, bạn cần phải có một tên miền, sau đó, chúng tôi sẽ hỗ trợ đăng ký tên miền cho website của bạn.',
      },
    ],
  },
  {
    id: convertToSlug('Xây dựng Hợp Tác Xã Số'),
    title: 'Xây dựng Hợp Tác Xã Số',
    items: [
      {
        question: 'Tính năng xây dựng Hợp Tác Xã Số là gì?',
        answer: `
        Xây dựng Hợp Tác Xã Số là số hóa các nông dân, nông trại địa phương và liên kết để hình thành một trang bán hàng của Hợp Tác Xã. Hợp Tác Xã này giúp quảng bá và bán những sản phẩm đặc trưng của địa phương, mở rộng thị trường và tiếp cận nhiều khách hàng hơn. 
          `,
      },
      {
        question: 'Ai có thể tham gia sử dụng Hợp Tác Xã Số?',
        answer: `
        Các nông dân, nông trại, Hợp Tác Xã nhỏ lẻ tại địa phương đều có thể đăng ký và tham gia Hợp Tác Xã Số miễn phí để mở rộng thị trường và tiếp cận nhiều người tiêu dùng.
          `,
      },
      {
        question: 'Tôi có thể làm gì trên Hợp Tác Xã Số?',
        answer:
          'Hợp Tác Xã Số cung cấp công cụ quản trị toàn diện, kết nối nguồn lực tài chính, hỗ trợ đầu ra nông sản cho nông dân, Hợp Tác Xã. Cho phép người dùng tạo tem truy xuất nguồn gốc đơn giản ngay tại nhà, trang bán hàng và quản trị với giao diện thân thiện, dễ sử dụng, đặc biệt là với người nông dân.',
      },
    ],
  },
  {
    id: convertToSlug('Xây dựng cộng tác viên'),
    title: 'Xây dựng cộng tác viên',
    items: [
      {
        question: 'Có công cụ tính chiết khấu cho từng cộng tác viên không?',
        answer: `
        HUBTECH cung cấp công cụ cho phép người quản lý hoặc người sử dụng tạo ra và quản lý các chính sách chiết khấu, tự động hóa quy trình tính toán chiết khấu, giảm nguy cơ lỗi và tăng tính chính xác trong quản lý đối tác cộng tác viên.
          `,
      },
      {
        question: 'Có thống kê doanh thu và báo cáo chi tiết dòng tiền từ cộng tác viên không?',
        answer: `
        Hệ thống tính toán doanh thu và dòng tiền từ cộng tác viên giúp nhìn rõ tình hình và hiệu quả kinh doanh. Đồng thời phân loại các đơn cộng tác và tinh toán chiết khấu cho từng cộng tác viên.
          `,
      },
      {
        question: 'Cộng tác viên hoạt động như thế nào trên hệ thống?',
        answer:
          'Hệ thống hỗ trợ người dùng xây dựng hệ thống cộng tác viên thông qua các menu đặt hàng. Mỗi khách hàng sẽ có một menu đặt hàng với các chính sách, mức chiết khấu và ưu đãi khác nhau do người dùng thiết lập. Khách hàng của cộng tác viên có thể đặt hàng trực tiếp thông qua menu của cộng tác viên, đơn hàng sẽ trực tiếp gửi về nhà cung cấp mà không cần trao đổi thông tin qua cộng tác viên.',
      },
      {
        question: 'Có tạo được chính sách riêng cho các cộng tác viên không?',
        answer:
          'Hệ thống cho phép người dùng tạo nhiều chính sách báo hàng và chính sách giá khác nhau để áp dụng cho các cộng tác viên. Người dùng có thể áp dụng cho các cộng tác viên chính sách khác nhau.',
      },
    ],
  },
];

const enFaqsData: any[] = [
  {
    id: convertToSlug('Website bán hàng'),
    title: 'OVerview',
    items: [
      {
        question: 'Who is HUBTECH?',
        answer: `
        HUBTECH is a technology company providing solutions in the Agriculture sector. We offer tools and products to support businesses, cooperatives, and farmers in reducing time, costs, and risks during transactions. Some of HUBTECH's products include: - Origin traceability - Production management - Sales management - Building affiliates - Brand building. Contact us via hotline, email, or fill out the consultation form to receive support in choosing the right product package.
          `,
      },
      {
        question: `Who can use HUBTECH's products?`,
        answer:
          'HUBTECH aims to provide products and management solutions for small and medium-sized enterprises, cooperatives, and farmers in the Agriculture sector.',
      },
      {
        question: `Can I try HUBTECH's products?`,
        answer: `HUBTECH's system offers a Starter package that allows users to use some features for free. Users can experience our system before upgrading to the Pro or Enterprise package. Visit the Pricing page for more information on product packages and supported features.`,
      },
      {
        question: 'What is the difference between the Pro and Enterprise packages?',
        answer:
          'The Pro and Enterprise packages are similar in terms of features. However, the Enterprise package is not limited in terms of some resources such as the number of items, number of branches, order menus, etc. Visit the Pricing page for details of the packages or contact us for advice on choosing the right package.',
      },
      {
        question: 'What business models does the system apply to?',
        answer:
          'Our system has the ability to adjust and build models according to the business model of the enterprise. This means that our system can be customized to fit the specific needs of your business.',
      },
      {
        question: 'What is an entity?',
        answer:
          'An entity is a digitized farm, store, or branch on the system, allowing users to easily manage and quickly and conveniently exchange objects on the system.',
      },
    ],
  },
  {
    id: convertToSlug('Truy xuất nguồn gốc'),
    title: 'Origin Traceability',
    items: [
      {
        question: 'How to trace the origin on the system?',
        answer:
          'The system supports users in uploading production logs for products and objects quickly using a template or customizing it as desired. After that, it automatically creates free traceability labels. Customers only need to scan the QR code on the label to see the origin traceability information of the product.',
      },
      {
        question: `Who can create origin traceability labels on HUBTECH's system?`,
        answer: `
        Individuals in the agriculture sector - from farmers, farm owners to agricultural and food processing businesses - can all create free product traceability labels on HUBTECH's system.

          `,
      },
      {
        question: 'Is the origin traceability feature free?',
        answer:
          'The system provides the origin traceability feature completely free of charge. By simply using a mobile device and label printer, you can easily create product traceability labels. If you are interested in origin traceability, visit https://hoptacxaso.asia/ to create free traceability.',
      },
    ],
  },
  {
    id: convertToSlug('Quản lý sản xuất'),
    title: 'Production Management',
    items: [
      {
        question: 'How does the production management solution help users?',
        answer: `
      The production management solution helps users manage production activities, quality, and output from suppliers. It supports farms in setting up and tracking production plans.
          `,
      },
      {
        question: 'Can I track and manage the production process of suppliers?',
        answer: `
        Thanks to the Production Planning tool, users can track processes, activities, and logs of farms. All information from farms will be sent to users for monitoring and management at the central entity.
          `,
      },
      {
        question: 'How can I create origin traceability on the system?',
        answer:
          'At farms, the growing areas will have people entering information about growing areas, subjects, seasons, and cultivation logs into the system. Users at the center will manage the entered information and generate QR codes containing traceability information.',
      },
      {
        question: 'Can customers see the origin traceability information of my products?',
        answer:
          'Users will upload traceability information and generate a label in the form of a QR code. When customers want to look up information, they scan the QR code, and the traceability information previously entered by the user will appear.',
      },
      {
        question: 'Can I receive production forecast information from suppliers?',
        answer: `Suppliers will report goods through the production forecast feature to customers. By creating a supplier entity and linking it to the user's entity, the supplier will report the quantity to the user through the forecast menu.`,
      },
      {
        question:
          'I have stores and growing areas, how do I put product information on these stores and growing areas?',
        answer:
          'Users only need to create a product once in the admin page at the center, then synchronize the product to their stores and growing areas. All product information is unified and synchronized to other objects quickly.',
      },
    ],
  },
  {
    id: convertToSlug('Vận hành kho tổng'),
    title: 'Warehouse Management',
    items: [
      {
        question: 'Can I manage goods purchased from multiple suppliers?',
        answer: `
        Users can manage goods purchased from multiple suppliers by managing the supplier list, building supplier evaluation criteria, and evaluating and selecting suitable suppliers thanks to HUBTECH's tools.
          `,
      },
      {
        question:
          'I buy a product from multiple suppliers, can I combine those two product codes into one code on the system?',
        answer: `
        Users use the linking feature to link to the desired product code. A product code can be linked to multiple product codes from multiple suppliers, and the forecast quantity will be summed up from all suppliers who report having goods.
          `,
      },
      {
        question: 'Are there any features to support me in purchasing goods from suppliers?',
        answer:
          'The system has an Automatic Ordering feature that helps users evaluate the priority of placing orders with suppliers, and then automatically places orders from suppliers according to the established priority level.',
      },
      {
        question: 'Does the system support reporting production to customers?',
        answer:
          'Users can forecast product quantities for all customers on the system. The system also allows users to create reporting policies to set up reporting for customers according to priority level, manual reporting, and automatic reporting to all customers.',
      },
      {
        question: 'I want to manage the orders of my branches that are sold to customers.',
        answer:
          'Users can manage and operate all sales orders of branches, and the collaborative orders of affiliates at the central entity. All sales orders from other entities can be viewed and managed at the center.',
      },
    ],
  },
  {
    id: convertToSlug('Quản lý bán hàng'),
    title: 'Sales Management',
    items: [
      {
        question: 'Does the system support building an affiliate system?',
        answer: `
        The system supports building and managing an affiliate model. It also calculates revenue, order discounts, and debts for collaborative orders.
          `,
      },
      {
        question: 'Can I create multiple price levels on the system?',
        answer: `
        The system allows users to create multiple pricing policies with different price levels. Creating policies is also easy as users only need to fill in product information and prices according to the template and import them into the system.
          `,
      },
      {
        question: 'After a while, prices change, can I edit prices quickly?',
        answer:
          'To edit prices on the system, users can edit through an Excel file and import or update the policy on the system quickly and conveniently.',
      },
      {
        question: 'I have a lot of orders, can I quickly divide the goods for customers?',
        answer:
          'The system supports users in quickly dividing goods for all customer orders. The advanced order division table allows customization of display parameters and easy and quick division operations.',
      },
      {
        question: 'I want to manage my staff in operating orders to customers.',
        answer:
          'Users use the feature of assigning employees to manage orders to assign to their staff. Order processing operations will be tracked and recorded in order details. Users can closely monitor the activities of staff on orders.',
      },
    ],
  },
  {
    id: convertToSlug('Xây dựng thương hiệu'),
    title: 'Brand Building',
    items: [
      {
        question: 'I want to register a domain name for my brand.',
        answer: `
      When you sign up for HUBTECH's system, you will be provided with an admin page and a sales website. HUBTECH supports users in registering a domain name for their website. Contact us for detailed advice.
          `,
      },
      {
        question: 'I want to connect Zalo OA.',
        answer: `
        Connecting Zalo OA is for businesses that want to build a brand and bring information to their customers. Contact HUBTECH for support and advice on installing Zalo OA.
          `,
      },
      {
        question: 'I want to build a branded e-commerce website.',
        answer:
          'Having a branded e-commerce website helps you reach customers more easily. To build a branded e-commerce website, you need a domain name, and then we will help you register a domain name for your website.',
      },
    ],
  },
  {
    id: convertToSlug('Xây dựng Hợp Tác Xã Số'),
    title: 'Building a Digital Cooperative',
    items: [
      {
        question: 'What is the Digital Cooperative building feature?',
        answer: `
        Building a Digital Cooperative is the process of digitizing local farmers, farms, and connecting them to form a cooperative sales page. This Cooperative helps promote and sell local specialty products, expand the market and reach more customers.
          `,
      },
      {
        question: 'Who can participate in using the Digital Cooperative?',
        answer: `
        Local farmers, farms, and small cooperatives can register and join the Digital Cooperative for free to expand their market and reach more consumers.
          `,
      },
      {
        question: 'What can I do on the Digital Cooperative?',
        answer:
          'The Digital Cooperative provides a comprehensive management tool, connects financial resources, and supports agricultural product output for farmers and cooperatives. It allows users to create simple origin traceability labels at home, a sales page, and management with a friendly, easy-to-use interface, especially for farmers.',
      },
    ],
  },
  {
    id: convertToSlug('Xây dựng cộng tác viên'),
    title: 'Building an Affiliate Program',
    items: [
      {
        question: 'Is there a tool to calculate commissions for each affiliate?',
        answer: `
      HUBTECH provides a tool that allows managers or users to create and manage commission policies, automate the commission calculation process, reduce the risk of errors, and increase accuracy in managing affiliate partners.
          `,
      },
      {
        question: 'Are there statistics on revenue and detailed cash flow reports from affiliates?',
        answer: `
        The system calculates revenue and cash flow from affiliates, providing a clear view of business performance and efficiency. It also categorizes collaborative orders and calculates commissions for each affiliate.
          `,
      },
      {
        question: 'How do affiliates operate on the system?',
        answer: `The system supports users in building an affiliate system through order menus. Each customer will have an order menu with different policies, commission levels, and promotions set by the user. The affiliate's customers can order directly through the affiliate's menu, and the order will be sent directly to the supplier without the need for information exchange through the affiliate.`,
      },
      {
        question: 'Can I create separate policies for affiliates?',
        answer:
          'The system allows users to create multiple reporting policies and pricing policies to apply to affiliates. Users can apply different policies to different affiliates.',
      },
    ],
  },
];

const viFaqPage = {
  title: 'Câu hỏi thường gặp',
  description: 'Bộ câu hỏi, giới thiệu giúp nông dân giải đáp các thắc mắc',
};

const enFaqPage = {
  title: 'Frequently Asked Questions',
  description: 'Questions and introductions to help farmers answer their questions',
};

export const faqsData: any = {
  vi: viFaqsData,
  en: enFaqsData,
};

export const faqPage: any = {
  vi: viFaqPage,
  en: enFaqPage,
};
