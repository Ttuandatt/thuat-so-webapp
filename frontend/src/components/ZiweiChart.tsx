"use client";

import {
  STAR_VIET, PALACE_VIET, BRANCH_VIET, STEM_VIET,
  BRIGHTNESS_VIET, SIHUA_VIET,
  toViet, ganzhiViet,
} from "@/lib/han-viet";

/* ── Ngũ Hành color map (dark theme) ── */
const WUXING_COLORS: Record<string, string> = {
  金: "var(--star-kim)",
  木: "var(--star-moc)",
  水: "var(--star-thuy)",
  火: "var(--star-hoa)",
  土: "var(--star-tho)",
};

const STAR_WUXING: Record<string, string> = {
  紫微: "土", 天机: "木", 太阳: "火", 武曲: "金", 天同: "水", 廉贞: "火",
  天府: "土", 太阴: "水", 贪狼: "水", 巨门: "水", 天相: "水", 天梁: "土",
  七杀: "金", 破军: "水",
  文昌: "金", 文曲: "水", 左辅: "土", 右弼: "水",
  天魁: "火", 天钺: "火", 禄存: "土", 擎羊: "金", 陀罗: "金",
  火星: "火", 铃星: "火", 地空: "火", 地劫: "火", 天马: "火",
  天刑: "火", 天姚: "水", 红鸾: "水", 天喜: "水", 天哭: "金", 天虚: "土",
  龙池: "水", 凤阁: "土", 天空: "火", 孤辰: "火", 寡宿: "火",
  蜚廉: "火", 破碎: "火", 华盖: "土", 咸池: "水",
  天官: "土", 天福: "土", 天厨: "火", 天巫: "火", 天月: "火", 阴煞: "火",
  台辅: "土", 封诰: "土", 天才: "木", 天寿: "土",
  天伤: "火", 天使: "火", 三台: "土", 八座: "土", 恩光: "火", 天贵: "土",
  解神: "土", 截空1: "火", 截空2: "火",
  长生: "土", 沐浴: "水", 冠带: "金", 临官: "火", 帝旺: "火",
  衰: "土", 病: "土", 死: "金", 墓: "土", 绝: "金", 胎: "火", 养: "土",
  博士: "土", 力士: "火", 青龙: "木", 小耗: "火", 将军: "金", 奏书: "金",
  飞廉: "火", 喜神: "火", 病符: "土", 大耗: "火", 伏兵: "金", 官府: "土",
  天罗: "火", 地网: "火", 天医: "土",
  // Thái Tuế 12 thần
  太岁: "火", 晦气: "火", 丧门: "火", 贯索: "火", 官符: "火", 岁破: "火",
  龙德: "土", 白虎: "金", 天德: "火", 吊客: "火",
};

interface Star {
  name: string;
  brightness?: string;
  sihua?: string | null;
}

interface Palace {
  name: string;
  branch: string;
  stem: string;
  ganzhi: string;
  nayin?: string;
  is_shen_gong: boolean;
  major_stars: Star[];
  minor_stars: Star[];
  adjective_stars: string[];
  decadal: { start_age: number; end_age: number };
  has_tuan?: boolean;
  has_triet?: boolean;
}

interface ZiweiData {
  _name?: string;
  normalized_input: { gender: string; civil_solar_datetime: string; calendar_type: string };
  calendar: {
    lunar_text: string; year_ganzhi: string; hour_branch: string;
    chart_month: number; lunar_year: number; lunar_month: number; lunar_day: number;
  };
  chart: {
    ming_gong: { branch: string; ganzhi: string };
    shen_gong: { branch: string; palace: string };
    wuxing_ju: { name: string; number: number };
    ming_zhu: string; shen_zhu: string;
    decadal_direction: string;
    cach_cuc?: string | null;
    year_sihua: { type: string; star: string; branch: string; palace: string }[];
    palaces: Palace[];
    self_check: Record<string, unknown>;
  };
  horoscope?: {
    query_year: number; nominal_age: number;
    yearly: {
      ganzhi: string; ming_branch: string; ming_on_natal_palace: string;
      sihua: { type: string; star: string; branch: string; palace: string }[];
      liunian_stars?: Record<string, string[]>;
    };
    decadal: {
      ganzhi: string; natal_palace: string; start_age: number; end_age: number;
      sihua: { type: string; star: string; branch: string; palace: string }[];
    } | null;
  };
  warnings: string[];
}

function starColor(name: string): string {
  return WUXING_COLORS[STAR_WUXING[name] || ""] || "var(--text-secondary)";
}

