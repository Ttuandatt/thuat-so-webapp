"use client";

import { useState } from "react";
import { fetchZiweiChart } from "@/lib/api";
import ZiweiChart from "@/components/ZiweiChart";

export default function ZiweiPage() {
  const [form, setForm] = useState({
    year: 2004,
    month: 9,
    day: 11,
    hour: 3,
    minute: 15,
    calendar_type: "solar" as "solar" | "lunar",
    gender: "male" as "male" | "female",
    query_year: 2026,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [chartData, setChartData] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await fetchZiweiChart(form);
      setChartData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-stone-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent";

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">
        <span className="text-purple-600">Tử Vi</span> Đẩu Số
      </h1>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-stone-200 rounded-xl p-4 mb-6 shadow-sm"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
          <div>
            <label className="block text-xs text-stone-500 mb-1">Năm</label>
            <input
              type="number"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: +e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Tháng</label>
            <input
              type="number"
              min={1}
              max={12}
              value={form.month}
              onChange={(e) => setForm({ ...form, month: +e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Ngày</label>
            <input
              type="number"
              min={1}
              max={31}
              value={form.day}
              onChange={(e) => setForm({ ...form, day: +e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Giờ</label>
            <input
              type="number"
              min={0}
              max={23}
              value={form.hour}
              onChange={(e) => setForm({ ...form, hour: +e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Phút</label>
            <input
              type="number"
              min={0}
              max={59}
              value={form.minute}
              onChange={(e) => setForm({ ...form, minute: +e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Lịch</label>
            <select
              value={form.calendar_type}
              onChange={(e) =>
                setForm({ ...form, calendar_type: e.target.value as "solar" | "lunar" })
              }
              className={inputClass}
            >
              <option value="solar">Dương lịch</option>
              <option value="lunar">Âm lịch</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Giới tính</label>
            <select
              value={form.gender}
              onChange={(e) =>
                setForm({ ...form, gender: e.target.value as "male" | "female" })
              }
              className={inputClass}
            >
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Lưu niên</label>
            <input
              type="number"
              value={form.query_year}
              onChange={(e) => setForm({ ...form, query_year: +e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 disabled:opacity-50 transition-colors"
          >
            {loading ? "Đang tính..." : "Lập lá số"}
          </button>
          {error && <span className="text-red-500 text-sm">{error}</span>}
        </div>
      </form>

      {/* Chart Display */}
      {chartData && <ZiweiChart data={chartData} />}
    </div>
  );
}
