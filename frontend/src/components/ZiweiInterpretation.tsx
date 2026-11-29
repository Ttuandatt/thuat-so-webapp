"use client";

import { useState } from "react";
import { PALACE_VIET, STAR_VIET, SIHUA_VIET } from "@/lib/han-viet";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function Section({ section }: { section: any }) {
  const [open, setOpen] = useState(section.type === "ming_overview");

  return (
    <div className="border rounded-lg overflow-hidden" style={{ borderColor: "var(--border-color)" }}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 flex items-center justify-between text-left transition-colors"
        style={{ background: open ? "var(--bg-secondary)" : "var(--bg-card)" }}
      >
        <span className="text-sm font-semibold" style={{ color: "var(--accent-gold)" }}>
          {section.title}
        </span>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>
          {open ? "▲" : "▼"}
        </span>
      </button>

      {open && (
        <div className="px-4 py-3 space-y-3 text-sm" style={{ background: "var(--bg-card)", color: "var(--text-secondary)" }}>
          {section.type === "ming_overview" && <MingOverview content={section.content} />}
          {section.type === "year_sihua" && <SihuaSection content={section.content} />}
          {section.type === "pattern" && <PatternSection content={section.content} />}
          {section.type === "core_palaces" && <CorePalaces content={section.content} />}
          {section.type === "fortune" && <FortuneSection content={section.content} />}
          {section.type === "disclaimer" && (
            <p className="text-xs italic" style={{ color: "var(--text-muted)" }}>{section.content}</p>
          )}
        </div>
      )}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function MingOverview({ content }: { content: any[] }) {
  return (
    <div className="space-y-3">
      {content.map((s, i) => (
        <div key={i} className="space-y-1">
          <div className="font-semibold" style={{ color: "var(--accent-red)" }}>{s.star}</div>
          {s.keywords && <div className="text-xs"><span style={{ color: "var(--text-muted)" }}>Từ khóa:</span> {s.keywords}</div>}
          {s.traits && <div className="text-xs"><span style={{ color: "var(--text-muted)" }}>Ưu điểm:</span> {s.traits}</div>}
          {s.weakness && <div className="text-xs"><span style={{ color: "var(--text-muted)" }}>Nhược điểm:</span> {s.weakness}</div>}
          {s.in_palace && <div className="text-xs"><span style={{ color: "var(--text-muted)" }}>Tại Mệnh:</span> {s.in_palace}</div>}
          {s.brightness && <div className="text-xs"><span style={{ color: "var(--text-muted)" }}>Miếu vượng:</span> {s.brightness}</div>}
        </div>
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function SihuaSection({ content }: { content: any[] }) {
  const colorMap: Record<string, string> = {
    "化禄": "var(--star-moc)",
    "化权": "var(--star-hoa)",
    "化科": "var(--star-thuy)",
    "化忌": "#a855f7",
  };
  return (
    <div className="space-y-2">
      {content.map((sh, i) => (
        <div key={i} className="flex gap-2 items-start">
          <span className="font-semibold text-xs shrink-0" style={{ color: colorMap[sh.type] || "var(--text-secondary)" }}>
            {SIHUA_VIET[sh.type]?.short || sh.type}
          </span>
          <span className="text-xs">
            {STAR_VIET[sh.star] || sh.star} → {PALACE_VIET[sh.palace] || sh.palace}
            {sh.meaning && <span style={{ color: "var(--text-muted)" }}> — {sh.meaning}</span>}
          </span>
        </div>
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PatternSection({ content }: { content: any }) {
  const catColor = content.category === "cát" ? "var(--star-moc)"
    : content.category === "khóa đề" ? "var(--star-hoa)"
    : "var(--accent-gold)";
  return (
    <div>
      <span className="text-xs px-2 py-0.5 rounded" style={{ background: catColor, color: "#fff" }}>
        {content.category === "cát" ? "Cát cách" : content.category === "khóa đề" ? "Khóa đề" : "Biến động"}
      </span>
      <p className="mt-2 text-xs leading-relaxed">{content.description}</p>
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CorePalaces({ content }: { content: any[] }) {
  return (
    <div className="space-y-3">
      {content.map((p, i) => (
        <div key={i}>
          <div className="font-semibold text-xs mb-1" style={{ color: "var(--accent-gold)" }}>
            {p.label}
          </div>
          <ul className="space-y-0.5 ml-3">
            {p.stars.map((note: string, j: number) => (
              <li key={j} className="text-xs leading-relaxed list-disc" style={{ color: "var(--text-secondary)" }}>
                {note}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function FortuneSection({ content }: { content: any }) {
  return (
    <div className="space-y-3">
      {content.decadal && (
        <div>
          <div className="font-semibold text-xs mb-1" style={{ color: "var(--accent-gold)" }}>
            Đại Hạn ({content.decadal.age_range} tuổi) — {PALACE_VIET[content.decadal.palace] || content.decadal.palace}
          </div>
          {content.decadal.sihua_notes.length > 0 ? (
            <ul className="space-y-0.5 ml-3">
              {content.decadal.sihua_notes.map((note: string, i: number) => (
                <li key={i} className="text-xs list-disc">{note}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Không có tứ hóa đại hạn đặc biệt</p>
          )}
        </div>
      )}
      {content.yearly && (
        <div>
          <div className="font-semibold text-xs mb-1" style={{ color: "var(--accent-gold)" }}>
            Lưu Niên {content.yearly.query_year} ({content.yearly.age} tuổi) — Mệnh tại {PALACE_VIET[content.yearly.ming_palace] || content.yearly.ming_palace}
          </div>
          {content.yearly.sihua_notes.length > 0 ? (
            <ul className="space-y-0.5 ml-3">
              {content.yearly.sihua_notes.map((note: string, i: number) => (
                <li key={i} className="text-xs list-disc">{note}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>Không có tứ hóa lưu niên đặc biệt</p>
          )}
        </div>
      )}
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ZiweiInterpretation({ data }: { data: any }) {
  if (!data?.sections?.length) return null;

  return (
    <div className="mt-6 space-y-2">
      <h2 className="text-lg font-bold mb-3">
        Luận giải <span style={{ color: "var(--accent-red)" }}>mệnh bàn</span>
      </h2>
      {data.sections.map((section: any, i: number) => (
        <Section key={i} section={section} />
      ))}
    </div>
  );
}
