export const CURRENT_USER = {
  name: "Trần Quốc Bảo",
  avatar: "/images/users/tran-quoc-bao.png",
  meta: "K67 CNTT • 1.240 pts",
  points: "1.240",
  program: "K67 Công nghệ thông tin",
  mobileProgram: "K67 CNTT",
  bio: "Sinh viên năm 3 chuyên ngành Hệ thống thông tin, tập trung vào Next.js App Router, TypeScript và thiết kế giao diện sản phẩm.",
  skills: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
} as const;

export const VERIFY_VALUES = {
  school: "Trường Đại học Công nghệ",
  studentId: "22021456",
  program: "K67 — Công nghệ Thông tin",
  email: "22021456@student.edu.vn",
} as const;

export const PORTAL_COUNTS = {
  messages: 3,
  notifications: 5,
} as const;

export type FeedCategory = "docs" | "qa" | "group";

export type FeedPost = Readonly<{
  id: string;
  category: FeedCategory;
  badge: "docs" | "solved" | "group";
  author: Readonly<{
    name: string;
    avatar?: string;
    initials?: string;
    verified: boolean;
  }>;
  course?: string;
  meta: string;
  title: string;
  body: string;
  attachment?: Readonly<{ name: string; meta: string }>;
  bestAnswer?: Readonly<{ author: string; text: string }>;
  image?: Readonly<{ src: string; alt: string }>;
  likes: number;
  comments: number;
  saved: boolean;
}>;

export const FEED_POSTS: readonly FeedPost[] = [
  {
    id: "post-os-slides",
    category: "docs",
    badge: "docs",
    author: {
      name: "Nguyễn Minh Anh",
      avatar: "/images/users/nguyen-minh-anh.png",
      verified: true,
    },
    course: "INT2214",
    meta: "K66 Khoa học máy tính • 25 phút trước",
    title: "Tổng hợp Slide & Đề thi cuối kỳ Hệ điều hành (INT2214)",
    body: "Mình đã hệ thống lại toàn bộ phần lập lịch CPU, đồng bộ tiến trình (Semaphore/Monitor) và bộ đề thi 3 năm gần nhất kèm lời giải chi tiết để các bạn K67 ôn tập nhanh.",
    attachment: {
      name: "INT2214_OnTap_CuoiKy_2026.pdf",
      meta: "PDF • 28 trang • 4.2 MB • HK1 2026 • 148 lượt tải",
    },
    likes: 24,
    comments: 8,
    saved: true,
  },
  {
    id: "post-matrix-question",
    category: "qa",
    badge: "solved",
    author: {
      name: "Lê Hoàng Nam",
      avatar: "/images/users/le-hoang-nam.png",
      verified: false,
    },
    course: "MAT1093",
    meta: "K67 Kỹ thuật phần mềm • 2 giờ trước",
    title: "Cách kiểm tra nhanh điều kiện chéo hoá ma trận vuông cấp 3?",
    body: "Khi ma trận có trị riêng bội 2 nhưng mình tính ra số chiều không gian riêng chỉ bằng 1 thì có kết luận ngay được là không chéo hoá được không ạ?",
    bestAnswer: {
      author: "Phạm Thu Hà (Mentor Toán)",
      text: "Đúng rồi em nhé: bội hình học nhỏ hơn bội đại số (1 < 2) nên ma trận không đủ 3 vector riêng độc lập tuyến tính → không chéo hoá được.",
    },
    likes: 18,
    comments: 12,
    saved: false,
  },
  {
    id: "post-dsa-study-group",
    category: "group",
    badge: "group",
    author: {
      name: "CLB Hỗ trợ Học tập",
      initials: "CLB",
      verified: true,
    },
    meta: "Thư viện trường • Thứ 7, 14:00–17:00",
    title: "Mở bàn ôn tập Cấu trúc dữ liệu & Giải thuật — Thứ 7 tuần này",
    body: "Tụi mình ngồi khu vực tầng 3 thư viện để cùng giải các bài cây nhị phân tìm kiếm và đồ thị. Mang theo laptop hoặc vở ghi để thực hành trực tiếp cùng mentor bộ môn.",
    image: {
      src: "/images/feed/study-group.png",
      alt: "Không gian bàn học nhóm tại thư viện đại học",
    },
    likes: 42,
    comments: 6,
    saved: false,
  },
];

