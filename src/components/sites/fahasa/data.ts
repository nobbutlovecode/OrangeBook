export interface ProductReview {
  user: string;
  date: string;
  rating: number;
  comment: string;
}

export interface ProductItem {
  id: string;
  title: string;
  image: string;
  price: string;
  priceNum: number;
  oldPrice?: string;
  discount?: string;
  soldText?: string;
  soldPercent?: number;
  tag?: "Mới" | "Xu hướng" | "Bán chạy";
  preOrder?: boolean;
  volumeBadge?: string;
  href: string;
  author?: string;
  publisher?: string;
  supplier?: string;
  publishYear?: number;
  pages?: number;
  coverType?: string;
  categorySlug?: string;
  categoryLabel?: string;
  description?: string;
  rating?: number;
  reviewCount?: number;
  reviews?: ProductReview[];
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  href: string;
}

export interface QuickIcon {
  label: string;
  image: string;
  href: string;
}

export interface CategoryTile {
  label: string;
  image: string;
  href: string;
  slug?: string;
}

export interface BestSellerItem {
  id: string;
  rank: number;
  title: string;
  author: string;
  image: string;
  weeklySold: number;
  rating: number;
  price: string;
  priceNum: number;
  href: string;
  reviews: ProductReview[];
}

export interface LimitedEditionItem {
  id: string;
  title: string;
  image: string;
  price: string;
  priceNum: number;
  limitNote?: string;
  href: string;
}

export interface ChristmasHotspot {
  id: string;
  label: string;
  x: string;
  y: string;
  productId: string;
}

export interface VoucherItem {
  code: string;
  title: string;
  minOrder: number;
  type: "fixed" | "percent" | "ship";
  value: number;
  maxDiscount?: number;
  exp: string;
}

export function formatVND(num: number): string {
  return Number(num || 0).toLocaleString("vi-VN") + " đ";
}

export const VOUCHERS: VoucherItem[] = [
  {
    code: "ORANGE50",
    title: "Giảm 50.000đ đơn từ 300K",
    minOrder: 300000,
    type: "fixed",
    value: 50000,
    exp: "31/12/2026",
  },
  {
    code: "OB15",
    title: "Giảm 15% (tối đa 60.000đ)",
    minOrder: 150000,
    type: "percent",
    value: 15,
    maxDiscount: 60000,
    exp: "31/12/2026",
  },
  {
    code: "FREESHIP",
    title: "Miễn phí vận chuyển toàn quốc",
    minOrder: 0,
    type: "ship",
    value: 30000,
    exp: "31/12/2026",
  },
];

export const CATEGORY_LIST = [
  { slug: "all", label: "Tất cả sản phẩm" },
  { slug: "flash-sale", label: "Flash Sale & Giảm Sốc" },
  { slug: "van-hoc", label: "Văn học" },
  { slug: "kinh-te", label: "Sách Kinh Tế" },
  { slug: "tam-ly", label: "Tâm Lý Kỹ Năng" },
  { slug: "ngoai-ngu", label: "Góc Ngoại Ngữ" },
  { slug: "foreign-books", label: "Foreign Books" },
  { slug: "thieu-nhi", label: "Sách Thiếu Nhi" },
  { slug: "light-novel", label: "Light Novel & Manga" },
  { slug: "vpp", label: "VPP & Máy Tính" },
  { slug: "do-choi", label: "Boardgame & Quà Tặng" },
  { slug: "lich-su", label: "Sách Lịch Sử & Sưu Tầm" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-4",
    image: "/sites/fahasa/banners/slide-4.png",
    alt: "Xứ Sở Đồ Chơi Nhiệm Màu - Giảm đến 50%",
    href: "/category/do-choi",
  },
  {
    id: "slide-1",
    image: "/sites/fahasa/banners/slide-1.png",
    alt: "Noel Tưng Bừng - Săn Deal Cực Khủng 15.12",
    href: "/category/flash-sale",
  },
  {
    id: "slide-2",
    image: "/sites/fahasa/banners/slide-2.png",
    alt: "Thiên Long Giáng Sinh - Giảm đến 40%",
    href: "/category/vpp",
  },
  {
    id: "slide-3",
    image: "/sites/fahasa/banners/slide-3.png",
    alt: "Ưu Đãi Ngập Tràn",
    href: "/category/all",
  },
  {
    id: "slide-5",
    image: "/sites/fahasa/banners/slide-5.png",
    alt: "Sách Nói Thiếu Nhi",
    href: "/category/thieu-nhi",
  },
  {
    id: "slide-6",
    image: "/sites/fahasa/banners/slide-6.png",
    alt: "Tủ Sách Văn Học Tháng 12",
    href: "/category/van-hoc",
  },
  {
    id: "slide-7",
    image: "/sites/fahasa/banners/slide-7.png",
    alt: "Nhà Cửa Đời Sống",
    href: "/category/do-choi",
  },
  {
    id: "slide-8",
    image: "/sites/fahasa/banners/slide-8.png",
    alt: "Hội Sách Online Holiday Fest",
    href: "/category/all",
  },
];

export const SIDE_BANNERS = [
  {
    image: "/sites/fahasa/banners/side-1.png",
    alt: "Sacombank Giảm ngay 50K cho đơn hàng từ 300K",
    href: "/profile?tab=vouchers",
  },
  {
    image: "/sites/fahasa/banners/side-2.jpg",
    alt: "ZaloPay Vouchers giảm đến 50.000đ",
    href: "/profile?tab=vouchers",
  },
];

export const SUB_BANNERS = [
  {
    image: "/sites/fahasa/banners/sub-1.png",
    alt: "Cùng TOTY mở lối thế giới diệu kỳ",
    href: "/category/do-choi",
  },
  {
    image: "/sites/fahasa/banners/sub-2.gif",
    alt: "Tủ Sách Văn Học Giảm đến 40%",
    href: "/category/van-hoc",
  },
  {
    image: "/sites/fahasa/banners/sub-3.png",
    alt: "Giáng Sinh Rực Rỡ - Sách hay từ Tân Việt",
    href: "/category/thieu-nhi",
  },
  {
    image: "/sites/fahasa/banners/sub-4.gif",
    alt: "Giáng Sinh An Lành cùng OrangeBook",
    href: "/category/flash-sale",
  },
];

export const QUICK_ICONS: QuickIcon[] = [
  { label: "OrangeBook Fest", image: "/sites/fahasa/icons/quick-1.png", href: "/category/all" },
  { label: "Flash Sale", image: "/sites/fahasa/icons/quick-2.png", href: "/category/flash-sale" },
  { label: "Máy Tính", image: "/sites/fahasa/icons/quick-3.png", href: "/category/vpp" },
  { label: "Gift Cards", image: "/sites/fahasa/icons/quick-4.png", href: "/category/do-choi" },
  { label: "Mã Giảm Giá", image: "/sites/fahasa/icons/quick-5.png", href: "/profile?tab=vouchers" },
  { label: "Deli", image: "/sites/fahasa/icons/quick-6.png", href: "/category/vpp" },
  { label: "Sản Phẩm Mới", image: "/sites/fahasa/icons/quick-7.png", href: "/category/all" },
  { label: "Đồ Chơi", image: "/sites/fahasa/icons/quick-8.png", href: "/category/do-choi" },
  { label: "Foreign Books", image: "/sites/fahasa/icons/quick-9.png", href: "/category/foreign-books" },
  { label: "Manga", image: "/sites/fahasa/icons/quick-10.png", href: "/category/light-novel" },
];

