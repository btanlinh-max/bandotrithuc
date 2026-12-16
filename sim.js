/* MÔ PHỎNG: dữ liệu giả lập một học kỳ cho bản dùng thử (#demo), để minh hoạ giao diện. Không phải số liệu thật. */
(function () {
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var R = rng(20260905);
  function pick(a) { return a[Math.floor(R() * a.length)]; }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function addDays(s, k) { var d = new Date(s + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + k); return d.toISOString().slice(0, 10); }
  function ts(day, hh, mm) { return day + "T" + String(hh).padStart(2, "0") + ":" + String(mm).padStart(2, "0") + ":" + String(Math.floor(R() * 60)).padStart(2, "0") + ".000Z"; }
  function weekday(s) { return new Date(s + "T00:00:00Z").getUTCDay(); }

  var TOAN = [["Ôn tập và bổ sung", ["Ôn tập các số đến 1000", "Ôn tập phép cộng, phép trừ", "Tìm thành phần trong phép cộng, phép trừ"]],
    ["Bảng nhân, bảng chia", ["Bảng nhân 2, bảng chia 2", "Bảng nhân 5, bảng chia 5", "Bảng nhân 3, bảng chia 3", "Bảng nhân 4, bảng chia 4", "Bảng nhân 6, bảng chia 6", "Bảng nhân 7, bảng chia 7", "Bảng nhân 8, bảng chia 8", "Bảng nhân 9, bảng chia 9"]],
    ["Làm quen với hình phẳng, hình khối", ["Điểm ở giữa, trung điểm", "Hình tròn", "Khối lập phương, khối hộp chữ nhật"]],
    ["Phép nhân, phép chia trong phạm vi 100", ["Nhân số có hai chữ số với số có một chữ số", "Phép chia hết, phép chia có dư", "Chia số có hai chữ số cho số có một chữ số"]],
    ["Một số đơn vị đo", ["Mi-li-mét", "Gam", "Mi-li-lít", "Nhiệt độ"]]];
  var TV = [["Những trải nghiệm thú vị", ["Ngày gặp lại", "Về thăm quê", "Cánh rừng trong nắng", "Lần đầu ra biển"]],
    ["Cổng trường rộng mở", ["Ngày khai trường", "Lời giải toán đặc biệt", "Bài tập làm văn", "Nhớ lại buổi đầu đi học"]],
    ["Mái nhà yêu thương", ["Gia đình em", "Bữa cơm gia đình", "Ông bà yêu quý", "Ngôi nhà của em"]],
    ["Cộng đồng gắn bó", ["Xóm làng của em", "Cô chú công nhân", "Giúp đỡ nhau", "Ngày hội quê em"]]];

  /* kế hoạch giao bài: [chỉ số bài trên bản đồ, ngày giao] */
  var PLAN_T = [[0, "2026-09-08"], [1, "2026-09-15"], [2, "2026-09-22"], [3, "2026-09-29"], [4, "2026-10-06"], [5, "2026-10-13"], [6, "2026-10-20"], [7, "2026-10-27"], [8, "2026-11-03"], [9, "2026-11-10"], [10, "2026-11-17"], [11, "2026-11-24"], [12, "2026-12-01"], [13, "2026-12-08"], [14, "2026-12-14"]];
  var PLAN_V = [[0, "2026-09-09"], [1, "2026-09-23"], [2, "2026-10-07"], [3, "2026-10-21"], [4, "2026-11-04"], [5, "2026-11-11"], [6, "2026-11-25"], [7, "2026-12-02"], [8, "2026-12-14"]];

  function qToan(id) {
    var a = 3 + Math.floor(R() * 7), b = 3 + Math.floor(R() * 7), c = 3 + Math.floor(R() * 6), e = 2 + Math.floor(R() * 5), n = 3 + Math.floor(R() * 5), g = 2 + Math.floor(R() * 4);
    var ans1 = Math.floor(R() * 4), opts1 = [a * b + a, a * b - b, a * b + b].filter(function (x, i, arr) { return arr.indexOf(x) === i && x !== a * b; }); opts1.splice(ans1, 0, a * b);
    var tot = c * n, left = tot - g, ans5 = Math.floor(R() * 4), o5 = [tot, left + g, left - g].filter(function (x, i, arr) { return arr.indexOf(x) === i && x !== left && x > 0; }); o5.splice(ans5, 0, left);
    return [
      { id: id + "q1", ai: true, type: "mcq", level: 1, text: a + " × " + b + " = ?", options: opts1.slice(0, 4).map(String), answer: ans1, points: 1, explain: a + " × " + b + " = " + a * b + "." },
      { id: id + "q2", ai: true, type: "fill", level: 1, text: a * b + " : " + a + " = …", answer: String(b), points: 1, explain: "Vì " + a + " × " + b + " = " + a * b + " nên " + a * b + " : " + a + " = " + b + "." },
      { id: id + "q3", ai: true, type: "tf", level: 2, text: "Đúng hay sai: " + a + " × " + b + " = " + b + " × " + a, answer: true, points: 1, explain: "Đổi chỗ các thừa số thì tích không đổi." },
      { id: id + "q4", ai: true, type: "fill", level: 2, text: "Có " + c + " hộp bút, mỗi hộp " + n + " chiếc. Có tất cả … chiếc bút.", answer: c * n + "|" + c * n + " chiếc", points: 1, explain: c + " × " + n + " = " + c * n + " (chiếc)." },
      { id: id + "q5", ai: true, type: "mcq", level: 3, text: "Mẹ mua " + c + " túi cam, mỗi túi " + n + " quả. Mẹ biếu bà " + g + " quả. Mẹ còn lại mấy quả cam?", options: o5.slice(0, 4).map(function (x) { return x + " quả"; }), answer: ans5, points: 1, explain: c + " × " + n + " = " + tot + "; " + tot + " − " + g + " = " + left + " (quả)." }];
  }
  var MCQ = [["Từ nào chỉ hoạt động?", ["sân trường", "nhảy dây", "xanh mát", "cái bàn"], 1, "“Nhảy dây” là việc các bạn làm."], ["Từ nào chỉ đặc điểm?", ["chạy nhanh", "bông hoa", "thơm ngát", "đọc sách"], 2, "“Thơm ngát” nói về đặc điểm của hoa."], ["Từ nào chỉ sự vật?", ["xinh đẹp", "cây bàng", "chăm chỉ", "tưới nước"], 1, "“Cây bàng” là tên một loài cây."], ["Câu nào là câu hỏi?", ["Trời hôm nay đẹp quá!", "Bạn đã làm bài xong chưa?", "Em quét nhà giúp mẹ.", "Hãy giữ gìn sách vở."], 1, "Câu hỏi có dấu chấm hỏi."]];
  var FILL = [["Điền “tr” hoặc “ch”: …ăm chỉ học bài", "ch|chăm"], ["Điền “s” hoặc “x”: …ân trường", "s|sân"], ["Điền “d”, “gi” hoặc “r”: …ạy sớm", "d|dạy"]];
  var TF = [["Đúng hay sai: Câu “Bạn Lan đang tưới cây.” là câu kể.", true], ["Đúng hay sai: “Bông hoa” là từ chỉ hoạt động.", false], ["Đúng hay sai: Cuối câu hỏi phải có dấu chấm hỏi.", true]];
  var SHORT = ["Em hãy đặt một câu nói về việc em làm giúp bố mẹ.", "Em hãy đặt một câu có từ “chăm chỉ”.", "Em hãy đặt một câu nói về người thân của em."];
  var SHORT_ANS = ["Em quét nhà giúp mẹ.", "Bạn Nam rất chăm chỉ học bài.", "Bà em kể chuyện cho em nghe mỗi tối."];
  function qTV(id, k) {
    var m = MCQ[k % 4], m2 = MCQ[(k + 2) % 4], f = FILL[k % 3], t = TF[k % 3];
    return [
      { id: id + "q1", ai: true, type: "mcq", level: 1, text: m[0], options: m[1], answer: m[2], points: 1, explain: m[3] },
      { id: id + "q2", ai: true, type: "fill", level: 1, text: f[0], answer: f[1], points: 1, explain: "Viết đúng chính tả." },
      { id: id + "q3", ai: true, type: "tf", level: 2, text: t[0], answer: t[1], points: 1, explain: "Dựa vào bài học để xác định." },
      { id: id + "q4", ai: true, type: "short", level: 2, text: SHORT[k % 3], answer: "Ví dụ: " + SHORT_ANS[k % 3], rubric: "Câu đủ ý, có dấu chấm cuối câu: 1 điểm.", points: 1, explain: "Câu cần nói rõ ai làm gì." },
      { id: id + "q5", ai: true, type: "mcq", level: 3, text: m2[0], options: m2[1], answer: m2[2], points: 1, explain: m2[3] }];
  }
  var CMT_HI = ["Em làm rất tốt! Cô khen em, tiếp tục phát huy nhé.", "Em làm bài cẩn thận, cô khen em!", "Em nắm bài chắc, cô rất vui."];
  var CMT_MID = ["Em làm khá tốt. Xem lại những câu sai để lần sau đúng hết nhé.", "Em có tiến bộ. Em ôn lại bài một chút nữa nhé."];
  var CMT_LO = ["Em cố gắng lắm. Em bấm “Ôn tập” để luyện thêm, cô tin em sẽ làm tốt hơn.", "Em hãy đọc kĩ đề rồi làm lại, cô luôn bên em."];
  function stars(s) { return s >= 9 ? 3 : s >= 7 ? 2 : 1; }

  window.simulateClass = function (d) {
    var Rn = d.students.length;
    d.lessons = []; d.asgs = []; d.subs = []; d.log = [];
    var o = 0, L = { toan: [], tv: [] };
    function addL(subj, list, prefix) { var idx = 0; list.forEach(function (t, ti) { t[1].forEach(function (title, li) { var l = { id: prefix + ti + "_" + li, subject: subj, topic: t[0], title: title, order: o++ }; d.lessons.push(l); L[subj].push(l); }); }); }
    addL("toan", TOAN, "t"); addL("tv", TV, "v");

    /* năng lực từng em: hai môn lệch nhẹ */
    var ab = d.students.map(function () { var a = 0.52 + 0.46 * Math.pow(R(), 0.75); return { t: clamp(a + (R() - .5) * .14, .35, .98), v: clamp(a + (R() - .5) * .14, .35, .98), diligent: R() < .15 ? .78 : .96 }; });

    d.log.push({ id: "l_init", t: "2026-09-05T01:00:00.000Z", type: "init" });
    var logn = 0; function lg(type, data) { d.log.push(Object.assign({ id: "l" + (++logn), type: type }, data)); }

    var plans = [["toan", PLAN_T], ["tv", PLAN_V]];
    plans.forEach(function (pp) {
      var subj = pp[0];
      pp[1].forEach(function (pl, pi) {
        var lesson = L[subj][pl[0]], day = pl[1], aid = (subj === "toan" ? "A" : "B") + pi;
        var due = addDays(day, subj === "toan" ? 3 : 3);
        var last = pi === pp[1].length - 1;
        var qs = subj === "toan" ? qToan(aid) : qTV(aid, pi);
        var title = subj === "toan" ? "Luyện tập: " + lesson.title : lesson.title + " – luyện từ và câu";
        var a = { id: aid, title: title, subject: subj, lessonId: lesson.id, due: due, target: "all", status: "giao", createdAt: day, givenAt: ts(day, 1, 20), questions: qs };
        d.asgs.push(a);
        lg("ai_gen", { t: ts(addDays(day, -1), 13, 40), lessonId: lesson.id, n: 7 + Math.floor(R() * 3) });
        lg("assign", { t: ts(day, 1, 20), aid: aid, nq: 5, nAi: 5 - (R() < .35 ? 1 : 0), nEdited: R() < .4 ? 1 : 0 });

        d.students.forEach(function (st, i) {
          var A = ab[i]; var skill = subj === "toan" ? A.t : A.v;
          var pSub = last ? (subj === "toan" ? 0.58 : 0.7) : A.diligent * 0.97;
          if (R() > pSub) return;
          var late = !last && R() < (A.diligent < .9 ? .22 : .04);
          var subDay = last ? addDays(day, Math.floor(R() * 2) + (subj === "toan" ? 0 : 1)) : (late ? addDays(due, 1 + Math.floor(R() * 2)) : addDays(due, -Math.floor(R() * 3)));
          if (subDay > "2026-12-16") subDay = "2026-12-16";
          var when = ts(subDay, 11 + Math.floor(R() * 3), Math.floor(R() * 60));
          var k = 0, ans = {}, au = {}, fi = {}, ai = {};
          qs.forEach(function (q) {
            var p = clamp(skill + (q.level === 3 ? -.14 : q.level === 1 ? .06 : 0), .2, .98), ok = R() < p; k += ok ? 1 : 0; fi[q.id] = ok ? 1 : 0;
            if (q.type === "mcq") { ans[q.id] = ok ? q.answer : (q.answer + 1 + Math.floor(R() * 2)) % 4; au[q.id] = ok; }
            else if (q.type === "tf") { ans[q.id] = String(ok ? q.answer : !q.answer); au[q.id] = ok; }
            else if (q.type === "fill") { ans[q.id] = ok ? String(q.answer).split("|")[0] : String(parseInt(String(q.answer), 10) + 1 || "sai"); au[q.id] = ok; }
            else { ans[q.id] = ok ? SHORT_ANS[pi % 3] : "Em không biết."; ai[q.id] = { score: ok ? 1 : 0, comment: ok ? "Câu của em đủ ý và có dấu chấm, cô khen em!" : "Câu chưa đủ ý, em thử viết lại nhé.", note: "Đối chiếu đáp án gợi ý." }; }
          });
          var sc = k * 2, sub = { id: "s_" + aid + "_" + i, aid: aid, sid: st.id, answers: ans, auto: au, final: fi, ai: ai, submittedAt: when, late: late };
          lg("login", { t: ts(subDay, 11, 5 + Math.floor(R() * 50)), sid: st.id });
          lg("submit", { t: when, sid: st.id, aid: aid });
          if (subj === "tv" && last && R() < 0.3) {
            sub.status = "cho_duyet"; sub.draft10 = sc; sub.needCheck = true; sub.aiOverall = "Em làm phần luyện từ và câu rất tốt. Em nhớ viết câu đủ ý nhé!"; sub.score10 = undefined;
            lg("ai_grade", { t: when, sid: st.id, aid: aid });
          } else {
            sub.status = "da_tra"; sub.score10 = sc; sub.stars = stars(sc);
            sub.teacherComment = sc >= 9 ? pick(CMT_HI) : sc >= 7 ? pick(CMT_MID) : pick(CMT_LO);
            if (subj === "toan") { sub.reviewer = "tu_dong"; sub.reviewedAt = when; }
            else { sub.reviewer = "co"; sub.reviewedAt = ts(addDays(subDay, 1), 3, 10 + Math.floor(R() * 40)); var ch = R() < .17;
              lg("ai_grade", { t: when, sid: st.id, aid: aid });
              lg("review", { t: sub.reviewedAt, aid: aid, sid: st.id, ms: 28000 + Math.floor(R() * 60000), aiDraft: sc, final: ch ? clamp(sc + 1, 0, 10) : sc, changed: ch, usedAiComment: R() < .72 }); }
          }
          d.subs.push(sub);
        });
      });
    });

    /* ôn tập tự giác */
    d.students.forEach(function (st, i) {
      var n = Math.floor(Math.pow(R(), 1.7) * 16) + 2;
      for (var j = 0; j < n; j++) {
        var subj = R() < .65 ? "toan" : "tv", plan = subj === "toan" ? PLAN_T : PLAN_V, pl = plan[Math.floor(R() * (plan.length - 1))];
        var day = addDays(pl[1], 4 + Math.floor(R() * 40)); if (day > "2026-12-16") day = addDays("2026-12-16", -Math.floor(R() * 10));
        var skill = subj === "toan" ? ab[i].t : ab[i].v, total = 5, correct = clamp(Math.round(total * (skill + .08) + (R() - .5) * 2), 2, 5);
        lg("practice", { t: ts(day, 12 + Math.floor(R() * 3), Math.floor(R() * 60)), sid: st.id, lessonId: L[subj][pl[0]].id, correct: correct, total: total, again: correct === 5 && R() < .4 });
      }
      for (var q = 0; q < 6; q++) lg("login", { t: ts(addDays("2026-09-14", Math.floor(R() * 90)), 12, Math.floor(R() * 60)), sid: st.id });
    });
    /* dịch toàn bộ mốc thời gian để ngày cuối của bản mô phỏng luôn là hôm nay */
    var BASE = "2026-12-16", today = new Date().toISOString().slice(0, 10);
    var shift = Math.round((new Date(today + "T00:00:00Z") - new Date(BASE + "T00:00:00Z")) / 864e5);
    if (shift > 0) {
      var mv = function (v) { return typeof v === "string" && /^\d{4}-\d{2}-\d{2}/.test(v) ? addDays(v.slice(0, 10), shift) + v.slice(10) : v; };
      d.asgs.forEach(function (a) { a.createdAt = mv(a.createdAt); a.givenAt = mv(a.givenAt); a.due = mv(a.due); });
      d.subs.forEach(function (x) { x.submittedAt = mv(x.submittedAt); if (x.reviewedAt) x.reviewedAt = mv(x.reviewedAt); });
      d.log.forEach(function (g) { g.t = mv(g.t); });
    }
    d.log.sort(function (a, b) { return a.t < b.t ? -1 : 1; });
  };
})();
