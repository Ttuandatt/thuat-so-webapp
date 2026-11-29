"use client";

import { useState, useEffect } from "react";
import { fetchZiweiChart, fetchZiweiInterpret } from "@/lib/api";
import ZiweiChart from "@/components/ZiweiChart";
import ZiweiInterpretation from "@/components/ZiweiInterpretation";

function parseParams() {
  if (typeof window === "undefined") return null;
  const sp = new URLSearchParams(window.location.search);
  if (!sp.get("year")) return null;
  return {
    name: sp.get("name") || "",
    year: +(sp.get("year") || 2004),
    month: +(sp.get("month") || 9),
    day: +(sp.get("day") || 11),
    hour: +(sp.get("hour") || 3),
    minute: +(sp.get("minute") || 15),
    calendar_type: (sp.get("cal") || "solar") as "solar" | "lunar",
    gender: (sp.get("gender") || "male") as "male" | "female",
    query_year: +(sp.get("qy") || new Date().getFullYear()),
  };
}

const DEFAULTS = {
  name: "", year: 2004, month: 9, day: 11, hour: 3, minute: 15,
  calendar_type: "solar" as const, gender: "male" as const, query_year: 2026,
};

export default function ZiweiPage() {
  const [form, setForm] = useState(DEFAULTS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [chartData, setChartData] = useState<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [interpretData, setInterpretData] = useState<any>(null);

  // Auto-submit if URL has params
  useEffect(() => {
    const fromUrl = parseParams();
    if (fromUrl) {
      setForm(fromUrl);
      handleSubmitDirect(fromUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSubmitDirect(f: typeof form) {
    setLoading(true);
    setError("");
    try {
      const [data, interp] = await Promise.all([
        fetchZiweiChart(f),
        fetchZiweiInterpret(f),
      ]);
      if (f.name) data._name = f.name;
      setChartData(data);
      setInterpretData(interp);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Update URL params
    const params = new URLSearchParams();
    if (form.name) params.set("name", form.name);
    params.set("year", String(form.year));
    params.set("month", String(form.month));
    params.set("day", String(form.day));
    params.set("hour", String(form.hour));
    params.set("minute", String(form.minute));
    params.set("cal", form.calendar_type);
    params.set("gender", form.gender);
    params.set("qy", String(form.query_year));
    window.history.replaceState(null, "", `?${params.toString()}`);
    await handleSubmitDirect(form);
  };

  const inputClass =
    "w-full px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-700/50 border transition-colors"
  const inputStyle = {
    background: "var(--bg-cell)",
    borderColor: "var(--border-color)",
    color: "var(--text-primary)",
  };

  return (
    <div className="max-w-7xl mx-auto px-3 py-4">
      <h1 className="text-xl font-bold mb-3">
        Lập lá số <span style={{ color: "var(--accent-red)" }}>tử vi</span>
      </h1>

      <form
        onSubmit={handleSubmit}
        className="rounded-xl border p-4 mb-4"
        style={{ background: "var(--bg-card)", borderColor: "var(--border-color)" }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Họ tên</label>
            <input type="text" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Tùy chọn"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Ngày</label>
            <input type="number" min={1} max={31} value={form.day}
              onChange={(e) => setForm({ ...form, day: +e.target.value })}
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Tháng</label>
            <input type="number" min={1} max={12} value={form.month}
              onChange={(e) => setForm({ ...form, month: +e.target.value })}
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Năm</label>
            <input type="number" value={form.year}
              onChange={(e) => setForm({ ...form, year: +e.target.value })}
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Giờ sinh</label>
            <input type="text" value={`${String(form.hour).padStart(2, "0")}:${String(form.minute).padStart(2, "0")}`}
              onChange={(e) => {
                const [h, m] = e.target.value.split(":").map(Number);
                if (!isNaN(h)) setForm({ ...form, hour: h, minute: isNaN(m) ? 0 : m });
              }}
              placeholder="HH:MM"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Lịch</label>
            <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
              <button type="button"
                onClick={() => setForm({ ...form, calendar_type: "solar" })}
                className="flex-1 px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  background: form.calendar_type === "solar" ? "var(--accent-red)" : "var(--bg-cell)",
                  color: form.calendar_type === "solar" ? "#fff" : "var(--text-secondary)",
                }}>
                Dương
              </button>
              <button type="button"
                onClick={() => setForm({ ...form, calendar_type: "lunar" })}
                className="flex-1 px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  background: form.calendar_type === "lunar" ? "var(--accent-red)" : "var(--bg-cell)",
                  color: form.calendar_type === "lunar" ? "#fff" : "var(--text-secondary)",
                }}>
                Âm
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Giới tính</label>
            <div className="flex rounded-lg overflow-hidden border" style={{ borderColor: "var(--border-color)" }}>
              <button type="button"
                onClick={() => setForm({ ...form, gender: "male" })}
                className="flex-1 px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  background: form.gender === "male" ? "var(--accent-red)" : "var(--bg-cell)",
                  color: form.gender === "male" ? "#fff" : "var(--text-secondary)",
                }}>
                Nam
              </button>
              <button type="button"
                onClick={() => setForm({ ...form, gender: "female" })}
                className="flex-1 px-3 py-2 text-xs font-medium transition-colors"
                style={{
                  background: form.gender === "female" ? "var(--accent-red)" : "var(--bg-cell)",
                  color: form.gender === "female" ? "#fff" : "var(--text-secondary)",
                }}>
                Nữ
              </button>
            </div>
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: "var(--text-muted)" }}>Năm xem</label>
            <input type="number" value={form.query_year}
              onChange={(e) => setForm({ ...form, query_year: +e.target.value })}
              className={inputClass} style={inputStyle} />
          </div>
        </div>
        <div className="mt-3 flex justify-end">
          <button type="submit" disabled={loading}
            className="px-6 py-2 rounded-lg text-sm font-medium text-white transition-colors disabled:opacity-50"
            style={{ background: "var(--accent-red)" }}>
            {loading ? "Đang tính..." : "Lập lá số"}
          </button>
        </div>
        {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
      </form>

      {chartData && <ZiweiChart data={chartData} />}
      {interpretData && <ZiweiInterpretation data={interpretData} />}
    </div>
  );
}
