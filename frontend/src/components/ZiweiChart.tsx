"use client";

/* ── Ngũ Hành color map ── */
const WUXING_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  金: { bg: "bg-yellow-50", text: "text-yellow-700", border: "border-yellow-300" },
  木: { bg: "bg-green-50", text: "text-green-700", border: "border-green-300" },
  水: { bg: "bg-blue-50", text: "text-blue-700", border: "border-blue-300" },
  火: { bg: "bg-red-50", text: "text-red-700", border: "border-red-300" },
  土: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-300" },
};

/* Star to wuxing mapping */
const STAR_WUXING: Record<string, string> = {
  紫微: "土", 天机: "木", 太阳: "火", 武曲: "金", 天同: "水", 廉贞: "火",
  天府: "土", 太阴: "水", 贪狼: "水", 巨门: "水", 天相: "水", 天梁: "土",
  七杀: "金", 破军: "水",
  文昌: "金", 文曲: "水", 左辅: "土", 右弼: "水",
  天魁: "火", 天钺: "火", 禄存: "土", 擎羊: "金", 陀罗: "金",
  火星: "火", 铃星: "火", 地空: "火", 地劫: "火", 天马: "火",
};

const SIHUA_MARK: Record<string, string> = { 化禄: "禄", 化权: "权", 化科: "科", 化忌: "忌" };
const SIHUA_COLOR: Record<string, string> = {
  化禄: "text-green-600", 化权: "text-red-600", 化科: "text-blue-600", 化忌: "text-purple-600",
};

const BRIGHTNESS_DISPLAY: Record<string, string> = {
  庙: "廟", 旺: "旺", 得: "得", 利: "利", 平: "平", 不: "不", 陷: "陷",
};

/* 4×4 grid positions: outer ring of 12 cells + center 4 cells
   The traditional layout maps 12 cung to outer ring positions.
   Grid positions (row, col) 0-indexed:
   Row0: 巳(0,0) 午(0,1) 未(0,2) 申(0,3)
   Row1: 辰(1,0) [center] [center] 酉(1,3)
   Row2: 卯(2,0) [center] [center] 戌(2,3)
   Row3: 寅(3,0) 丑(3,1) 子(3,2) 亥(3,3)
*/

const BRANCH_GRID: Record<string, [number, number]> = {
  巳: [0, 0], 午: [0, 1], 未: [0, 2], 申: [0, 3],
  辰: [1, 0], 酉: [1, 3],
  卯: [2, 0], 戌: [2, 3],
  寅: [3, 0], 丑: [3, 1], 子: [3, 2], 亥: [3, 3],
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
  is_shen_gong: boolean;
  major_stars: Star[];
  minor_stars: Star[];
  adjective_stars: string[];
  decadal: { start_age: number; end_age: number };
}

interface ZiweiData {
  normalized_input: {
    gender: string;
    civil_solar_datetime: string;
    calendar_type: string;
  };
  calendar: {
    lunar_text: string;
    year_ganzhi: string;
    hour_branch: string;
    chart_month: number;
    lunar_year: number;
    lunar_month: number;
    lunar_day: number;
  };
  chart: {
    ming_gong: { branch: string; ganzhi: string };
    shen_gong: { branch: string; palace: string };
    wuxing_ju: { name: string; number: number };
    ming_zhu: string;
    shen_zhu: string;
    decadal_direction: string;
    year_sihua: { type: string; star: string; branch: string; palace: string }[];
    palaces: Palace[];
    self_check: Record<string, unknown>;
  };
  horoscope?: {
    query_year: number;
    nominal_age: number;
    yearly: {
      ganzhi: string;
      ming_branch: string;
      ming_on_natal_palace: string;
      sihua: { type: string; star: string; branch: string; palace: string }[];
    };
    decadal: {
      ganzhi: string;
      natal_palace: string;
      start_age: number;
      end_age: number;
      sihua: { type: string; star: string; branch: string; palace: string }[];
    } | null;
  };
  warnings: string[];
}

function StarTag({ star, isMajor = false }: { star: Star; isMajor?: boolean }) {
  const wuxing = STAR_WUXING[star.name] || "";
  const colors = WUXING_COLORS[wuxing] || { text: "text-stone-700" };

  return (
    <span className={`inline-flex items-center gap-0.5 ${isMajor ? "font-semibold text-xs" : "text-[10px]"} ${colors.text}`}>
      {star.name}
      {star.brightness && (
        <span className="text-[9px] text-stone-400">
          {BRIGHTNESS_DISPLAY[star.brightness] || star.brightness}
        </span>
      )}
      {star.sihua && (
        <span className={`text-[10px] font-bold ${SIHUA_COLOR[star.sihua] || ""}`}>
          {SIHUA_MARK[star.sihua] || star.sihua}
        </span>
      )}
    </span>
  );
}