export const FLASH_SALE_PRODUCTS: ProductItem[] = [
  {
    id: "fs-1",
    title: "Những Tấm Lòng Cao Cả - Bìa Cứng",
    image: "/sites/fahasa/products/fs-1.jpg",
    price: "224.250 đ",
    priceNum: 224250,
    oldPrice: "299.000",
    discount: "-25%",
    soldText: "Đã bán 142",
    soldPercent: 45,
    href: "/product/fs-1",
    author: "Edmondo De Amicis",
    publisher: "NXB Văn Học",
    supplier: "Đông A",
    publishYear: 2025,
    pages: 412,
    coverType: "Bìa cứng",
    categorySlug: "van-hoc",
    categoryLabel: "Văn học",
    rating: 4.9,
    reviewCount: 28,
    description:
      "Tác phẩm kinh điển về tình thầy trò, tình bạn và lòng nhân ái qua nhật ký của cậu bé Enrico suốt một năm học tại nước Ý thế kỷ XIX. Ấn bản bìa cứng cao cấp có hộp bảo vệ và tranh minh họa màu.",
  },
  {
    id: "fs-2",
    title: "Văn Học Cổ Điển - Con Bim Trắng Tai Đen (Tái Bản 2023)",
    image: "/sites/fahasa/products/fs-2.jpg",
    price: "80.000 đ",
    priceNum: 80000,
    oldPrice: "100.000",
    discount: "-20%",
    soldText: "Đã bán 89",
    soldPercent: 32,
    href: "/product/fs-2",
    author: "Gavriil Troyepolsky",
    publisher: "NXB Hội Nhà Văn",
    supplier: "Nhã Nam",
    publishYear: 2023,
    pages: 320,
    coverType: "Bìa mềm",
    categorySlug: "van-hoc",
    categoryLabel: "Văn học",
    rating: 4.8,
    reviewCount: 19,
    description:
      "Câu chuyện đầy xúc động về chú chó săn trung thành Bim trên hành trình tìm kiếm người chủ thân yêu giữa thiên nhiên nước Nga.",
  },
  {
    id: "fs-3",
    title: "Đập Chắn Thái Bình Dương",
    image: "/sites/fahasa/products/fs-3.jpg",
    price: "218.270 đ",
    priceNum: 218270,
    oldPrice: "299.000",
    discount: "-27%",
    soldText: "Đã bán 74",
    soldPercent: 38,
    href: "/product/fs-3",
    author: "Marguerite Duras",
    publisher: "NXB Phụ Nữ",
    supplier: "Nhã Nam",
    publishYear: 2024,
    pages: 368,
    coverType: "Bìa mềm",
    categorySlug: "van-hoc",
    categoryLabel: "Văn học",
    rating: 4.9,
    reviewCount: 15,
    description:
      "Tiểu thuyết nổi tiếng của Marguerite Duras tái hiện cuộc sống khắc nghiệt nhưng đầy khát vọng tại vùng đồng bằng Đông Dương.",
  },
  {
    id: "fs-4",
    title: "Tướng Môn Độc Hậu - Tập 2",
    image: "/sites/fahasa/products/fs-4.jpg",
    price: "146.300 đ",
    priceNum: 146300,
    oldPrice: "209.000",
    discount: "-30%",
    soldText: "Đã bán 256",
    soldPercent: 65,
    volumeBadge: "Tập 2",
    href: "/product/fs-4",
    author: "Thiên Sơn Trà Khách",
    publisher: "NXB Thanh Niên",
    supplier: "Cẩm Phong",
    publishYear: 2026,
    pages: 540,
    coverType: "Bìa mềm",
    categorySlug: "light-novel",
    categoryLabel: "Light Novel & Manga",
    rating: 5.0,
    reviewCount: 44,
    description:
      "Tiếp nối diễn biến kịch tính trong hành trình trọng sinh của Thẩm Diệu nơi hoàng cung đầy mưu mô.",
  },
  {
    id: "fs-5",
    title: "Từ Đường Làng Ra Đại Lộ - Ánh Đèn Đại Lộ",
    image: "/sites/fahasa/products/fs-5.jpg",
    price: "139.300 đ",
    priceNum: 139300,
    oldPrice: "199.000",
    discount: "-30%",
    soldText: "Đã bán 53",
    soldPercent: 25,
    href: "/product/fs-5",
    author: "Tác giả Việt Nam",
    publisher: "NXB Trẻ",
    supplier: "NXB Trẻ",
    publishYear: 2026,
    pages: 276,
    coverType: "Bìa mềm",
    categorySlug: "van-hoc",
    categoryLabel: "Văn học",
    rating: 4.9,
    reviewCount: 11,
    description:
      "Tập tản văn đầy hoài niệm về ký ức tuổi thơ làng quê và nhịp sống đô thị hiện đại.",
  },
  {
    id: "fs-6",
    title: "Quân Vương - Thuật Cai Trị - Bìa Cứng - Độc Quyền OrangeBook",
    image: "/sites/fahasa/products/xh-6.jpg",
    price: "134.400 đ",
    priceNum: 134400,
    oldPrice: "168.000",
    discount: "-20%",
    soldText: "Đã bán 283",
    soldPercent: 55,
    href: "/product/xh-6",
    author: "Niccolò Machiavelli",
    publisher: "NXB Thế Giới",
    supplier: "Alpha Books",
    publishYear: 2026,
    pages: 248,
    coverType: "Bìa cứng",
    categorySlug: "kinh-te",
    categoryLabel: "Sách Kinh Tế",
    rating: 4.9,
    reviewCount: 37,
  },
  {
    id: "fs-7",
    title: "Boxset Cá Voi Đêm Bão Và Những Câu Chuyện Khác",
    image: "/sites/fahasa/products/xh-5.jpg",
    price: "195.000 đ",
    priceNum: 195000,
    oldPrice: "260.000",
    discount: "-25%",
    soldText: "Đã bán 290",
    soldPercent: 72,
    href: "/product/xh-5",
    author: "Benji Davies",
    publisher: "NXB Kim Đồng",
    supplier: "Đinh Tị Books",
    publishYear: 2025,
    pages: 128,
    coverType: "Boxset 3 cuốn",
    categorySlug: "thieu-nhi",
    categoryLabel: "Sách Thiếu Nhi",
    rating: 5.0,
    reviewCount: 41,
  },
];

