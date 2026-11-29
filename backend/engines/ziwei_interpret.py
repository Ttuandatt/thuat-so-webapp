"""Rule-based Tử Vi interpretation engine.

Based on references from FANzR-arch/Numerologist_skills (MIT license).
Generates structured Vietnamese interpretations from chart data.
"""
from __future__ import annotations

# ── Star descriptions (Vietnamese) ──────────────────────────────────────
STAR_DESC: dict[str, dict] = {
    "紫微": {
        "name": "Tử Vi",
        "keywords": "Đế vương, tôn quý, thống ngự, uy quyền",
        "traits": "Khí chất lãnh đạo, tự trọng cao, hào phóng, có tổ chức",
        "weakness": "Tự cao, chủ quan, cần được tôn trọng",
        "palaces": {
            "命宫": "Thiên bẩm khí chất lãnh đạo, tự trọng cực mạnh",
            "官禄": "Sự nghiệp cách cục lớn, hợp quản lý hoặc khởi nghiệp",
            "财帛": "Tài vận tốt nhưng chi tiêu cũng lớn",
            "夫妻": "Bạn đời điều kiện tốt nhưng yêu cầu cũng cao",
        },
    },
    "天机": {
        "name": "Thiên Cơ",
        "keywords": "Thông minh, biến hóa, mưu lược, không ổn định",
        "traits": "Tư duy nhanh nhạy, phân tích tốt, thích ứng mạnh",
        "weakness": "Suy nghĩ nhiều làm ít, do dự, thiếu định lực",
        "palaces": {
            "命宫": "Thông minh lanh lợi nhưng dễ nghĩ nhiều làm ít",
            "官禄": "Hợp công việc hoạch định, tư vấn, chiến lược",
            "财帛": "Tiền đến tiền đi nhanh, hợp đầu tư linh hoạt",
            "夫妻": "Tình cảm nhiều biến động, nhiều trắc trở",
        },
    },
    "太阳": {
        "name": "Thái Dương",
        "keywords": "Quang minh, bác ái, cống hiến, quý khí",
        "traits": "Nhiệt tình, hay giúp người, có chính nghĩa, giao tiếp tốt",
        "weakness": "Không giữ được tiền, cống hiến quá mức, lao lực",
        "palaces": {
            "命宫": "Tính cách khai phóng, hợp công vụ xã hội",
            "官禄": "Hợp dịch vụ xã hội, PR, giáo dục",
            "财帛": "Kiếm không ít nhưng giữ không được",
            "夫妻": "Nam mệnh lợi thê, nữ mệnh được phu trợ",
        },
    },
    "武曲": {
        "name": "Vũ Khúc",
        "keywords": "Tài tinh, cương nghị, quả đoán, thực tế",
        "traits": "Chấp hành lực cực mạnh, tài vận tốt, ý chí kiên định",
        "weakness": "Tính cách cô độc, nói thẳng dễ làm tổn thương người khác",
        "palaces": {
            "命宫": "Cương trực thực tế, hợp tài chính",
            "官禄": "Tài chính, ngân hàng, quân cảnh, kỹ thuật",
            "财帛": "Chính tài vận cực tốt, giỏi quản lý tiền",
            "夫妻": "Tình cảm nghiêm túc, hôn nhân cần mài giũa",
        },
    },
    "天同": {
        "name": "Thiên Đồng",
        "keywords": "Phúc tinh, ôn hòa, hưởng thụ, phát muộn",
        "traits": "Tính cách ôn hòa, hòa đồng, có phúc, không tranh giành",
        "weakness": "Thiếu chí tiến thủ, hay phụ thuộc, gặp việc dễ lùi",
        "palaces": {
            "命宫": "Người tốt bụng, nhân duyên tốt nhưng thiếu quyết đoán",
            "官禄": "Không nhiều tham vọng, hợp công việc ổn định",
            "财帛": "Có phúc hưởng nhưng khó giàu lớn",
            "夫妻": "Tình cảm ấm áp nhưng có thể thiếu đam mê",
        },
    },
    "廉贞": {
        "name": "Liêm Trinh",
        "keywords": "Phức tạp, chính trị, đào hoa, tù tinh",
        "traits": "Tinh minh, ứng biến mạnh, giao tế giỏi, cảm thụ sâu",
        "weakness": "Cảm xúc thất thường, cố chấp, dễ cực đoan",
        "palaces": {
            "命宫": "Tính cách phức tạp nhiều mặt, yêu ghét rõ ràng",
            "官禄": "Hợp chính trị, PR, nghệ thuật, luật pháp",
            "财帛": "Tài vận khởi phục lớn, tính đầu cơ cao",
            "夫妻": "Tình cảm mãnh liệt nhưng nhiều sóng gió",
        },
    },
    "天府": {
        "name": "Thiên Phủ",
        "keywords": "Ổn trọng, kho tàng, bảo thủ, no đủ",
        "traits": "Vững vàng đáng tin, an toàn, chất lượng sống tốt",
        "weakness": "Quá bảo thủ, thiếu khai sáng, có thể keo kiệt",
        "palaces": {
            "命宫": "Ổn trọng có độ, thiên bẩm cảm giác an toàn",
            "官禄": "Hợp quản lý, tài chính, kho bãi",
            "财帛": "Giữ tiền giỏi, lý tài năng lực mạnh",
            "夫妻": "Hôn nhân ổn định, bạn đời giỏi nội trợ",
        },
    },
    "太阴": {
        "name": "Thái Âm",
        "keywords": "Nhu mỹ, điền trạch, mẹ/vợ, thanh tú",
        "traits": "Tế nhị ôn nhu, thẩm mỹ, giỏi lo gia đình",
        "weakness": "Đa sầu đa cảm, do dự, hay suy nghĩ lung tung",
        "palaces": {
            "命宫": "Tính cách ôn nhu nội liễm, nam mệnh được nữ quý nhân",
            "官禄": "Hợp nghệ thuật, thiết kế, bất động sản",
            "财帛": "Vận bất động sản tốt, tích lũy giỏi",
            "夫妻": "Nam mệnh bạn đời ôn nhu, nữ mệnh trọng tình cảm",
        },
    },
    "贪狼": {
        "name": "Tham Lang",
        "keywords": "Dục vọng, đào hoa, tài nghệ, đa diện",
        "traits": "Tài hoa, giao tiếp cực mạnh, đa tài, thích ứng tốt",
        "weakness": "Dục vọng quá nhiều, say mê hưởng thụ, không đủ chuyên chú",
        "palaces": {
            "命宫": "Đa tài đa nghệ, giao tế rộng, trải nghiệm phong phú",
            "官禄": "Hợp nghệ thuật, PR, kinh doanh, sáng tạo",
            "财帛": "Thiên tài vận tốt nhưng chi tiêu cũng lớn",
            "夫妻": "Đào hoa nhiều, tình cảm phong phú nhưng phức tạp",
        },
    },
    "巨门": {
        "name": "Cự Môn",
        "keywords": "Khẩu tài, thị phi, ám tinh, phân tích",
        "traits": "Khẩu tài cực tốt, phân tích mạnh, thiện nghiên cứu",
        "weakness": "Thị phi nhiều, nghi tâm nặng, nhân tế quan hệ căng thẳng",
        "palaces": {
            "命宫": "Khẩu tài tốt nhưng dễ gây thị phi",
            "官禄": "Hợp luật sư, giáo viên, MC, nghiên cứu",
            "财帛": "Dựa vào khẩu tài và chuyên môn kiếm tiền",
            "夫妻": "Hôn nhân hay khẩu giác",
        },
    },
    "天相": {
        "name": "Thiên Tướng",
        "keywords": "Phụ tá, ấn tinh, no đủ, hòa đồng",
        "traits": "Khả năng phối hợp mạnh, trọng lễ nghi, thiện phụ tá",
        "weakness": "Thiếu chủ kiến, phụ thuộc mạnh, quá coi trọng bề ngoài",
        "palaces": {
            "命宫": "Ôn văn nhã nhặn, trọng hình tượng, giỏi giao tế",
            "官禄": "Hợp thư ký, hành chính, ngoại giao",
            "财帛": "Có tài nhưng cần nền tảng",
            "夫妻": "Coi trọng chất lượng hôn nhân",
        },
    },
    "天梁": {
        "name": "Thiên Lương",
        "keywords": "Ấm tinh, hóa giải tai ách, thanh cao, lão thành",
        "traits": "Gặp hung hóa kiết, chính nghĩa, quan tâm người khác",
        "weakness": "Quá thanh cao, không thực tế, hay dạy người, tình cảm đạm",
        "palaces": {
            "命宫": "Có năng lực hóa giải tai ách, hợp công ích",
            "官禄": "Hợp y tế, luật pháp, tôn giáo, công ích",
            "财帛": "Không coi trọng vật chất, thanh liêm",
            "夫妻": "Hôn nhân không đủ lãng mạn",
        },
    },
    "七杀": {
        "name": "Thất Sát",
        "keywords": "Tướng tinh, xung kích, cô độc, biến động",
        "traits": "Khí phách, dũng cảm khai sáng, chấp hành lực mạnh",
        "weakness": "Tính cách kiêu ngạo, nhân tế quan hệ kém, quá cực đoan",
        "palaces": {
            "命宫": "Nhân sinh khởi phục lớn, đại khởi đại lạc",
            "官禄": "Hợp quân cảnh, khai sáng, cạnh tranh",
            "财帛": "Có thể kiếm lớn cũng có thể mất lớn",
            "夫妻": "Hôn nhân biến động lớn",
        },
    },
    "破军": {
        "name": "Phá Quân",
        "keywords": "Phá hoại & tái tạo, tiên phong, tiêu hao, biến cách",
        "traits": "Khai sáng lực cực mạnh, dũng cảm biến cách, không câu nệ",
        "weakness": "Phá hoại tính mạnh, không ổn định, lãng phí",
        "palaces": {
            "命宫": "Cả đời nhiều biến động, phá cũ lập mới",
            "官禄": "Hợp ngành khai sáng, nghiên cứu, cải cách",
            "财帛": "Tiền đến tiền đi nhanh, tiêu hao lớn",
            "夫妻": "Hôn nhân biến động lớn",
        },
    },
}

