"use client";

export default function BaziPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-center">
      <div className="text-5xl mb-6 opacity-30">八字</div>
      <h1 className="text-2xl font-bold mb-3">
        Bát Tự <span style={{ color: "var(--accent-red)" }}>Tứ Trụ</span>
      </h1>
      <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
        Tính năng Bát Tự đang được phát triển.
        <br />
        Sẽ bao gồm: tứ trụ, thập thần, đại vận, lưu niên, ngũ hành.
      </p>
      <div className="inline-block rounded-lg px-6 py-3 text-sm border"
        style={{
          background: "var(--bg-card)",
          borderColor: "var(--border-color)",
          color: "var(--accent-gold)",
        }}>
        Sắp ra mắt
      </div>
    </div>
  );
}