export const FEED_DEADLINES = [
  {
    id: "lab4",
    title: "Nộp Lab 4 — Hệ điều hành",
    time: "Thứ 6 • 23:59 (Còn 1 ngày)",
    urgent: true,
  },
  {
    id: "web-meeting",
    title: "Họp nhóm Đồ án Web",
    time: "Thứ 7 • 14:00",
    urgent: false,
  },
] as const;

export const FEED_COURSES = ["INT2214", "MAT1093", "INT3306", "PES1015"] as const;

export const FEED_CLUB_ITEMS = [
  {
    id: "workshop",
    title: "Workshop: Next.js App Router",
    meta: "CLB IT • Thứ 5, 18:30",
  },
  {
    id: "intern",
    title: "Thực tập Frontend (Part-time)",
    meta: "Career Hub • Hạn 28/12",
  },
] as const;

export const FEED_MARKET_HIGHLIGHT = {
  title: "Giáo trình Nhập môn AI",
  meta: "Cổng trường • Mới 95%",
  price: "45.000đ",
} as const;

export type MarketKind = "sale" | "loan" | "exchange" | "service";

export type MarketListing = Readonly<{
  id: string;
  kind: MarketKind;
  tag: string;
  status: string;
  title: string;
  price: string;
  description: string;
  image?: Readonly<{ src: string; alt: string }>;
  seller: Readonly<{
    name: string;
    avatar?: string;
    initials?: string;
    verified: boolean;
  }>;
  saved: boolean;
  action: "contact" | "ask" | "offer";
}>;

export const MARKET_LISTINGS: readonly MarketListing[] = [
  {
    id: "textbook-ai",
    kind: "sale",
    tag: "Bán • Mới 95%",
    status: "Đang hiển thị",
    title: "Giáo trình Nhập môn AI + Vở note",
    price: "45.000đ",
    description:
      "Sách in rõ nét, ghi chú bút chì gọn gàng chương Tìm kiếm & Học máy. Giao trực tiếp tại cổng trường.",
    image: {
      src: "/images/market/textbook-ai.png",
      alt: "Giáo trình Nhập môn Trí tuệ nhân tạo",
    },
    seller: {
      name: "Minh Anh",
      avatar: "/images/users/nguyen-minh-anh.png",
      verified: true,
    },
    saved: false,
    action: "contact",
  },
  {
    id: "casio-fx580vnx",
    kind: "sale",
    tag: "Bán • Chính hãng",
    status: "Đang giữ",
    title: "Casio fx-580VN X",
    price: "380.000đ",
    description:
      "Còn tem bảo hành chính hãng, nắp trượt nguyên vẹn, vừa thay pin mới. Giao tại khu vực KTX.",
    image: {
      src: "/images/market/casio-fx580vnx.png",
      alt: "Máy tính Casio fx-580VN X",
    },
    seller: {
      name: "Hoàng Nam",
      avatar: "/images/users/le-hoang-nam.png",
      verified: true,
    },
    saved: true,
    action: "ask",
  },
  {
    id: "desk-lamp",
    kind: "exchange",
    tag: "Trao đổi",
    status: "Đang hiển thị",
    title: "Đèn bàn LED chống cận 3 mức sáng",
    price: "Đổi giáo trình",
    description:
      "Muốn đổi lấy bộ giáo trình Mạng máy tính hoặc Hệ điều hành kỳ này. Khu vực khu KTX.",
    image: {
      src: "/images/market/desk-lamp.png",
      alt: "Đèn bàn học LED chống cận",
    },
    seller: {
      name: "Thu Hà",
      avatar: "/images/users/pham-thu-ha.png",
      verified: true,
    },
    saved: false,
    action: "offer",
  },
  {
    id: "print-service",
    kind: "service",
    tag: "Dịch vụ sinh viên",
    status: "Đang nhận",
    title: "In màu, đóng gáy xoắn giáo trình giá sinh viên",
    price: "350đ/trang",
    description:
      "Nhận in tài liệu PDF từ 50 trang trở lên, giao tận cổng trường hoặc KTX. Có hoá đơn rõ ràng trước khi in.",
    seller: {
      name: "Nhóm In Ấn",
      initials: "IN",
      verified: false,
    },
    saved: false,
    action: "contact",
  },
];

