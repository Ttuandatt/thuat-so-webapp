"use client";

import { useState } from "react";
import { fetchQimenChart } from "@/lib/api";
import QimenGrid from "@/components/QimenGrid";

function nowLocalString() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export default function QimenPage() {
  const [form, setForm] = useState({
    time_input: "",
    calendar_type: "solar" as "solar" | "lunar",
    question_type: "",
    question_goal: "",
    use_now: true,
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
      const payload = {
        time_input: form.use_now ? "now" : form.time_input,
        calendar_type: form.calendar_type as "solar" | "lunar",
        location: {
          country: "Vietnam",
          city: "Ho Chi Minh City",
          timezone: "Asia/Ho_Chi_Minh",
        },
        question_type: form.question_type || undefined,
        question_goal: form.question_goal || undefined,
      };
      const data = await fetchQimenChart(payload);
      setChartData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-3 py-2 border border-stone-300 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent";

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">
        <span className="text-emerald-600">奇門</span>遁甲
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-stone-200 rounded-xl p-4 mb-6 shadow-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs text-stone-500 mb-1">Thời gian</label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-1 text-xs text-stone-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.use_now}
                  onChange={(e) => setForm({ ...form, use_now: e.target.checked })}
                  className="accent-emerald-600"
                />
                Hiện tại
              </label>
            </div>
            {!form.use_now && (
              <input
                type="text"
                placeholder="2024-09-11 03:15:00"
                value={form.time_input}
                onChange={(e) => setForm({ ...form, time_input: e.target.value })}
                className={`${inputClass} mt-1`}
              />
            )}
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Loại lịch</label>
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
            <label className="block text-xs text-stone-500 mb-1">Loại câu hỏi</label>
            <input
              type="text"
              placeholder="Tình cảm, Sự nghiệp..."
              value={form.question_type}
              onChange={(e) => setForm({ ...form, question_type: e.target.value })}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs text-stone-500 mb-1">Mục tiêu</label>
            <input
              type="text"
              placeholder="Cha mẹ bất hòa..."
              value={form.question_goal}
              onChange={(e) => setForm({ ...form, question_goal: e.target.value })}
              className={inputClass}
            />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 disabled:opacity-50 transition-colors"
          >
            {loading ? "Đang tính..." : "Lập bàn"}
          </button>
          {error && <span className="text-red-500 text-sm">{error}</span>}
        </div>
      </form>

      {chartData && <QimenGrid data={chartData} />}
    </div>
  );
}
