import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thuật Số",
  description: "Tử Vi Đẩu Số · Kỳ Môn Độn Giáp · Bát Tự",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-stone-50 text-stone-900">
        <nav className="bg-stone-800 text-stone-100 shadow-md">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-8">
            <Link href="/" className="text-xl font-bold tracking-wide">
              <span className="text-amber-400">術</span>數
            </Link>
            <div className="flex gap-6 text-sm">
              <Link href="/ziwei" className="hover:text-amber-300 transition-colors">
                Tử Vi Đẩu Số
              </Link>
              <Link href="/qimen" className="hover:text-amber-300 transition-colors">
                Kỳ Môn Độn Giáp
              </Link>
              <Link href="/bazi" className="hover:text-amber-300 transition-colors">
                Bát Tự
              </Link>
            </div>
          </div>
        </nav>
        <main className="flex-1">{children}</main>
        <footer className="bg-stone-800 text-stone-400 text-center py-4 text-xs mt-8">
          Thuật Số &mdash; Công cụ hỗ trợ nghiên cứu thuật số phương Đông
        </footer>
      </body>
    </html>
  );
}