export const PRODUCT_CATEGORIES: CategoryTile[] = [
  { label: "Sách Tham Khảo", image: "/sites/fahasa/categories/cat-1.jpg", href: "/category/ngoai-ngu", slug: "ngoai-ngu" },
  { label: "Quả Địa Cầu", image: "/sites/fahasa/categories/cat-2.jpg", href: "/category/vpp", slug: "vpp" },
  { label: "Sách Lịch Sử", image: "/sites/fahasa/categories/cat-3.png", href: "/category/lich-su", slug: "lich-su" },
  { label: "Light Novel", image: "/sites/fahasa/categories/cat-4.jpg", href: "/category/light-novel", slug: "light-novel" },
  { label: "Tác Phẩm Kinh Điển", image: "/sites/fahasa/categories/cat-5.jpg", href: "/category/van-hoc", slug: "van-hoc" },
  { label: "Sách Kinh Tế", image: "/sites/fahasa/categories/cat-6.jpg", href: "/category/kinh-te", slug: "kinh-te" },
  { label: "Tâm Lý Kỹ Năng", image: "/sites/fahasa/categories/cat-7.jpg", href: "/category/tam-ly", slug: "tam-ly" },
  { label: "Góc Ngoại Ngữ", image: "/sites/fahasa/categories/cat-8.jpg", href: "/category/ngoai-ngu", slug: "ngoai-ngu" },
  { label: "Sách Thiếu Nhi", image: "/sites/fahasa/categories/cat-9.jpg", href: "/category/thieu-nhi", slug: "thieu-nhi" },
  { label: "Boardgame", image: "/sites/fahasa/categories/cat-10.jpg", href: "/category/do-choi", slug: "do-choi" },
];