# ── Sihua (Four Transformations) meanings ──
SIHUA_PALACE: dict[str, dict[str, str]] = {
    "化禄": {
        "命宫": "Cả đời nhiều phúc lộc, tính cách lạc quan, nhân duyên tốt",
        "兄弟": "Với anh chị em tình cảm tốt, huynh đệ hỗ trợ",
        "夫妻": "Tình cảm thuận lợi, bạn đời mang tài hoặc hỗ trợ",
        "子女": "Con cái có triển vọng, đào hoa vận tốt",
        "财帛": "Tài vận hanh thông, kiếm tiền dễ dàng",
        "疾厄": "Thể chất nền tảng tốt, có khẩu phúc",
        "迁移": "Ra ngoài có quý nhân, phát triển bên ngoài tốt",
        "交友": "Bạn bè nhiều và hỗ trợ, cấp dưới đắc lực",
        "官禄": "Sự nghiệp thuận lợi, công việc có thành tựu",
        "田宅": "Vận bất động sản tốt, môi trường sống tốt",
        "福德": "Tinh thần vui vẻ, sở thích rộng",
        "父母": "Phụ mẫu hỗ trợ, trưởng bối duyên tốt",
    },
    "化权": {
        "命宫": "Tính cách mạnh mẽ, có chủ kiến, lãnh đạo lực mạnh",
        "夫妻": "Bạn đời năng lực mạnh nhưng cũng mạnh mẽ",
        "财帛": "Thông qua nỗ lực kiếm tiền, lý tài năng lực mạnh",
        "官禄": "Sự nghiệp có thực quyền, nắm giữ công việc thực tế",
        "迁移": "Bên ngoài có ảnh hưởng lực, địa vị xã hội cao",
        "福德": "Thế giới tinh thần mạnh mẽ, có tính tự chủ",
    },
    "化科": {
        "命宫": "Con người tao nhã có khí chất, có quý nhân vận",
        "夫妻": "Bạn đời có khí chất hàm dưỡng",
        "财帛": "Dùng danh tiếng kiếm tiền, tài vận bình thuận",
        "官禄": "Sự nghiệp có thanh vọng, danh tiếng tốt",
        "迁移": "Ra ngoài có danh tiếng, giao tế đắc thể",
        "福德": "Đời sống tinh thần phong phú, có phẩm vị văn hóa",
    },
    "化忌": {
        "命宫": "Nhân sinh nhiều phiền não, dễ chui vào sừng trâu, nhưng cũng đại diện cho sự chấp nhận nghiêm túc",
        "兄弟": "Với anh chị em có hiềm khích, duyên huynh đệ bạc",
        "夫妻": "Tình cảm nhiều sóng gió, hôn nhân có thử thách — nhưng cũng đại diện cho sự coi trọng",
        "子女": "Vì con cái lo lắng nhiều",
        "财帛": "Tài vận có trở ngại, dễ phá tài hoặc tiền đến tiền đi",
        "疾厄": "Sức khỏe cần lưu ý",
        "迁移": "Ra ngoài không thuận lợi lắm, bên ngoài vất vả",
        "交友": "Bạn bè có thể mang đến phiền phức",
        "官禄": "Sự nghiệp nhiều sóng gió, áp lực công việc lớn — nhưng cũng đại diện cho sự dụng tâm",
        "田宅": "Vận bất động sản cần chú ý, nhà cửa không yên",
        "福德": "Nội tâm dễ lo lắng bất an, bài học tầng tinh thần",
        "父母": "Với phụ mẫu duyên phận cần kinh doanh",
    },
}