export const MARKET_SAVED = {
  title: "Casio fx-580VN X",
  meta: "Đang giữ • Khu vực KTX",
  price: "380.000đ",
} as const;

export type MentorListing = Readonly<{
  id: string;
  kind: "team" | "mentor";
  name: string;
  avatar?: string;
  verified: boolean;
  course?: string;
  meta: string;
  highlight: string;
  title?: string;
  description: string;
  tags: readonly string[];
  footnote: string;
  action: "apply" | "invite";
}>;

export const MENTOR_LISTINGS: readonly MentorListing[] = [
  {
    id: "team-web-apartment",
    kind: "team",
    name: "Nguyễn Minh Anh",
    avatar: "/images/users/nguyen-minh-anh.png",
    verified: true,
    course: "INT3306",
    meta: "Đang tìm 2 thành viên • Hạn 20/12",
    highlight: "Phù hợp 92%",
    title: "Tìm Backend & UI/UX cho đồ án Web quản lý phòng trọ",
    description:
      "Nhóm hiện có 2 bạn làm Next.js Frontend. Cần thêm 1 bạn phụ trách API/Database và 1 bạn thiết kế luồng người dùng. Họp online tối thứ 3 và thứ 6.",
    tags: ["Next.js", "Node.js", "Figma", "Tối T3, T6"],
    footnote: "Khớp tiêu chí: Học phần INT3306, Next.js",
    action: "apply",
  },
  {
    id: "mentor-math-dsa",
    kind: "mentor",
    name: "Phạm Thu Hà",
    avatar: "/images/users/pham-thu-ha.png",
    verified: true,
    meta: "K64 Khoa học dữ liệu • Cố vấn Toán & Thuật toán",
    highlight: "2 slot/tuần",
    description:
      "Hỗ trợ review đồ án, định hướng cấu trúc dữ liệu, giải thuật và ôn tập Đại số tuyến tính (MAT1093) cho sinh viên K67–K68.",
    tags: ["Python", "MAT1093", "DSA"],
    footnote: "Đã hướng dẫn 14 nhóm thành công",
    action: "invite",
  },
];

export const MENTOR_APPLICATION = {
  title: "Nhóm AI Chatbot",
  detail: "Vai trò: Frontend Next.js • Gửi hôm qua",
} as const;

export const MENTOR_SKILLS = ["Next.js", "TypeScript", "Tailwind"] as const;

export const PROFILE_BADGES = [
  {
    id: "sharer",
    title: "Người chia sẻ tích cực",
    detail: "Đã chia sẻ 6 bộ tài liệu",
  },
  {
    id: "teammate",
    title: "Đồng đội tin cậy",
    detail: "Hoàn thành 2 đồ án đúng mốc",
  },
  {
    id: "trade",
    title: "Giao dịch minh bạch",
    detail: "4 lượt trao đổi xác nhận 2 chiều",
  },
] as const;

export const PROFILE_ACTIVITIES = [
  {
    id: "activity-exam-share",
    title: "Chia sẻ bộ đề thi cuối kỳ INT2214 Hệ điều hành",
    points: "+50 pts",
  },
  {
    id: "activity-matrix-answer",
    title: "Giải đáp bài tập chéo hoá ma trận MAT1093",
    points: "+25 pts",
  },
] as const;

export const PROFILE_PROJECTS = [
  {
    id: "project-uninexus",
    title: "UniNexus Student Portal",
    role: "Frontend Lead • Next.js App Router",
  },
  {
    id: "project-study-planner",
    title: "Hệ thống Gợi ý Lịch ôn thi",
    role: "Fullstack • INT3306",
  },
] as const;

export const ACCOUNT_SESSION =
  "Chrome trên Windows • Khu vực Hà Nội • Đang hoạt động";