export const TRENDING_TABS: Record<string, ProductItem[]> = {
  "Xu Hướng Theo Ngày": [
    {
      id: "xh-1",
      title: "Sách Tết Đinh Mùi 2027 - Hợp Tuyển Văn Thơ Nhạc Hoạ Mùa Xuân",
      image: "/sites/fahasa/products/xh-1.jpg",
      price: "395.100 đ",
      priceNum: 395100,
      oldPrice: "439.000 đ",
      discount: "-10%",
      soldText: "Đã bán 24",
      soldPercent: 18,
      tag: "Mới",
      preOrder: true,
      href: "/product/xh-1",
      author: "Nhiều Tác Giả",
      publisher: "NXB Văn Học",
      supplier: "Đông A",
      publishYear: 2026,
      pages: 312,
      coverType: "Bìa cứng + Hộp",
      categorySlug: "van-hoc",
      categoryLabel: "Văn học",
      rating: 5.0,
      reviewCount: 16,
      description:
        "Ấn phẩm đặc biệt chào xuân Đinh Mùi 2027 với sự góp mặt của hơn 40 nhà văn, nhà thơ, họa sĩ và nhạc sĩ hàng đầu Việt Nam.",
    },
    {
      id: "xh-2",
      title: "Combo Sách Con Người Kỳ Diệu - Bìa Cứng + Tình Yêu Kỳ Diệu",
      image: "/sites/fahasa/products/xh-2.jpg",
      price: "630.000 đ",
      priceNum: 630000,
      oldPrice: "700.000 đ",
      discount: "-10%",
      soldText: "Đã bán 50",
      soldPercent: 25,
      tag: "Mới",
      preOrder: true,
      href: "/product/xh-2",
      author: "Minh Niệm",
      publisher: "NXB Tổng Hợp",
      supplier: "Sài Gòn Books",
      publishYear: 2026,
      pages: 620,
      coverType: "Bìa cứng",
      categorySlug: "tam-ly",
      categoryLabel: "Tâm Lý Kỹ Năng",
      rating: 5.0,
      reviewCount: 24,
      description:
        "Bộ sách truyền cảm hứng về tỉnh thức, yêu thương bản thân và chữa lành tâm hồn của thiền sư Minh Niệm.",
    },
    {
      id: "xh-3",
      title: "Jojo's Bizarre Adventure - Part 1: Phantom Blood - Tập 2",
      image: "/sites/fahasa/products/xh-3.jpg",
      price: "90.250 đ",
      priceNum: 90250,
      oldPrice: "95.000 đ",
      discount: "-5%",
      soldText: "Sắp hết",
      soldPercent: 90,
      tag: "Xu hướng",
      volumeBadge: "Tập 2",
      href: "/product/xh-3",
      author: "Hirohiko Araki",
      publisher: "NXB Trẻ",
      supplier: "NXB Trẻ",
      publishYear: 2026,
      pages: 290,
      coverType: "Bìa mềm có áo",
      categorySlug: "light-novel",
      categoryLabel: "Light Novel & Manga",
      rating: 4.9,
      reviewCount: 62,
      description:
        "Ấn bản chính thức tiếng Việt bộ manga huyền thoại Jojo's Bizarre Adventure với giấy in trắng mịn cao cấp.",
    },
    {
      id: "xh-4",
      title: "Combo Sách Giáo Trình New HSK 1 + Sổ Tay Học Và Luyện Tập",
      image: "/sites/fahasa/products/xh-4.jpg",
      price: "325.800 đ",
      priceNum: 325800,
      oldPrice: "362.000 đ",
      discount: "-10%",
      soldText: "Sắp hết",
      soldPercent: 92,
      tag: "Xu hướng",
      href: "/product/xh-4",
      author: "Jiang Liping",
      publisher: "NXB Tổng Hợp",
      supplier: "MCBooks",
      publishYear: 2026,
      pages: 380,
      coverType: "Bìa mềm",
      categorySlug: "ngoai-ngu",
      categoryLabel: "Góc Ngoại Ngữ",
      rating: 4.9,
      reviewCount: 48,
      description:
        "Giáo trình chuẩn HSK mới nhất kèm file nghe MP3 online và sổ tay luyện viết chữ Hán chi tiết.",
    },
    {
      id: "xh-5",
      title: "Boxset Cá Voi Đêm Bão Và Những Câu Chuyện Khác (Bộ 3 Cuốn)",
      image: "/sites/fahasa/products/xh-5.jpg",
      price: "195.000 đ",
      priceNum: 195000,
      oldPrice: "260.000 đ",
      discount: "-25%",
      soldText: "Sắp hết",
      soldPercent: 88,
      tag: "Xu hướng",
      href: "/product/xh-5",
      author: "Benji Davies",
      publisher: "NXB Kim Đồng",
      supplier: "Đinh Tị Books",
      publishYear: 2025,
      pages: 128,
      coverType: "Boxset 3 cuốn",
      categorySlug: "thieu-nhi",
      categoryLabel: "Sách Thiếu Nhi",
      rating: 5.0,
      reviewCount: 41,
      description:
        "Bộ 3 cuốn sách tranh thiếu nhi đoạt giải thưởng quốc tế với minh họa ấm áp về tình cảm gia đình và thiên nhiên.",
    },
    {
      id: "xh-6",
      title: "Quân Vương - Thuật Cai Trị - Bìa Cứng - Độc Quyền OrangeBook",
      image: "/sites/fahasa/products/xh-6.jpg",
      price: "134.400 đ",
      priceNum: 134400,
      oldPrice: "168.000 đ",
      discount: "-20%",
      soldText: "Đã bán 283",
      soldPercent: 45,
      tag: "Bán chạy",
      preOrder: true,
      href: "/product/xh-6",
      author: "Niccolò Machiavelli",
      publisher: "NXB Thế Giới",
      supplier: "Alpha Books",
      publishYear: 2026,
      pages: 248,
      coverType: "Bìa cứng",
      categorySlug: "kinh-te",
      categoryLabel: "Sách Kinh Tế",
      rating: 4.9,
      reviewCount: 37,
      description:
        "Tác phẩm kinh điển về nghệ thuật lãnh đạo, chiến lược quản trị và quyền lực chính trị phiên bản bìa cứng độc quyền tại OrangeBook.",
    },
    {
      id: "xh-7",
      title: "Trading Card Game: TCG Thẻ Bài Pokemon - Bộ Mở Rộng Mega",
      image: "/sites/fahasa/products/xh-7.jpg",
      price: "120.000 đ",
      priceNum: 120000,
      soldText: "Sắp hết",
      soldPercent: 91,
      tag: "Bán chạy",
      href: "/product/xh-7",
      author: "The Pokémon Company",
      publisher: "Pokemon Official",
      supplier: "Showa",
      publishYear: 2026,
      pages: 10,
      coverType: "Bộ 10 thẻ",
      categorySlug: "do-choi",
      categoryLabel: "Boardgame & Quà Tặng",
      rating: 4.9,
      reviewCount: 54,
      description:
        "Gói thẻ bài Pokemon chính hãng gồm 10 thẻ ngẫu nhiên, cơ hội mở ra thẻ hiếm Foil và EX.",
    },
    {
      id: "xh-8",
      title: "Máy Tính Casio FX-880BTG PLUS - Màu Đen",
      image: "/sites/fahasa/products/xh-8.jpg",
      price: "765.000 đ",
      priceNum: 765000,
      oldPrice: "850.000 đ",
      discount: "-10%",
      soldText: "Sắp hết",
      soldPercent: 89,
      href: "/product/xh-8",
      author: "Casio Japan",
      publisher: "Bitex",
      supplier: "Bitex",
      publishYear: 2026,
      pages: 1,
      coverType: "Bảo hành 7 năm",
      categorySlug: "vpp",
      categoryLabel: "VPP & Máy Tính",
      rating: 5.0,
      reviewCount: 83,
      description:
        "Máy tính khoa học thế hệ mới được Bộ GD&ĐT cho phép mang vào phòng thi, xử lý biểu thức tốc độ cao.",
    },
    {
      id: "xh-9",
      title: "Máy Tính Khoa Học Flexio - Thiên Long fx-799VN - Màu Đen",
      image: "/sites/fahasa/products/xh-9.jpg",
      price: "664.200 đ",
      priceNum: 664200,
      oldPrice: "738.000 đ",
      discount: "-10%",
      soldText: "Đã bán 64",
      soldPercent: 18,
      tag: "Mới",
      href: "/product/xh-9",
      author: "Thiên Long",
      publisher: "Thiên Long",
      supplier: "Thiên Long",
      publishYear: 2026,
      pages: 1,
      coverType: "Bảo hành 7 năm",
      categorySlug: "vpp",
      categoryLabel: "VPP & Máy Tính",
      rating: 4.8,
      reviewCount: 22,
      description:
        "Máy tính khoa học chuyên dụng cho học sinh THCS & THPT với màn hình hiển thị 4 dòng sắc nét.",
    },
    {
      id: "xh-10",
      title: "Diện Chẩn ABC",
      image: "/sites/fahasa/products/xh-10.jpg",
      price: "105.000 đ",
      priceNum: 105000,
      oldPrice: "150.000 đ",
      discount: "-30%",
      soldText: "Sắp hết",
      soldPercent: 93,
      tag: "Xu hướng",
      href: "/product/xh-10",
      author: "GS.TSKH Bùi Quốc Châu",
      publisher: "NXB Hồng Đức",
      supplier: "Saigon Books",
      publishYear: 2025,
      pages: 280,
      coverType: "Bìa mềm",
      categorySlug: "tam-ly",
      categoryLabel: "Tâm Lý Kỹ Năng",
      rating: 4.9,
      reviewCount: 31,
      description:
        "Cẩm nang hướng dẫn phương pháp chăm sóc sức khỏe chủ động Diện Chẩn dễ hiểu dành cho mọi gia đình.",
    },
  ],
  "Sách HOT - Giảm Sốc": [
    {
      id: "hot-1",
      title: "Những Tấm Lòng Cao Cả - Bìa Cứng (Ấn Bản Đặc Biệt)",
      image: "/sites/fahasa/products/fs-1.jpg",
      price: "224.250 đ",
      priceNum: 224250,
      oldPrice: "299.000 đ",
      discount: "-25%",
      soldText: "Đã bán 142",
      soldPercent: 64,
      tag: "Bán chạy",
      href: "/product/fs-1",
      categorySlug: "van-hoc",
      categoryLabel: "Văn học",
    },
    {
      id: "hot-2",
      title: "Đập Chắn Thái Bình Dương - Marguerite Duras",
      image: "/sites/fahasa/products/fs-3.jpg",
      price: "218.270 đ",
      priceNum: 218270,
      oldPrice: "299.000 đ",
      discount: "-27%",
      soldText: "Đã bán 89",
      soldPercent: 52,
      tag: "Xu hướng",
      href: "/product/fs-3",
      categorySlug: "van-hoc",
      categoryLabel: "Văn học",
    },
    {
      id: "hot-3",
      title: "Tướng Môn Độc Hậu - Tập 2",
      image: "/sites/fahasa/products/fs-4.jpg",
      price: "146.300 đ",
      priceNum: 146300,
      oldPrice: "209.000 đ",
      discount: "-30%",
      soldText: "Sắp hết",
      soldPercent: 86,
      volumeBadge: "Tập 2",
      href: "/product/fs-4",
      categorySlug: "light-novel",
      categoryLabel: "Light Novel & Manga",
    },
    {
      id: "hot-4",
      title: "Từ Đường Làng Ra Đại Lộ - Ánh Đèn Đại Lộ",
      image: "/sites/fahasa/products/fs-5.jpg",
      price: "139.300 đ",
      priceNum: 139300,
      oldPrice: "199.000 đ",
      discount: "-30%",
      soldText: "Đã bán 67",
      soldPercent: 45,
      href: "/product/fs-5",
      categorySlug: "van-hoc",
      categoryLabel: "Văn học",
    },
    {
      id: "hot-5",
      title: "Diện Chẩn ABC - Bùi Quốc Châu",
      image: "/sites/fahasa/products/xh-10.jpg",
      price: "105.000 đ",
      priceNum: 105000,
      oldPrice: "150.000 đ",
      discount: "-30%",
      soldText: "Sắp hết",
      soldPercent: 93,
      tag: "Bán chạy",
      href: "/product/xh-10",
      categorySlug: "tam-ly",
      categoryLabel: "Tâm Lý Kỹ Năng",
    },
  ],
  "Bestseller Ngoại Văn": [
    {
      id: "nv-1",
      title: "Jojo's Bizarre Adventure - Part 1: Phantom Blood - Vol 2",
      image: "/sites/fahasa/products/xh-3.jpg",
      price: "90.250 đ",
      priceNum: 90250,
      oldPrice: "95.000 đ",
      discount: "-5%",
      soldText: "Đã bán 112",
      soldPercent: 70,
      tag: "Bán chạy",
      href: "/product/xh-3",
      categorySlug: "foreign-books",
      categoryLabel: "Foreign Books",
    },
    {
      id: "nv-2",
      title: "Trading Card Game: TCG Pokemon Booster Pack",
      image: "/sites/fahasa/products/xh-7.jpg",
      price: "120.000 đ",
      priceNum: 120000,
      soldText: "Sắp hết",
      soldPercent: 91,
      tag: "Xu hướng",
      href: "/product/xh-7",
      categorySlug: "foreign-books",
      categoryLabel: "Foreign Books",
    },
    {
      id: "nv-3",
      title: "Combo Giáo Trình New HSK 1 + Sổ Tay Luyện Tập",
      image: "/sites/fahasa/products/xh-4.jpg",
      price: "325.800 đ",
      priceNum: 325800,
      oldPrice: "362.000 đ",
      discount: "-10%",
      soldText: "Đã bán 204",
      soldPercent: 78,
      href: "/product/xh-4",
      categorySlug: "ngoai-ngu",
      categoryLabel: "Góc Ngoại Ngữ",
    },
    {
      id: "nv-4",
      title: "Văn Học Cổ Điển - Con Bim Trắng Tai Đen",
      image: "/sites/fahasa/products/fs-2.jpg",
      price: "80.000 đ",
      priceNum: 80000,
      oldPrice: "100.000 đ",
      discount: "-20%",
      soldText: "Đã bán 58",
      soldPercent: 40,
      href: "/product/fs-2",
      categorySlug: "foreign-books",
      categoryLabel: "Foreign Books",
    },
    {
      id: "nv-5",
      title: "Boxset Cá Voi Đêm Bão (Collector's Edition)",
      image: "/sites/fahasa/products/xh-5.jpg",
      price: "195.000 đ",
      priceNum: 195000,
      oldPrice: "260.000 đ",
      discount: "-25%",
      soldText: "Sắp hết",
      soldPercent: 88,
      href: "/product/xh-5",
      categorySlug: "foreign-books",
      categoryLabel: "Foreign Books",
    },
  ],
};

