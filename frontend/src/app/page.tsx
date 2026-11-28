import Link from "next/link";

const tools = [
  {
    name: "Tử Vi Đẩu Số",
    href: "/ziwei",
    desc: "Lá số 12 cung, chính tinh, phụ tinh, tứ hóa, đại vận, lưu niên",
    icon: "紫",
    color: "bg-purple-600",
  },
  {
    name: "Kỳ Môn Độn Giáp",
    href: "/qimen",
    desc: "Bàn 9 cung, bát môn, cửu tinh, bát thần, thiên bàn, địa bàn",
    icon: "奇",
    color: "bg-emerald-600",
  },
  {
    name: "Bát Tự",
    href: "/bazi",
    desc: "Tứ trụ, thập thần, đại vận, lưu niên, ngũ hành (sắp ra mắt)",
    icon: "八",
    color: "bg-amber-600",
  },
];

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-3">
          <span className="text-amber-600">術</span>數
        </h1>
        <p className="text-stone-500 text-lg">
          Công cụ tính toán thuật số phương Đông
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {tools.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="group block rounded-xl border border-stone-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-stone-300 transition-all"
          >
            <div
              className={`w-12 h-12 ${t.color} text-white rounded-lg flex items-center justify-center text-xl font-bold mb-4 group-hover:scale-110 transition-transform`}
            >
              {t.icon}
            </div>
            <h2 className="text-lg font-semibold mb-2">{t.name}</h2>
            <p className="text-sm text-stone-500">{t.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