export const ACCOUNT_PRIVACY_SETTINGS = [
  { id: "hide-phone", defaultChecked: true },
  { id: "schedule-on-apply", defaultChecked: true },
] as const;

export const ACCOUNT_NOTIFICATION_SETTINGS = [
  { id: "deadline-reminders", defaultChecked: true },
] as const;

export const PROFILE_PRIVACY = [
  {
    id: "profile-visibility",
    title: "Hiển thị hồ sơ",
    detail: "Chỉ sinh viên đã xác thực",
    defaultChecked: true,
  },
  {
    id: "schedule-visibility",
    title: "Công khai lịch rảnh",
    detail: "Chỉ khi ứng tuyển nhóm",
    defaultChecked: false,
  },
  {
    id: "online-status",
    title: "Trạng thái trực tuyến",
    detail: "Đang ẩn mặc định",
    defaultChecked: false,
  },
] as const;

export type FeedComment = Readonly<{
  id: string;
  authorName: string;
  avatar: string;
  time: string;
  text: string;
}>;

export type FeedPostDetail = Readonly<{
  postId: string;
  meta: string;
  mobileMeta: string;
  title: string;
  body: string;
  attachment?: Readonly<{ name: string; meta: string }>;
  likes: number;
  comments: readonly FeedComment[];
}>;

export const FEED_POST_DETAILS: Record<string, FeedPostDetail> = {
  "post-os-slides": {
    postId: "post-os-slides",
    meta: "K66 CNTT • Đăng 2 giờ trước",
    mobileMeta: "2 giờ trước",
    title: "Tổng hợp slide, ghi chú và đề mẫu Hệ điều hành (INT2214)",
    body: "Mình tổng hợp lại toàn bộ slide bài giảng kèm ghi chú phần Đồng bộ tiến trình (Semaphore, Monitor), Deadlock và Phân trang bộ nhớ ảo. Tài liệu đã lược bỏ các phần ngoài trọng tâm thi giữa kỳ để các bạn K67 ôn nhanh hơn.",
    attachment: {
      name: "Slide_HeDieuHanh_INT2214_K66.pdf",
      meta: "4.2 MB • 48 trang • 128 lượt tải",
    },
    likes: 48,
    comments: [
      {
        id: "os-comment-1",
        authorName: "Lê Hoàng Nam",
        avatar: "/images/users/le-hoang-nam.png",
        time: "45 phút trước",
        text: "Phần ví dụ thuật toán Banker trang 22 giải thích dễ hiểu hơn slide gốc nhiều. Cảm ơn bạn nhé!",
      },
      {
        id: "os-comment-2",
        authorName: "Phạm Thu Hà",
        avatar: "/images/users/pham-thu-ha.png",
        time: "20 phút trước",
        text: "Mình vừa nạp file này vào Trợ lý AI Học tập để tạo bộ câu hỏi trắc nghiệm ôn thứ 6.",
      },
    ],
  },
  "post-matrix-question": {
    postId: "post-matrix-question",
    meta: "K67 Kỹ thuật phần mềm • Đăng 2 giờ trước",
    mobileMeta: "2 giờ trước",
    title: "Cách kiểm tra nhanh điều kiện chéo hoá ma trận vuông cấp 3?",
    body: "Khi ma trận có trị riêng bội 2 nhưng mình tính ra số chiều không gian riêng chỉ bằng 1 thì có kết luận ngay được là không chéo hoá được không ạ?",
    likes: 18,
    comments: [
      {
        id: "matrix-comment-1",
        authorName: "Phạm Thu Hà",
        avatar: "/images/users/pham-thu-ha.png",
        time: "1 giờ trước",
        text: "Đúng rồi em nhé: bội hình học nhỏ hơn bội đại số (1 < 2) nên ma trận không đủ 3 vector riêng độc lập tuyến tính, vì vậy không chéo hoá được.",
      },
      {
        id: "matrix-comment-2",
        authorName: "Nguyễn Minh Anh",
        avatar: "/images/users/nguyen-minh-anh.png",
        time: "40 phút trước",
        text: "Mình hiểu rồi, cảm ơn chị nhiều!",
      },
    ],
  },
  "post-dsa-study-group": {
    postId: "post-dsa-study-group",
    meta: "Thư viện trường • Đăng 2 giờ trước",
    mobileMeta: "2 giờ trước",
    title: "Mở bàn ôn tập Cấu trúc dữ liệu & Giải thuật — Thứ 7 tuần này",
    body: "Tụi mình ngồi khu vực tầng 3 thư viện để cùng giải các bài cây nhị phân tìm kiếm và đồ thị. Mang theo laptop hoặc vở ghi để thực hành trực tiếp cùng mentor bộ môn.",
    likes: 42,
    comments: [
      {
        id: "dsa-comment-1",
        authorName: "Lê Hoàng Nam",
        avatar: "/images/users/le-hoang-nam.png",
        time: "1 giờ trước",
        text: "Cho mình đăng ký một suất nhé!",
      },
      {
        id: "dsa-comment-2",
        authorName: "Phạm Thu Hà",
        avatar: "/images/users/pham-thu-ha.png",
        time: "30 phút trước",
        text: "Hẹn các bạn thứ 7 tại tầng 3 thư viện.",
      },
    ],
  },
};