# ── Pattern descriptions (Vietnamese) ──
PATTERN_DESC: dict[str, dict[str, str]] = {
    "Sát Phá Tham": {
        "type": "biến động",
        "desc": "Cách cục biến động cao, khai sáng mạnh, không an phận. Đây không phải cách cục xấu, mà là cấu trúc nhân sinh 'dao động cao, khai sáng mạnh'.",
    },
    "Tử Phủ": {
        "type": "cát",
        "desc": "Quyền bính, tài nguyên, tính ổn định kiêm đủ. Có lực lãnh đạo và tài chính vững.",
    },
    "Tử Tham": {
        "type": "cát",
        "desc": "Đế vương gặp đào hoa — quyền lực kết hợp giao tế, phù hợp lãnh đạo có sức hút.",
    },
    "Tử Sát": {
        "type": "cát",
        "desc": "Đế vương ngự tướng — khí phách và cách cục cực cao, dũng cảm đảm đương.",
    },
    "Tử Phá": {
        "type": "biến động",
        "desc": "Đế vương gặp tiên phong — quyền lực kết hợp biến cách, phá cũ lập mới.",
    },
    "Tử Tướng": {
        "type": "cát",
        "desc": "Đế vương gặp tướng phù tá — ổn trọng, có người phụ giúp.",
    },
    "Vũ Phủ": {
        "type": "cát",
        "desc": "Tài tinh gặp kho tàng — lý tài, giữ của, tài nguyên quản lý tốt.",
    },
    "Vũ Tham": {
        "type": "biến động",
        "desc": "Tài tinh gặp đào hoa — thiên tài vận kết hợp đa diện, tài hoa kiếm tiền.",
    },
    "Vũ Sát": {
        "type": "biến động",
        "desc": "Tài tinh gặp tướng quân — kiếm tiền lớn mất tiền lớn, cần dũng khí.",
    },
    "Vũ Phá": {
        "type": "biến động",
        "desc": "Tài tinh gặp phá quân — tiên phá hậu thành, tài vận khởi phục.",
    },
    "Nhật Nguyệt": {
        "type": "cát",
        "desc": "Âm dương hài hòa — danh vọng và chất lượng cuộc sống kiêm đủ.",
    },
    "Cơ Nguyệt Đồng Lương": {
        "type": "cát",
        "desc": "Ôn hòa, thông minh, quy hoạch — phát triển hệ thống, kiên trì.",
    },
    "Hỏa Tham": {
        "type": "cát",
        "desc": "Bùng nổ, sân khấu, cơ hội đến nhanh — đột phát hoành tài.",
    },
    "Linh Tham": {
        "type": "cát",
        "desc": "Tương tự Hỏa Tham — bùng nổ, cơ hội nhanh nhưng cũng dễ đến rồi đi.",
    },
    "Lộc Mã Giao Trì": {
        "type": "cát",
        "desc": "Lộc Tồn gặp Thiên Mã — nhờ di chuyển, cơ hội bên ngoài mà phát tài.",
    },
    "Mệnh Vô Chính Diệu": {
        "type": "khóa đề",
        "desc": "Mệnh cung không có chính tinh — chịu ảnh hưởng mạnh từ đối cung và tam phương tứ chính.",
    },
    "Dương Đà Giáp Mệnh": {
        "type": "khóa đề",
        "desc": "Kình Dương, Đà La kẹp hai bên mệnh cung — có áp lực, trở ngại, nhưng cũng ép ra hành động lực.",
    },
    "Không Kiếp Giáp Mệnh": {
        "type": "khóa đề",
        "desc": "Địa Không, Địa Kiếp kẹp mệnh — thực tế cảm, tài nguyên cảm, ổn định cảm yếu; nhưng có thể mạnh ở sáng tạo, triết học.",
    },
    "Hình Kỵ Giáp Ấn": {
        "type": "khóa đề",
        "desc": "Thiên Tướng bị Hình Sát và Hóa Kỵ kẹp — danh tiếng, sự nghiệp, hệ thống đánh giá dễ chịu áp lực.",
    },
}