export const CHRISTMAS_CHIPS = [
  { id: "thu-bong", label: "Thú Bông", emoji: "🎅" },
  { id: "cay-lon", label: "Cây Thông Lớn", emoji: "🎄" },
  { id: "cay-mini", label: "Cây Thông Mini", emoji: "🌲" },
  { id: "mo-hinh", label: "Mô Hình", emoji: "🎁" },
  { id: "day-treo", label: "Dây Treo Giáng Sinh", emoji: "🔔" },
];

export const CHRISTMAS_HOTSPOTS: ChristmasHotspot[] = [
  { id: "hs-1", label: "Dây Treo", x: "9%", y: "31%", productId: "xmas-4" },
  { id: "hs-2", label: "Mô Hình", x: "19%", y: "58%", productId: "xmas-4" },
  { id: "hs-3", label: "Cây Thông Mini", x: "47%", y: "43%", productId: "xmas-3" },
  { id: "hs-4", label: "Cây Thông Lớn", x: "69%", y: "31%", productId: "xmas-2" },
  { id: "hs-5", label: "Thú Nhồi Bông", x: "73%", y: "81%", productId: "xmas-1" },
];

export const CHRISTMAS_PRODUCTS = [
  {
    id: "xmas-1",
    title: "Thú Nhồi Bông Ông Già Noel 25 cm - Bông Mịn Cao Cấp",
    image: "/sites/fahasa/icons/quick-8.png",
    price: "174.600 đ",
    priceNum: 174600,
    oldPrice: "205.000 đ",
    discount: "-14%",
    soldText: "Đã bán 869",
    rating: 4.9,
    href: "/product/xmas-1",
    categorySlug: "do-choi",
    categoryLabel: "Boardgame & Quà Tặng",
  },
  {
    id: "xmas-2",
    title: "Cây Thông PE Phủ Tuyết 150 cm - Kèm Chân Sắt",
    image: "/sites/fahasa/banners/sub-4.gif",
    price: "1.347.200 đ",
    priceNum: 1347200,
    oldPrice: "1.684.000 đ",
    discount: "-20%",
    soldText: "Đã bán 8",
    rating: 5.0,
    href: "/product/xmas-2",
    categorySlug: "do-choi",
    categoryLabel: "Boardgame & Quà Tặng",
  },
  {
    id: "xmas-3",
    title: "Cây Thông Mini Phủ Tuyết 30 cm - Chaan Trang Trí Bàn",
    image: "/sites/fahasa/icons/quick-1.png",
    price: "29.600 đ",
    priceNum: 29600,
    oldPrice: "37.000 đ",
    discount: "-20%",
    soldText: "Đã bán 783",
    rating: 5.0,
    href: "/product/xmas-3",
    categorySlug: "do-choi",
    categoryLabel: "Boardgame & Quà Tặng",
  },
  {
    id: "xmas-4",
    title: "Hộp Quà Trang Trí Giáng Sinh Kèm Đèn LED Ấm Áp",
    image: "/sites/fahasa/banners/sub-3.png",
    price: "201.600 đ",
    priceNum: 201600,
    oldPrice: "252.000 đ",
    discount: "-20%",
    soldText: "Đã bán 124",
    rating: 4.8,
    href: "/product/xmas-4",
    categorySlug: "do-choi",
    categoryLabel: "Boardgame & Quà Tặng",
  },
];