export type MarketListingDetail = Readonly<{
  listingId: string;
  tag: string;
  price: string;
  title: string;
  description: string;
  location: string;
  postedAt: string;
  sellerMeta: string;
  imageUrl?: string;
}>;

export const MARKET_LISTING_DETAILS: Record<string, MarketListingDetail> = {
  "textbook-ai": {
    listingId: "textbook-ai",
    tag: "Còn mới 95% • Đang bán",
    price: "45.000đ",
    title: "Giáo trình Nhập môn Trí tuệ Nhân tạo (INT3401)",
    description:
      "Bản in mới, bìa giữ cẩn thận không quăn mép, bên trong có ghi chú bút chì gọn gàng ở 3 chương đầu. Tặng kèm bản PDF đề thi giữa kỳ 2 năm gần nhất khi nhận sách.",
    location: "Cổng trường",
    postedAt: "Hôm nay • 08:30",
    sellerMeta: "4.9★ • 14 giao dịch",
    imageUrl: "/images/market/textbook-detail.png",
  },
  "casio-fx580vnx": {
    listingId: "casio-fx580vnx",
    tag: "Bán • Chính hãng • Đang giữ",
    price: "380.000đ",
    title: "Casio fx-580VN X",
    description:
      "Còn tem bảo hành chính hãng, nắp trượt nguyên vẹn, vừa thay pin mới. Giao tại khu vực KTX.",
    location: "Khu vực KTX",
    postedAt: "Hôm nay • 09:15",
    sellerMeta: "4.8★ • 9 giao dịch",
    imageUrl: "/images/market/casio-fx580vnx.png",
  },
  "desk-lamp": {
    listingId: "desk-lamp",
    tag: "Trao đổi • Đang hiển thị",
    price: "Đổi giáo trình",
    title: "Đèn bàn LED chống cận 3 mức sáng",
    description:
      "Muốn đổi lấy bộ giáo trình Mạng máy tính hoặc Hệ điều hành kỳ này. Khu vực khu KTX.",
    location: "Khu vực khu KTX",
    postedAt: "Hôm qua • 20:10",
    sellerMeta: "4.9★ • 6 giao dịch",
    imageUrl: "/images/market/desk-lamp.png",
  },
  "print-service": {
    listingId: "print-service",
    tag: "Dịch vụ sinh viên • Đang nhận",
    price: "350đ/trang",
    title: "In màu, đóng gáy xoắn giáo trình giá sinh viên",
    description:
      "Nhận in tài liệu PDF từ 50 trang trở lên, giao tận cổng trường hoặc KTX. Có hoá đơn rõ ràng trước khi in.",
    location: "Cổng trường hoặc KTX",
    postedAt: "Hôm nay • 08:00",
    sellerMeta: "4.7★ • 32 giao dịch",
  },
};

export type InboxConversation = Readonly<{
  id: string;
  name: string;
  avatar?: string;
  initials?: string;
  time: string;
  preview: string;
  previewMobile: string;
  unread: number;
}>;