# ── Brightness interpretation ──
BRIGHTNESS_MEANING: dict[str, str] = {
    "庙": "Miếu — ưu điểm phát huy tốt nhất, nhược điểm bị ức chế, gặp sát cũng hóa giải",
    "旺": "Vượng — phát huy mạnh mẽ, năng lượng dồi dào",
    "得地": "Đắc Địa — phát huy bình thường, gặp cát thêm tốt",
    "利": "Lợi — lực lượng khá, cần phụ tinh phù trợ",
    "平": "Bình — lực lượng không đủ, cần phụ tinh bang trợ",
    "不得地": "Bất Đắc Địa — nhược điểm lộ ra, cần chú ý",
    "落陷": "Lạc Hãm — nhược điểm phơi bày, gặp sát càng khó; Hóa Lộc Hóa Quyền có thể cứu vãn",
}


def interpret_chart(chart_data: dict) -> dict:
    """Generate structured interpretation from chart data."""
    chart = chart_data.get("chart", {})
    palaces = chart.get("palaces", [])
    horoscope = chart_data.get("horoscope")

    # Find ming gong (life palace)
    ming_branch = chart.get("ming_gong", {}).get("branch", "")
    ming_palace = None
    for p in palaces:
        if p["branch"] == ming_branch:
            ming_palace = p
            break

    if not ming_palace:
        return {"sections": []}

    sections: list[dict] = []

    # ── Section 1: Ming cung tổng quan ──
    ming_majors = ming_palace.get("major_stars", [])
    ming_desc_parts = []
    for s in ming_majors:
        info = STAR_DESC.get(s["name"])
        if info:
            brightness = s.get("brightness", "")
            b_note = BRIGHTNESS_MEANING.get(brightness, "")
            ming_desc_parts.append({
                "star": info["name"],
                "keywords": info["keywords"],
                "traits": info["traits"],
                "weakness": info["weakness"],
                "in_palace": info["palaces"].get("命宫", ""),
                "brightness": b_note,
            })
    if not ming_majors:
        ming_desc_parts.append({
            "star": "(Không có chính tinh)",
            "keywords": "",
            "traits": "Mệnh cung không có chính tinh — chịu ảnh hưởng mạnh từ đối cung và tam phương tứ chính. Cần xem tổng thể cấu trúc.",
            "weakness": "",
            "in_palace": "",
            "brightness": "",
        })

    sections.append({
        "title": "Mệnh Cung — Tổng Quan Tính Cách",
        "type": "ming_overview",
        "content": ming_desc_parts,
    })

    # ── Section 2: Tứ Hóa năm sinh ──
    year_sihua = chart.get("year_sihua", [])
    sihua_parts = []
    for sh in year_sihua:
        palace_name = sh.get("palace", "")
        sh_type = sh.get("type", "")
        meaning = SIHUA_PALACE.get(sh_type, {}).get(palace_name, "")
        sihua_parts.append({
            "type": sh_type,
            "star": sh.get("star", ""),
            "palace": palace_name,
            "meaning": meaning,
        })
    if sihua_parts:
        sections.append({
            "title": "Tứ Hóa Năm Sinh",
            "type": "year_sihua",
            "content": sihua_parts,
        })

    # ── Section 3: Cách cục ──
    cach_cuc = chart.get("cach_cuc")
    if cach_cuc and cach_cuc in PATTERN_DESC:
        pinfo = PATTERN_DESC[cach_cuc]
        sections.append({
            "title": f"Cách Cục: {cach_cuc}",
            "type": "pattern",
            "content": {
                "name": cach_cuc,
                "category": pinfo["type"],
                "description": pinfo["desc"],
            },
        })

    # ── Section 4: Core 6 palaces ──
    CORE_PALACES = ["命宫", "官禄", "财帛", "夫妻", "迁移", "福德"]
    CORE_LABELS = {
        "命宫": "Mệnh Cung — Nhân cách, cách làm việc",
        "官禄": "Quan Lộc — Sự nghiệp, con đường nghề nghiệp",
        "财帛": "Tài Bạch — Mô hình tài chính, lý tài",
        "夫妻": "Phu Thê — Mô hình tình cảm, cấu trúc quan hệ",
        "迁移": "Thiên Di — Môi trường bên ngoài, cơ hội xã hội",
        "福德": "Phúc Đức — Trạng thái tinh thần, nguồn áp lực",
    }
    palace_by_name = {p["name"]: p for p in palaces}
    core_parts = []
    for pname in CORE_PALACES:
        p = palace_by_name.get(pname)
        if not p:
            continue
        majors = p.get("major_stars", [])
        star_notes = []
        for s in majors:
            info = STAR_DESC.get(s["name"])
            if info:
                note = info["palaces"].get(pname, info["traits"])
                b = s.get("brightness", "")
                b_note = BRIGHTNESS_MEANING.get(b, "")
                star_notes.append(f"{info['name']}: {note}" + (f" ({b_note.split(' — ')[0]})" if b_note else ""))
        if not majors:
            star_notes.append("Không có chính tinh — xem đối cung và tam phương tứ chính")
        core_parts.append({
            "palace": pname,
            "label": CORE_LABELS.get(pname, pname),
            "stars": star_notes,
        })
    if core_parts:
        sections.append({
            "title": "Lục Cung Trọng Điểm",
            "type": "core_palaces",
            "content": core_parts,
        })

    # ── Section 5: Đại hạn & Lưu niên ──
    if horoscope:
        fortune_parts: dict = {}
        decadal = horoscope.get("decadal")
        if decadal:
            dec_palace = decadal.get("natal_palace", "")
            dec_sihua = decadal.get("sihua", [])
            dec_notes = []
            for sh in dec_sihua:
                meaning = SIHUA_PALACE.get(sh.get("type", ""), {}).get(sh.get("palace", ""), "")
                if meaning:
                    dec_notes.append(f"{sh['type']} → {sh.get('palace', '')}: {meaning}")
            fortune_parts["decadal"] = {
                "palace": dec_palace,
                "age_range": f"{decadal.get('start_age', '')}–{decadal.get('end_age', '')}",
                "ganzhi": decadal.get("ganzhi", ""),
                "sihua_notes": dec_notes,
            }

        yearly = horoscope.get("yearly")
        if yearly:
            yr_sihua = yearly.get("sihua", [])
            yr_notes = []
            for sh in yr_sihua:
                meaning = SIHUA_PALACE.get(sh.get("type", ""), {}).get(sh.get("palace", ""), "")
                if meaning:
                    yr_notes.append(f"{sh['type']} → {sh.get('palace', '')}: {meaning}")
            fortune_parts["yearly"] = {
                "query_year": horoscope.get("query_year"),
                "age": horoscope.get("nominal_age"),
                "ganzhi": yearly.get("ganzhi", ""),
                "ming_palace": yearly.get("ming_on_natal_palace", ""),
                "sihua_notes": yr_notes,
            }

        if fortune_parts:
            sections.append({
                "title": "Đại Hạn & Lưu Niên",
                "type": "fortune",
                "content": fortune_parts,
            })

    # ── Disclaimer ──
    sections.append({
        "title": "Lưu ý",
        "type": "disclaimer",
        "content": "Tử Vi Đẩu Số thuộc hệ thống mệnh lý văn hóa truyền thống Trung Hoa. Bản luận giải này cung cấp góc nhìn tham khảo về xu hướng tính cách, quan hệ và quy hoạch nhân sinh. Mệnh bàn thể hiện cấu trúc và xu hướng, không phải mệnh lệnh bất biến; lựa chọn hậu thiên, môi trường và hành động bền bỉ cũng quan trọng không kém. Quyết định trọng đại cần kết hợp điều kiện thực tế, phán đoán lý tính.",
    })

    return {"sections": sections}
