import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thuật Số",
  description: "Tử Vi Đẩu Số · Kỳ Môn Độn Giáp · Bát Tự",
};

function BottomNav() {
  const tabs = [
    { href: "/ziwei", label: "Tử Vi", icon: "紫" },
    { href: "/bazi", label: "Bát Tự", icon: "八" },
    { href: "/qimen", label: "Kỳ Môn", icon: "奇" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t"
      style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
      <div className="max-w-lg mx-auto flex justify-around items-center h-14">
        {tabs.map((t) => (
          <Link key={t.href} href={t.href}
            className="flex flex-col items-center gap-0.5 px-4 py-1 text-xs transition-colors hover:text-amber-400"
            style={{ color: "var(--text-secondary)" }}>
            <span className="text-lg">{t.icon}</span>
            <span>{t.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen">
        {/* Top header */}
        <header className="sticky top-0 z-40 border-b backdrop-blur-sm"
          style={{ background: "var(--bg-secondary)", borderColor: "var(--border-color)" }}>
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold tracking-wide"
                style={{ color: "var(--text-primary)" }}>
                Thuật <span style={{ color: "var(--accent-red)" }}>Số</span>
              </span>
            </Link>
            <div className="hidden md:flex gap-6 text-sm"
              style={{ color: "var(--text-secondary)" }}>
              <Link href="/ziwei" className="hover:text-amber-400 transition-colors">Tử Vi</Link>
              <Link href="/bazi" className="hover:text-amber-400 transition-colors">Bát Tự</Link>
              <Link href="/qimen" className="hover:text-amber-400 transition-colors">Kỳ Môn</Link>
            </div>
          </div>
        </header>

        <main className="pb-16">{children}</main>

        <BottomNav />
      </body>
    </html>
  );
}