function sihuaShort(type: string): { text: string; color: string } | null {
  const map: Record<string, { text: string; color: string }> = {
    化禄: { text: "Lộc", color: "var(--star-moc)" },
    化权: { text: "Quyền", color: "var(--star-hoa)" },
    化科: { text: "Khoa", color: "var(--star-thuy)" },
    化忌: { text: "Kỵ", color: "#a855f7" },
  };
  return map[type] || null;
}

function StarLine({ star, isMajor = false }: { star: Star; isMajor?: boolean }) {
  const name = STAR_VIET[star.name] || star.name;
  const color = starColor(star.name);
  const brightness = star.brightness ? BRIGHTNESS_VIET[star.brightness]?.[0] || star.brightness : "";
  const sh = star.sihua ? sihuaShort(star.sihua) : null;

  if (isMajor) {
    return (
      <div className="font-bold text-xs leading-tight" style={{ color }}>
        +{name}
        {brightness && <span className="font-normal opacity-70"> ({brightness})</span>}
        {sh && <span className="ml-0.5 font-bold" style={{ color: sh.color }}> {sh.text}</span>}
      </div>
    );
  }
  return (
    <span className="text-[10px] leading-tight" style={{ color }}>
      {name}
      {brightness && <span className="opacity-60"> ({brightness})</span>}
      {sh && <span className="font-bold ml-0.5" style={{ color: sh.color }}>{sh.text}</span>}
    </span>
  );
}

function SmallStar({ name }: { name: string }) {
  return (
    <div className="text-[9px] leading-tight" style={{ color: starColor(name) }}>
      {STAR_VIET[name] || name}
    </div>
  );
}

function PalaceCell({ palace, isMing, isShen, isCurrentDecadal, liunianStars }: {
  palace: Palace; isMing: boolean; isShen: boolean; isCurrentDecadal: boolean;
  liunianStars?: string[];
}) {
  const palaceName = PALACE_VIET[palace.name] || palace.name;
  const stemV = STEM_VIET[palace.stem] || palace.stem;
  const branchV = BRANCH_VIET[palace.branch] || palace.branch;

  return (
    <div
      className="border flex flex-col min-h-[140px] md:min-h-[170px] relative overflow-hidden"
      style={{
        background: isMing ? "rgba(192,57,43,0.08)" : "var(--bg-cell)",
        borderColor: isCurrentDecadal ? "var(--accent-gold)" : "var(--border-color)",
        borderWidth: isCurrentDecadal ? "2px" : "1px",
      }}
    >
      {/* Top row: branch + palace name + age */}
      <div className="flex items-start justify-between px-1 pt-1">
        <span className="text-[9px] font-mono" style={{ color: "var(--text-muted)" }}>
          {stemV[0]}.{branchV}
          {palace.nayin && (
            <span style={{ color: WUXING_COLORS[palace.nayin] || "var(--text-muted)" }}> {palace.nayin === "金" ? "Kim" : palace.nayin === "木" ? "Mộc" : palace.nayin === "水" ? "Thủy" : palace.nayin === "火" ? "Hỏa" : "Thổ"}</span>
          )}
        </span>
        <span className="text-[10px] font-semibold text-center flex-1" style={{
          color: isMing ? "var(--accent-red)" : "var(--accent-gold)",
        }}>
          {palaceName}
          {isShen && <span className="text-[8px] ml-0.5" style={{ color: "var(--star-thuy)" }}>&lt;THÂN&gt;</span>}
        </span>
        <span className="text-[9px]" style={{ color: "var(--text-muted)" }}>
          {palace.decadal.start_age}
        </span>
      </div>

      {/* 3-column body: minor | major | adjective */}
      <div className="flex-1 grid grid-cols-[1fr_auto_1fr] gap-0 px-0.5 mt-0.5">
        {/* LEFT: minor stars */}
        <div className="flex flex-col items-start gap-0 overflow-hidden">
          {palace.minor_stars.map((s) => (
            <div key={s.name} className="text-[9px] leading-tight" style={{ color: starColor(s.name) }}>
              {STAR_VIET[s.name] || s.name}
              {s.sihua && (() => { const sh = sihuaShort(s.sihua!); return sh ? <span className="font-bold" style={{ color: sh.color }}> {sh.text}</span> : null; })()}
            </div>
          ))}
        </div>

        {/* CENTER: major stars */}
        <div className="flex flex-col items-center gap-0 px-1">
          {palace.major_stars.map((s) => (
            <StarLine key={s.name} star={s} isMajor />
          ))}
        </div>

        {/* RIGHT: adjective stars */}
        <div className="flex flex-col items-end gap-0 overflow-hidden">
          {palace.adjective_stars.map((s) => (
            <SmallStar key={s} name={s} />
          ))}
        </div>
      </div>

      {/* Lưu niên stars */}
      {liunianStars && liunianStars.length > 0 && (
        <div className="flex flex-wrap gap-x-1.5 px-1 pt-0.5 mt-0.5" style={{ borderTop: "1px dashed var(--border-color)" }}>
          {liunianStars.map((s) => (
            <span key={s} className="text-[9px] italic" style={{ color: "var(--accent-gold)" }}>
              L.{STAR_VIET[s] || s}
            </span>
          ))}
        </div>
      )}

      {/* Bottom: Đại Vận info */}
      <div className="mt-auto pt-0.5 pb-0.5 px-1 text-[8px] flex justify-between" style={{ color: "var(--text-muted)" }}>
        <span>Th.{Math.floor(palace.decadal.start_age / 10) + 1}</span>
        <span>ĐH {palace.decadal.start_age}–{palace.decadal.end_age}</span>
      </div>

      {/* Ming badge */}
      {isMing && (
        <div className="absolute top-0 right-0 text-[8px] font-bold px-1 py-0.5"
          style={{ background: "var(--accent-red)", color: "#fff" }}>
          MỆNH
        </div>
      )}

      {/* Tuần/Triệt markers */}
      {(palace.has_tuan || palace.has_triet) && (
        <div className="absolute bottom-0 left-0 flex gap-0.5">
          {palace.has_tuan && (
            <span className="text-[7px] font-bold px-0.5" style={{ background: "#4a3d32", color: "var(--star-thuy)" }}>Tuần</span>
          )}
          {palace.has_triet && (
            <span className="text-[7px] font-bold px-0.5" style={{ background: "#4a3d32", color: "var(--star-hoa)" }}>Triệt</span>
          )}
        </div>
      )}
    </div>
  );
}

