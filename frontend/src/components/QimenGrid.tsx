"use client";

/* ── Ngũ hành palace colors ── */
const ELEMENT_COLORS: Record<string, { bg: string; border: string }> = {
  木: { bg: "bg-green-50", border: "border-green-300" },
  火: { bg: "bg-red-50", border: "border-red-300" },
  土: { bg: "bg-amber-50", border: "border-amber-300" },
  金: { bg: "bg-yellow-50", border: "border-yellow-300" },
  水: { bg: "bg-blue-50", border: "border-blue-300" },
};

/* 九宫 grid layout: map palace_no to grid position (row, col) 0-indexed
   4 | 9 | 2
   3 | 5 | 7
   8 | 1 | 6
*/
const PALACE_GRID: Record<number, [number, number]> = {
  4: [0, 0], 9: [0, 1], 2: [0, 2],
  3: [1, 0], 5: [1, 1], 7: [1, 2],
  8: [2, 0], 1: [2, 1], 6: [2, 2],
};

interface StemRelation {
  stems: string;
  relation: string;
}

interface QimenPalace {
  palace: number;
  name: string;
  direction: string;
  trigram: string;
  element: string;
  earth_stem: string | null;
  sky_stem: string | null;
  sky_stems: string[];
  stem_relation: StemRelation | null;
  hosted_sky_stem: string | null;
  hosted_stem_relation: StemRelation | null;
  star: string | null;
  hosted_star: string | null;
  star_element: string | null;
  star_palace_relation: string | null;
  door: string | null;
  door_element: string | null;
  door_palace_relation: string | null;
  god: string | null;
  is_center: boolean;
  hosts_center: boolean;
  hosts_center_sky: boolean;
  hosting_note: string | null;
}

interface QimenData {
  normalized_input: {
    question_type: string | null;
    question_goal: string | null;
    calendar_type: string;
    timezone: string;
  };
  calendar: {
    solar: { ymd_hms: string };
    lunar: {
      year: number;
      month: number;
      day: number;
      month_text: string;
      day_text: string;
    };
    jieqi: {
      active_jie: string;
      next_jie: string | null;
    };
  };
  ganzhi: {
    year: string;
    month: string;
    day: string;
    time: string;
  };
  chart: {
    dun_type: string;
    yuan: string;
    ju_number: number;
    xunshou: string;
    hidden_yi: string | null;
    kongwang: string[];
    kongwang_palaces: number[];
    zhifu: { star: string; palace: number };
    zhishi: { door: string; palace: number };
    detected_patterns: string[];
    palaces: QimenPalace[];
  };
  warnings: string[];
}

function PalaceCell({ palace }: { palace: QimenPalace }) {
  const elemColor = ELEMENT_COLORS[palace.element] || { bg: "bg-stone-50", border: "border-stone-300" };

  if (palace.is_center) {
    return (
      <div className={`${elemColor.bg} ${elemColor.border} border p-2 flex flex-col items-center justify-center min-h-[130px]`}>
        <div className="text-lg font-bold text-stone-600">中五</div>
        <div className="text-xs text-stone-400">{palace.trigram} · {palace.element}</div>
        {palace.hosting_note && (
          <div className="text-[9px] text-stone-400 mt-1 text-center">{palace.hosting_note}</div>
        )}
      </div>
    );
  }

  return (
    <div className={`${elemColor.bg} ${elemColor.border} border p-1.5 flex flex-col justify-between min-h-[130px] text-[11px]`}>
      {/* Top section: God + Star */}
      <div className="space-y-0.5">
        {/* Row 1: God */}
        {palace.god && (
          <div className="text-purple-600 font-medium text-xs">{palace.god}</div>
        )}
        {/* Row 2: Star + sky stem(s) */}
        <div className="flex items-center justify-between">
          <span className="text-blue-700 font-semibold text-xs">
            {palace.star}
            {palace.hosted_star && <span className="text-blue-400">({palace.hosted_star})</span>}
          </span>
          <span className="text-stone-500">
            {palace.sky_stems.join("")}
          </span>
        </div>
        {/* Row 3: Door */}
        {palace.door && (
          <div className="text-emerald-700 font-semibold text-xs">{palace.door}</div>
        )}
      </div>

      {/* Stem relation */}
      {palace.stem_relation && (
        <div className="text-[9px] text-stone-400">
          {palace.stem_relation.stems} {palace.stem_relation.relation}
        </div>
      )}

      {/* Bottom: Palace info */}
      <div className="mt-auto pt-1 border-t border-stone-200/60">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-stone-600 text-xs">
            {palace.direction}{palace.name}
          </span>
          <span className="text-[9px] text-stone-400">
            {palace.trigram} · {palace.element}
          </span>
        </div>
        <div className="text-[9px] text-stone-400">
          地盤: {palace.earth_stem || "—"}
        </div>
      </div>
    </div>
  );
}

export default function QimenGrid({ data }: { data: QimenData }) {
  const { chart, calendar, ganzhi } = data;

  // Sort palaces into grid order
  const palaceByNo: Record<number, QimenPalace> = {};
  chart.palaces.forEach((p) => {
    palaceByNo[p.palace] = p;
  });

  // Grid order: row by row
  const gridOrder = [4, 9, 2, 3, 5, 7, 8, 1, 6];

  return (
    <div className="space-y-4">
      {/* Info panel */}
      <div className="bg-white border border-stone-300 rounded-lg p-4 text-sm space-y-2">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-center">
          <div>
            <div className="text-stone-400 text-xs">遁局</div>
            <div className="font-semibold">
              {chart.dun_type} · {chart.yuan} · {chart.ju_number}局
            </div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">旬首</div>
            <div className="font-semibold">{chart.xunshou}</div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">值符</div>
            <div className="font-semibold">
              {chart.zhifu.star}(宮{chart.zhifu.palace})
            </div>
          </div>
          <div>
            <div className="text-stone-400 text-xs">值使</div>
            <div className="font-semibold">
              {chart.zhishi.door}(宮{chart.zhishi.palace})
            </div>
          </div>
        </div>

        <div className="text-xs text-center text-stone-500 border-t border-stone-100 pt-2">
          {ganzhi.year} · {ganzhi.month} · {ganzhi.day} · {ganzhi.time} ·{" "}
          {calendar.jieqi.active_jie} · {calendar.solar.ymd_hms}
        </div>

        {chart.kongwang.length > 0 && (
          <div className="text-xs text-center text-orange-600">
            空亡: {chart.kongwang.join("、")}
            {chart.hidden_yi && <span className="ml-2">暗乙: {chart.hidden_yi}</span>}
          </div>
        )}

        {chart.detected_patterns.length > 0 && (
          <div className="text-xs text-center text-purple-600">
            格局: {chart.detected_patterns.join("、")}
          </div>
        )}
      </div>

      {/* 3×3 Grid */}
      <div className="grid grid-cols-3 gap-0 border border-stone-400 overflow-hidden rounded-lg">
        {gridOrder.map((no) => {
          const palace = palaceByNo[no];
          if (!palace) return <div key={no} className="border border-stone-200 bg-stone-100 min-h-[130px]" />;
          return <PalaceCell key={no} palace={palace} />;
        })}
      </div>
    </div>
  );
}
