"use client";

import {
  STAR_VIET, PALACE_VIET, BRANCH_VIET, STEM_VIET,
  BRIGHTNESS_VIET, SIHUA_VIET, WUXING_VIET,
  toViet, ganzhiViet, ganzhiShort,
} from "@/lib/han-viet";

/* ── Ngũ Hành color map ── */
const WUXING_COLORS: Record<string, string> = {
  金: "text-yellow-700",
  木: "text-green-700",
  水: "text-blue-700",
  火: "text-red-600",
  土: "text-amber-700",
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
  const color = WUXING_COLORS[wuxing] || "text-stone-700";
  const name = STAR_VIET[star.name] || star.name;
  const sh = star.sihua ? SIHUA_VIET[star.sihua] : null;

  return (
    <span className={`inline-flex items-baseline gap-0.5 ${isMajor ? "font-bold text-xs" : "text-[10px]"} ${color}`}>
      {name}
      {star.brightness && (
        <span className="text-[8px] text-stone-400 font-normal">
          ({BRIGHTNESS_VIET[star.brightness]?.[0] || star.brightness})
        </span>
      )}
      {sh && (
        <span className={`text-[10px] font-bold ${sh.color}`}>
          {sh.short}
        </span>
      )}
    </span>
  );
}

function PalaceCell({ palace, isMing, isCurrentDecadal }: {
  palace: Palace;
  isMing: boolean;
  isCurrentDecadal: boolean;
}) {
  const palaceName = PALACE_VIET[palace.name] || palace.name;
  const stemViet = STEM_VIET[palace.stem] || palace.stem;
  const branchViet = BRANCH_VIET[palace.branch] || palace.branch;

  return (
    <div
      className={`border border-stone-300 p-1 flex flex-col justify-between h-full min-h-[150px] text-[11px] relative
        ${isMing ? "bg-purple-50/60" : "bg-white"}
        ${isCurrentDecadal ? "ring-2 ring-amber-400 ring-inset" : ""}
      `}
    >
      {/* Top-left: Can Chi of cung */}
      <div className="flex items-start justify-between mb-0.5">
        <span className="text-[9px] text-stone-400 font-mono">
          {stemViet.charAt(0)}.{branchViet}
        </span>
        <span className="text-[9px] text-stone-400">
          ĐH {palace.decadal.start_age}–{palace.decadal.end_age}
        </span>
      </div>

      {/* Stars section */}
      <div className="flex-1 space-y-0.5">
        {/* Major stars */}
        <div className="flex flex-wrap gap-x-1.5 gap-y-0.5">
          {palace.major_stars.map((s) => (
            <StarTag key={s.name} star={s} isMajor />
          ))}
        </div>
        {/* Minor stars */}
        {palace.minor_stars.length > 0 && (
          <div className="flex flex-wrap gap-x-1 gap-y-0">
            {palace.minor_stars.map((s) => (
              <StarTag key={s.name} star={s} />
            ))}
          </div>
        )}
        {/* Adjective stars */}
        {palace.adjective_stars.length > 0 && (
          <div className="flex flex-wrap gap-x-1 text-[9px] text-stone-400">
            {palace.adjective_stars.map((s) => (
              <span key={s}>{STAR_VIET[s] || s}</span>
            ))}
          </div>
        )}
      </div>

      {/* Bottom: Palace name */}
      <div className="mt-auto pt-1 border-t border-stone-200">
        <div className="flex items-center justify-between">
          <span className={`font-bold text-xs ${isMing ? "text-purple-700" : "text-stone-700"}`}>
            {palaceName}
            {palace.is_shen_gong && <span className="text-amber-600 ml-0.5">(Thân)</span>}
          </span>
          <span className="text-[9px] text-stone-400">{ganzhiViet(palace.ganzhi)}</span>
        </div>
      </div>

      {/* Ming marker */}
      {isMing && (
        <div className="absolute top-0 right-0.5 text-[9px] text-purple-600 font-bold bg-purple-100 px-1 rounded-bl">
          Mệnh
        </div>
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

  const currentDecadalBranch = horoscope?.decadal
    ? chart.palaces.find((p) => p.name === horoscope.decadal!.natal_palace)?.branch
    : null;

  const renderCell = (branch: string) => {
    const palace = palaceByBranch[branch];
    if (!palace) return <div className="border border-stone-200 bg-stone-50" />;
    return (
      <PalaceCell
        palace={palace}
        isMing={branch === chart.ming_gong.branch}
        isCurrentDecadal={branch === currentDecadalBranch}
      />
    );
  };

  const genderViet = data.normalized_input.gender === "男" ? "Nam" : "Nữ";
  const directionViet = chart.decadal_direction === "顺行" ? "Thuận hành" : "Nghịch hành";

  return (
    <div className="space-y-3">
      {/* Info panel */}
      <div className="bg-white border border-stone-300 rounded-lg p-3 text-sm space-y-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-stone-400 text-xs">Mệnh Cung</div>
            <div className="font-semibold">{ganzhiViet(chart.ming_gong.ganzhi)}</div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">Thân Cung</div>
            <div className="font-semibold">
              {PALACE_VIET[chart.shen_gong.palace] || chart.shen_gong.palace}
              ({BRANCH_VIET[chart.shen_gong.branch] || chart.shen_gong.branch})
            </div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">Ngũ Hành Cục</div>
            <div className="font-semibold">{chart.wuxing_ju.name}</div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">{directionViet}</div>
            <div className="font-semibold">
              Mệnh chủ {toViet(chart.ming_zhu)} · Thân chủ {toViet(chart.shen_zhu)}
            </div>
          </div>
        </div>

        <div className="text-xs text-center text-stone-500 border-t border-stone-100 pt-2">
          {ganzhiViet(calendar.year_ganzhi)} niên ·{" "}
          Tháng {calendar.lunar_month} ngày {calendar.lunar_day} ·{" "}
          {toViet(calendar.hour_branch.replace("时", ""))} thời ·{" "}
          {genderViet} mệnh
        </div>

        {/* Tứ Hóa năm sinh */}
        <div className="flex justify-center gap-3 text-xs flex-wrap">
          {chart.year_sihua.map((sh) => {
            const sv = SIHUA_VIET[sh.type];
            return (
              <span key={sh.type} className={sv?.color || ""}>
                {sv?.short || sh.type} {toViet(sh.star)}→{PALACE_VIET[sh.palace] || sh.palace}
              </span>
            );
          })}
        </div>

        {/* Lưu niên / Đại vận */}
        {horoscope && (
          <div className="border-t border-stone-100 pt-2 text-xs text-center space-y-1">
            <div className="text-stone-500">
              Lưu niên {horoscope.query_year} · {ganzhiViet(horoscope.yearly.ganzhi)} ·{" "}
              Tuổi {horoscope.nominal_age} ·{" "}
              Mệnh tại {PALACE_VIET[horoscope.yearly.ming_on_natal_palace] || horoscope.yearly.ming_on_natal_palace}
            </div>
            {horoscope.decadal && (
              <div className="text-stone-400">
                Đại hạn {ganzhiViet(horoscope.decadal.ganzhi)}
                ({horoscope.decadal.start_age}–{horoscope.decadal.end_age}) ·{" "}
                tại {PALACE_VIET[horoscope.decadal.natal_palace] || horoscope.decadal.natal_palace}
              </div>
            )}
            <div className="flex justify-center gap-2 flex-wrap">
              {horoscope.yearly.sihua.map((sh) => {
                const sv = SIHUA_VIET[sh.type];
                return (
                  <span key={sh.type} className={`${sv?.color || ""} font-medium`}>
                    Lưu {sv?.short || sh.type} {toViet(sh.star)}→{PALACE_VIET[sh.palace] || sh.palace}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 4×4 Grid */}
      <div className="grid grid-cols-4 gap-0 border border-stone-400 overflow-hidden rounded-lg">
        {/* Row 0: Tỵ Ngọ Mùi Thân */}
        {renderCell("巳")}
        {renderCell("午")}
        {renderCell("未")}
        {renderCell("申")}

        {/* Row 1: Thìn, center, Dậu */}
        {renderCell("辰")}
        <div className="col-span-2 row-span-2 border border-stone-300 bg-stone-50 flex items-center justify-center p-4">
          <div className="text-center space-y-1.5">
            <div className="text-3xl font-bold tracking-wider">
              <span className="text-amber-600">Thuật</span>{" "}
              <span className="text-stone-700">Số</span>
            </div>
            <div className="text-xs text-stone-400">Tử Vi Đẩu Số Mệnh Bàn</div>
            <div className="text-xs text-stone-500 mt-2">
              {ganzhiViet(calendar.year_ganzhi)} niên · Tháng {calendar.lunar_month} ngày {calendar.lunar_day}
            </div>
            <div className="text-xs text-stone-500">
              {genderViet} mệnh · {chart.wuxing_ju.name}
            </div>
          </div>
        </div>
        {renderCell("酉")}

        {/* Row 2: Mão, (center continues), Tuất */}
        {renderCell("卯")}
        {renderCell("戌")}

        {/* Row 3: Dần Sửu Tý Hợi */}
        {renderCell("寅")}
        {renderCell("丑")}
        {renderCell("子")}
        {renderCell("亥")}
      </div>
    </div>
  );
}