export default function ZiweiChart({ data }: { data: ZiweiData }) {
  const { chart, calendar, horoscope } = data;
  const palaceByBranch: Record<string, Palace> = {};
  chart.palaces.forEach((p) => { palaceByBranch[p.branch] = p; });

  const currentDecadalBranch = horoscope?.decadal
    ? chart.palaces.find((p) => p.name === horoscope.decadal!.natal_palace)?.branch
    : null;

  const liunianByBranch = horoscope?.yearly?.liunian_stars || {};

  const renderCell = (branch: string) => {
    const palace = palaceByBranch[branch];
    if (!palace) return <div className="border" style={{ borderColor: "var(--border-color)", background: "var(--bg-cell)" }} />;
    return (
      <PalaceCell
        palace={palace}
        isMing={branch === chart.ming_gong.branch}
        isShen={palace.is_shen_gong}
        isCurrentDecadal={branch === currentDecadalBranch}
        liunianStars={liunianByBranch[branch]}
      />
    );
  };

  const genderViet = data.normalized_input.gender === "男" ? "Nam" : "Nữ";
  const directionViet = chart.decadal_direction === "顺行" ? "Dương Nam" : "Dương Nữ";

  return (
    <div className="space-y-3">
      {/* 4×4 Grid */}
      <div className="grid grid-cols-4 gap-0 overflow-hidden rounded-lg border"
        style={{ borderColor: "var(--border-color)" }}>
        {/* Row 0: Tỵ Ngọ Mùi Thân */}
        {renderCell("巳")}
        {renderCell("午")}
        {renderCell("未")}
        {renderCell("申")}

        {/* Row 1: Thìn, center, Dậu */}
        {renderCell("辰")}
        <div className="col-span-2 row-span-2 border p-3 flex flex-col items-center justify-center"
          style={{ borderColor: "var(--border-color)", background: "var(--bg-secondary)" }}>
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold tracking-wider">
              Tử Vi <span style={{ color: "var(--accent-red)" }}>Đẩu Số</span>
            </div>
            {data._name && (
              <div className="text-sm font-semibold" style={{ color: "var(--accent-gold)" }}>{data._name}</div>
            )}

            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs text-left"
              style={{ color: "var(--text-secondary)" }}>
              <span style={{ color: "var(--text-muted)" }}>Năm:</span>
              <span style={{ color: "var(--accent-gold)" }}>{calendar.lunar_year}</span>

              <span style={{ color: "var(--text-muted)" }}>Tháng:</span>
              <span>{calendar.lunar_month} ({calendar.chart_month})</span>

              <span style={{ color: "var(--text-muted)" }}>Ngày:</span>
              <span>{calendar.lunar_day}</span>

              <span style={{ color: "var(--text-muted)" }}>Giờ:</span>
              <span>{toViet(calendar.hour_branch.replace("时", ""))}</span>

              <span style={{ color: "var(--text-muted)" }}>Âm dương:</span>
              <span>{directionViet} ({chart.decadal_direction === "顺行" ? "âm dương thuận lý" : "âm dương nghịch lý"})</span>

              <span style={{ color: "var(--text-muted)" }}>Bản mệnh:</span>
              <span>{chart.wuxing_ju.name}</span>

              <span style={{ color: "var(--text-muted)" }}>Chủ mệnh:</span>
              <span>{toViet(chart.ming_zhu)}</span>

              <span style={{ color: "var(--text-muted)" }}>Chủ thân:</span>
              <span>{toViet(chart.shen_zhu)}</span>

              <span style={{ color: "var(--text-muted)" }}>Thân cư:</span>
              <span>{PALACE_VIET[chart.shen_gong.palace] || chart.shen_gong.palace}</span>

              {chart.cach_cuc && (<>
                <span style={{ color: "var(--text-muted)" }}>Cách cục:</span>
                <span style={{ color: "var(--accent-gold)" }}>{chart.cach_cuc}</span>
              </>)}
            </div>

            {/* Năm xem info */}
            {horoscope && (
              <div className="text-[10px] mt-1 pt-1 border-t space-y-0.5"
                style={{ borderColor: "var(--border-color)", color: "var(--text-muted)" }}>
                <div>Năm xem: <span style={{ color: "var(--text-secondary)" }}>
                  {ganzhiViet(horoscope.yearly.ganzhi)} ({horoscope.query_year}), {horoscope.nominal_age} tuổi
                </span></div>
                {horoscope.decadal && (
                  <div>Đại hạn: <span style={{ color: "var(--text-secondary)" }}>
                    {ganzhiViet(horoscope.decadal.ganzhi)} ({horoscope.decadal.start_age}–{horoscope.decadal.end_age})
                  </span></div>
                )}
              </div>
            )}

            {/* Tứ Hóa năm sinh */}
            <div className="flex flex-wrap justify-center gap-2 text-[10px] mt-1">
              {chart.year_sihua.map((sh) => {
                const sv = SIHUA_VIET[sh.type];
                return (
                  <span key={sh.type} style={{ color: sihuaShort(sh.type)?.color || "var(--text-secondary)" }}>
                    {sv?.short || sh.type} {toViet(sh.star)}→{PALACE_VIET[sh.palace] || sh.palace}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
        {renderCell("酉")}

        {/* Row 2: Mão, center continues, Tuất */}
        {renderCell("卯")}
        {renderCell("戌")}

        {/* Row 3: Dần Sửu Tý Hợi */}
        {renderCell("寅")}
        {renderCell("丑")}
        {renderCell("子")}
        {renderCell("亥")}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-[10px] px-2" style={{ color: "var(--text-muted)" }}>
        <span>Ngũ hành:</span>
        {[["Kim", "var(--star-kim)"], ["Mộc", "var(--star-moc)"], ["Thủy", "var(--star-thuy)"], ["Hỏa", "var(--star-hoa)"], ["Thổ", "var(--star-tho)"]].map(([n, c]) => (
          <span key={n} style={{ color: c as string }}>■ {n}</span>
        ))}
        <span className="ml-2">| <b>+Tên</b> = Chính tinh</span>
        <span>| <i style={{ color: "var(--accent-gold)" }}>L.Tên</i> = Lưu niên</span>
        <span>| <span style={{ color: "var(--star-thuy)" }}>Tuần</span> <span style={{ color: "var(--star-hoa)" }}>Triệt</span></span>
      </div>

      {/* Lưu niên Tứ Hóa */}
      {horoscope && (
        <div className="rounded-lg border p-3 text-xs"
          style={{ background: "var(--bg-card)", borderColor: "var(--border-color)" }}>
          <div className="flex flex-wrap justify-center gap-3">
            <span style={{ color: "var(--text-muted)" }}>Lưu niên {horoscope.query_year}:</span>
            {horoscope.yearly.sihua.map((sh) => {
              const sv = SIHUA_VIET[sh.type];
              return (
                <span key={sh.type} className="font-medium"
                  style={{ color: sihuaShort(sh.type)?.color || "var(--text-secondary)" }}>
                  Lưu {sv?.short || sh.type} {toViet(sh.star)}→{PALACE_VIET[sh.palace] || sh.palace}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