function PalaceCell({ palace, isMing }: { palace: Palace; isMing: boolean }) {
  return (
    <div
      className={`border border-stone-300 p-1.5 flex flex-col justify-between h-full min-h-[140px] text-[11px] relative ${
        isMing ? "bg-purple-50 border-purple-400" : "bg-white"
      }`}
    >
      {/* Top: Stars */}
      <div className="space-y-0.5">
        <div className="flex flex-wrap gap-x-1.5 gap-y-0">
          {palace.major_stars.map((s) => (
            <StarTag key={s.name} star={s} isMajor />
          ))}
        </div>
        <div className="flex flex-wrap gap-x-1 gap-y-0">
          {palace.minor_stars.map((s) => (
            <StarTag key={s.name} star={s} />
          ))}
        </div>
        {palace.adjective_stars.length > 0 && (
          <div className="flex flex-wrap gap-x-1 text-[9px] text-stone-400">
            {palace.adjective_stars.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom: Palace info */}
      <div className="mt-auto pt-1 border-t border-stone-200">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-stone-700">
            {palace.name}
            {palace.is_shen_gong && <span className="text-amber-600 ml-0.5">(身)</span>}
          </span>
          <span className="text-[9px] text-stone-400">{palace.ganzhi}</span>
        </div>
        <div className="text-[9px] text-stone-400">
          大限 {palace.decadal.start_age}–{palace.decadal.end_age}
        </div>
      </div>

      {/* Ming marker */}
      {isMing && (
        <div className="absolute top-0.5 right-1 text-[9px] text-purple-600 font-bold">命</div>
      )}
    </div>
  );
}

export default function ZiweiChart({ data }: { data: ZiweiData }) {
  const { chart, calendar, horoscope } = data;
  const palaceByBranch: Record<string, Palace> = {};
  chart.palaces.forEach((p) => {
    palaceByBranch[p.branch] = p;
  });

  const renderCell = (branch: string) => {
    const palace = palaceByBranch[branch];
    if (!palace) return <div className="border border-stone-200 bg-stone-100" />;
    return <PalaceCell palace={palace} isMing={branch === chart.ming_gong.branch} />;
  };

  return (
    <div className="space-y-4">
      {/* Center info panel above the grid on mobile, integrated on desktop */}
      <div className="bg-white border border-stone-300 rounded-lg p-4 text-sm space-y-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-stone-400 text-xs">命宮</div>
            <div className="font-semibold">{chart.ming_gong.ganzhi}</div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">身宮</div>
            <div className="font-semibold">{chart.shen_gong.palace}({chart.shen_gong.branch})</div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">五行局</div>
            <div className="font-semibold">{chart.wuxing_ju.name}</div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">{chart.decadal_direction}</div>
            <div className="font-semibold">命主{chart.ming_zhu} · 身主{chart.shen_zhu}</div>
          </div>
        </div>

        <div className="text-xs text-center text-stone-500 border-t border-stone-100 pt-2">
          {calendar.lunar_text} · {calendar.year_ganzhi}年 · {calendar.hour_branch} ·{" "}
          {data.normalized_input.gender === "男" ? "♂ 男" : "♀ 女"}
        </div>

        {/* Year Sihua */}
        <div className="flex justify-center gap-3 text-xs">
          {chart.year_sihua.map((sh) => (
            <span key={sh.type} className={SIHUA_COLOR[sh.type]}>
              {SIHUA_MARK[sh.type]} {sh.star}→{sh.palace}
            </span>
          ))}
        </div>

        {/* Horoscope info if present */}
        {horoscope && (
          <div className="border-t border-stone-100 pt-2 text-xs text-center space-y-1">
            <div className="text-stone-500">
              流年 {horoscope.query_year} · {horoscope.yearly.ganzhi} · 虚岁 {horoscope.nominal_age} ·
              命在{horoscope.yearly.ming_on_natal_palace}
            </div>
            {horoscope.decadal && (
              <div className="text-stone-400">
                大限 {horoscope.decadal.ganzhi}({horoscope.decadal.start_age}–{horoscope.decadal.end_age}) ·
                在{horoscope.decadal.natal_palace}
              </div>
            )}
            <div className="flex justify-center gap-2">
              {horoscope.yearly.sihua.map((sh) => (
                <span key={sh.type} className={`${SIHUA_COLOR[sh.type]} font-medium`}>
                  流{SIHUA_MARK[sh.type]} {sh.star}→{sh.palace}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4×4 Grid */}
      <div className="grid grid-cols-4 gap-0 border border-stone-400 overflow-hidden rounded-lg">
        {/* Row 0: 巳 午 未 申 */}
        {renderCell("巳")}
        {renderCell("午")}
        {renderCell("未")}
        {renderCell("申")}

        {/* Row 1: 辰, center-top-left, center-top-right, 酉 */}
        {renderCell("辰")}
        <div className="col-span-2 row-span-2 border border-stone-300 bg-stone-50 flex items-center justify-center p-4">
          <div className="text-center space-y-1">
            <div className="text-2xl font-bold text-stone-700">
              <span className="text-amber-600">術</span>數
            </div>
            <div className="text-xs text-stone-400">紫微斗數命盤</div>
            <div className="text-xs text-stone-500 mt-2">
              {calendar.year_ganzhi}年 {calendar.lunar_text}
            </div>
            <div className="text-xs text-stone-500">
              {data.normalized_input.gender === "男" ? "男命" : "女命"} · {chart.wuxing_ju.name}
            </div>
          </div>
        </div>
        {renderCell("酉")}

        {/* Row 2: 卯, (center continues), 戌 */}
        {renderCell("卯")}
        {renderCell("戌")}

        {/* Row 3: 寅 丑 子 亥 */}
        {renderCell("寅")}
        {renderCell("丑")}
        {renderCell("子")}
        {renderCell("亥")}
      </div>
    </div>
  );
}
