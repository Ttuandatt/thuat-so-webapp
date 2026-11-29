const API_BASE = process.env.NEXT_PUBLIC_API_URL || "";

export interface ZiweiRequest {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  calendar_type: "solar" | "lunar";
  gender: "male" | "female";
  query_year?: number;
  query_month?: number;
}

export interface QimenRequest {
  time_input: string;
  calendar_type: "solar" | "lunar";
  question_type?: string;
  question_goal?: string;
  location?: {
    country: string;
    city: string;
    timezone: string;
  };
}

export async function fetchZiweiChart(req: ZiweiRequest) {
  const res = await fetch(`${API_BASE}/api/ziwei/chart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Lỗi tính lá số");
  }
  return res.json();
}

export async function fetchZiweiInterpret(req: ZiweiRequest) {
  const res = await fetch(`${API_BASE}/api/ziwei/interpret`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Lỗi luận giải");
  }
  return res.json();
}

export async function fetchQimenChart(req: QimenRequest) {
  const res = await fetch(`${API_BASE}/api/qimen/chart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(req),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Lỗi lập bàn");
  }
  return res.json();
}