export const INBOX_CONVERSATIONS: readonly InboxConversation[] = [
  {
    id: "conv-minh-anh",
    name: "Nguyễn Minh Anh",
    avatar: "/images/users/nguyen-minh-anh.png",
    time: "10:30",
    preview: "Chiều 4h mình mang sách ra cổng nhé",
    previewMobile: "Chiều 16:00 mình đứng đợi ở sảnh G2 nha!",
    unread: 0,
  },
  {
    id: "conv-web",
    name: "Nhóm Đồ án INT3306",
    initials: "WEB",
    time: "",
    preview: "Hoàng Nam: Mình push API mới rồi",
    previewMobile: "Hoàng Nam: Mình push API mới rồi",
    unread: 2,
  },
  {
    id: "conv-ha",
    name: "Mentor Phạm Thu Hà",
    avatar: "/images/users/pham-thu-ha.png",
    time: "Hôm qua",
    preview: "Tối thứ 5 review CV nhé Bảo",
    previewMobile: "Tối thứ 5 review CV nhé Bảo",
    unread: 0,
  },
];

export type InboxNotification = Readonly<{
  id: string;
  icon: "clock" | "award";
  title: string;
  detail: string;
}>;

export const INBOX_NOTIFICATIONS: readonly InboxNotification[] = [
  {
    id: "notif-lab-deadline",
    icon: "clock",
    title: "Sắp đến hạn Lab 4 — Hệ điều hành",
    detail: "Thứ 6 • 23:59 (Còn 1 ngày)",
  },
  {
    id: "notif-unipoints",
    icon: "award",
    title: "Bạn vừa nhận +50 UniPoints",
    detail: "Từ tài liệu INT2214_OnTap_2026.pdf",
  },
];

export const INBOX_THREAD = {
  title: "Trao đổi tin chợ: Giáo trình Nhập môn AI",
  price: 45000,
  currency: "VND",
  image: "/images/market/textbook-ai.png",
  messages: [
    {
      id: "msg-1",
      from: "them",
      text: "Chào Bảo, chiều nay 16:00 mình học xong ở giảng đường G2, bạn qua lấy giáo trình được không?",
      time: "10:28",
    },
    {
      id: "msg-2",
      from: "me",
      text: "Được nhé Minh Anh, 16:00 mình đứng đợi ở sảnh G2 nha!",
      time: "10:30",
    },
  ],
} as const;

export const MENTOR_TEAM_DETAIL = {
  listingId: "team-web-apartment",
  membersInfo: "INT3306 • 3/5 thành viên",
  membersInfoMobile: "INT3306 • 3/5 TV",
  deadline: "Hạn: 20/12",
  title: "Nhóm Đồ án Web Quản lý Phòng trọ Sinh viên",
  titleMobile: "Nhóm Web Quản lý Phòng trọ",
  description:
    "Xây dựng nền tảng tìm kiếm và đặt lịch xem phòng trọ quanh khu vực trường, tích hợp bản đồ bán kính và xác thực chủ trọ. Hiện nhóm đã có Frontend và UI/UX, đang cần thêm 1 bạn Backend Node.js/PostgreSQL và 1 bạn QA/Testing.",
  descriptionMobile:
    "Đang cần thêm 1 bạn Backend Node.js/PostgreSQL và 1 bạn QA/Testing. Họp định kỳ tối thứ 3 & thứ 6.",
  tags: ["Node.js", "PostgreSQL", "Prisma"],
  members: [
    {
      id: "member-nam",
      name: "Lê Hoàng Nam",
      role: "Trưởng nhóm • FE",
      mobileRole: "Trưởng nhóm",
      avatar: "/images/users/le-hoang-nam.png",
    },
    {
      id: "member-anh",
      name: "Nguyễn Minh Anh",
      role: "UI/UX Design",
      mobileRole: "UI/UX",
      avatar: "/images/users/nguyen-minh-anh.png",
    },
    {
      id: "member-ha",
      name: "Phạm Thu Hà",
      role: "Frontend Next.js",
      mobileRole: "Frontend",
      avatar: "/images/users/pham-thu-ha.png",
    },
  ],
  meetingNote: "Họp nhóm định kỳ: Tối thứ 3 & thứ 6 (20:00 online).",
} as const;
