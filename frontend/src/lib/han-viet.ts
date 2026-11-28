/** Hán → Việt mappings for Tử Vi Đẩu Số */

export const STAR_VIET: Record<string, string> = {
  // 14 chính tinh
  紫微: "Tử Vi", 天机: "Thiên Cơ", 太阳: "Thái Dương", 武曲: "Vũ Khúc",
  天同: "Thiên Đồng", 廉贞: "Liêm Trinh", 天府: "Thiên Phủ", 太阴: "Thái Âm",
  贪狼: "Tham Lang", 巨门: "Cự Môn", 天相: "Thiên Tướng", 天梁: "Thiên Lương",
  七杀: "Thất Sát", 破军: "Phá Quân",
  // Phụ tinh (giáp cấp)
  文昌: "Văn Xương", 文曲: "Văn Khúc", 左辅: "Tả Phụ", 右弼: "Hữu Bật",
  天魁: "Thiên Khôi", 天钺: "Thiên Việt", 禄存: "Lộc Tồn",
  擎羊: "Kình Dương", 陀罗: "Đà La", 火星: "Hỏa Tinh", 铃星: "Linh Tinh",
  地空: "Địa Không", 地劫: "Địa Kiếp", 天马: "Thiên Mã",
  // Ất cấp tinh (tháng)
  天刑: "Thiên Hình", 天姚: "Thiên Diêu",
  天巫: "Thiên Vu", 天月: "Thiên Nguyệt", 阴煞: "Âm Sát", 解神: "Giải Thần",
  // Ất cấp tinh (năm chi)
  红鸾: "Hồng Loan", 天喜: "Thiên Hỷ", 天哭: "Thiên Khốc", 天虚: "Thiên Hư",
  龙池: "Long Trì", 凤阁: "Phượng Các", 天空: "Thiên Không",
  孤辰: "Cô Thần", 寡宿: "Quả Tú",
  蜚廉: "Phi Liêm", 破碎: "Phá Toái", 华盖: "Hoa Cái", 咸池: "Hàm Trì",
  // Ất cấp tinh (năm can)
  天官: "Thiên Quan", 天福: "Thiên Phúc", 天厨: "Thiên Trù",
  //截空
  截空1: "Triệt 1", 截空2: "Triệt 2",
  // Ất cấp tinh (giờ)
  台辅: "Thai Phụ", 封诰: "Phong Cáo",
  // Ất cấp tinh (mệnh/thân)
  天才: "Thiên Tài", 天寿: "Thiên Thọ",
  // Bính cấp tinh
  天伤: "Thiên Thương", 天使: "Thiên Sứ",
  三台: "Tam Thai", 八座: "Bát Tọa", 恩光: "Ân Quang", 天贵: "Thiên Quý",
  // Trường Sinh 12 thần
  长生: "Trường Sinh", 沐浴: "Mộc Dục", 冠带: "Quan Đới", 临官: "Lâm Quan",
  帝旺: "Đế Vượng", 衰: "Suy", 病: "Bệnh", 死: "Tử", 墓: "Mộ",
  绝: "Tuyệt", 胎: "Thai", 养: "Dưỡng",
  // Bác Sĩ 12 thần
  博士: "Bác Sĩ", 力士: "Lực Sĩ", 青龙: "Thanh Long", 小耗: "Tiểu Hao",
  将军: "Tướng Quân", 奏书: "Tấu Thư", 飞廉: "Phi Liêm BS", 喜神: "Hỷ Thần",
  病符: "Bệnh Phù", 大耗: "Đại Hao", 伏兵: "Phục Binh", 官府: "Quan Phủ",
  // Thiên La Địa Võng + Thiên Y
  天罗: "Thiên La", 地网: "Địa Võng", 天医: "Thiên Y",
  // Thái Tuế 12 thần (lưu niên)
  太岁: "Thái Tuế", 晦气: "Hối Khí", 丧门: "Tang Môn", 贯索: "Quán Sách",
  官符: "Quan Phù", 岁破: "Tuế Phá", 龙德: "Long Đức", 白虎: "Bạch Hổ",
  天德: "Thiên Đức", 吊客: "Điếu Khách",
};

export const PALACE_VIET: Record<string, string> = {
  命宫: "Mệnh", 兄弟: "Huynh Đệ", 夫妻: "Phu Thê", 子女: "Tử Nữ",
  财帛: "Tài Bạch", 疾厄: "Tật Ách", 迁移: "Thiên Di", 交友: "Giao Hữu",
  官禄: "Quan Lộc", 田宅: "Điền Trạch", 福德: "Phúc Đức", 父母: "Phụ Mẫu",
};

export const BRANCH_VIET: Record<string, string> = {
  子: "Tý", 丑: "Sửu", 寅: "Dần", 卯: "Mão",
  辰: "Thìn", 巳: "Tỵ", 午: "Ngọ", 未: "Mùi",
  申: "Thân", 酉: "Dậu", 戌: "Tuất", 亥: "Hợi",
};

export const STEM_VIET: Record<string, string> = {
  甲: "Giáp", 乙: "Ất", 丙: "Bính", 丁: "Đinh", 戊: "Mậu",
  己: "Kỷ", 庚: "Canh", 辛: "Tân", 壬: "Nhâm", 癸: "Quý",
};

export const BRIGHTNESS_VIET: Record<string, string> = {
  庙: "Miếu", 旺: "Vượng", 得地: "Đắc", 利: "Lợi",
  平: "Bình", 不得地: "Bất", 落陷: "Hãm",
  得: "Đắc", 不: "Bất", 陷: "Hãm",
};

export const BRIGHTNESS_SHORT: Record<string, string> = {
  庙: "M", 旺: "V", 得地: "Đ", 利: "L",
  平: "B", 不得地: "H", 落陷: "H",
  得: "Đ", 不: "H", 陷: "H",
};

export const SIHUA_VIET: Record<string, { label: string; short: string; color: string }> = {
  化禄: { label: "Hóa Lộc", short: "Lộc", color: "text-green-600" },
  化权: { label: "Hóa Quyền", short: "Quyền", color: "text-red-600" },
  化科: { label: "Hóa Khoa", short: "Khoa", color: "text-blue-600" },
  化忌: { label: "Hóa Kỵ", short: "Kỵ", color: "text-purple-600" },
};

export const WUXING_VIET: Record<string, string> = {
  金: "Kim", 木: "Mộc", 水: "Thủy", 火: "Hỏa", 土: "Thổ",
};

export function toViet(han: string): string {
  return STAR_VIET[han] || PALACE_VIET[han] || BRANCH_VIET[han] || STEM_VIET[han] || han;
}

export function ganzhiViet(ganzhi: string): string {
  if (ganzhi.length !== 2) return ganzhi;
  return (STEM_VIET[ganzhi[0]] || ganzhi[0]) + " " + (BRANCH_VIET[ganzhi[1]] || ganzhi[1]);
}

export function ganzhiShort(ganzhi: string): string {
  if (ganzhi.length !== 2) return ganzhi;
  const s = STEM_VIET[ganzhi[0]] || ganzhi[0];
  const b = BRANCH_VIET[ganzhi[1]] || ganzhi[1];
  return s.charAt(0) + "." + b;
}
