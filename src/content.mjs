// TOÀN BỘ NỘI DUNG WEBSITE. Sửa ở đây rồi chạy: node src/build.mjs

// Đổi thành true khi mục đó đã được xác nhận. Bản --release chỉ dựng được khi tất cả là true.
export const confirmed = {
  soLieu: false,      // 10+ / 70+ / 40+ / 20+
  lienHe: false,      // địa chỉ, điện thoại, email, đầu mối
  doiNgu: false,      // tiểu sử, chức danh chuyên gia
  duAn: false,        // dự án được khách hàng cho phép công bố
  phapLy: false,      // rà soát pháp luật chứng khoán
};

export const company = {
  name: 'Công ty Cổ phần Tư vấn và Đầu tư IR Việt Nam',
  phone: '091.21.54.176',
  address: 'Tầng 3, Tòa nhà Savina, Số 1 Đinh Lễ, Hoàn Kiếm, Hà Nội',
  web: 'www.irvietnam.vn',
  email: '',          // điền email tiếp nhận khách hàng khi đã xác nhận
  formEndpoint: '',   // URL nhận biểu mẫu (POST), để trống thì biểu mẫu báo chưa gửi được
};

export const stats = [
  ['10+', 'năm hoạt động'],
  ['70+', 'dự án tư vấn'],
  ['40+', 'khách hàng'],
  ['20+', 'năm kinh nghiệm của đội ngũ sáng lập'],
];

export const values = [
  ['Chia sẻ cùng thành công', 'Đặt mục tiêu của khách hàng làm thước đo cho công việc tư vấn.'],
  ['Chuyên nghiệp tạo uy tín', 'Làm việc có kế hoạch, có đầu mối và có trách nhiệm với từng hồ sơ.'],
  ['Tri thức là nền tảng', 'Khuyến nghị dựa trên phân tích, dữ liệu và quy định hiện hành.'],
  ['Sáng tạo để khác biệt', 'Tìm cấu trúc phù hợp với từng doanh nghiệp thay vì áp dụng một khuôn mẫu.'],
  ['Kết nối tạo giá trị', 'Đưa doanh nghiệp, nhà đầu tư và đơn vị chuyên môn đến cùng một bàn làm việc.'],
];

export const reasons = [
  ['Chuyên môn thực chiến', 'Đội ngũ có kinh nghiệm thực tiễn trong tài chính doanh nghiệp và thị trường vốn.'],
  ['Tập trung từng dự án', 'Mô hình Boutique Investment Banking cho phép dành nguồn lực và sự chú ý của chuyên gia cho từng khách hàng.'],
  ['Mạng lưới nhà đầu tư', 'Khả năng kết nối với nhà đầu tư và đối tác phù hợp với mục tiêu của doanh nghiệp.'],
  ['Đồng hành xuyên suốt', 'Một đối tác theo cùng doanh nghiệp từ tái cấu trúc, huy động vốn, IPO đến quan hệ nhà đầu tư.'],
];

export const journey = [
  ['Tái cấu trúc', 'Làm rõ sở hữu, tài chính, pháp lý và quản trị.'],
  ['Huy động vốn', 'Chọn nguồn vốn, chuẩn bị tài liệu và gặp nhà đầu tư.'],
  ['IPO', 'Chào bán cổ phiếu lần đầu ra công chúng.'],
  ['Niêm yết', 'Đưa cổ phiếu lên giao dịch tập trung.'],
  ['Quan hệ nhà đầu tư', 'Duy trì đối thoại minh bạch với cổ đông và thị trường.'],
];

