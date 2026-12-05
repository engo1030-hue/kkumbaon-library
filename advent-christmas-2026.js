/**
 * 꿈바온 디지털 도서관 (꿈디도) — 2026 대림절 · 성탄절 시즌 테마 스크립트
 * - 11월 29일 ~ 12월 31일 자동 활성화 (1월 1일 이후 자동 비활성화)
 * - 2026년 대림절 4주(11/29, 12/6, 12/13, 12/20) + 성탄절(12/25) 촛불 자동 점등
 * - 성탄 56분 완결 다큐 & 대림절 신간 2권 원클릭 연결 + 절제된 금빛 눈꽃 캔버스
 */
(function () {
  function isAdventChristmasSeason(now) {
    var m = now.getMonth() + 1; // 1~12
    var d = now.getDate();
    return m === 12 || (m === 11 && d >= 29);
  }

  function getAdventStage(now) {
    // 2026 Advent Sundays: Nov 29 (W1), Dec 6 (W2), Dec 13 (W3), Dec 20 (W4), Dec 25 (Christmas)
    var y = now.getFullYear();
    var m = now.getMonth() + 1;
    var d = now.getDate();
    var dayVal = m * 100 + d;

    var litCount = 1;
    var stageLabel = "대림절 제1주 · 소망의 촛불";
    if (dayVal >= 1225) {
      litCount = 5;
      stageLabel = "기쁜 성탄절 · 구주 예수 그리스도 탄생";
    } else if (dayVal >= 1220) {
      litCount = 4;
      stageLabel = "대림절 제4주 · 사랑의 촛불";
    } else if (dayVal >= 1213) {
      litCount = 3;
      stageLabel = "대림절 제3주 · 기쁨의 촛불";
    } else if (dayVal >= 1206) {
      litCount = 2;
      stageLabel = "대림절 제2주 · 평화의 촛불";
    }

    var xmas = new Date(y, 11, 25);
    var todayMidnight = new Date(y, now.getMonth(), d);
    var diffDays = Math.round((xmas - todayMidnight) / 86400000);
    var ddayText = diffDays > 0
      ? "성탄절까지 D-" + diffDays
      : (diffDays === 0 ? "✨ 오늘 구주가 나셨습니다 (Merry Christmas)" : "성탄 팔일축제 · 임마누엘과 함께");

    return { litCount: litCount, stageLabel: stageLabel, ddayText: ddayText };
  }

  function renderAdventBanner() {
    var now = new Date();
    if (!isAdventChristmasSeason(now)) return;

    var anchor = document.querySelector(".kkd-welcome-bookshelf-strip");
    if (!anchor || document.getElementById("kkdAdventRibbon")) return;

    var st = getAdventStage(now);
    var candles = [
      { idx: 1, cls: "purple", lbl: "1주 소망" },
      { idx: 2, cls: "purple", lbl: "2주 평화" },
      { idx: 3, cls: "rose",   lbl: "3주 기쁨" },
      { idx: 4, cls: "purple", lbl: "4주 사랑" },
      { idx: 5, cls: "christ", lbl: "성탄" }
    ];

    var candlesHtml = candles.map(function (c) {
      var litCls = c.idx <= st.litCount ? "lit" : "unlit";
      return (
        '<div class="kkd-candle-unit ' + litCls + '" title="' + c.lbl + '">' +
          '<div class="kkd-candle-flame"></div>' +
          '<div class="kkd-candle-wick"></div>' +
          '<div class="kkd-candle-body ' + c.cls + '"></div>' +
          '<span class="kkd-candle-label">' + c.lbl + '</span>' +
        '</div>'
      );
    }).join("");

    var banner = document.createElement("div");
    banner.id = "kkdAdventRibbon";
    banner.className = "kkd-advent-ribbon";
    banner.setAttribute("role", "region");
    banner.setAttribute("aria-label", "2026 대림절 및 성탄절 특별 전시");
    banner.innerHTML =
      '<div class="kkd-advent-inner">' +
        '<div class="kkd-advent-left">' +
          '<div class="kkd-advent-star" aria-hidden="true">' +
            '<svg width="30" height="30" viewBox="0 0 36 36" fill="none">' +
              '<path d="M18 2L20.4 13.2L29 7L22.8 15.6L34 18L22.8 20.4L29 29L20.4 22.8L18 34L15.6 22.8L7 29L13.2 20.4L2 18L13.2 15.6L7 7L15.6 13.2L18 2Z" fill="#F5DC9B"/>' +
              '<circle cx="18" cy="18" r="3.4" fill="#FFFDF5"/>' +
            '</svg>' +
          '</div>' +
          '<div class="kkd-advent-copy">' +
            '<div class="kkd-advent-eyebrow">' +
              '<span class="kkd-advent-pill">✦ 2026 대림절 · 성탄절 특별 전시</span>' +
              '<span class="kkd-advent-dday">' + st.stageLabel + ' · ' + st.ddayText + '</span>' +
            '</div>' +
            '<h2 class="kkd-advent-title">“보라 처녀가 잉태하여 아들을 낳을 것이요 그의 이름은 임마누엘이라 하리라”</h2>' +
            '<p class="kkd-advent-verse">마태복음 1장 23절 · 낮고 따뜻한 베들레헴의 구유 앞에서, 성탄 다큐와 대림절 신간 도서로 구주의 오심을 깊이 묵상하세요.</p>' +
          '</div>' +
        '</div>' +
        '<div class="kkd-advent-candles" aria-label="대림절 촛불 화환">' + candlesHtml + '</div>' +
      '</div>' +
      '<div class="kkd-advent-actions">' +
        '<div class="kkd-advent-links">' +
          '<button type="button" class="kkd-advent-btn primary" id="kkdPlayXmasDocuBtn">🎬 성탄 56분 완결 다큐 「구주가 나신 그 밤」 보기</button>' +
          '<a href="kkumdion_bookshelf.html?book=ADV-2026-01" class="kkd-advent-btn">📘 신간 · 2026 대림절 임마누엘의 약속 ↗</a>' +
          '<a href="kkumdion_bookshelf.html?book=DR040" class="kkd-advent-btn">🕯️ 신간 · 파루시아·마라나타 원어 신학 ↗</a>' +
        '</div>' +
        '<button type="button" class="kkd-snow-toggle" id="kkdSnowToggleBtn" aria-pressed="true">❄️ 겨울 별빛 눈꽃 켜짐</button>' +
      '</div>';

    anchor.insertAdjacentElement("afterend", banner);

    // Wire up Christmas 56-min documentary button -> in-page cinema player
    var docuBtn = document.getElementById("kkdPlayXmasDocuBtn");
    if (docuBtn) {
      docuBtn.addEventListener("click", function () {
        if (typeof navigateToHall === "function") {
          navigateToHall("cinema");
          setTimeout(function () {
            if (typeof playInKkumbaonCinema === "function") {
              playInKkumbaonCinema("T5TpbYoHbzQ", true, true);
            }
          }, 260);
        } else {
          window.open("https://www.youtube.com/watch?v=T5TpbYoHbzQ", "_blank", "noopener");
        }
      });
    }

    initGentleSnow();
  }

  function initGentleSnow() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.getElementById("kkdSnowCanvas")) return;

    var canvas = document.createElement("canvas");
    canvas.id = "kkdSnowCanvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var snowOff = false;
    try { snowOff = localStorage.getItem("kkd_snow_2026") === "off"; } catch (e) {}

    var toggleBtn = document.getElementById("kkdSnowToggleBtn");
    function syncToggleUI() {
      canvas.classList.toggle("snow-off", snowOff);
      if (toggleBtn) {
        toggleBtn.setAttribute("aria-pressed", snowOff ? "false" : "true");
        toggleBtn.textContent = snowOff ? "❄️ 겨울 별빛 눈꽃 꺼짐" : "❄️ 겨울 별빛 눈꽃 켜짐";
      }
    }
    syncToggleUI();

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        snowOff = !snowOff;
        try { localStorage.setItem("kkd_snow_2026", snowOff ? "off" : "on"); } catch (e) {}
        syncToggleUI();
      });
    }

    var W = 0, H = 0;
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize, { passive: true });

    var count = window.innerWidth < 768 ? 16 : 28;
    var flakes = [];
    for (var i = 0; i < count; i++) {
      flakes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 1.2 + Math.random() * 2.2,
        vy: 0.25 + Math.random() * 0.45,
        vx: (Math.random() - 0.5) * 0.25,
        phase: Math.random() * Math.PI * 2,
        gold: i % 3 === 0
      });
    }

    function tick() {
      if (!snowOff && !document.hidden) {
        ctx.clearRect(0, 0, W, H);
        for (var i = 0; i < flakes.length; i++) {
          var f = flakes[i];
          f.phase += 0.012;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.22;
          if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
          if (f.x > W + 6) f.x = -6;
          if (f.x < -6) f.x = W + 6;

          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.gold ? "rgba(245, 218, 146, 0.55)" : "rgba(255, 250, 240, 0.52)";
          ctx.fill();
        }
      } else {
        ctx.clearRect(0, 0, W, H);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderAdventBanner);
  } else {
    renderAdventBanner();
  }
})();