export const LIMITED_EDITIONS: LimitedEditionItem[] = [
  {
    id: "lim-1",
    title: "Khâm Định Việt Sử Thông Giám Cương Mục - Ấn Bản Giới Hạn S365",
    image: "/sites/fahasa/products/lim-1.jpg",
    price: "3.900.000 đ",
    priceNum: 3900000,
    limitNote: "Phát hành giới hạn 365 bản",
    href: "/product/lim-1",
  },
  {
    id: "lim-2",
    title: "Anh Hùng Ca Odyssée - Ấn Bản Giới Hạn - Bìa Vải",
    image: "/sites/fahasa/products/fs-1.jpg",
    price: "2.250.000 đ",
    priceNum: 2250000,
    limitNote: "Phát hành giới hạn 365 bản",
    href: "/product/lim-2",
  },
  {
    id: "lim-3",
    title: "Lục Vân Tiên - Ấn Bản Giới Hạn - Bìa Vải - Phiên Bản Độc Quyền",
    image: "/sites/fahasa/products/xh-6.jpg",
    price: "1.980.000 đ",
    priceNum: 1980000,
    limitNote: "Phát hành giới hạn 500 bản",
    href: "/product/lim-3",
  },
  {
    id: "lim-4",
    title: "Truyện Kiều - Ấn Bản Giới Hạn - Bìa Vải - Phiên Bản Độc Quyền",
    image: "/sites/fahasa/products/fs-3.jpg",
    price: "1.980.000 đ",
    priceNum: 1980000,
    limitNote: "Phát hành giới hạn 500 bản",
    href: "/product/lim-4",
  },
  {
    id: "lim-5",
    title: "Thép Đã Tôi Thế Đấy - Ấn Bản Giới Hạn - Bìa Vải - Phiên Bản Sưu Tầm",
    image: "/sites/fahasa/products/fs-5.jpg",
    price: "2.070.000 đ",
    priceNum: 2070000,
    limitNote: "Phát hành giới hạn 500 bản",
    href: "/product/lim-5",
  },
];

export const BEST_SELLER_TABS = [
  "Văn học",
  "Kinh Tế",
  "Tâm Lý - Kỹ năng sống",
  "Thiếu nhi",
  "Sách học ngoại ngữ",
  "Foreign books",
  "Lịch Sử - Địa Lý - Tôn Giáo",
  "Khoa học kỹ thuật",
  "Thể loại khác",
];

export const BEST_SELLERS_BY_TAB: Record<string, BestSellerItem[]> = {
  "Văn học": [
    {
      id: "bs-1",
      rank: 1,
      title: "Trường Ca Achilles",
      author: "Madeline Miller",
      image: "/sites/fahasa/products/fs-1.jpg",
      weeklySold: 116,
      rating: 5,
      price: "139.000 đ",
      priceNum: 139000,
      href: "/product/bs-1",
      reviews: [
        {
          user: "Minh Anh",
          date: "02/04/2026",
          rating: 5,
          comment:
            '"Lâu lắm rồi mình mới đọc một truyện hay mà cuốn đến vậy. Hy vọng sẽ có nhiều tác phẩm tương tự lên hàng top nữa."',
        },
        {
          user: "Mzu",
          date: "14/07/2025",
          rating: 5,
          comment:
            '"Ối là tr mó đã nó hay mà nó ngọt nó tuyệt dì đâu á cả nhà, nguyện seeding cả đời, quá yêu luoonnnnn. Có thể nói là cuốn sách dày đầu tiên mình đọc hết"',
        },
        {
          user: "Droke Dokie",
          date: "03/04/2025",
          rating: 5,
          comment:
            '"Nếu bạn đang cảm thấy nhàm chán, xin hãy đọc Trường Ca Achilles, đây là một tác phẩm đầu tay của Madeline Miller và thật sự nó đã để lại rất nhiều giọt nước mắt và cảm xúc của tôi."',
        },
        {
          user: "Nguyễn Minh",
          date: "14/02/2025",
          rating: 5,
          comment:
            '"Một từ thôi, đỉnh nóc kịch trần, chưa bao giờ đọc cuốn nào hay mà nó xót tới vậy. Cái đoạn cuối twist đỉnh thiệt sự!"',
        },
      ],
    },
    {
      id: "bs-2",
      rank: 2,
      title: "Rừng Xanh Nước Bạc - Lấy Cảm Hứng Từ Tài Liệu Về Bộ Lạc Kogi",
      author: "Nguyễn Phong",
      image: "/sites/fahasa/products/fs-3.jpg",
      weeklySold: 74,
      rating: 5,
      price: "165.000 đ",
      priceNum: 165000,
      href: "/product/bs-2",
      reviews: [
        {
          user: "Hải Yến",
          date: "10/11/2026",
          rating: 5,
          comment:
            '"Văn phong giàu hình ảnh, đọc xong thấy bình yên và trân trọng thiên nhiên hơn rất nhiều. OrangeBook đóng gói cẩn thận, giao nhanh."',
        },
        {
          user: "Trần Quốc Bảo",
          date: "28/10/2026",
          rating: 5,
          comment: '"Sách in đẹp, giấy thơm, nội dung sâu sắc rất đáng đọc dịp cuối năm."',
        },
      ],
    },
    {
      id: "fs-2",
      rank: 3,
      title: "Người Đàn Ông Mang Tên OVE (Tái Bản)",
      author: "Fredrik Backman",
      image: "/sites/fahasa/products/fs-2.jpg",
      weeklySold: 72,
      rating: 5,
      price: "128.000 đ",
      priceNum: 128000,
      href: "/product/fs-2",
      reviews: [
        {
          user: "Thuỳ Linh",
          date: "15/09/2026",
          rating: 5,
          comment:
            '"Một câu chuyện vừa hài hước vừa cảm động về ông lão Ove cộc cằn nhưng giàu tình thương. Đọc xong rưng rưng nước mắt."',
        },
      ],
    },
    {
      id: "fs-4",
      rank: 4,
      title: "Truyện Ngắn Trong Lòng Bàn Tay - Ấn Bản Đặc Biệt S333 - Bìa Cứng",
      author: "Kawabata Yasunari",
      image: "/sites/fahasa/products/fs-4.jpg",
      weeklySold: 61,
      rating: 5,
      price: "245.000 đ",
      priceNum: 245000,
      href: "/product/fs-4",
      reviews: [
        {
          user: "Hoàng Nam",
          date: "04/12/2026",
          rating: 5,
          comment: '"Bìa cứng cực kỳ sang trọng, xứng đáng để trưng tủ sách sưu tầm."',
        },
      ],
    },
    {
      id: "fs-5",
      rank: 5,
      title: "Từ Đường Làng Ra Đại Lộ - Ánh Đèn Đại Lộ",
      author: "Tác giả Việt Nam",
      image: "/sites/fahasa/products/fs-5.jpg",
      weeklySold: 53,
      rating: 4.9,
      price: "139.300 đ",
      priceNum: 139300,
      href: "/product/fs-5",
      reviews: [
        {
          user: "Lan Phương",
          date: "01/12/2026",
          rating: 5,
          comment: '"Gần gũi, chân thật và đầy hoài niệm."',
        },
      ],
    },
  ],
};

