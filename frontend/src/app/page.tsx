import Link from "next/link";

const tools = [
  {
    name: "Tử Vi Đẩu Số",
    href: "/ziwei",
    desc: "Lá số 12 cung, chính tinh, phụ tinh, tứ hóa, đại vận, lưu niên",
    icon: "紫",
  },
  {
    name: "Bát Tự Tứ Trụ",
    href: "/bazi",
    desc: "Tứ trụ, thập thần, đại vận, lưu niên, ngũ hành",
    icon: "八",
  },
  {
    name: "Kỳ Môn Độn Giáp",
    href: "/qimen",
    desc: "Bàn 9 cung, bát môn, cửu tinh, bát thần",
    icon: "奇",
  },
];

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-2">
          Thuật <span style={{ color: "var(--accent-red)" }}>Số</span>
        </h1>
        <p className="text-sm" style={{ color: "var(--text-muted)" }}>
          Công cụ tính toán thuật số phương Đông
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group block rounded-xl border p-6 transition-all hover:border-amber-700/50"
            style={{
              background: "var(--bg-card)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="text-3xl mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
              {t.icon}
            </div>
            <h2 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
              {t.name}
            </h2>
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
