
    /* ===== EDIT HERE ===== */
    var PHONE = "9779845291301";                        // WhatsApp number, no + sign
    var PRODUCTS = ["Socket", "Tee", "Elbow", "Syphon", "Cap", "Branch", "Cross", "Offset"];
    /* RATES: one line per size. First number is the size in mm, then pairs of
       [4 kg/cm2, 2.5 kg/cm2] for each product in the order above. 0 = not available. */
    var RATES = [
      [40, 50, 0, 60, 0, 55, 0, 0, 0, 35, 0, 80, 0, 95, 0, 110, 0],
      [50, 55, 0, 75, 0, 70, 0, 175, 0, 50, 0, 95, 0, 130, 0, 155, 0],
      [63, 75, 60, 135, 100, 105, 75, 230, 200, 60, 50, 200, 135, 200, 160, 205, 155],
      [75, 105, 85, 250, 185, 150, 125, 395, 350, 100, 80, 350, 235, 350, 280, 300, 245],
      [90, 170, 135, 370, 335, 235, 180, 550, 470, 150, 110, 495, 360, 450, 405, 620, 370],
      [110, 220, 175, 600, 470, 400, 310, 700, 560, 180, 150, 700, 595, 675, 610, 845, 490],
      [125, 360, 260, 685, 600, 525, 470, 930, 780, 235, 185, 825, 705, 780, 705, 0, 560],
      [140, 450, 360, 935, 725, 735, 635, 1095, 970, 360, 300, 1055, 895, 1310, 1180, 0, 720],
      [160, 600, 450, 1365, 1125, 1110, 925, 1620, 1300, 525, 425, 1625, 1400, 1650, 1560, 0, 1560],
      [180, 930, 735, 1820, 1310, 1325, 1125, 2025, 1810, 700, 560, 0, 0, 1970, 1650, 0, 0],
      [200, 1110, 905, 2600, 1880, 1685, 1350, 2570, 2280, 845, 685, 0, 0, 2935, 2195, 0, 0],
      [225, 1400, 1060, 3805, 2685, 2135, 1525, 0, 0, 0, 0, 0, 0, 0, 4970, 0, 0],
      [250, 1730, 1280, 4250, 3855, 3310, 1985, 0, 0, 0, 0, 0, 0, 0, 4355, 0, 0],
      [280, 0, 1845, 5625, 5505, 4535, 3185, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      [315, 0, 2100, 7845, 7120, 6420, 4480, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ];
    var PRESS = ["4", "2.5"];                            // kg/cm2 choices
    var SHOW = ["Socket", "Elbow", "Tee"];                // products shown on the page (others are on request)
    var APK_URL = "kpfc.apk";                                   // paste the link to kpfc.apk here when it is online

    /* Text in two languages. Keys match data-i in the page. */
    var T = {
      en: {
        h1: "Strong joints for every pipe", sub: "HDPE fittings, made in Hetauda.", call: "Call Now", wa: "WhatsApp",
        socket: "Socket", tee: "Tee", elbow: "Elbow", syphon: "Syphon", cap: "Cap", branch: "Branch", cross: "Cross", offset: "Offset",
        view: "View sizes", sizes: "Sizes", all: "All", th1: "Product", th2: "Size (mm)", th3: "Rate (Rs.)",
        note: "Rates in Rs. Please call to confirm.",
        more: "Other fittings made on request: syphon, cap, branch, cross, offset.", ask: "Ask for other fittings",
        appt: "Our Android app", appd: "Check rates and order from your phone.", appb: "Get the app",
        p1: "Durable", p2: "Leak-proof", p3: "Made in Hetauda",
        visit: "Visit us", hours: "Every day, 8 AM – 8 PM", map: "Open in Maps", fn: "Name", fp: "Phone", fprod: "Product",
        fsize: "Size (mm)", fpress: "Pressure (kg/cm²)", fq: "Quantity", send: "Send on WhatsApp", msg: "Hello, I need"
      },
      ne: {
        h1: "हरेक पाइपको बलियो जोडाइ", sub: "हेटौँडामा बनेका HDPE फिटिङ।", call: "फोन गर्नुहोस्", wa: "व्हाट्सएप",
        socket: "सकेट", tee: "टी", elbow: "एल्बो", syphon: "सायफन", cap: "क्याप", branch: "ब्रान्च", cross: "क्रस", offset: "अफसेट",
        view: "साइज हेर्नुहोस्", sizes: "साइज", all: "सबै", th1: "सामान", th2: "साइज (मिमी)", th3: "रेट (रु.)",
        note: "रेट रुपैयाँमा। पक्का गर्न फोन गर्नुहोस्।",
        more: "अरू फिटिङ अर्डरमा बनाइन्छ: सायफन, क्याप, ब्रान्च, क्रस, अफसेट।", ask: "अरू फिटिङ सोध्नुहोस्",
        appt: "हाम्रो एन्ड्रोइड एप", appd: "फोनबाटै रेट हेर्नुहोस् र अर्डर गर्नुहोस्।", appb: "एप लिनुहोस्",
        p1: "टिकाउ", p2: "चुहावट रहित", p3: "हेटौँडामा बनेको",
        visit: "भेट्न आउनुहोस्", hours: "हरेक दिन, बिहान ८ – साँझ ८", map: "नक्सामा हेर्नुहोस्", fn: "नाम", fp: "फोन", fprod: "सामान",
        fsize: "साइज (मिमी)", fpress: "प्रेसर (केजी/सेमी²)", fq: "परिमाण", send: "व्हाट्सएपमा पठाउनुहोस्", msg: "नमस्ते, मलाई चाहिएको"
      }
    };
    var lang = "en", filter = "All", pr = 0;
    var $ = function (s) { return document.querySelector(s) };

    function setLang(l) {
      lang = l; document.documentElement.lang = (l === "ne" ? "ne" : "en");
      document.querySelectorAll("[data-i]").forEach(function (el) { el.textContent = T[l][el.dataset.i] });
      try { localStorage.setItem("lang", l) } catch (e) { }
    }
    function drawRows() {
      var h = "";
      PRODUCTS.forEach(function (p, pi) {
        if (SHOW.indexOf(p) < 0) return;
        if (filter !== "All" && filter !== p) return;
        RATES.forEach(function (r) {
          var v = r[1 + pi * 2 + pr];
          if (v > 0) h += "<tr><td>" + T[lang][p.toLowerCase()] + "</td><td>" + r[0] + "</td><td>" + v + "</td></tr>";
        });
      });
      $("#rows").innerHTML = h;
    }
    function mark() {
      document.querySelectorAll("#filters .chip").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.filter === filter) });
      document.querySelectorAll("#press .chip").forEach(function (c) { c.setAttribute("aria-pressed", c.dataset.p === PRESS[pr]) });
    }
    function setFilter(f) { filter = f; mark(); drawRows() }

    /* build the filter buttons */
    $("#filters").innerHTML = ["All"].concat(SHOW).map(function (p) {
      return '<button class="chip" data-filter="' + p + '" data-i="' + p.toLowerCase() + '" aria-pressed="false"></button>';
    }).join("");
    $("#press").innerHTML = PRESS.map(function (k) {
      return '<button class="chip" data-p="' + k + '" aria-pressed="false">' + k + ' kg/cm²</button>';
    }).join("");
    document.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        setFilter(b.dataset.filter);
        if (b.classList.contains("btn")) $("#sizes").scrollIntoView();
      });
    });
    document.querySelectorAll("#press .chip").forEach(function (b) {
      b.addEventListener("click", function () { pr = PRESS.indexOf(b.dataset.p); mark(); drawRows() });
    });
    $("#lang").addEventListener("click", function () { setLang(lang === "en" ? "ne" : "en"); drawRows() });

    /* order form */
    $("#pr").innerHTML = SHOW.map(function (p) { return "<option>" + p + "</option>" }).join("");
    $("#sz").innerHTML = RATES.map(function (r) { return "<option>" + r[0] + "</option>" }).join("");
    $("#form").addEventListener("submit", function (e) {
      e.preventDefault();
      var t = T[lang].msg + ": " + $("#q").value + " x " + $("#pr").value + " " + $("#sz").value + " mm, " + $("#pp").value + " kg/cm². " +
        $("#n").value + ", " + $("#ph").value;
      window.open("https://wa.me/" + PHONE + "?text=" + encodeURIComponent(t), "_blank");
    });
    $("#yr").textContent = new Date().getFullYear();
    /* App button: uses APK_URL if set, otherwise asks for the app on WhatsApp */
    $("#apk").href = APK_URL || ("https://wa.me/" + PHONE + "?text=" + encodeURIComponent("Hello, please send the KPFC Android app"));

    try { var s = localStorage.getItem("lang"); if (s === "ne") lang = "ne" } catch (e) { }
    setLang(lang); mark(); drawRows();