export const FEATURED_BOOKSHELVES: CategoryTile[] = [
  { label: "Tô Màu Dán Hình Cho Bé", image: "/sites/fahasa/categories/cat-9.jpg", href: "/category/thieu-nhi" },
  { label: "Bình Yên Để Bắt Đầu", image: "/sites/fahasa/categories/cat-7.jpg", href: "/category/tam-ly" },
  { label: "Làm Chủ Đồng Tiền", image: "/sites/fahasa/categories/cat-6.jpg", href: "/category/kinh-te" },
  { label: "Về Nhà Ăn Tết", image: "/sites/fahasa/products/xh-1.jpg", href: "/category/van-hoc" },
  { label: "Tác Giả Trẻ Việt Nam", image: "/sites/fahasa/products/fs-5.jpg", href: "/category/van-hoc" },
  { label: "Truyện Thiếu Nhi", image: "/sites/fahasa/products/xh-5.jpg", href: "/category/thieu-nhi" },
  { label: "Sách chỉ bán tại OrangeBook", image: "/sites/fahasa/products/xh-6.jpg", href: "/category/kinh-te" },
  { label: "Tủ Sách Trinh Thám", image: "/sites/fahasa/categories/cat-5.jpg", href: "/category/van-hoc" },
];

export const FEATURED_COLLECTIONS: CategoryTile[] = [
  { label: "Transformers", image: "/sites/fahasa/icons/quick-8.png", href: "/category/do-choi" },
  { label: "Harry Potter", image: "/sites/fahasa/categories/cat-4.jpg", href: "/category/foreign-books" },
  { label: "Doraemon", image: "/sites/fahasa/icons/quick-10.png", href: "/category/light-novel" },
  { label: "Capybara", image: "/sites/fahasa/icons/quick-1.png", href: "/category/do-choi" },
  { label: "Conan", image: "/sites/fahasa/products/xh-3.jpg", href: "/category/light-novel" },
  { label: "One Piece", image: "/sites/fahasa/products/xh-7.jpg", href: "/category/do-choi" },
  { label: "Panda - Gấu trúc", image: "/sites/fahasa/categories/cat-10.jpg", href: "/category/do-choi" },
  { label: "Disney", image: "/sites/fahasa/categories/cat-9.jpg", href: "/category/thieu-nhi" },
];

export const BRAND_TABS = ["VPP Bình Tây", "VPP Deli", "VPP Thiên Long", "VPP Vĩnh Thịnh"];

export const BRAND_PRODUCTS: ProductItem[] = [
  {
    id: "br-1",
    title: "Máy Tính Casio FX-880BTG PLUS - Màu Đen - Chính Hãng Bitex",
    image: "/sites/fahasa/products/xh-8.jpg",
    price: "765.000 đ",
    priceNum: 765000,
    oldPrice: "850.000 đ",
    discount: "-10%",
    soldText: "Đã bán 412",
    soldPercent: 72,
    href: "/product/br-1",
    author: "Casio Japan",
    publisher: "Bitex",
    supplier: "Bitex",
    categorySlug: "vpp",
    categoryLabel: "VPP & Máy Tính",
  },
  {
    id: "br-2",
    title: "Máy Tính Khoa Học Flexio - Thiên Long fx-799VN - Màu Đen",
    image: "/sites/fahasa/products/xh-9.jpg",
    price: "664.200 đ",
    priceNum: 664200,
    oldPrice: "738.000 đ",
    discount: "-10%",
    soldText: "Đã bán 185",
    soldPercent: 48,
    href: "/product/br-2",
    author: "Thiên Long",
    publisher: "Thiên Long",
    supplier: "Thiên Long",
    categorySlug: "vpp",
    categoryLabel: "VPP & Máy Tính",
  },
  {
    id: "br-3",
    title: "Quả Địa Cầu Hành Chính Thế Giới Đường Kính 20 cm",
    image: "/sites/fahasa/categories/cat-2.jpg",
    price: "189.000 đ",
    priceNum: 189000,
    oldPrice: "235.000 đ",
    discount: "-20%",
    soldText: "Đã bán 94",
    soldPercent: 38,
    href: "/product/br-3",
    author: "OrangeBook Edu",
    publisher: "NXB Bản Đồ",
    supplier: "Vĩnh Thịnh",
    categorySlug: "vpp",
    categoryLabel: "VPP & Máy Tính",
  },
  {
    id: "br-4",
    title: "Bộ 50 Đề Minh Họa Tốt Nghiệp THPT 2027 - Môn Ngữ Văn",
    image: "/sites/fahasa/categories/cat-1.jpg",
    price: "118.000 đ",
    priceNum: 118000,
    oldPrice: "148.000 đ",
    discount: "-20%",
    soldText: "Đã bán 230",
    soldPercent: 60,
    href: "/product/br-4",
    author: "ThS. Nguyễn Thị Lan",
    publisher: "NXB Đại Học Quốc Gia",
    supplier: "Minh Long Book",
    categorySlug: "ngoai-ngu",
    categoryLabel: "Góc Ngoại Ngữ",
  },
  {
    id: "br-5",
    title: "Bộ Trò Chơi Boardgame UNO Cổ Điển Chính Hãng Mattel",
    image: "/sites/fahasa/categories/cat-10.jpg",
    price: "99.000 đ",
    priceNum: 99000,
    oldPrice: "129.000 đ",
    discount: "-23%",
    soldText: "Đã bán 520",
    soldPercent: 85,
    href: "/product/br-5",
    author: "Mattel",
    publisher: "Mattel Games",
    supplier: "Phương Nga",
    categorySlug: "do-choi",
    categoryLabel: "Boardgame & Quà Tặng",
  },
];

export const COMBO_TABS = [
  "Combo Kinh Tế",
  "Combo Sách Học Ngoại Ngữ",
  "Combo Tâm Lý - Kĩ Năng Sống",
  "Combo Văn Học",
  "Combo Thiếu Nhi",
];

