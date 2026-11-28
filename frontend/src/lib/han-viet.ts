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
  // Ất cấp tinh
  天刑: "Thiên Hình", 天姚: "Thiên Diêu",
  红鸾: "Hồng Loan", 天喜: "Thiên Hỷ", 天哭: "Thiên Khốc", 天虚: "Thiên Hư",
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