export const services = [
  {
    slug: 'tai-cau-truc', icon: 'restructure', name: 'Tái cấu trúc doanh nghiệp', en: 'Corporate Restructuring Advisory',
    msg: 'Xây dựng nền tảng tài chính và quản trị vững chắc cho tăng trưởng dài hạn.',
    problems: [
      'Cấu trúc sở hữu chồng chéo giữa cá nhân, công ty và các đơn vị liên quan.',
      'Nguồn vốn mất cân đối, chi phí vốn cao hoặc tài sản sử dụng chưa hiệu quả.',
      'Sổ sách kế toán, thuế và hồ sơ pháp lý chưa sẵn sàng cho nhà đầu tư thẩm định.',
      'Mô hình tổ chức và quản trị không còn theo kịp quy mô kinh doanh.',
    ],
    solution: 'IRV nhìn doanh nghiệp như một tổng thể: tài chính, sở hữu, pháp lý và quản trị được rà soát cùng lúc, sau đó sắp xếp thành một lộ trình có thứ tự ưu tiên. Mục tiêu là một cấu trúc rõ ràng, vận hành được và đủ điều kiện cho bước huy động vốn hoặc niêm yết tiếp theo.',
    scope: [
      'Tái cấu trúc tài chính, tài sản, nguồn vốn và sở hữu.',
      'Tái cấu trúc mô hình doanh nghiệp và tổ chức.',
      'Rà soát pháp lý, kế toán, thuế và quản trị.',
      'Chuẩn bị doanh nghiệp đáp ứng các yêu cầu huy động vốn và niêm yết.',
      'Xây dựng lộ trình triển khai và phối hợp với các đơn vị chuyên môn liên quan.',
    ],
    process: [
      ['Phân tích và chẩn đoán', 'Đánh giá tình hình tài chính, pháp lý và cấu trúc quản trị hiện tại.'],
      ['Lập kế hoạch', 'Xây dựng và so sánh các phương án phù hợp chiến lược dài hạn.'],
      ['Triển khai và hỗ trợ', 'Đồng hành thực thi, hoàn thiện sổ sách và bộ máy quản trị.'],
      ['Đánh giá và điều chỉnh', 'Theo dõi kết quả và điều chỉnh kế hoạch khi cần.'],
    ],
    deliver: ['Báo cáo chẩn đoán hiện trạng', 'Phương án tái cấu trúc và sơ đồ cấu trúc mục tiêu', 'Lộ trình triển khai theo giai đoạn', 'Danh mục hồ sơ cần hoàn thiện trước khi huy động vốn'],
    faq: [
      ['Khi nào doanh nghiệp nên tái cấu trúc?', 'Thời điểm thường gặp là trước khi gọi vốn, trước khi chuẩn bị IPO, khi có thay đổi lớn về sở hữu hoặc khi quy mô đã vượt mô hình quản trị hiện tại. Bắt đầu sớm giúp có thêm thời gian xử lý các vấn đề pháp lý và kế toán.'],
      ['Tái cấu trúc có làm gián đoạn hoạt động kinh doanh không?', 'Mức độ ảnh hưởng phụ thuộc phạm vi thay đổi. Lộ trình được chia theo giai đoạn để ban lãnh đạo chủ động sắp xếp nguồn lực và hạn chế tác động đến vận hành.'],
      ['IRV có thay thế công ty luật và kiểm toán không?', 'Không. IRV xây dựng phương án tổng thể, điều phối tiến độ và làm việc cùng đơn vị pháp lý, kiểm toán, thuế do doanh nghiệp lựa chọn.'],
    ],
  },
  {
    slug: 'ipo-niem-yet', icon: 'ipo', name: 'IPO & Niêm yết', en: 'IPO & Listing Advisory',
    msg: 'Đồng hành cùng doanh nghiệp trên hành trình trở thành công ty đại chúng và tiếp cận thị trường chứng khoán.',
    problems: [
      'Chưa rõ doanh nghiệp đang cách các điều kiện chào bán, niêm yết bao xa.',
      'Có nhiều lộ trình, mỗi lộ trình khác nhau về thời gian, chi phí và rủi ro.',
      'Hồ sơ liên quan nhiều bên: kiểm toán, pháp lý, công ty chứng khoán, cơ quan quản lý.',
      'Ban lãnh đạo chưa quen với nghĩa vụ của công ty đại chúng sau khi lên sàn.',
    ],
    solution: 'IRV bắt đầu bằng đánh giá mức độ sẵn sàng, từ đó đề xuất lộ trình phù hợp với quy mô, cơ cấu cổ đông và mục tiêu vốn. Trong quá trình thực hiện, IRV giữ vai trò điều phối để các bên làm việc trên cùng một kế hoạch, đồng thời chuẩn bị cho doanh nghiệp vận hành như một công ty đại chúng.',
    scope: [
      'Đánh giá mức độ sẵn sàng IPO.',
      'Xây dựng lộ trình IPO, đăng ký công ty đại chúng và niêm yết.',
      'Tư vấn hoàn thiện điều kiện, hồ sơ và thủ tục.',
      'Tư vấn định giá, cấu trúc chào bán và roadshow.',
      'Phối hợp với các tổ chức được cấp phép trong quá trình triển khai.',
    ],
    process: [
      ['Đánh giá sẵn sàng', 'Đối chiếu hiện trạng với điều kiện áp dụng và xác định khoảng cách.'],
      ['Chọn lộ trình', 'So sánh các phương án về thời gian, yêu cầu và rủi ro.'],
      ['Hoàn thiện hồ sơ', 'Chuẩn bị tài liệu, định giá và phối hợp với tổ chức được cấp phép.'],
      ['Chào bán và lên sàn', 'Hỗ trợ roadshow, thủ tục giao dịch và chuẩn bị công bố thông tin.'],
    ],
    deliver: ['Báo cáo đánh giá mức độ sẵn sàng IPO', 'Lộ trình và kế hoạch công việc theo mốc', 'Tài liệu giới thiệu dành cho nhà đầu tư', 'Kế hoạch tuân thủ sau niêm yết'],
    faq: [
      ['Doanh nghiệp cần bao lâu để chuẩn bị IPO?', 'Thời gian phụ thuộc loại hình doanh nghiệp, chất lượng báo cáo tài chính, cơ cấu cổ đông và lộ trình lựa chọn. Bước đánh giá sẵn sàng giúp ước tính thời gian cho từng trường hợp.'],
      ['IPO và niêm yết có phải là một?', 'Không. IPO là việc chào bán cổ phiếu lần đầu ra công chúng. Niêm yết là việc đưa cổ phiếu vào giao dịch trên sở giao dịch chứng khoán khi đáp ứng điều kiện.'],
      ['IRV có bảo đảm hồ sơ được chấp thuận không?', 'Không đơn vị tư vấn nào có thể bảo đảm điều này. Quyết định thuộc cơ quan có thẩm quyền. IRV hỗ trợ doanh nghiệp chuẩn bị kỹ và nhận diện sớm các vấn đề cần xử lý.'],
    ],
  },
  {
    slug: 'huy-dong-von', icon: 'capital', name: 'Huy động vốn', en: 'Capital Raising Advisory',
    msg: 'Kết nối doanh nghiệp với nguồn vốn phù hợp, tối ưu cấu trúc và chi phí vốn.',
    problems: [
      'Phụ thuộc vào vay ngân hàng trong khi nhu cầu đầu tư là dài hạn.',
      'Chưa xác định nên dùng vốn cổ phần, vốn vay hay công cụ kết hợp.',
      'Tài liệu gọi vốn chưa trả lời được câu hỏi của nhà đầu tư chuyên nghiệp.',
      'Lo ngại về định giá, pha loãng và quyền kiểm soát khi đàm phán.',
    ],
    solution: 'IRV cùng doanh nghiệp xác định nhu cầu vốn thực, khả năng hấp thụ và mức pha loãng chấp nhận được, rồi thiết kế phương án huy động. Tài liệu và mô hình tài chính được chuẩn bị theo cách nhà đầu tư đánh giá cơ hội, trước khi bước vào kết nối và đàm phán.',
    scope: [
      'Xây dựng chiến lược và phương án huy động vốn.',
      'Tư vấn phát hành cổ phiếu, trái phiếu và các công cụ phù hợp.',
      'Tìm kiếm đối tác chiến lược và nhà đầu tư.',
      'Chuẩn bị Investment Teaser, Pitch Deck và Information Memorandum.',
      'Hỗ trợ cấu trúc giao dịch và đàm phán điều khoản đầu tư.',
    ],
    process: [
      ['Xác định nhu cầu', 'Làm rõ mục đích sử dụng, quy mô và thời điểm cần vốn.'],
      ['Thiết kế phương án', 'Lựa chọn công cụ, cấu trúc và nhóm nhà đầu tư mục tiêu.'],
      ['Chuẩn bị và kết nối', 'Hoàn thiện tài liệu, tiếp cận nhà đầu tư và hỗ trợ thẩm định.'],
      ['Đàm phán và hoàn tất', 'Hỗ trợ thương lượng điều khoản và thực hiện thủ tục liên quan.'],
    ],
    deliver: ['Phương án huy động vốn', 'Investment Teaser và Pitch Deck', 'Information Memorandum', 'Mô hình tài chính phục vụ trao đổi với nhà đầu tư'],
    faq: [
      ['Doanh nghiệp chưa niêm yết có huy động vốn được không?', 'Có thể, thông qua nhà đầu tư chiến lược, quỹ đầu tư hoặc các hình thức phát hành phù hợp với loại hình doanh nghiệp và quy định áp dụng.'],
      ['Nên chọn vốn cổ phần hay vốn vay?', 'Lựa chọn tùy vào dòng tiền, mục đích sử dụng vốn, tỷ lệ nợ hiện tại và mức độ sẵn sàng chia sẻ quyền sở hữu. Phương án huy động vốn sẽ so sánh các lựa chọn này.'],
      ['Thông tin doanh nghiệp được bảo mật thế nào?', 'Giai đoạn đầu thường dùng tài liệu giới thiệu không nêu tên. Thông tin chi tiết chỉ nên cung cấp sau khi các bên ký thỏa thuận bảo mật và doanh nghiệp đồng ý.'],
    ],
  },
  {
    slug: 'mua-ban-sap-nhap', icon: 'ma', name: 'Mua bán & sáp nhập (M&A)', en: 'Mergers & Acquisitions Advisory',
    msg: 'Kết nối cơ hội đầu tư, kiến tạo giao dịch hiệu quả.',
    problems: [
      'Bên bán chưa có cơ sở định giá và hồ sơ đủ tin cậy để đàm phán.',
      'Bên mua khó tìm được mục tiêu phù hợp hoặc đánh giá hết rủi ro.',
      'Kỳ vọng về giá, quyền kiểm soát và nghĩa vụ sau giao dịch chưa gặp nhau.',
      'Giao dịch kéo dài vì thiếu đầu mối điều phối thẩm định và pháp lý.',
    ],
    solution: 'IRV tư vấn cho bên mua hoặc bên bán trong từng giao dịch, từ xác định mục tiêu, định giá, tìm kiếm đối tác đến điều phối thẩm định và đàm phán. Cấu trúc giao dịch được xây dựng quanh mục tiêu thương mại của khách hàng và các rủi ro đã nhận diện.',
    scope: [
      'Tư vấn M&A cho bên mua và bên bán.',
      'Định giá doanh nghiệp và cấu trúc giao dịch.',
      'Tìm kiếm, sàng lọc đối tác chiến lược.',
      'Điều phối thẩm định và hỗ trợ đàm phán.',
      'Tư vấn thoái vốn, chuyển nhượng vốn, liên doanh và giao dịch xuyên biên giới.',
    ],
    process: [
      ['Chiến lược và định giá', 'Xác định mục tiêu, tiêu chí đối tác và khoảng giá trị tham chiếu.'],
      ['Tìm kiếm và sàng lọc', 'Lập danh sách, tiếp cận bảo mật và đánh giá mức độ phù hợp.'],
      ['Thẩm định và đàm phán', 'Điều phối thẩm định, xử lý phát hiện và thương lượng điều khoản.'],
      ['Ký kết và hoàn tất', 'Theo dõi điều kiện hoàn tất và hỗ trợ kế hoạch chuyển tiếp.'],
    ],
    deliver: ['Báo cáo định giá tham chiếu', 'Danh sách đối tác tiềm năng đã sàng lọc', 'Bộ tài liệu giao dịch và phòng dữ liệu', 'Đề xuất cấu trúc và điều khoản chính'],
    faq: [
      ['IRV tư vấn cho bên mua hay bên bán?', 'Cả hai, theo từng giao dịch. Vai trò và phạm vi đại diện được xác định rõ ngay từ đầu để tránh xung đột lợi ích.'],
      ['Bán cổ phần có đồng nghĩa mất quyền kiểm soát không?', 'Không nhất thiết. Điều này phụ thuộc tỷ lệ chuyển nhượng, điều lệ và các thỏa thuận giữa cổ đông. Đây là nội dung cần làm rõ trước khi tiếp cận đối tác.'],
      ['Doanh nghiệp cần chuẩn bị gì trước khi bán?', 'Nên bắt đầu với báo cáo tài chính, hồ sơ pháp lý, hợp đồng trọng yếu và một câu chuyện tăng trưởng có số liệu chứng minh.'],
    ],
  },
  {
    slug: 'quan-he-nha-dau-tu', icon: 'ir', name: 'Quan hệ nhà đầu tư (IR)', en: 'Investor Relations Advisory',
    msg: 'Nâng cao minh bạch, củng cố niềm tin và kết nối cộng đồng đầu tư.',
    problems: [
      'Kết quả kinh doanh tốt nhưng thị trường chưa hiểu hoặc chưa biết đến doanh nghiệp.',
      'Báo cáo thường niên và tài liệu nhà đầu tư chỉ dừng ở mức tuân thủ.',
      'Công bố thông tin bị động, thiếu quy trình và người phụ trách.',
      'Ít tiếp xúc với nhà đầu tư tổ chức và chuyên viên phân tích.',
    ],
    solution: 'IRV giúp doanh nghiệp xây dựng câu chuyện đầu tư nhất quán, tổ chức lịch hoạt động IR trong năm và chuẩn bị tài liệu mà nhà đầu tư thực sự sử dụng. Chương trình được thiết kế theo tình trạng của từng doanh nghiệp, dù đã niêm yết hay đang chuẩn bị.',
    scope: [
      'Xây dựng chiến lược IR và câu chuyện đầu tư (Equity Story).',
      'Soạn thảo báo cáo thường niên, Factsheet và IR Presentation.',
      'Hỗ trợ công bố thông tin và chuẩn bị tài liệu đại hội cổ đông.',
      'Tổ chức Investor Day, Roadshow, Analyst Meeting và Earnings Call.',
      'Kết nối doanh nghiệp với nhà đầu tư tổ chức, quỹ đầu tư và cộng đồng đầu tư.',
      'Tư vấn truyền thông tài chính và quản trị danh tiếng.',
    ],
    process: [
      ['Đánh giá hiện trạng', 'Xem xét tài liệu, kênh thông tin và cách thị trường nhìn nhận doanh nghiệp.'],
      ['Xây dựng chiến lược', 'Hoàn thiện Equity Story, nhóm nhà đầu tư mục tiêu và lịch IR năm.'],
      ['Thực hiện', 'Soạn tài liệu, tổ chức sự kiện và hỗ trợ công bố thông tin.'],
      ['Đo lường và cải thiện', 'Tổng hợp phản hồi của nhà đầu tư và điều chỉnh chương trình.'],
    ],
    deliver: ['Chiến lược IR và Equity Story', 'Báo cáo thường niên, Factsheet, IR Presentation', 'Lịch hoạt động IR và công bố thông tin', 'Báo cáo phản hồi từ nhà đầu tư'],
    faq: [
      ['Doanh nghiệp chưa niêm yết có cần IR không?', 'Có thể cần, nhất là khi đang chuẩn bị gọi vốn hoặc IPO. Trọng tâm khi đó là câu chuyện đầu tư, tài liệu giới thiệu và báo cáo cho nhà đầu tư hiện hữu.'],
      ['IR khác gì với PR?', 'PR hướng đến công chúng rộng. IR phục vụ cổ đông, nhà đầu tư và chuyên viên phân tích, gắn với số liệu tài chính và nghĩa vụ công bố thông tin.'],
      ['IR có làm giá cổ phiếu tăng không?', 'IR không nhằm tác động đến giá cổ phiếu và IRV không cam kết điều này. Mục tiêu là để thị trường có thông tin đầy đủ, chính xác và kịp thời khi đánh giá doanh nghiệp.'],
    ],
  },
];