export const MEGA_MENU_CATEGORIES = [
  {
    name: "Sách Trong Nước",
    slug: "van-hoc",
    groups: [
      {
        title: "Văn Học",
        items: [
          { label: "Tiểu Thuyết & Văn Học", slug: "van-hoc" },
          { label: "Light Novel & Manga", slug: "light-novel" },
          { label: "Tác Phẩm Kinh Điển", slug: "van-hoc" },
        ],
      },
      {
        title: "Kinh Tế",
        items: [
          { label: "Quản Trị - Lãnh Đạo", slug: "kinh-te" },
          { label: "Sách Kinh Tế Hay", slug: "kinh-te" },
        ],
      },
      {
        title: "Tâm Lý - Kỹ Năng Sống",
        items: [
          { label: "Kỹ Năng Sống", slug: "tam-ly" },
          { label: "Chữa Lành & Tỉnh Thức", slug: "tam-ly" },
        ],
      },
      {
        title: "Thiếu Nhi",
        items: [
          { label: "Truyện & Boxset Thiếu Nhi", slug: "thieu-nhi" },
          { label: "Sách Lịch Sử & Sưu Tầm", slug: "lich-su" },
        ],
      },
    ],
  },
  {
    name: "FOREIGN BOOKS",
    slug: "foreign-books",
    groups: [
      {
        title: "Fiction & Literature",
        items: [
          { label: "Contemporary Fiction", slug: "foreign-books" },
          { label: "Dictionaries & ELT", slug: "ngoai-ngu" },
        ],
      },
      {
        title: "Ngôn Ngữ & Chứng Chỉ",
        items: [
          { label: "Giáo Trình New HSK", slug: "ngoai-ngu" },
          { label: "Sách Tham Khảo", slug: "ngoai-ngu" },
        ],
      },
    ],
  },
  {
    name: "VPP - Dụng Cụ Học Sinh",
    slug: "vpp",
    groups: [
      {
        title: "Máy Tính Điện Tử",
        items: [
          { label: "Máy Tính Casio FX-880BTG", slug: "vpp" },
          { label: "Máy Tính Flexio Thiên Long", slug: "vpp" },
        ],
      },
      {
        title: "Dụng Cụ Học Tập",
        items: [
          { label: "Quả Địa Cầu", slug: "vpp" },
          { label: "Sách Tham Khảo 2027", slug: "ngoai-ngu" },
        ],
      },
    ],
  },
  {
    name: "Đồ Chơi & Quà Tặng",
    slug: "do-choi",
    groups: [
      {
        title: "Boardgame & Thẻ Bài",
        items: [
          { label: "UNO Cổ Điển", slug: "do-choi" },
          { label: "Pokemon TCG", slug: "do-choi" },
        ],
      },
      {
        title: "Trang Trí & Quà Tặng",
        items: [
          { label: "Quà Tặng Giáng Sinh", slug: "do-choi" },
          { label: "Gấu Bông & Đèn LED", slug: "do-choi" },
        ],
      },
    ],
  },
];

// Unified deduplicated catalog for Detail, Category, Search, Cart & Checkout
const extraLimitedProducts: ProductItem[] = LIMITED_EDITIONS.map((l) => ({
  id: l.id,
  title: l.title,
  image: l.image,
  price: l.price,
  priceNum: l.priceNum,
  soldText: l.limitNote || "Số lượng có hạn",
  soldPercent: 75,
  tag: "Bán chạy",
  href: `/product/${l.id}`,
  author: "Ấn Bản Sưu Tầm OrangeBook",
  publisher: "NXB Văn Học",
  supplier: "OrangeBook Độc Quyền",
  publishYear: 2026,
  pages: 520,
  coverType: "Bìa vải thủ công + Hộp",
  categorySlug: "lich-su",
  categoryLabel: "Sách Lịch Sử & Sưu Tầm",
  rating: 5.0,
  reviewCount: 12,
  description:
    "Ấn bản giới hạn đánh số thứ tự dành cho nhà sưu tầm, chế tác bìa vải mỹ thuật cao cấp cùng hộp bảo vệ sang trọng độc quyền tại OrangeBook.",
}));

const extraChristmasProducts: ProductItem[] = CHRISTMAS_PRODUCTS.map((x) => ({
  id: x.id,
  title: x.title,
  image: x.image,
  price: x.price,
  priceNum: x.priceNum,
  oldPrice: x.oldPrice,
  discount: x.discount,
  soldText: x.soldText,
  soldPercent: 68,
  href: `/product/${x.id}`,
  author: "OrangeHome Studio",
  publisher: "OrangeBook Lifestyle",
  supplier: "OrangeBook",
  publishYear: 2026,
  pages: 1,
  coverType: "Hộp quà trang trí",
  categorySlug: "do-choi",
  categoryLabel: "Boardgame & Quà Tặng",
  rating: x.rating,
  reviewCount: 34,
  description:
    "Phụ kiện trang trí không gian mùa lễ hội chất lượng cao, an toàn và bền đẹp từ bộ sưu tập OrangeBook Holiday.",
}));

const extraBestSellers: ProductItem[] = BEST_SELLERS_BY_TAB["Văn học"]
  .filter((b) => b.id.startsWith("bs-"))
  .map((b) => ({
    id: b.id,
    title: b.title,
    image: b.image,
    price: b.price,
    priceNum: b.priceNum,
    oldPrice: formatVND(Math.round(b.priceNum * 1.2)),
    discount: "-17%",
    soldText: `Đã bán ${b.weeklySold}/tuần`,
    soldPercent: 80,
    tag: "Bán chạy",
    href: `/product/${b.id}`,
    author: b.author,
    publisher: "NXB Văn Học",
    supplier: "Nhã Nam",
    publishYear: 2025,
    pages: 384,
    coverType: "Bìa mềm",
    categorySlug: "van-hoc",
    categoryLabel: "Văn học",
    rating: b.rating,
    reviewCount: b.reviews.length,
    reviews: b.reviews,
    description:
      "Tác phẩm đứng đầu bảng xếp hạng Best Sellers tuần tại OrangeBook với hàng trăm lượt đánh giá 5 sao từ độc giả.",
  }));

const rawCatalog: ProductItem[] = [
  ...FLASH_SALE_PRODUCTS,
  ...TRENDING_TABS["Xu Hướng Theo Ngày"],
  ...BRAND_PRODUCTS,
  ...extraLimitedProducts,
  ...extraChristmasProducts,
  ...extraBestSellers,
];

const seen = new Set<string>();
export const ALL_PRODUCTS: ProductItem[] = rawCatalog
  .filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  })
  .map((p) => ({
    ...p,
    href: `/product/${p.id}`,
    author: p.author || "Nhiều Tác Giả",
    publisher: p.publisher || "NXB Tổng Hợp",
    supplier: p.supplier || "OrangeBook",
    publishYear: p.publishYear || 2026,
    pages: p.pages || 320,
    coverType: p.coverType || "Bìa mềm",
    categorySlug: p.categorySlug || "van-hoc",
    categoryLabel: p.categoryLabel || "Văn học",
    rating: p.rating || 4.9,
    reviewCount: p.reviewCount || 18,
    description:
      p.description ||
      `${p.title} là tựa sách/sản phẩm nổi bật được độc giả yêu thích nhất trên hệ thống nhà sách trực tuyến OrangeBook.vn.`,
    reviews: p.reviews || [
      {
        user: "Minh Anh",
        date: "10/12/2026",
        rating: 5,
        comment: "Đóng gói chắc chắn, sách mới nguyên seal, giao hàng rất nhanh!",
      },
      {
        user: "Quốc Bảo",
        date: "04/12/2026",
        rating: 5,
        comment: "Sản phẩm đúng mô tả, giá ưu đãi tốt tại OrangeBook.",
      },
    ],
  }));

export function getProductById(id: string): ProductItem | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(slug: string): ProductItem[] {
  if (!slug || slug === "all") return ALL_PRODUCTS;
  if (slug === "flash-sale") {
    return ALL_PRODUCTS.filter(
      (p) => p.id.startsWith("fs-") || Boolean(p.discount)
    );
  }
  return ALL_PRODUCTS.filter((p) => p.categorySlug === slug);
}
