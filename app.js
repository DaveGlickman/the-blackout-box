(function () {
  "use strict";

  /* ---- Settings to fill in at launch ---- */
  var CONFIG = {
    amazonTag: "theblackoutbo-21",            // Amazon Associates UK tracking tag
    payUrl: "https://glickman3.gumroad.com/l/wugddy",
    productId: "ADD_aZ27ltsqrIr855UZBg==", maxUses: 5, supportEmail: "hello@theblackoutbox.co.uk",
    unlockCode: "",   // carried in the link Gumroad gives buyers after payment               // Gumroad product link for the Household Pack
    price: "£7.99",
    packLive: true,          // true once payment is connected and the pack has been reviewed
    showCost: false,          // true once real products and prices are chosen
    stationUrl: "",           // brand affiliate link for a power station
    // One Amazon product code (ASIN) per list item. Empty ones are left out of the basket.
    asins: { water: "B0DLP2LW2H", water5: "B0H367T3LR", protein: ["B0CB1SGMM2", "B07NVDFFR3"], beans: "B07NVDFFR3", meals: ["B07DFJY7HC", "B07DFMNF6V"],
             fruitveg: "B0BYSZK8XK", veg: "B0161I3V9G", granola: "B0176MDAWE", bars: "B0077PQGLS", crackers: ["B000MMZ9EI", "B002F5CW22", "B01DPAQBAO"], nuts: "B0HDD4PT3S",
             milk: "B0F39KY6JN", spread: "B0FMH2RDVG", tea: "B015J4XWBU",
             torch: "B08X4YGGP2", headtorch: "B08CXZBGPB", lantern: "B0DQGDV1VX", batteries: "B094D3K2W9", radio: "B00WIF2T7C", bank: "B0FFM4BY6C", firstaid: "B07FRPXF44", opener: "B0D8R9QRWL", blanket: "B073HC2G7Q",
             hygiene: ["B019FC10OI", "B07MK1WS7Z", "B0829BFQ4Z"], matches: "B0CQRQ42B4", hwb: "B0CP5F2FLS", nappies: "", babywipes: "B0FDWZS5K1", babyfood: "B003Y6WCUI", box: "B00DTVXGGW", labels: "B0GXB7D7B2",
             docs: "B0GT8SHHV1", loo: "B0FH76MH6Y", fireblanket: "B07R8HZLGL", container: "B0HP7ZS616", tablets: "B0BT4YGHYS", litter: "B014PCXKNW",
             soap: "B014G2ZCWS", thermo: "B08P3654HV", coolbox: ["B0C2J2N833", "B07CHWHPR4"], cables: "B088NRLMPV", coalarm: "B07WSX4NCV", liners: "B097C9JRXG" },
    // Stand-in for each product, used when stock.json lists the first choice as unavailable. All checked on Amazon on 30 Nov 2026.
    backup: { B0DLP2LW2H: "B0896QF9G9", B0H367T3LR: "B0HN2CZLWF", B0CB1SGMM2: "B0DQV5Z8PR", B07NVDFFR3: "B096MH2XFP", B07DFJY7HC: "B09JKC2W7G", B07DFMNF6V: "B0GDRV54FF",
              B0BYSZK8XK: "B005HI81JC", B0176MDAWE: "B075MWLYDW", B0077PQGLS: "B0077PQGK4", B000MMZ9EI: "B01CEJWM0A", B002F5CW22: "B005LM0V2E", B01DPAQBAO: "B01CEJWM0A", B0HDD4PT3S: "B0BL7FWR6B",
              B0F39KY6JN: "B0G3BCTMMR", B015J4XWBU: "B0D7DKH6B2", B08X4YGGP2: "B07MHX3TJL", B08CXZBGPB: "B09FPXVQ8S", B094D3K2W9: "B0FG7QLDM5", B00WIF2T7C: "B0GYWCNZ51", B0FFM4BY6C: "B0CZ9LH53B",
              B07FRPXF44: "B07431BT96", B0D8R9QRWL: "B00004OCJW", B073HC2G7Q: "B0DNQ7K8S1", B019FC10OI: "B08DJTYDHB", B07MK1WS7Z: "B0BW6FK5PB", B0829BFQ4Z: "B087T4XMJZ", B0CQRQ42B4: "B098NZYVSR",
              B0CP5F2FLS: "B078RQHZPB", B0FDWZS5K1: "B0GBCGR1W2", B003Y6WCUI: "B0045XUWV0", B00DTVXGGW: "B0DJM9NCNQ", B0GXB7D7B2: "B0FZTT37CR", B0GT8SHHV1: "B01B25NN64", B0FH76MH6Y: "B07YK9JWH4",
              B07R8HZLGL: "B071GNPT2P", B0HP7ZS616: "B0BZ57L4G5", B0BT4YGHYS: "B0C5RDF1WR", B014PCXKNW: "B07D3JT1T3", B014G2ZCWS: "B0D54ZN3VW", B08P3654HV: "B09BJLM753", B0C2J2N833: "B08126BF1M",
              B07CHWHPR4: "B0CD2SJCC2", B088NRLMPV: "B0BG5V9CM7", B07WSX4NCV: "B0CKWGSX22", B097C9JRXG: "B0D8HB1LZ3" },
    // Food lines listed here share their quantity between the products; other multi-product lines add one of each.
    split: { protein: true, meals: true, crackers: true },
    // How many of our units one Amazon pack holds, so the basket asks for packs, not units. A product code wins over an item name.
    pack: { B0DLP2LW2H: 6, B0896QF9G9: 4.5, water5: 3, B0CB1SGMM2: 4, B0DQV5Z8PR: 4, B09JKC2W7G: 4, B0GDRV54FF: 2, B0BYSZK8XK: 6, B005HI81JC: 12, veg: 3, bars: 18, B075MWLYDW: 4, B01DPAQBAO: 2,
            milk: 6, torch: 2, headtorch: 2, lantern: 4, batteries: 4, B0DJM9NCNQ: 2, container: 2, babywipes: 12, babyfood: 6 },
    // GUIDE PRICES IN POUNDS. Placeholders estimated by the builder, not checked against Amazon. Replace when products are chosen.
    guide: { water: 0.7, water5: 1.8, protein: 1.1, meals: 1.5, fruitveg: 0.9, bars: 0.35, crackers: 1.3, milk: 1.3, spread: 2.2, tea: 2.5,
             torch: 8, lantern: 12, batteries: 4, radio: 20, bank: 18, firstaid: 10, opener: 4, blanket: 9,
             hygiene: 6, matches: 2, hwb: 6, nappies: 0.16, babywipes: 1.5, box: 12, labels: 5,
             docs: 9, headtorch: 10, loo: 6, fireblanket: 10, container: 9, tablets: 8, litter: 5 }
  };

  var AREA = { beans: "food", veg: "food", granola: "food", nuts: "food", protein: "food", meals: "food", fruitveg: "food", bars: "food", crackers: "food", milk: "food", spread: "food", tea: "food", opener: "food",
               torch: "light", headtorch: "light", lantern: "light", cables: "light", loo: "care", fireblanket: "care", soap: "care", coalarm: "care", thermo: "food", coolbox: "food", liners: "care", container: "store", docs: "store", tablets: "care", litter: "care", batteries: "light", radio: "light", bank: "light",
               blanket: "warm", hwb: "warm", matches: "warm", firstaid: "care", hygiene: "care", box: "store", labels: "store" };
  var FOOD_KEYS = ["beans", "veg", "granola", "nuts", "protein", "meals", "fruitveg", "bars", "crackers", "milk", "spread", "tea"];

  var $ = function (id) { return document.getElementById(id); };
  var state = { adults: 2, children: 0, young: 0 };
  var OUT = {}, curView = "home";
  var result = null;

  /* ---- Quiz ---- */
  function stepper(key, min, max) {
    var out = $(key + "-out");
    function set(v) { state[key] = Math.max(min, Math.min(max, v)); out.textContent = state[key]; }
    $(key + "-minus").addEventListener("click", function () { set(state[key] - 1); });
    $(key + "-plus").addEventListener("click", function () { set(state[key] + 1); });
  }
  stepper("adults", 1, 8);
  stepper("children", 0, 8);
  stepper("young", 0, 6);

  function radio(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function answers() {
    return {
      adults: state.adults, children: state.children, young: state.young,
      baby: /^(u6|6to12)$/.test(radio("baby")), babyAge: radio("baby") === "u6" ? "u6" : "6to12", feeding: radio("feeding") || "formula",
      pregnant: radio("pregnant") === "yes", nation: radio("nation") || "eng", dog: $("pet-dog").checked, cat: $("pet-cat").checked,
      home: radio("home") || "house", hob: radio("hob") || "gas", medical: radio("medical") || "none",
      have: { torch: $("have-torch").checked, radio: $("have-radio").checked, bank: $("have-bank").checked,
              water: $("have-water").checked, food: $("have-food").checked, firstaid: $("have-firstaid").checked }
    };
  }

  var steps = Array.prototype.slice.call(document.querySelectorAll(".qstep")), cur = 0;
  function showStep(n) {
    cur = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach(function (el, i) { el.hidden = i !== cur; });
    $("bar").style.width = Math.round((steps.filter(active).indexOf(steps[cur]) + 1) / steps.filter(active).length * 100) + "%";
    var on = steps.filter(active);
    $("stepcount").textContent = "Step " + (on.indexOf(steps[cur]) + 1) + " of " + on.length;
    window.scrollTo(0, 0);
  }
  function active(el) { return el.getAttribute("data-if") !== "baby" || /^(u6|6to12)$/.test(radio("baby")); }
  function advance() { var n = cur + 1; while (n < steps.length && !active(steps[n])) n++; if (n < steps.length) showStep(n); else finish(); }
  function retreat() { var n = cur - 1; while (n > 0 && !active(steps[n])) n--; showStep(n); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function unlocked() { return store("bb_unlocked") === "1"; }
  function build(a) {
    if (a.baby && !a.babyAge) { a.babyAge = "6to12"; a.feeding = "formula"; }
    a.nation = a.nation || "eng"; a.young = a.young | 0;
    result = window.ThreeDays.compute(a);
    result.answers = a;
    renderList();
    renderPlan();
  }
  function finish() {
    var a = answers();
    store("bb_answers", JSON.stringify(a)); store("bb_kit", "");
    build(a);
    go(unlocked() && wantPack ? "plan" : "list");
    wantPack = false;
  }
  var wantPack = false;
  steps.forEach(function (el) {
    Array.prototype.forEach.call(el.querySelectorAll('input[type="radio"]'), function (inp) {
      inp.addEventListener("click", function () { setTimeout(advance, 180); });
    });
    var nx = el.querySelector(".next"); if (nx) nx.addEventListener("click", advance);
  });
  $("quiz-back").addEventListener("click", function () { if (cur === 0) go("home"); else retreat(); });
  $("view-quiz").addEventListener("submit", function (e) { e.preventDefault(); });
  function startQuiz() { showStep(0); go("quiz"); }
  ["hero-start", "home-start", "clock-start"].forEach(function (id) { $(id).addEventListener("click", startQuiz); });

  /* ---- Views ---- */
  var HERO_T = "If the power went off tonight, how long would <em>your home</em> cope?";
  var HERO_S = "The government has asked every UK household to be ready for three days. Take the free one-minute home check and see exactly what yours is missing.";
  function show(name) {
    curView = name;
    ["home", "quiz", "list", "plan", "unlock"].forEach(function (v) { $("view-" + v).hidden = v !== name; });
    $("hero-start").hidden = name !== "home"; $("hero-ticks").hidden = name !== "home";
    sticky(name);
    var t = $("mast-title"), s = $("mast-sub");
    if (name === "home") { t.innerHTML = HERO_T; s.textContent = HERO_S; }
    else if (name === "quiz") { t.innerHTML = "Your free <em>home check</em>"; s.textContent = "A few taps and it is yours."; }
    else if (name === "unlock") { t.innerHTML = "Open your <em>Household Pack</em>"; s.textContent = "Paste the personal key from your receipt."; }
    else if (name === "list") { t.innerHTML = "Your <em>home check</em> result"; s.textContent = "For " + who() + ". Here is where you stand and what closes the gap."; }
    else { t.innerHTML = "Your <em>Household Pack</em>"; s.textContent = "For " + who() + ". The manual for your kit, and the seven-day plan."; }
    window.scrollTo(0, 0);
  }
  function go(name) { if (location.hash !== "#" + name) location.hash = name; else show(name); }
  function route() {
    var h = (location.hash || "").replace("#", "");
    if ((h === "list" || (h === "plan" && unlocked())) && result) show(h); else if (h === "quiz") show("quiz"); else if (h === "unlock") show("unlock"); else show("home");
  }
  window.addEventListener("hashchange", route);

  function ni() { return !!(result && result.answers.nation === "ni"); }
  function PC() { return ni() ? "03457 643643" : "105"; }
  function GAS() { return ni() ? "0800 002 001" : "0800 111 999"; }
  function who() {
    var r = result, bits = [r.adults + (r.adults === 1 ? " adult" : " adults")];
    if (r.children) bits.push(r.children + (r.children === 1 ? " child" : " children"));
    if (r.answers.baby) bits.push("a baby");
    if (r.answers.dog) bits.push("a dog");
    if (r.answers.cat) bits.push("a cat");
    return bits.length > 1 ? bits.slice(0, -1).join(", ") + " and " + bits[bits.length - 1] : bits[0];
  }

  /* ---- What they own, what is missing, what it costs ---- */
  function owned(key) {
    var hv = result.answers.have || {};
    if (key === "water") return hv.water;
    if (FOOD_KEYS.indexOf(key) > -1) return hv.food;
    return !!hv[key];
  }
  function allItems() { return result.food.concat(result.kit, result.extras); }
  function missing() {
    var m = owned("water") ? [] : [{ key: "water", name: "Bottled water", qty: result.water.bottles2L }];
    allItems().forEach(function (i) { if (!owned(i.key)) m.push(i); });
    return m;
  }
  function guideCost(items) {
    var t = 0; items.forEach(function (i) { if (i.qty && CONFIG.guide[i.key]) t += i.qty * CONFIG.guide[i.key]; });
    return Math.round(t / 5) * 5;
  }
  // Amazon's add-to-basket link shows at most 25 products, so longer lists are split and the most important go first.
  var PRIORITY = ["water", "water5", "protein", "beans", "meals", "fruitveg", "veg", "granola", "bars", "crackers", "milk", "babyfood", "torch", "headtorch", "lantern", "batteries", "radio", "bank",
                  "firstaid", "coalarm", "opener", "blanket", "loo", "hygiene", "soap", "fireblanket", "thermo", "cables", "box", "docs", "labels", "container", "liners", "litter", "nappies", "babywipes", "coolbox", "hwb", "tablets", "spread", "nuts", "matches", "tea"];
  var LINK_MAX = 25;
  function basketUrls(items) {
    var out = [];
    items.filter(function (i) { return i.qty; }).slice().sort(function (x, y) {
      var a = PRIORITY.indexOf(x.key), b = PRIORITY.indexOf(y.key); return (a < 0 ? 99 : a) - (b < 0 ? 99 : b);
    }).forEach(function (i) {
      var list = [].concat(CONFIG.asins[i.key] || []);
      var each = CONFIG.split[i.key] && list.length > 1 ? Math.ceil(i.qty / list.length) : i.qty;
      list.forEach(function (a0) {
        var b = CONFIG.backup[a0], a = OUT[a0] && b && !OUT[b] ? b : a0;
        var q = Math.ceil(each / (CONFIG.pack[a] || CONFIG.pack[i.key] || 1)), same = out.filter(function (o) { return o.asin === a; })[0];
        if (same) same.qty += q; else out.push({ asin: a, qty: q });
      });
    });
    var urls = [];
    for (var n = 0; n < out.length; n += LINK_MAX) urls.push({ url: window.ThreeDays.buildBasketUrl(CONFIG.amazonTag, out.slice(n, n + LINK_MAX)), count: Math.min(LINK_MAX, out.length - n) });
    return urls.filter(function (u) { return u.url; });
  }
  function basketUrl(items) { var u = basketUrls(items); return u.length ? u[0].url : null; }
  function leftOut(items) {
    var names = items.filter(function (i) { return i.qty !== 0 && !(CONFIG.asins[i.key] && CONFIG.asins[i.key].length); }).map(function (i) { return (i.name || "").toLowerCase(); }).filter(Boolean);
    return names.length ? '<p class="small"><strong>Not in the Amazon order:</strong> ' + names.join(", ") + ". These depend on the brand and size your household already uses, so you buy them yourself. They are on your checklist so they are not forgotten.</p>" : "";
  }
  function own(i) { return CONFIG.asins[i.key] && CONFIG.asins[i.key].length ? "" : " <strong>(not in the Amazon order: buy your usual brand)</strong>"; }
  function basketBtn(label, items) {
    var u = basketUrls(items);
    if (!u.length) return "";
    var h = '<a class="btn" href="' + u[0].url + '" rel="sponsored noopener" target="_blank">' + label + "</a>";
    for (var n = 1; n < u.length; n++) h += '<a class="btn ghost" href="' + u[n].url + '" rel="sponsored noopener" target="_blank">Then add the ' + (n === u.length - 1 ? "last " : "next ") + u[n].count + (u[n].count === 1 ? " item" : " items") + "</a>";
    if (u.length > 1) h += '<p class="small">Amazon takes 25 products per tap, so a big order goes in with ' + u.length + " taps.</p>";
    return h;
  }
  function kitTapped() { return store("bb_kit") === "1"; }
  function payBtn(label) {
    return '<a class="btn gumroad-button" data-gumroad-overlay-checkout="true" href="' + CONFIG.payUrl + '?wanted=true" rel="noopener">' + label + "</a>";
  }
  function canSell() { return CONFIG.packLive && CONFIG.payUrl && !unlocked(); }
  function stepsBar() {
    var s2 = kitTapped(), s3 = unlocked();
    function st(n, label, done, now) { return '<li class="' + (done ? "done" : now ? "now" : "") + '"><span class="n">' + (done ? "✓" : n) + "</span>" + label + "</li>"; }
    return '<ol class="steps noprint" aria-label="Your three steps">' + st(1, "Your list", true, false) + st(2, "Order your kit", s2, !s2) + st(3, "Get your plan", s3, s2 && !s3) + "</ol>";
  }
  // After the Amazon tap: the screen people come back to.
  function stepThree(miss) {
    if (!kitTapped()) return "";
    var u = basketUrls(miss), more = "";
    for (var n = 1; n < u.length; n++) more += '<a class="btn ghost kit-link" href="' + u[n].url + '" rel="sponsored noopener" target="_blank">Add the ' + (n === u.length - 1 ? "last " : "next ") + u[n].count + (u[n].count === 1 ? " item" : " items") + " to Amazon</a>";
    if (more) more += '<p class="small">Amazon takes 25 products per tap, so the rest go in here.</p>';
    if (unlocked()) return '<div class="card stack noprint step3" id="step-three"><p class="tagline">Step 2 done</p><h2>Your kit is on its way to your Amazon basket.</h2>' + more +
      "<p><strong>Now the half that matters.</strong> Your Household Pack is ready. Open it, print it, and put the pages in the box.</p>" +
      '<button class="btn" type="button" id="open-plan-2">Step 3: open my Household Pack</button></div>';
    if (!canSell()) return "";
    return '<div class="card stack noprint step3" id="step-three"><p class="tagline">Step 2 done</p><h2>Your kit is on its way to your Amazon basket.</h2>' + more +
      "<p><strong>Now the half that matters.</strong> A box of kit without a plan is just a box. Your Household Pack tells " + who() + " exactly what to do with it:</p>" +
      '<ul class="locked"><li>The first ten minutes, the first hour and every day after</li><li>What to eat first, how to stay warm, and what to do about the toilet</li><li>Your 7-day plan, a tick-off checklist and a contacts sheet to print and keep in the box</li></ul>' +
      payBtn("Step 3: get my Household Pack, " + CONFIG.price) +
      '<p class="small">One payment of ' + CONFIG.price + ", including VAT. After paying you get a personal key that opens your pack here.</p></div>";
  }
  var flipPending = false;
  function flip() {
    if (curView !== "list" || !result || !kitTapped()) return;
    if (!$("step-three")) { renderList(); sticky("list"); }
    var t = $("step-three");
    if (t && flipPending) { flipPending = false; window.scrollTo(0, 0); t.scrollIntoView({ block: "start" }); }
  }
  function kitDone() {
    store("bb_kit", "1"); flipPending = true;
    setTimeout(flip, 60);
  }
  // Any Amazon basket link on the results page counts as "kit sent".
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[rel~="sponsored"]') : null;
    if (a && curView === "list") kitDone();
  }, true);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") flip(); });
  window.addEventListener("pageshow", flip);
  window.addEventListener("focus", flip);
  function sticky(name) {
    var el = $("sticky"), html = "";
    if (name === "home") html = '<button class="btn" type="button" id="sticky-start">Check my home now</button>';
    if (name === "list" && kitTapped() && unlocked()) html = '<button class="btn" type="button" id="sticky-open">Open my Household Pack</button><p>Step 3 of 3.</p>';
    else if (name === "list" && kitTapped() && canSell()) html = payBtn("Get my Household Pack, " + CONFIG.price) + "<p>Step 3 of 3. Including VAT.</p>";
    else if (name === "list" && canSell() && basketUrl(missing())) html = '<button class="btn" type="button" id="sticky-basket">Add my ' + missing().length + " missing items to Amazon</button><p>Ad: we earn a commission from Amazon.</p>";
    else if (name === "list" && basketUrl(missing())) html = (basketUrls(missing()).length > 1
        ? '<button class="btn" type="button" id="sticky-basket">Add my ' + missing().length + " missing items to Amazon</button>"
        : basketBtn("Add my " + missing().length + " missing items to my Amazon basket", missing())) + "<p>Ad: we earn a commission from Amazon.</p>";
    el.innerHTML = html; el.hidden = !html;
    document.body.classList.toggle("has-sticky", !!html);
    var b = $("sticky-start"); if (b) b.addEventListener("click", startQuiz);
    var so = $("sticky-open"); if (so) so.addEventListener("click", function () { go("plan"); });
    var sb = $("sticky-basket"); if (sb) sb.addEventListener("click", function () { var t = $("basket-btns"); if (t) t.scrollIntoView({ block: "center" }); });
  }

  var GAPS = {
    torch: "<strong>No working torch.</strong> You would be finding the fuse box by phone light and draining the phone to do it.",
    radio: "<strong>No radio.</strong> Once the phone signal goes, you have no way of hearing what is happening or when power is due back.",
    bank: "<strong>No power bank.</strong> Your phone is flat by tomorrow, and with it your contacts, your torch and your news.",
    water: "<strong>No stored water.</strong> Mains water can be disrupted in a power cut. If the taps stop, there is nothing in the house to drink.",
    food: "<strong>No food set aside.</strong> After the fridge goes at four hours, you are down to whatever happens to be in the cupboard.",
    firstaid: "<strong>No first aid kit.</strong> Cuts and falls happen in the dark, and the chemist may be shut."
  };
  function scoreCard() {
    var hv = result.answers.have, keys = ["torch", "radio", "bank", "water", "food", "firstaid"];
    var got = keys.filter(function (k) { return hv[k]; }).length, miss = keys.filter(function (k) { return !hv[k]; });
    var cls = got >= 6 ? "good" : got >= 3 ? "mid" : "";
    var head = got >= 6 ? "You have the six basics. Now check the quantities."
             : got >= 3 ? "Your home is only partly ready." : "Your home is not ready for three days.";
    return '<div class="score ' + cls + '"><div class="big">' + got + ' of 6</div><h2>' + head + "</h2>" +
      (miss.length ? '<p>If the power went off tonight:</p><ul class="gaps">' + miss.map(function (k) { return "<li>" + GAPS[k] + "</li>"; }).join("") + "</ul>" +
        "<p><strong>All of it is fixable today.</strong></p>"
        : "<p>Only 13% of people told the government's survey they were prepared, so you are ahead. Check your quantities against the package below.</p>") + "</div>";
  }

  function leaveBox() {
    return '<div class="leave"><h3>Leave or get help now if</h3><ul>' +
      "<li>there is fire, a smell of gas, or several people feel sick, dizzy or have a headache at once (possible carbon monoxide): get outside, then call 999</li>" +
      "<li>the emergency services, your council or the radio tell your area to move</li>" +
      "<li>a medical device someone depends on is running out of power</li>" +
      "<li>someone is confused, slurring, very sleepy or cannot be warmed</li>" +
      "<li>you will run out of safe drinking water before more can reach you</li>" +
      "<li>you cannot keep the toilet and hands clean</li></ul>" +
      "<p>Check this list every morning, starting on day one. Do not wait for the last bottle or the last battery.</p></div>";
  }
  function safetyCard() {
    return '<div class="card stack"><h2>Safety essentials, free for everyone</h2>' + leaveBox() + '<ul class="plainlist">' +
      "<li><b>Report a power cut on " + PC() + ".</b> In an emergency call 999 or 112 from any mobile.</li>" +
      "<li><b>Torches, not candles.</b></li>" +
      "<li><b>Never bring a barbecue, camping stove or generator indoors.</b> They give off carbon monoxide, which you cannot see or smell.</li>" +
      "<li><b>Fridge:</b> keep the door shut. It stays cold for about four hours. Above 8°C, chilled food such as cooked meat, fish and dairy should be eaten within four hours or thrown away.</li>" +
      "<li><b>Water:</b> cold tap water is safe to drink while it still flows normally. Bottled water is your reserve.</li>" +
      "<li><b>Toilets:</b> if the sewers are not working, do not flush. Use strong bags in the toilet bowl, seal them, and put them in an outside bin.</li>" +
      "<li><b>Hands:</b> soap and water first. Sanitiser only when there is nothing else.</li>" +
      "<li><b>Medical equipment that needs power:</b> agree a backup plan with your clinical team now.</li></ul>" +
      '<p class="small">Drawn from UK government, Food Standards Agency and Chief Medical Officers\' advice. A national power cut is described officially as very unlikely.</p></div>';
  }

  function row(i) {
    var q = i.qty === null ? "3" : i.qty, u = i.qty === null ? "days" : (i.unit || ""), got = result && owned(i.key) && !i.topup;
    return "<li" + (got ? ' class="got"' : "") + '><div class="qty">' + q + (u ? "<small>" + u + "</small>" : "") + "</div><div><strong>" + i.name +
      (got ? '<span class="have">You have this</span>' : "") + "</strong>" + (i.note ? '<span class="note">' + i.note + "</span>" : "") + "</div></li>";
  }

  /* ---- Result: summary first, detail on request ---- */
  function renderList() {
    var r = result, w = r.water, a = r.answers, miss = missing(), cost = guideCost(miss);
    function areaRow(name, what, keys) {
      var need = keys.filter(function (k) { return !owned(k); }).length;
      return "<li><b>" + name + '</b><span class="pill' + (need ? "" : " ok") + '">' + (need ? need + " to get" : "You have this") + '</span><span class="what">' + what + "</span></li>";
    }
    function keysIn(area) { return r.kit.concat(r.food).filter(function (i) { return AREA[i.key] === area; }).map(function (i) { return i.key; }); }

    var h = stepsBar() + stepThree(miss) + scoreCard();
    var u0 = basketUrls(miss), two = u0.length > 1;
    var choices = !u0.length ? "" : canSell()
      ? '<div class="noprint stack" id="basket-btns">' +
        '<a class="btn kit-link" data-pack="1" href="' + u0[0].url + '" rel="sponsored noopener" target="_blank">Add my kit to Amazon and get my Household Pack <span class="pr">(' + CONFIG.price + ")</span></a>" +
        '<p class="small center">The pack is your step-by-step guide to using it all. One payment, including VAT.</p>' +
        '<a class="btn ghost kit-link" href="' + u0[0].url + '" rel="sponsored noopener" target="_blank">Just add my kit to Amazon</a>' +
        '<p class="center"><a href="#seven-preview" id="preview-seven">Preview my 7-day plan</a></p>' +
        (two ? '<p class="small">Amazon takes 25 products per tap. You add the first ' + u0[0].count + " now and the last " + u0[1].count + " on the next screen.</p>" : "") + "</div>"
      : '<div class="noprint stack" id="basket-btns">' + basketBtn("Add it all to my Amazon basket", miss) + "</div>";
    h += '<div class="card stack"><h2>Your three-day package</h2>' +
      "<p>Built for " + who() + ". It covers " + (r.extras.length ? "seven" : "six") + " areas:</p><ul class=\"areas\">" +
      areaRow("Drinking water", w.total + " litres. That is " + w.bottles2L + " two-litre bottles.", ["water"]) +
      areaRow("Food", "Three days of food that needs no fridge and no cooking, a tin opener, a fridge thermometer and a cool box.", keysIn("food")) +
      areaRow("Light, news and phone power", "Torches, head torches, a lantern, a radio, power banks, cables and spare batteries.", keysIn("light")) +
      areaRow("Warmth", "A blanket each" + (r.gasHob ? ", hot water bottles and matches." : "."), keysIn("warm")) +
      areaRow("Toiletries, first aid and safety", "Soap, toilet roll, sanitiser, wipes, bin bags, a first aid kit, a fire blanket" + (r.gasHob ? " and a carbon monoxide alarm." : "."), keysIn("care")) +
      areaRow("Storage, labels and documents", "Large lidded boxes, labels, and a folder for your important papers.", keysIn("store")) +
      (r.extras.length ? areaRow("Baby and pets", "What your baby and pets need for three days.", r.extras.map(function (i) { return i.key; })) : "") +
      "</ul>" +
      (CONFIG.showCost ? '<div class="cost"><span>' + miss.length + " items still to get<br><span class=\"small\">Guide price. Your basket shows the exact total.</span></span><b>about £" + cost + "</b></div>"
                       : '<p><strong>' + miss.length + " items still to get.</strong></p>") +
      (basketUrl(miss) ? choices +
        '<p class="small"><strong>What happens next:</strong> Amazon opens and shows the items. Tap its yellow <strong>Add to basket</strong> button to confirm. Amazon always asks this; we cannot skip it for you.</p><p class="small">You check the basket, remove anything you do not want, and pay Amazon as usual. Ad: we earn a commission on qualifying purchases. It does not change what you pay.</p><p class="small"><strong>If Amazon says an item is unavailable,</strong> it leaves that item out and names it on its page. Everything else still goes in. Use the detailed list below to pick a substitute.</p>' + leftOut(miss)
        : '<p class="small">One-tap ordering is being switched on. For now, open the detailed list below.</p>') + "</div>";

    h += '<details class="card"' + (basketUrl(miss) ? "" : " open") + '><summary>See the detailed list</summary>' +
      '<h3>Water</h3><ul class="items"><li' + (owned("water") ? ' class="got"' : "") + '><div class="qty">' + w.bottles2L + "<small>2-litre bottles</small></div><div><strong>Still bottled water" +
      (owned("water") ? '<span class="have">You have this</span>' : "") + '</strong><span class="note">3 litres per person per day' +
      (w.baby || w.dog || w.cat ? ", plus extra for your baby and pets" : "") + ". For washing and cooking as well, the comfortable figure is " + w.comfort + " litres.</span></div></li></ul>" +
      '<h3>Food</h3><ul class="items">' + r.food.map(row).join("") + "</ul>" +
      '<h3>Kit, warmth and storage</h3><ul class="items">' + r.kit.map(row).join("") + "</ul>" +
      (r.extras.length ? '<h3>Baby and pets</h3><ul class="items">' + r.extras.map(row).join("") + "</ul>" : "") + "</details>";

    if (a.medical === "constant") h += '<div class="note-box"><strong>A kit is not enough for a device that must run all day.</strong> Speak to the team who supplied it about backup power, and join the Priority Services Register today. It is free.</div>';
    if (a.home === "flat") h += '<div class="note-box"><strong>In a flat:</strong> lifts and door-entry systems stop, and if your building pumps water to upper floors the taps may stop too. Your bottled water matters more than it would in a house.</div>';

    h += '<div class="card stack noprint"><h2>Three days is the minimum. What about seven?</h2>' +
      "<p>Three days is what the government asks of every home. Its own worst-case plan for a national power failure allows up to <strong>seven days</strong> to get everyone back on, with water, phones, fuel and gas all affected.</p>" +
      "<p>A week without power is a different problem. Your seven-day plan is built for " + who() + ". This is what each day covers:</p>" +
      '<ol class="days" id="seven-preview"><li>Decide the toilet plan and fill every container</li><li>The fridge decision, and one warm room</li><li>The freezer has thawed: first stocktake</li>' +
      "<li>Halfway: washing, rubbish and neighbours</li><li>The battery check</li><li>Stay or go?</li><li>When the power comes back</li></ol>" +
      "<p>The full plan gives the actions for each day, a seven-day menu from your tins, your water ration and your battery budget.</p>" +
      (canSell() ? '<span id="seven-pay">' + payBtn("Unlock my 7-day plan, " + CONFIG.price) + "</span>" +
          '<p class="small">One payment of ' + CONFIG.price + ", including VAT. It unlocks your whole Household Pack: the 3-day manual and the 7-day plan, with a 7-day Amazon order to match.</p>"
        : '<button class="btn" type="button" id="see-seven">' + (unlocked() ? "Open my 7-day plan" : "Get the full 7-day plan") + "</button>") + "</div>";

    h += '<div class="card stack noprint"><h2>Buying the kit is the easy half</h2>' +
      "<p><strong>Picture it.</strong> It is 6pm in January and the power has just gone. Your box is in the cupboard. Now:</p>" +
      '<ul class="locked">' +
      "<li>How long is the food in your fridge safe, and what do you eat first?</li>" +
      "<li>The heating has stopped, even though the gas is on. How do you keep " + (r.people === 1 ? "yourself" : r.people + " people") + " warm overnight?</li>" +
      "<li>Your home phone is dead. Who do you call, and on what?</li>" +
      "<li>The taps have slowed to a trickle. What do you do about the toilet?</li>" +
      (a.medical !== "none" ? "<li>What happens to the medical need you told us about?</li>" : "") +
      "</ul><p>The list answers none of these. The Household Pack answers all of them, written for your home.</p></div>";

    h += '<div class="card stack noprint" id="pack-offer"><h2>Your Household Pack, ' + CONFIG.price + " including VAT</h2>" +
      '<ul class="locked">' +
      "<li><strong>The manual:</strong> step-by-step instructions for every item, and what to do in the first ten minutes, the first hour and each day</li>" +
      "<li><strong>The walk-round:</strong> the things in your own home that quietly stop working, and what to do about each one</li>" +
      "<li><strong>Your 7-day plan:</strong> day-by-day actions, a seven-day menu from your tins, a water ration, a battery budget, the toilet plan, and when to leave</li>" +
      "<li><strong>A one-tap top-up basket</strong> that takes your kit from three days to seven</li>" +
      "<li>How to store and label it, a practice evening, a tick-off checklist and a contacts sheet</li></ul>" +
      (unlocked() ? '<button class="btn" type="button" id="open-plan">Open my Household Pack</button>'
        : CONFIG.packLive && CONFIG.payUrl ? '<a class="btn gumroad-button" data-gumroad-overlay-checkout="true" href="' + CONFIG.payUrl + '?wanted=true" rel="noopener">Get my Household Pack for ' + CONFIG.price + "</a>" +
          '<p class="small">One payment of ' + CONFIG.price + ', including VAT. Nothing to download: your pack opens on this site. Checkout opens here on this page, run by Gumroad. After paying you get a personal key. Paste it here and your pack opens, built from the answers you just gave. It includes both the 3-day pack and the 7-day plan.</p>'
        : '<p><strong>Available this week.</strong></p>') +
      (unlocked() ? "" : '<p class="small"><a href="#unlock">Already bought it? Enter your key</a></p>') + "</div>";

    h += safetyCard();
    h += '<button class="btn ghost noprint" type="button" id="back-quiz">Change my answers</button>';
    $("view-list").innerHTML = h;

    var op = $("open-plan"); if (op) op.addEventListener("click", function () { go("plan"); });
    var op2 = $("open-plan-2"); if (op2) op2.addEventListener("click", function () { go("plan"); });
    var ss = $("see-seven"); if (ss) ss.addEventListener("click", function () {
      if (unlocked()) { go("plan"); packTab("seven"); }
      else $("pack-offer").scrollIntoView({ block: "start" });
    });
    var sp = $("seven-pay"); if (sp) sp.addEventListener("click", function () { store("bb_route", "seven"); });
    $("back-quiz").addEventListener("click", startQuiz);
    var pv = $("preview-seven"); if (pv) pv.addEventListener("click", function (e) { e.preventDefault(); $("seven-preview").parentNode.scrollIntoView({ block: "start" }); });
  }

  /* ---- Household Pack ---- */
  var secNo = 0;
  function sec(title, body, plain) {
    return '<section class="card"><h2>' + (plain ? title : (++secNo) + ". " + title) + "</h2>" + body + "</section>";
  }
  function ul(items) { return '<ul class="tick">' + items.filter(Boolean).map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>"; }
  function yn(items) { return '<ul class="yn">' + items.filter(Boolean).map(function (i) { return "<li><div>" + i + '</div><div class="ynrow"><span>Applies to us:</span><span class="bx"></span> Yes <span class="bx"></span> No</div><div class="noteline">Notes</div></li>'; }).join("") + "</ul>"; }
  function when(t) { return '<p class="when">' + t + "</p>"; }

  function renderPlan() {
    var r = result, a = r.answers, w = r.water, p = r.power, h = "";
    secNo = 0;
    var top = window.ThreeDays.topUp(a), s7 = top.seven;
    var nb = r.kit.filter(function (i) { return i.key === "box"; })[0].qty;
    var flat = a.home === "flat";

    h += '<div class="seg noprint" role="tablist"><button type="button" class="segbtn on" id="tab-three">Your 3-day pack</button><button type="button" class="segbtn" id="tab-seven">Your 7-day plan</button></div>';
    h += '<div class="card stack noprint"><p><strong>Print it and keep it in Box 1.</strong> A phone with a flat battery cannot show it to you.</p><button class="btn" type="button" id="print-pack">Print my 3-day pack</button><p class="small">On a phone, choose Print from the share menu, or Save as PDF. The 3-day pack and the 7-day plan print separately.</p></div>';
    h += '<p class="small">This pack is general guidance drawn from official UK advice. It is not medical or professional advice. Follow instructions from the emergency services and your own clinicians first.</p>';
    h += '<div class="printhead">The Blackout Box: household pack for ' + who() + "</div>";
    h += '<div id="part-three">';
    h += '<h2 class="part">The manual: your first three days</h2>';
    h += leaveBox();


    h += sec("Set up this weekend: about one hour", ul([
      "Buy what is on your list. Skip anything you already own, but check that it works.",
      "Charge every power bank to full. Set a phone reminder to top them up every three months.",
      ni() ? "Save <strong>03457 643643</strong> in your phone. It is NIE Networks, the number for reporting a power cut in Northern Ireland. 105 does not work here." : "Save <strong>105</strong> in your phone. It is the free number for reporting a power cut in England, Scotland and Wales.",
      "Find your local BBC radio station on the radio now and write the frequency on the contacts sheet.",
      "Ring your landline provider and ask: will my phone work in a power cut? If someone at home relies on the landline and has no dependable mobile, tell them. Providers must offer eligible customers a backup; what it is and how long it lasts depends on the provider.",
      "Put the fridge thermometer in the fridge and the ice packs in the freezer today.",
      r.gasHob ? "Fit the carbon monoxide alarm in the kitchen and press its test button." : "",
      "If anyone has a personal alarm, telecare pendant or health monitor, ask its provider how it behaves in a power cut.",
      "Draw out some cash in small notes and coins and put it in the box.",
      "Fill the document folder. Label the dividers: <strong>ID</strong> (passports, driving licences), <strong>Insurance</strong> (home, car, policy numbers), <strong>Medical</strong> (repeat prescriptions, NHS numbers), <strong>Money</strong> (bank and card helpline numbers, not PINs), <strong>Home</strong> (tenancy or mortgage, utility account numbers). Copies only. Keep the originals where they are.",
      "Find your fuse box and your water stop tap. Check you can reach both by torchlight.",
      ni() ? "If anyone at home depends on electricity or water for a medical reason, join the <strong>NIE Networks and NI Water customer care registers</strong>. They are free. Ring NIE Networks on 03457 643643 and NI Water on 03457 440088 to ask." : "Check whether you can join the <strong>Priority Services Register</strong>. It is free and covers people of pension age, homes with children under five, and anyone with a disability or medical need. Your electricity network or supplier signs you up.",
      "Do the walk-round in section 3.",
      "Twice a year, when the clocks change, open the box. Eat anything close to its date and replace it."
    ]));

    h += sec("Store it and label it", "<p>A kit you cannot find in the dark is not a kit. This takes ten minutes.</p>" + ul([
      nb > 1 ? "Use your " + nb + " boxes like this: <strong>Box 1, light and power</strong> (torches, lantern, batteries, radio, power banks, first aid, tin opener, cash" + (r.gasHob ? ", matches" : "") + "). <strong>" + (nb > 2 ? "The other boxes" : "Box 2") + ", food</strong>."
             : "Pack the light and power items on top and the food underneath, so the torch is the first thing your hand finds.",
      "Write a label for the lid and one for the side of each box: what is inside, and a <strong>Check by</strong> date six months from today.",
      "Put the batteries next to the torches, not in them. Batteries left inside for years can leak.",
      "Label the water with the date you bought it and stack it beside the boxes.",
      "Blankets go in a bin bag on top of the boxes so they stay dry and clean.",
      "Tape the contacts sheet inside the lid of Box 1.",
      "Keep it somewhere you can reach without moving furniture: under the stairs, the bottom of a wardrobe, a hall cupboard. Not the loft and not the shed.",
      "Show every adult and older child where it is. Do not just tell them."
    ]));

    h += sec("The walk-round: what stops working in your home", "<p>Walk round once with this list. Mark Yes or No for each, write what you found, and sort it now while the lights are on.</p>" + yn([
      "<strong>Heating.</strong> Gas boilers and heat pumps need electricity. Assume no heating and no hot water.",
      r.gasHob ? "<strong>Cooker.</strong> A gas oven will not work. A gas hob ring can often be lit with a match if your cooker's manual allows it, but do not count on it: in a national power failure the gas supply could be affected too. Your food list needs no cooking for this reason."
               : "<strong>Cooker.</strong> Electric and induction hobs are dead. Everything on your food list can be eaten cold for this reason.",
      "<strong>Broadband and home phone.</strong> Both go off. A basic corded phone plugged into an old-style socket may still work. A cordless one will not.",
      "<strong>Electric garage door or gates.</strong> Find the manual release now and try it. Otherwise your car is shut in.",
      "<strong>Stairlift, riser-recliner chair, adjustable bed.</strong> Check the manual for battery backup and how to lower it by hand. Nobody should be left stuck upstairs or in a raised chair.",
      flat ? "<strong>Lifts, door entry and car park barriers.</strong> Ask your managing agent what fails open and what fails locked. Know the stairs route in the dark." : "",
      "<strong>Electric shower and any pumped water.</strong> No power shower. A shower pump or a pumped loft conversion will not run.",
      "<strong>Burglar alarm.</strong> Most run on a backup battery for some hours, then may sound or shut down. Know how to silence yours.",
      "<strong>Smoke and carbon monoxide alarms.</strong> Mains-wired ones should have a backup battery. Press the test button this week.",
      "<strong>Freezer in the garage or shed.</strong> It follows the same rules as the kitchen one. Do not forget it.",
      "<strong>Fish tanks and heated pet enclosures.</strong> Filters and heaters stop. Ask your pet shop what to do for your animals for a day or more without power.",
      "<strong>Electric car.</strong> You cannot charge at home. Keep it above half.",
      "<strong>Medical equipment.</strong> See the medicines section."
    ]));

    var use = [
      "<strong>Torch.</strong> Use the torch, not your phone. A phone torch drains the battery you need for calls. Use the lowest setting that lets you see.",
      "<strong>Lantern.</strong> Stand it high up, on a shelf or the fridge, so it lights the room and not just the table.",
      "<strong>Radio.</strong> Listen on the hour for a few minutes, then switch off. Try both FM and digital.",
      "<strong>Power banks.</strong> How many charges you get depends on the phone, the cable and the cold, so treat every charge as precious. Low power mode on, brightness down, phone off overnight. Check today that you have a cable for every phone.",
      "<strong>Fridge thermometer.</strong> Read it through the door glass if you can, or open the door briefly. 8°C is the line: section on fridge rules below.",
      "<strong>Cool box and ice packs.</strong> When the cut passes four hours, move medicines that need it, baby milk and the food you most want to keep into the cool box with the frozen packs. Keep the lid shut.",
      "<strong>Soap.</strong> Fill one large bowl with water and soap for the household to wash hands in. Keep a separate bowl for anyone with an upset stomach.",
      "<strong>Tin opener.</strong> Try it on a tin this week. A stiff one is no use in the dark.",
      "<strong>Blankets.</strong> One each. A hat and socks in bed do more than a second blanket.",
      "<strong>Sanitiser and body wipes.</strong> For hands and skin when soap and water are not possible. They do not replace soap and water after the toilet if you have it.",
      "<strong>Head torch.</strong> Wear it for anything that needs two hands: the fuse box, the stairs, opening tins, changing a nappy.",
      "<strong>Fire blanket.</strong> Hang it by the kitchen door, not next to the hob. For a pan fire: turn off the heat if you can reach it safely, pull the tapes, lay the blanket over the pan, leave it for at least half an hour. For anything bigger, get everyone out and call 999.",
      "<strong>First aid kit.</strong> Open it now and read what is in it. Add the painkillers and plasters your household actually uses."
    ];
    if (r.gasHob) {
      use.push("<strong>Matches and the gas hob.</strong> Light the match first, hold it at the burner, then turn the gas on low. Open a window a little while you cook. Never use the hob to heat the room. If you smell gas, turn it off, open windows, and call " + GAS() + " from outside.");
      use.push("<strong>Hot water bottle.</strong> Check it for cracks first. Heat water in a pan until hot but not boiling. Fill the bottle two-thirds, squeeze the air out, screw the stopper tight. Never use one to warm someone who is confused, slurring or very sleepy from cold: call 999.");
      use.push("<strong>Carbon monoxide alarm.</strong> It does not replace an open window while the hob is lit. If it sounds, turn the gas off, get everyone outside and call 999.");
    }
    h += sec("How to use what you bought", ul(use));

    h += sec("When the power goes off",
      when("First ten minutes") + ul([
        "Check whether it is only you. Look at the fuse box for a tripped switch, then outside at the street lights and neighbours.",
        "If the street is out, report it on <strong>" + PC() + "</strong> or your network operator's website.",
        "Turn off the oven, hob, iron, electric fires and fryers so they cannot come back on unattended.",
        "Unplug the TV and computer. A surge when power returns can damage them.",
        "Leave one light switched on so you know when the power is back.",
        "Get the torches out. Do not use candles.",
        "If you can see a fallen power line, stay well away and call " + PC() + "."
      ]) +
      when("First hour") + ul([
        "Write down the time the power went off. You need it for the fridge and freezer rules.",
        "Keep the fridge and freezer doors shut.",
        "Put every phone into low power mode.",
        "If the taps are running, fill the kettle, pans and jugs now. Mains water can be disrupted later.",
        "Listen to the radio on the hour.",
        "Knock on the door of any older or unwell neighbour."
      ]) +
      when("Day one") + ul([
        "Use chilled food first, by the thermometer and the fridge rules below. Then move to your tins.",
        "Choose one room to live in and close the doors to the rest of the house.",
        "Pour out each person's 3 litres of water in the morning so you can see what is left.",
        "Before dark, put a torch by every bed and one by the toilet."
      ]) +
      when("Days two and three") + ul([
        "You are on tins and dry food now.",
        "Ration phone charge. Text rather than call: it uses less battery and gets through when the network is busy.",
        "Read the Leave or get help list again each morning.",
        "Keep moving during the day. Sitting still is what makes people cold.",
        "Radio news morning and evening."
      ]) +
      when("When the power comes back") + ul([
        "Wait a few minutes before plugging things back in, and do it one at a time.",
        "Check the fridge and freezer against the rules below before you eat anything from them.",
        "Reset the boiler, heating timer and any clocks. Check the freezer is running.",
        "Run the cold tap for a minute. If the water looks cloudy or your water company has issued a notice, follow their advice.",
        "Recharge the power banks straight away, then write a list of what you used and replace it that week."
      ]));

    h += sec("Fridge and freezer rules",
      "<p>These timings are from the Food Standards Agency. They assume the doors stay shut.</p>" + ul([
        "<strong>Go by the thermometer, not the day.</strong> A closed fridge normally stays cold for about four hours.",
        "Once the fridge reads <strong>8°C or above</strong>, chilled food such as cooked meat, fish, dairy and leftovers should be eaten within four hours or thrown away. If you cannot tell how long it has been, throw it out.",
        "Be stricter for babies, pregnant women, older people and anyone unwell.",
        "<strong>Freezer: up to 48 hours if it is full, about 24 hours if it is half full.</strong> These are estimates and vary by model.",
        "Hard cheese, butter, whole fruit and vegetables, and unopened long-life items are lower risk.",
        "Raw meat and fish that have thawed must be cooked through before eating. If you cannot cook, you cannot use them.",
        "Never taste food to test whether it is safe.",
        "Take a photo of anything you throw away. Some home insurance covers freezer contents."
      ]), false);

    h += sec("Water", ul([
      "You have " + w.total + " litres stored. That is drinking water only: 3 litres per person per day" + (w.baby || w.dog || w.cat ? ", plus the extra for your baby and pets" : "") + ".",
      "Mains water may keep running, but it can be disrupted during a power cut and afterwards. Fill clean containers early and treat the bottles as your reserve.",
      flat ? "In a block with water pumps, taps on upper floors can stop within hours." : "",
      "Cold tap water is safe to drink while it still flows normally. Do not drink from the hot tap, the loft tank or a water butt.",
      "<strong>Toilet:</strong> in an ordinary local power cut the sewers keep working and you can flush as normal. If the power cut is widespread, or your water company or the radio says the sewers are affected, <strong>do not flush at all</strong>. Line the bowl with two strong bags, seal them after use, and put them in an outside bin.",
      "Never ration drinking water for children, older people or anyone unwell."
    ]));

    h += sec("Keeping warm", ul([
      "Live in one room. Shut the door, close the curtains, and block the gap under the door with a towel.",
      "Wear several thin layers, a hat and socks indoors.",
      "Eat regularly. Food is fuel for body heat, even cold food.",
      r.gasHob ? "If the hob lights, have a hot drink and fill the hot water bottles before bed." : "",
      "Babies, older people and anyone with a long-term illness lose heat fastest. Check on them through the night.",
      "<strong>Warning signs:</strong> strong shivering, slurred speech, confusion or unusual sleepiness. Warm the person and call 999.",
      "If the house is unheated for days in freezing weather, pipes can freeze and burst. Know where the stop tap is."
    ]));

    h += sec("Staying in touch", ul([
      "For a life-threatening emergency call <strong>999 or 112</strong> from a mobile. Emergency calls can use any network that has signal, not only your own.",
      "Mobile masts have limited backup power, so signal may only last a while. Send important texts early.",
      "A digital home phone will not work unless your provider has fitted a backup, and that may last only an hour.",
      "A car has a radio and can charge a phone. Run the engine outdoors only, never in a garage.",
      "Agree now where your household meets if you cannot reach each other, and who collects the children."
    ]));

    h += sec("Staying safe in the dark", ul([
      "<strong>No candles.</strong> If you must, use a stable holder on a hard surface, never near curtains, and never leave one lit when you sleep or leave the room.",
      "<strong>Never bring a barbecue, camping stove or patio heater indoors,</strong> or into a garage or porch. They produce carbon monoxide, which you cannot see or smell.",
      "<strong>Generators stay outdoors,</strong> well away from doors and windows, and are never plugged into a house socket.",
      "Clear the stairs and hallway before dark. Falls are the common injury.",
      "Keep doors locked as usual. An alarm on backup battery may not last.",
      "Headache, dizziness or sickness in several people at once can be carbon monoxide. Get everyone outside and call 999."
    ]));

    var med = [
      "Write every regular medicine and dose on the contacts sheet, and keep a paper copy of your repeat prescription in the box. Pharmacy computers need power too.",
      "Order repeats in good time so you are never down to the last few days."
    ];
    if (a.medical === "fridge") {
      med.unshift("<strong>Medicine kept in the fridge.</strong> Ask your pharmacist this week how long it can safely be out of the fridge and how to store it in a power cut. The answer differs from one medicine to another.");
      med.push("Keep a small cool bag and two ice packs in the freezer, ready to use if your pharmacist advises it.");
      med.push("Join the Priority Services Register.");
    }
    if (a.medical === "overnight") {
      med.unshift("<strong>A plug-in device at night.</strong> Ask the clinic or supplier whether it has a battery option and how long you can safely go without it. Follow their advice over anything here.");
      med.push("Join the Priority Services Register and tell them about the device.");
    }
    if (a.medical === "constant") {
      med.unshift("<strong>A device that must run all day.</strong> A household kit will not keep it running for days. Agree a plan with your clinical team now: what backup you have, how long it lasts, who to call, and where you would go.");
      med.push("Join the Priority Services Register today and tell them about the device.");
      med.push("If the device stops and someone is in danger, call 999.");
    }
    h += sec("Medicines and medical needs", ul(med));

    if (a.baby) {
      var bf = a.feeding !== "formula", ff = a.feeding !== "breast";
      h += sec("Your baby", ul([
        bf ? "<strong>Breastfeeding carries on as normal.</strong> That is the Chief Medical Officers' advice for a power cut. It needs no water, no power and no sterilising." : "",
        bf ? "The mother must keep drinking. The extra litre a day on your water list is for her. Never ration her water." : "",
        ff ? "<strong>Ready-to-feed formula</strong> is the safest choice when you cannot boil water, which is why it is on your list. Keep your baby's usual brand, and enough for every day." : "",
        ff ? "A baby who is not breastfed needs at least a litre of fluid a day. Your water list sets a litre a day aside for this." : "",
        ff ? "Powdered formula should only be made with freshly boiled water. Bottled water is not usually recommended for formula. Check NHS advice now, not on the night." : "",
        ff ? "You cannot run a steriliser. Ask your health visitor about cold-water sterilising and keep what they recommend in the box." : "",
        a.babyAge === "u6" ? "Under six months, milk is your baby's food and drink. Do not start solid food early to make supplies last." : "",
        a.babyAge !== "u6" ? "From six months your baby eats as well. The jars on your list need no cooking and can be given at room temperature. Use a clean spoon and throw away what is left in an opened jar after the meal if you have no fridge." : "",
        a.babyAge !== "u6" ? "Do not share the adults' tinned meals with the baby. Babies under one should have less than 1g of salt a day. No honey before one, and no whole nuts." : "",
        "Dress the baby in one more layer than you are wearing and check the back of the neck, not the hands.",
        "Be strict with the fridge rules for anything the baby eats or drinks. If in doubt, throw it out."
      ]));
    }
    if (a.pregnant) {
      h += sec("Pregnancy", ul([
        "<strong>Tuna:</strong> NHS advice in pregnancy is no more than four medium tins of tuna a week. The tuna salads on your list count. Your list has extra beans so she can swap.",
        "<strong>Water:</strong> never ration her drinking water.",
        "<strong>Food from the fridge:</strong> be stricter with the fridge rules. If you are not sure how long chilled food has been warm, she should not eat it.",
        "<strong>Cold:</strong> she should be in the warm room, with an extra blanket.",
        "Put her maternity notes and the maternity unit's phone number in the document folder.",
        "Ask the midwife at the next appointment what to do if labour starts or something feels wrong while phones are down.",
        "If you cannot reach the midwife or maternity unit and you are worried about her or the baby, call 999."
      ]));
    }
    if (r.young) {
      h += sec("Young children", ul([
        "<strong>Salt.</strong> Tinned meals are salty. The NHS limit is 2g of salt a day for ages one to three, and 3g for ages four to six. Check the label, give smaller portions of the tinned meals, and fill up on fruit, sweetcorn, oatcakes, muesli and milk.",
        "<strong>No whole nuts under five.</strong> They are a choking risk. Keep the bag of nuts and raisins out of reach.",
        "Never ration a child's water. Offer drinks often: children do not always ask.",
        "Children lose heat faster than adults. One more layer than you, and a hat in bed.",
        "Give each child their own torch and a job to do. A child with a job is less frightened."
      ]));
    }
    if (a.dog || a.cat) {
      h += sec("Your pets", ul([
        "Keep three days of their normal food. Pet food is not in the basket: buy the brand they already eat. A sudden change upsets stomachs.",
        a.dog ? "Dogs: about a litre of water a day for a medium dog, more for a large one. Walk in daylight." : "",
        a.cat ? "Cats: keep them in while street lights are out, and keep spare litter." : "",
        "Keep any pet medicine with the kit."
      ]));
    }

    h += sec("People who depend on you", ul([
      "If you have a parent or relative living alone, decide now who checks on them and how, assuming phones are down.",
      "Make sure someone nearby holds a spare key.",
      "Do this home check for their home as well. They need their own torch, radio, water and food.",
      "Swap contact details with one neighbour on each side."
    ]));

    h += sec("The practice evening", "<p>The best way to find the holes in your own plan. Pick one evening.</p>" + ul([
      "Do not switch off at the mains. Just agree that for two hours nobody uses lights, sockets, the cooker, wifi or phone chargers.",
      "Find the box in the dark. Time it.",
      "Light the room, tune the radio, open a tin and eat a meal from the kit.",
      "Write down everything you reached for that was not there. Add it to the box that week."
    ]));

    var pv;
    if (p.verdict === "station") {
      pv = "<p><strong>Yes, for the medical device.</strong> A device like a CPAP uses very roughly " + (p.deviceWh / 3) +
        "Wh a night without its humidifier. Three nights is about " + p.deviceWh + "Wh, so allowing for losses you need a unit of about <strong>" +
        p.stationWh.toLocaleString("en-GB") + "Wh</strong>. Check the wattage on your own device's label first, because models differ a lot.</p>" +
        (CONFIG.stationUrl ? '<p><a href="' + CONFIG.stationUrl + '" rel="sponsored noopener" target="_blank">See a unit of that size</a> (Ad: we earn a commission).</p>' : "");
    } else if (p.verdict === "clinical") {
      pv = "<p><strong>Not on its own.</strong> A portable power station is unlikely to run an all-day medical device for days. Agree the right backup with the team who supplied it.</p>";
    } else {
      pv = "<p><strong>No.</strong> For three days, your " + p.banksListed + " power bank" + (p.banksListed === 1 ? "" : "s") + " cover one phone charge a day each.</p>" +
        "<p>A power station cannot run a home. A 1,000Wh unit runs a router, phones and a few LED lights for about two to three days, and a full-size fridge for hours. It will not run a kettle, heater or oven for long.</p>" +
        "<p>One is worth considering only if you must stay online for work, or you simply want the comfort.</p>";
    }
    h += sec("Do you need a power station?", pv);

    var checks = [w.bottles2L + " two-litre bottles of water"]
      .concat(allItems().map(function (i) { return (i.qty === null ? "Three days of " : /days/.test(i.unit || "") ? i.qty + " days of " : i.qty + " × ") + i.name.toLowerCase() + own(i); }))
      .concat(["Cash in small notes and coins", "Paper copies of ID, insurance and prescriptions", "Contacts sheet filled in", PC() + " saved in every phone",
               "Power banks charged", "Landline provider asked about battery backup", "Priority Services Register checked", "Walk-round done", "Fridge thermometer in the fridge, ice packs in the freezer",
               "Boxes labelled with a Check by date", "Everyone has been shown where the boxes are", "Practice evening done"]);
    h += sec("Your checklist", '<ul class="check">' + checks.map(function (c, n) {
      return '<li><label for="chk' + n + '"><input type="checkbox" id="chk' + n + '"><span>' + c + "</span></label></li>";
    }).join("") + "</ul>", true);

    h += '</div><div id="part-seven" hidden>';
    h += sevenDay(r, a, top, s7, flat);
    h += '</div><div id="part-both">';
    h += '<h2 class="part">Contacts</h2>';
    var lines = ["Report a power cut", "Emergency", "Gas emergency", "Local BBC radio frequency", "Electricity network", "Water company", "GP surgery", "Pharmacy",
      "Family contact 1", "Family contact 2", "Neighbour", "Who checks on relatives", "Regular medicines and doses", "Where we meet if we cannot get home"];
    var fixed = { "Report a power cut": PC() + (ni() ? " (NIE Networks)" : ""), "Emergency": "999 or 112", "Gas emergency": GAS() };
    if (ni()) fixed["Water company"] = "NI Water Waterline 03457 440088";
    h += sec("Your contacts sheet", "<p>Copy this onto paper and keep it in the box. A phone with a flat battery cannot show you a number.</p>" +
      '<div class="sheet">' + lines.map(function (l) { return "<div><b>" + l + "</b><span>" + (fixed[l] || "") + "</span></div>"; }).join("") + "</div>", true);

    h += '</div>';
    h += '<button class="btn ghost noprint" type="button" id="back-list">Back to my result</button>';
    $("view-plan").innerHTML = h;
    $("tab-three").addEventListener("click", function () { packTab("three"); });
    $("tab-seven").addEventListener("click", function () { packTab("seven"); });
    $("back-list").addEventListener("click", function () { go("list"); });
    $("print-pack").addEventListener("click", function () { try { window.print(); } catch (e) {} });
  }

  function packTab(which) {
    var seven = which === "seven";
    $("part-three").hidden = seven; $("part-seven").hidden = !seven;
    $("tab-three").classList.toggle("on", !seven); $("tab-seven").classList.toggle("on", seven);
    $("print-pack").textContent = seven ? "Print my 7-day plan" : "Print my 3-day pack";
    window.scrollTo(0, 0);
  }

  function sevenDay(r, a, top, s7, flat) {
    var ppl = r.people, topItems = [{ key: "water5", qty: top.bottles5L }].concat(top.items);
    top.items.forEach(function (i) { i.topup = true; });
    var h = '<h2 class="part" id="seven">Your seven-day plan</h2>' + leaveBox();
    var fullSeven = [{ key: "water5", name: "Bottled water", qty: Math.ceil(s7.water.total / 5) }].concat(s7.food, s7.kit, s7.extras);

    h += sec("Why seven days is a different problem",
      "<p>UK guidance asks every home to keep about three days of essentials. The National Risk Register also describes a worst case: a failure of the whole national grid, in winter. In that scenario small areas come back within hours and a large share of the country within a few days, but full, stable supply could take <strong>seven days or longer</strong>. The Chief Medical Officers call this very unlikely. It is a planning scenario, not a forecast.</p>" +
      "<p>The same document says the knock-on effects would reach <strong>mobile and internet, water, sewage, fuel and gas</strong>. So the seven-day plan assumes something the three-day plan does not:</p>" +
      ul(["No mains water for part of the week.", "No gas, so no cooking and no hot water.", "No phone signal after the first day or two.", "No open shops, cash machines or petrol pumps.", "No heating for the whole week."]) +
      "<p>You will probably have some of these. Plan as if you have none.</p>", true);

    function tr(d, t) { return "<tr><th>" + d + "</th><td>" + t + "</td></tr>"; }
    h += sec("Day by day", '<div class="scrollx"><table class="tbl">' +
      tr("Day 1", "Follow the manual. <strong>Decide the toilet plan today</strong>: unless you are told the sewers are working, do not flush. While the cold tap runs normally, fill your containers, pans and bottles. Set up the hand-washing bowl. Check on neighbours before dark.") +
      tr("Day 2", "Chilled food is decided by the thermometer, not the calendar. Start the tins. If you have a way to cook, use thawing freezer food while it is still icy or fridge-cold. Set up one warm room and move bedding into it.") +
      tr("Day 3", "A freezer that was full has now thawed. Count your water and tins and compare with the ration.") +
      tr("Day 4", "Halfway. Wash with wipes. Change into clean dry layers. Bag rubbish and put it outside. Walk to see relatives or neighbours in daylight and share news.") +
      tr("Day 5", "Check batteries: you should have used less than three-quarters of your spares. If you are short, cut the lantern to two hours an evening.") +
      tr("Day 6", "Stocktake again. If water, warmth or anyone's health is slipping, do not wait: use the Leave or get help list.") +
      tr("Day 7", "Do not treat day seven as a promise. Restoration depends on the cause. When power returns, follow the manual: plug in one thing at a time, check food, run the taps, restock.") +
      tr("Every day", "Read the Leave or get help list each morning.") +
      "</table></div>");

    h += sec("Your water ration", "<p>Seven days of drinking water for your household is <strong>" + s7.water.total + " litres</strong>.</p>" + ul([
      "Each person gets <strong>3 litres a day</strong>: about 2 to drink and 1 for food and teeth. Pour it out each morning.",
      "That is " + (ppl * 3) + " litres a day for " + (ppl === 1 ? "you" : "the " + ppl + " of you") + (s7.water.baby || s7.water.dog || s7.water.cat ? ", plus the baby's and pets' share" : "") + ".",
      "Your two 10-litre containers are empty until you fill them, so they are <strong>not</strong> counted in the " + s7.water.total + " litres. If the cold tap is still running normally in the first hour, fill them: that is a bonus.",
      "Aim for about 2 litres of fluid to drink per person each day. Juice from tinned fruit counts.",
      "Bath and pan water is for washing only. Do not drink it.",
      "Purification tablets are a last resort. They do not make dirty, oily or flood water safe. The tablets we link to are sold as one tablet for 10 litres, which matches your 10-litre containers: never drop one into a smaller bottle. Check your own packet, and follow it exactly, including the waiting time.",
      "If your water company or the radio says to boil tap water, you need a way to boil it. If you have none, drink only bottled.",
      "Never cut the ration for children, older people or anyone unwell. Adults in good health give up theirs last."
    ]));

    h += sec("A seven-day menu from your tins", "<p>Your list is built so this works with no cooking. Portions are a guide: adjust for age, appetite, allergies and medical diets, and check labels for salt if you are feeding young children.</p>" + ul([
      "<strong>Breakfast:</strong> muesli with long-life milk, and tinned fruit.",
      "<strong>Midday:</strong> oatcakes or cream crackers with tuna or beans. Peanut butter on the side.",
      "<strong>Evening:</strong> a ready-to-eat tuna salad or beans each, with sweetcorn and the rest of the fruit.",
      "<strong>Snacks:</strong> a cereal bar, and a handful of nuts and raisins" + (r.young || a.baby ? " (not for under-fives)." : "."),
      "<strong>Cheese:</strong> real cheese needs a fridge, so it is not in the box. Eat what is in your fridge on day one. The cheese oatcakes are the stand-in after that.",
      "Buy at least four different tinned meals and three different proteins. By day five, the same tin again is the thing people refuse.",
      "Open long-life milk only as needed. Without a fridge, use it within a day.",
      "Eat on a routine, at a table, together. It does more for morale than anything else in the box."
    ]));

    h += sec("The toilet plan", "<p>In a national power cut the sewers are expected to stop working. The Chief Medical Officers' advice for that situation is plain: <strong>do not flush the toilet in any way.</strong> So this starts on day one, not when the water runs out.</p>" + ul([
      "<strong>Unless your water company or the radio says the sewers are working, do not flush.</strong> That includes pouring a bucket down the bowl.",
      "Lift the seat, line the bowl with two strong bags, and put the seat down over them.",
      "After each use, add a scoop of something absorbent: cat litter, sawdust, soil or shredded paper.",
      "Seal the bag once or twice a day, put it inside a second bag, and place it in an outside bin, away from food.",
      "Wash hands with soap and water in the shared bowl every time. Sanitiser only if there is nothing else.",
      "Anyone with diarrhoea uses a separate hand-washing bowl.",
      "Your seven-day list includes heavy-duty bags and cat litter for this. Two bag changes a day for a week is about 30 bags."
    ]));

    h += sec("Your battery budget", ul([
      "<strong>Lantern:</strong> evenings only, in the one room. Aim for three hours a night.",
      "<strong>Torches:</strong> for moving about, not for sitting. Off when you stop.",
      "<strong>Radio:</strong> ten minutes, morning and evening. A wind-up radio costs you nothing but effort.",
      "<strong>Phones:</strong> off overnight and most of the day. Switch on at agreed times, such as 9am and 6pm, so family know when to try you.",
      "Your seven-day list has " + s7.power.banksListed + " power banks. How many charges that gives depends on your phones, so plan as if each charge is your last for two days.",
      "A car can top up a phone. Engine running outdoors only, and remember you cannot refuel."
    ]));

    h += sec("Cooking, cash and fuel", ul([
      r.gasHob ? "<strong>Cooking.</strong> If your gas hob still lights and your carbon monoxide alarm is working, one hot meal a day makes the week far easier. Have the no-cook menu ready in case the gas stops."
               : "<strong>Cooking.</strong> Your hob is electric, so the week is cold food unless you add a single-burner camping stove. Use it <strong>outdoors only</strong>, never inside, and store the gas canisters outside too.",
      "<strong>Cash.</strong> Keep enough for a week of basics in small notes and coins. Shops that open will not be able to give much change.",
      "<strong>Fuel.</strong> Petrol pumps need electricity. Make a habit of filling up at half a tank, starting now.",
      "<strong>Medicines.</strong> Ask your pharmacist or GP about keeping seven days in hand."
    ]));

    h += sec("If you leave", leaveBox() + "<p><strong>Where:</strong> family or friends who have power, or a rest centre announced on the radio. <strong>Take:</strong> Box 1, medicines, the document folder, water for the journey, warm clothes.</p>" + ul([
      "Turn off or unplug anything that could be a hazard when power returns.",
      "In freezing weather, turn the water off at the stop tap.",
      "Lock up. Tell a family contact or a neighbour privately where you are going. Do not leave a note on the door.",
      "Follow any instruction from the emergency services or your building manager about the electricity supply."
    ]));

    h += sec("Your seven-day top-up", "<p>Add this to the three-day kit you already have.</p>" +
      '<ul class="items"><li><div class="qty">' + top.litres + '<small>litres more</small></div><div><strong>Still bottled water</strong><span class="note">Seven days needs ' + s7.water.total + " litres; your three-day kit has " + r.water.total + ", so you need at least " + top.litres + " more. The product we link to is sold as three 5-litre bottles, so the basket adds " + (Math.ceil(top.bottles5L / 3) * 15) + " litres. The extra is deliberate rounding up.</span></div></li>" +
      top.items.map(row).join("") + "</ul>" +
      (CONFIG.showCost ? '<div class="cost"><span>Guide price<br><span class="small">Your basket shows the exact total.</span></span><b>about £' + guideCost(topItems) + "</b></div>" : "") +
      '<div class="noprint stack" id="seven-order"><h3>Your 7-day Amazon order</h3>' +
        (kitTapped()
          ? "<p><strong>You have already sent your 3-day kit to Amazon.</strong> Add the top-up:</p>" + basketBtn("Add my 7-day top-up to Amazon", topItems) +
            "<p>Or, if you did not finish that order:</p>" + basketBtn("Add my full 7-day kit instead", fullSeven).replace(/class="btn"/, 'class="btn ghost"')
          : "<p><strong>Not ordered yet?</strong> This is everything for seven days in one go:</p>" + basketBtn("Add my full 7-day kit to Amazon", fullSeven) +
            "<p>Already have your 3-day kit? Add only what is missing:</p>" + basketBtn("Add my 7-day top-up", topItems).replace(/class="btn"/, 'class="btn ghost"')) + "</div>" +
      '<p class="small">Ad: we earn a commission from Amazon on qualifying purchases.</p>', true);
    var c7 = [s7.water.total + " litres of bottled water in total"].concat(s7.food.concat(s7.kit, s7.extras).map(function (i) { return (i.qty === null ? "Seven days of " : /days/.test(i.unit || "") ? i.qty + " days of " : i.qty + " × ") + i.name.toLowerCase() + own(i); }))
      .concat(["Cash for a week in small notes and coins", "Seven days of regular medicines discussed with pharmacist or GP", "Toilet plan agreed and bags ready", "Meeting point agreed with family", "Car kept above half a tank"]);
    h += sec("Your seven-day checklist", "<p>These are the full seven-day quantities, including what is already in your three-day kit.</p>" + '<ul class="check">' + c7.map(function (c, n) {
      return '<li><label for="c7' + n + '"><input type="checkbox" id="c7' + n + '"><span>' + c + "</span></label></li>";
    }).join("") + "</ul>", true);
    return h;
  }

  /* ---- Unlock with the buyer's personal Gumroad key ---- */
  function openPack() {
    var saved = store("bb_answers");
    if (saved) { try { build(JSON.parse(saved)); go("plan"); if (store("bb_route") === "seven") { packTab("seven"); store("bb_route", ""); } return; } catch (e) {} }
    wantPack = true; showStep(0); go("quiz");
  }
  function unlockMsg(t, bad) { var m = $("unlock-msg"); m.textContent = t; m.className = bad ? "note-box" : "small"; m.hidden = !t; }
  $("unlock-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var key = ($("unlock-key").value || "").trim().toUpperCase();
    if (!key) { unlockMsg("Paste your key first. It is on the page you see after paying, and looks like XXXXXXXX-XXXXXXXX-XXXXXXXX-XXXXXXXX.", true); return; }
    if (store("bb_key") === key && unlocked()) { openPack(); return; }
    unlockMsg("Checking your key…", false);
    var body = new URLSearchParams();
    body.append("product_id", CONFIG.productId); body.append("license_key", key); body.append("increment_uses_count", "true");
    fetch("https://api.gumroad.com/v2/licenses/verify", { method: "POST", body: body })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var p = (j && j.purchase) || {};
        if (!j || !j.success) { unlockMsg("That key was not recognised. Copy it again from your receipt page and paste it here. Need help? Email " + CONFIG.supportEmail + ".", true); return; }
        if (p.refunded || p.chargebacked || p.disputed) { unlockMsg("This purchase was refunded, so the key no longer works.", true); return; }
        if (j.uses > CONFIG.maxUses) { unlockMsg("This key has already been used on " + CONFIG.maxUses + " devices, which is the limit. Email " + CONFIG.supportEmail + " and we will sort it out.", true); return; }
        store("bb_unlocked", "1"); store("bb_key", key); unlockMsg("", false); openPack();
      })
      .catch(function () { unlockMsg("We could not check your key just now. Check your connection and try again.", true); });
  });

  function loadStock() {
    try {
      fetch("stock.json?" + Date.now()).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j || !j.out || !j.out.length) return;
        j.out.forEach(function (a) { OUT[a] = 1; });
        if (result && curView !== "plan") { renderList(); renderPlan(); sticky(curView); }
      }).catch(function () {});
    } catch (e) {}
  }
  loadStock();

  (function boot() {
    var qs = location.search || "";
    var prev = store("bb_answers");
    if (prev && (location.hash === "#list" || location.hash === "#plan")) { try { build(JSON.parse(prev)); } catch (e) {} }
    route();
  })();
})();