export const projectGroups = [
  ['Tái cấu trúc & niêm yết', 'Sắp xếp sở hữu, tài chính và quản trị; chuẩn bị lộ trình đại chúng, IPO và niêm yết.'],
  ['Huy động vốn', 'Phương án vốn, tài liệu nhà đầu tư, kết nối và đàm phán điều khoản.'],
  ['M&A', 'Tư vấn bên mua, bên bán, thoái vốn và liên doanh.'],
  ['Quan hệ nhà đầu tư', 'Chiến lược IR, báo cáo thường niên, sự kiện và công bố thông tin.'],
];

// Thêm dự án ĐÃ ĐƯỢC CHẤP THUẬN CÔNG BỐ theo mẫu:
// { group:'M&A', title:'', context:'', goal:'', scope:'', approach:'', result:'' }
export const projects = [];

// Thêm chuyên gia đã xác nhận hồ sơ: { name:'', role:'', bio:'' }
export const team = [];

// Thêm tin: { date:'31/01/2027', type:'Hội thảo', title:'', text:'' }
export const news = [];

export const articles = [
  ['Tái cấu trúc', '7 vấn đề doanh nghiệp cần xử lý trước khi tiếp cận thị trường vốn', 'Danh mục tự kiểm tra về sở hữu, sổ sách, thuế, pháp lý và quản trị trước khi gặp nhà đầu tư.'],
  ['IPO', 'Doanh nghiệp cần chuẩn bị gì trước khi IPO?', 'Các nhóm việc về báo cáo tài chính, cơ cấu cổ đông, bộ máy quản trị và câu chuyện tăng trưởng.'],
  ['Niêm yết', 'UPCoM, HNX, HOSE: Doanh nghiệp nên lựa chọn lộ trình nào?', 'So sánh các lộ trình theo mức độ sẵn sàng, thời gian và nghĩa vụ sau khi lên sàn.'],
  ['Huy động vốn', 'Phát hành riêng lẻ hay tìm kiếm nhà đầu tư chiến lược?', 'Khác biệt về quy mô vốn, quyền tham gia quản trị và giá trị cộng thêm ngoài tiền.'],
  ['M&A', '5 bước chuẩn bị trước khi bán cổ phần chi phối doanh nghiệp', 'Từ mục tiêu của chủ sở hữu, định giá, hồ sơ đến lựa chọn đối tác và đàm phán.'],
  ['Định giá', 'Những phương pháp định giá doanh nghiệp phổ biến trong M&A', 'Khi nào dùng dòng tiền chiết khấu, so sánh thị trường hay giá trị tài sản, và cách đọc kết quả.'],
  ['Quan hệ nhà đầu tư', 'Làm thế nào để xây dựng Equity Story hấp dẫn?', 'Cách nối mô hình kinh doanh, lợi thế và số liệu thành một luận điểm đầu tư nhất quán.'],
  ['Quản trị công ty', 'Những yêu cầu quan trọng về công bố thông tin của công ty đại chúng', 'Tổng quan nghĩa vụ định kỳ, bất thường và cách tổ chức quy trình nội bộ.'],
];
