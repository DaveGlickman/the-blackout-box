(function () {
  "use strict";

  /* ---- Settings to fill in at launch ---- */
  var CONFIG = {
    amazonTag: "theblackoutbo-21",            // Amazon Associates UK tracking tag
    payUrl: "https://glickman3.gumroad.com/l/wugddy",
    unlockCode: "bb-pack-7f3k9",   // carried in the link Gumroad gives buyers after payment               // Gumroad product link for the Household Pack
    price: "£7.99",
    packLive: true,          // true once payment is connected and the pack has been reviewed
    showCost: false,          // true once real products and prices are chosen
    stationUrl: "",           // brand affiliate link for a power station
    // One Amazon product code (ASIN) per list item. Empty ones are left out of the basket.
    asins: { water: "B0DLP2LW2H", water5: "B0H367T3LR", protein: "B0CB1SGMM2", meals: "B001IYOLCU", fruitveg: "B005HI81JC", bars: "B0077PQGLS", crackers: "B000MMZ9EI", milk: "B0F39KY6JN", spread: "B0FMH2RDVG", tea: "B015J4XWBU",
             torch: "B07MHX3TJL", headtorch: "B08CXZBGPB", lantern: "B0DQGDV1VX", batteries: "B094D3K2W9", radio: "B00WIF2T7C", bank: "B0FFM4BY6C", firstaid: "B07431BT96", opener: "B0D8R9QRWL", blanket: "B0DNQ7K8S1",
             hygiene: ["B019FC10OI", "B0F79PD6X8", "B0829BFQ4Z"], matches: "B0BW4ZLQPL", hwb: "B0CP5F2FLS", nappies: "", babywipes: "B0FFTNGFM9", box: "B00DTVXGGW", labels: "B0GSQSQCLZ",
             docs: "B0GT8SHHV1", loo: "B0FH76MH6Y", fireblanket: "B07R8HZLGL", container: "B0HP7ZS616", tablets: "B0BT4YGHYS", litter: "B014PCXKNW" },
    // How many of our units one Amazon pack holds, so the basket asks for packs, not units.
    pack: { water: 6, water5: 3, protein: 4, fruitveg: 12, torch: 2, headtorch: 2, batteries: 4, milk: 6, bars: 18, container: 2, babywipes: 18 },
    // GUIDE PRICES IN POUNDS. Placeholders estimated by the builder, not checked against Amazon. Replace when products are chosen.
    guide: { water: 0.7, water5: 1.8, protein: 1.1, meals: 1.5, fruitveg: 0.9, bars: 0.35, crackers: 1.3, milk: 1.3, spread: 2.2, tea: 2.5,
             torch: 8, lantern: 12, batteries: 4, radio: 20, bank: 18, firstaid: 10, opener: 4, blanket: 9,
             hygiene: 6, matches: 2, hwb: 6, nappies: 0.16, babywipes: 1.5, box: 12, labels: 5,
             docs: 9, headtorch: 10, loo: 6, fireblanket: 10, container: 9, tablets: 8, litter: 5 }
  };

  var AREA = { protein: "food", meals: "food", fruitveg: "food", bars: "food", crackers: "food", milk: "food", spread: "food", tea: "food", opener: "food",
               torch: "light", headtorch: "light", lantern: "light", loo: "care", fireblanket: "care", container: "store", docs: "store", tablets: "care", litter: "care", batteries: "light", radio: "light", bank: "light",
               blanket: "warm", hwb: "warm", matches: "warm", firstaid: "care", hygiene: "care", box: "store", labels: "store" };
  var FOOD_KEYS = ["protein", "meals", "fruitveg", "bars", "crackers", "milk", "spread", "tea"];

  var $ = function (id) { return document.getElementById(id); };
  var state = { adults: 2, children: 0 };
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

  function radio(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }
  function answers() {
    return {
      adults: state.adults, children: state.children,
      baby: radio("baby") === "yes", dog: $("pet-dog").checked, cat: $("pet-cat").checked,
      home: radio("home") || "house", hob: radio("hob") || "gas", medical: radio("medical") || "none",
      have: { torch: $("have-torch").checked, radio: $("have-radio").checked, bank: $("have-bank").checked,
              water: $("have-water").checked, food: $("have-food").checked, firstaid: $("have-firstaid").checked }
    };
  }

  var steps = Array.prototype.slice.call(document.querySelectorAll(".qstep")), cur = 0;
  function showStep(n) {
    cur = Math.max(0, Math.min(steps.length - 1, n));
    steps.forEach(function (el, i) { el.hidden = i !== cur; });
    $("bar").style.width = Math.round((cur + 1) / steps.length * 100) + "%";
    $("stepcount").textContent = "Step " + (cur + 1) + " of " + steps.length;
    window.scrollTo(0, 0);
  }
  function advance() { if (cur < steps.length - 1) showStep(cur + 1); else finish(); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function unlocked() { return store("bb_unlocked") === "1"; }
  function build(a) {
    result = window.ThreeDays.compute(a);
    result.answers = a;
    renderList();
    renderPlan();
  }
  function finish() {
    var a = answers();
    store("bb_answers", JSON.stringify(a));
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
  $("quiz-back").addEventListener("click", function () { if (cur === 0) go("home"); else showStep(cur - 1); });
  $("view-quiz").addEventListener("submit", function (e) { e.preventDefault(); });
  function startQuiz() { showStep(0); go("quiz"); }
  ["hero-start", "home-start", "clock-start"].forEach(function (id) { $(id).addEventListener("click", startQuiz); });

  /* ---- Views ---- */
  var HERO_T = "If the power went off tonight, how long would <em>your home</em> cope?";
  var HERO_S = "The government has asked every UK household to be ready for three days. Take the free one-minute home check and see exactly what yours is missing.";
  function show(name) {
    ["home", "quiz", "list", "plan"].forEach(function (v) { $("view-" + v).hidden = v !== name; });
    $("hero-start").hidden = name !== "home"; $("hero-ticks").hidden = name !== "home";
    sticky(name);
    var t = $("mast-title"), s = $("mast-sub");
    if (name === "home") { t.innerHTML = HERO_T; s.textContent = HERO_S; }
    else if (name === "quiz") { t.innerHTML = "Your free <em>home check</em>"; s.textContent = "A few taps and it is yours."; }
    else if (name === "list") { t.innerHTML = "Your <em>home check</em> result"; s.textContent = "For " + who() + ". Here is where you stand and what closes the gap."; }
    else { t.innerHTML = "Your <em>Household Pack</em>"; s.textContent = "For " + who() + ". The manual for your kit, and the seven-day plan."; }
    window.scrollTo(0, 0);
  }
  function go(name) { if (location.hash !== "#" + name) location.hash = name; else show(name); }
  function route() {
    var h = (location.hash || "").replace("#", "");
    if ((h === "list" || (h === "plan" && unlocked())) && result) show(h); else if (h === "quiz") show("quiz"); else show("home");
  }
  window.addEventListener("hashchange", route);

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
  var PRIORITY = ["water", "water5", "protein", "meals", "fruitveg", "bars", "crackers", "milk", "torch", "headtorch", "lantern", "batteries", "radio", "bank",
                  "firstaid", "opener", "blanket", "loo", "hygiene", "fireblanket", "box", "docs", "labels", "container", "nappies", "babywipes", "hwb", "tablets", "litter", "spread", "matches", "tea"];
  var LINK_MAX = 25;
  function basketUrls(items) {
    var out = [];
    items.filter(function (i) { return i.qty; }).slice().sort(function (x, y) {
      var a = PRIORITY.indexOf(x.key), b = PRIORITY.indexOf(y.key); return (a < 0 ? 99 : a) - (b < 0 ? 99 : b);
    }).forEach(function (i) {
      var q = Math.ceil(i.qty / (CONFIG.pack[i.key] || 1));
      [].concat(CONFIG.asins[i.key] || []).forEach(function (a) { out.push({ asin: a, qty: q }); });
    });
    var urls = [];
    for (var n = 0; n < out.length; n += LINK_MAX) urls.push({ url: window.ThreeDays.buildBasketUrl(CONFIG.amazonTag, out.slice(n, n + LINK_MAX)), count: Math.min(LINK_MAX, out.length - n) });
    return urls.filter(function (u) { return u.url; });
  }
  function basketUrl(items) { var u = basketUrls(items); return u.length ? u[0].url : null; }
  function leftOut(items) {
    var names = items.filter(function (i) { return i.qty !== 0 && !(CONFIG.asins[i.key] && CONFIG.asins[i.key].length); }).map(function (i) { return (i.name || "").toLowerCase(); }).filter(Boolean);
    return names.length ? '<p class="small"><strong>Not in the basket:</strong> ' + names.join(", ") + ". Add these to your usual food shop.</p>" : "";
  }
  function basketBtn(label, items) {
    var u = basketUrls(items);
    if (!u.length) return "";
    var h = '<a class="btn" href="' + u[0].url + '" rel="sponsored noopener" target="_blank">' + label + "</a>";
    for (var n = 1; n < u.length; n++) h += '<a class="btn ghost" href="' + u[n].url + '" rel="sponsored noopener" target="_blank">Then add the last ' + u[n].count + " items</a>" +
      '<p class="small">Amazon takes 25 products per tap, so the last few go in with a second tap.</p>';
    return h;
  }
  function sticky(name) {
    var el = $("sticky"), html = "";
    if (name === "home") html = '<button class="btn" type="button" id="sticky-start">Check my home now</button>';
    if (name === "list" && basketUrl(missing())) html = basketBtn("Add my " + missing().length + " missing items to my Amazon basket", missing()) +
      "<p>Ad: we earn a commission from Amazon.</p>";
    el.innerHTML = html; el.hidden = !html;
    document.body.classList.toggle("has-sticky", !!html);
    var b = $("sticky-start"); if (b) b.addEventListener("click", startQuiz);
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

    var h = scoreCard();
    h += '<div class="card stack"><h2>Your three-day package</h2>' +
      "<p>Built for " + who() + ". It covers " + (r.extras.length ? "seven" : "six") + " areas:</p><ul class=\"areas\">" +
      areaRow("Drinking water", w.total + " litres. That is " + w.bottles2L + " two-litre bottles.", ["water"]) +
      areaRow("Food", r.meals + " meals that need no fridge and no cooking, plus a tin opener.", keysIn("food")) +
      areaRow("Light, news and phone power", "Torches, head torches, a lantern, a radio, power banks and spare batteries.", keysIn("light")) +
      areaRow("Warmth", "A blanket each" + (r.gasHob ? ", hot water bottles and matches." : "."), keysIn("warm")) +
      areaRow("Toiletries, first aid and fire safety", "Toilet roll, sanitiser, wipes, bin bags, a first aid kit and a fire blanket.", keysIn("care")) +
      areaRow("Storage, labels and documents", "Large lidded boxes, labels, and a folder for your important papers.", keysIn("store")) +
      (r.extras.length ? areaRow("Baby and pets", "Formula, nappies and pet food for three days.", r.extras.map(function (i) { return i.key; })) : "") +
      "</ul>" +
      (CONFIG.showCost ? '<div class="cost"><span>' + miss.length + " items still to get<br><span class=\"small\">Guide price. Your basket shows the exact total.</span></span><b>about £" + cost + "</b></div>"
                       : '<p><strong>' + miss.length + " items still to get.</strong></p>") +
      (basketUrl(miss) ? '<div class="noprint">' + basketBtn("Add it all to my Amazon basket", miss) + "</div>" +
        '<p class="small">One tap. You check the basket, remove anything you do not want, and pay Amazon as usual. Ad: we earn a commission on qualifying purchases. It does not change what you pay.</p>' + leftOut(miss)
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
      "<p>A week without power is a different problem. Your seven-day plan is built for " + who() + ".</p>" +
      '<button class="btn" type="button" id="see-seven">See your 7-day plan</button></div>';

    h += '<div class="card stack noprint"><h2>Buying the kit is the easy half</h2>' +
      "<p><strong>Picture it.</strong> It is 6pm in January and the power has just gone. Your box is in the cupboard. Now:</p>" +
      '<ul class="locked">' +
      "<li>How long is the food in your fridge safe, and what do you eat first?</li>" +
      "<li>The heating has stopped, even though the gas is on. How do you keep " + (r.people === 1 ? "yourself" : r.people + " people") + " warm overnight?</li>" +
      "<li>Your home phone is dead. Who do you call, and on what?</li>" +
      "<li>The taps have slowed to a trickle. What do you do about the toilet?</li>" +
      (a.medical !== "none" ? "<li>What happens to the medical need you told us about?</li>" : "") +
      "</ul><p>The list answers none of these. The Household Pack answers all of them, written for your home.</p></div>";

    h += '<div class="card stack noprint" id="pack-offer"><h2>Your Household Pack, ' + CONFIG.price + "</h2>" +
      '<ul class="locked">' +
      "<li><strong>The manual:</strong> step-by-step instructions for every item, and what to do in the first ten minutes, the first hour and each day</li>" +
      "<li><strong>The walk-round:</strong> the things in your own home that quietly stop working, and what to do about each one</li>" +
      "<li><strong>Your 7-day plan:</strong> day-by-day actions, a seven-day menu from your tins, a water ration, a battery budget, the toilet plan, and when to leave</li>" +
      "<li><strong>A one-tap top-up basket</strong> that takes your kit from three days to seven</li>" +
      "<li>How to store and label it, a practice evening, a tick-off checklist and a contacts sheet</li></ul>" +
      (unlocked() ? '<button class="btn" type="button" id="open-plan">Open my Household Pack</button>'
        : CONFIG.packLive && CONFIG.payUrl ? '<a class="btn gumroad-button" data-gumroad-overlay-checkout="true" href="' + CONFIG.payUrl + '?wanted=true" rel="noopener">Get my Household Pack for ' + CONFIG.price + "</a>" +
          '<p class="small">One payment of ' + CONFIG.price + '. Checkout opens here on this page, run by Gumroad. After paying you get a link that opens your pack, built from the answers you just gave. It includes both the 3-day pack and the 7-day plan.</p>'
        : '<p><strong>Available this week.</strong></p>') + "</div>";

    h += '<div class="note-box"><strong>Two safety rules, free for everyone:</strong> use torches, not candles. And never bring a barbecue, camping stove or generator indoors. They give off carbon monoxide.</div>';
    h += '<button class="btn ghost noprint" type="button" id="back-quiz">Change my answers</button>';
    $("view-list").innerHTML = h;

    var op = $("open-plan"); if (op) op.addEventListener("click", function () { go("plan"); });
    $("see-seven").addEventListener("click", function () {
      if (unlocked()) { go("plan"); packTab("seven"); }
      else $("pack-offer").scrollIntoView({ block: "start" });
    });
    $("back-quiz").addEventListener("click", startQuiz);
  }

  /* ---- Household Pack ---- */
  var secNo = 0;
  function sec(title, body, plain) {
    return '<section class="card"><h2>' + (plain ? title : (++secNo) + ". " + title) + "</h2>" + body + "</section>";
  }
  function ul(items) { return "<ul>" + items.filter(Boolean).map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>"; }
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
    h += '<div id="part-three">';
    h += '<h2 class="part">The manual: your first three days</h2>';


    h += sec("Set up this weekend: about one hour", ul([
      "Buy what is on your list. Skip anything you already own, but check that it works.",
      "Charge every power bank to full. Set a phone reminder to top them up every three months.",
      "Save <strong>105</strong> in your phone. It is the free number for reporting a power cut in England, Scotland and Wales. In Northern Ireland it is 03457 643643.",
      "Find your local BBC radio station on the radio now and write the frequency on the contacts sheet.",
      "Ring your landline provider and ask: will my phone work in a power cut? If someone at home depends on it, ask for the free battery backup. It lasts at least an hour.",
      "If anyone has a personal alarm, telecare pendant or health monitor, ask its provider how it behaves in a power cut.",
      "Draw out some cash in small notes and coins and put it in the box.",
      "Fill the document folder. Label the dividers: <strong>ID</strong> (passports, driving licences), <strong>Insurance</strong> (home, car, policy numbers), <strong>Medical</strong> (repeat prescriptions, NHS numbers), <strong>Money</strong> (bank and card helpline numbers, not PINs), <strong>Home</strong> (tenancy or mortgage, utility account numbers). Copies only. Keep the originals where they are.",
      "Find your fuse box and your water stop tap. Check you can reach both by torchlight.",
      "Check whether you can join the <strong>Priority Services Register</strong>. It is free and covers people of pension age, homes with children under five, and anyone with a disability or medical need. Your electricity network or supplier signs you up.",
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

    h += sec("The walk-round: what stops working in your home", "<p>Walk round once with this list. Tick the ones that apply and sort each one now, while the lights are on.</p>" + ul([
      "<strong>Heating.</strong> Gas boilers and heat pumps need electricity. Assume no heating and no hot water.",
      r.gasHob ? "<strong>Cooker.</strong> A gas oven will not work. A gas hob ring can often be lit with a match, but do not count on it: in a national power failure the gas supply could be affected too. Your food list needs no cooking for this reason."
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
      "<strong>Power banks.</strong> One charge per phone per day. Low power mode on, screen brightness down, phone off overnight.",
      "<strong>Tin opener.</strong> Try it on a tin this week. A stiff one is no use in the dark.",
      "<strong>Blankets.</strong> One each. A hat and socks in bed do more than a second blanket.",
      "<strong>Sanitiser, wipes and bin bags.</strong> Use these for hands and surfaces so your water goes on drinking.",
      "<strong>Head torch.</strong> Wear it for anything that needs two hands: the fuse box, the stairs, opening tins, changing a nappy.",
      "<strong>Fire blanket.</strong> Hang it by the kitchen door, not next to the hob. For a pan fire: turn off the heat if you can reach it safely, pull the tapes, lay the blanket over the pan, leave it for at least half an hour. For anything bigger, get everyone out and call 999.",
      "<strong>First aid kit.</strong> Open it now and read what is in it. Add the painkillers and plasters your household actually uses."
    ];
    if (r.gasHob) {
      use.push("<strong>Matches and the gas hob.</strong> Light the match first, hold it at the burner, then turn the gas on low. Open a window a little while you cook. Never use the hob to heat the room. If you smell gas, turn it off, open windows, and call 0800 111 999 from outside.");
      use.push("<strong>Hot water bottle.</strong> Heat water in a pan until hot but not boiling. Fill the bottle two-thirds, squeeze the air out, screw the stopper tight.");
    }
    h += sec("How to use what you bought", ul(use));

    h += sec("When the power goes off",
      when("First ten minutes") + ul([
        "Check whether it is only you. Look at the fuse box for a tripped switch, then outside at the street lights and neighbours.",
        "If the street is out, report it on <strong>105</strong> or your network operator's website.",
        "Turn off the oven, hob, iron, electric fires and fryers so they cannot come back on unattended.",
        "Unplug the TV and computer. A surge when power returns can damage them.",
        "Leave one light switched on so you know when the power is back.",
        "Get the torches out. Do not use candles.",
        "If you can see a fallen power line, stay well away and call 105."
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
        "Eat from the fridge first, then your tins. Section 6 has the timings.",
        "Choose one room to live in and close the doors to the rest of the house.",
        "Pour out each person's 3 litres of water in the morning so you can see what is left.",
        "Before dark, put a torch by every bed and one by the toilet."
      ]) +
      when("Days two and three") + ul([
        "You are on tins and dry food now. You have " + r.meals + " meals covered.",
        "One phone charge a day each. Text rather than call: it uses less battery and gets through when the network is busy.",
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
        "<strong>Fridge: about four hours.</strong> Food stays at a safe temperature for roughly four hours.",
        "After that, throw away chilled food that has sat above 8°C for four hours: cooked meat, fish, dairy, leftovers. If you cannot tell, throw it out.",
        "<strong>Freezer: up to 48 hours if it is full, about 24 hours if it is half full.</strong> These are estimates and vary by model.",
        "Hard cheese, butter, whole fruit and vegetables, and unopened long-life items are lower risk.",
        "Raw meat and fish that have thawed must be cooked through before eating. If you cannot cook, you cannot use them.",
        "Never taste food to test whether it is safe.",
        "Take a photo of anything you throw away. Some home insurance covers freezer contents."
      ]), false);

    h += sec("Water", ul([
      "You have " + w.total + " litres stored. That is drinking water only: 3 litres per person per day" + (w.baby || w.dog || w.cat ? ", plus the extra for your baby and pets" : "") + ".",
      "Mains water may keep running, but it can be disrupted during a power cut and afterwards. Fill containers early and treat the bottles as your reserve.",
      flat ? "In a block with water pumps, taps on upper floors can stop within hours." : "",
      "If the taps stop, flush the toilet only when needed by pouring a bucket of saved water into the bowl.",
      "Do not drink from the hot tap, the loft tank or a water butt.",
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
      "A digital home phone will not work unless your provider has fitted a battery backup, and that may last only an hour.",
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
      h += sec("Your baby", ul([
        "Ready-made formula is the safest choice when you cannot boil water, which is why it is on your list.",
        "Powdered formula should only be made with freshly boiled water. Bottled water is not usually recommended for formula. Check NHS advice now, not on the night.",
        "You cannot run a steriliser. Ask your health visitor about cold-water sterilising and keep what they recommend in the box.",
        "Dress the baby in one more layer than you are wearing and check the back of the neck, not the hands.",
        "Three litres of your water is set aside for the baby."
      ]));
    }
    if (a.dog || a.cat) {
      h += sec("Your pets", ul([
        "Keep three days of their normal food. A sudden change upsets stomachs.",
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

    h += '</div><div id="part-seven" hidden>';
    h += sevenDay(r, a, top, s7, flat);
    h += '</div><div id="part-both">';
    h += '<h2 class="part">Checklist and contacts</h2>';
    var checks = [w.bottles2L + " two-litre bottles of water"]
      .concat(allItems().map(function (i) { return (i.qty === null ? "Three days of " : i.qty + " × ") + i.name.toLowerCase(); }))
      .concat(["Cash in small notes and coins", "Paper copies of ID, insurance and prescriptions", "Contacts sheet filled in", "105 saved in every phone",
               "Power banks charged", "Landline provider asked about battery backup", "Priority Services Register checked", "Walk-round done",
               "Boxes labelled with a Check by date", "Everyone has been shown where the boxes are", "Practice evening done"]);
    h += sec("Your checklist", '<ul class="check">' + checks.map(function (c, n) {
      return '<li><label for="chk' + n + '"><input type="checkbox" id="chk' + n + '"><span>' + c + "</span></label></li>";
    }).join("") + "</ul>", true);

    var lines = ["Report a power cut", "Emergency", "Gas emergency", "Local BBC radio frequency", "Electricity network", "Water company", "GP surgery", "Pharmacy",
      "Family contact 1", "Family contact 2", "Neighbour", "Who checks on relatives", "Regular medicines and doses", "Where we meet if we cannot get home"];
    var fixed = { "Report a power cut": "105", "Emergency": "999 or 112", "Gas emergency": "0800 111 999" };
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
    var h = '<h2 class="part" id="seven">Your seven-day plan</h2>';
    var fullSeven = [{ key: "water5", name: "Bottled water", qty: Math.ceil(s7.water.total / 5) }].concat(s7.food, s7.kit, s7.extras);

    h += sec("Why seven days is a different problem",
      "<p>The government asks every home to be ready for three days. Its National Risk Register also describes a worst case: a failure of the whole national grid, in winter. In that scenario small areas come back within hours, a large share of the country within a few days, and the rest within <strong>up to seven days</strong>. It rates this as low likelihood.</p>" +
      "<p>The same document says the knock-on effects would reach <strong>mobile and internet, water, sewage, fuel and gas</strong>. So the seven-day plan assumes something the three-day plan does not:</p>" +
      ul(["No mains water for part of the week.", "No gas, so no cooking and no hot water.", "No phone signal after the first day or two.", "No open shops, cash machines or petrol pumps.", "No heating for the whole week."]) +
      "<p>You will probably have some of these. Plan as if you have none.</p>", true);

    function tr(d, t) { return "<tr><th>" + d + "</th><td>" + t + "</td></tr>"; }
    h += sec("Day by day", '<div class="scrollx"><table class="tbl">' +
      tr("Day 1", "Follow the manual. Eat from the fridge. While the taps run, fill the bath, every pan and every bottle you own. That water is for flushing and washing. Check on neighbours before dark.") +
      tr("Day 2", "Fridge food is finished. Start the tins. If you have a way to cook, use up thawing freezer food today. Set up one warm room and move bedding into it.") +
      tr("Day 3", "The freezer is finished. Start the toilet plan below if the taps have stopped. Count your water and tins and compare with the ration table.") +
      tr("Day 4", "Halfway. Wash with wipes. Change into clean dry layers. Bag rubbish and put it outside. Walk to see relatives or neighbours in daylight and share news.") +
      tr("Day 5", "Check batteries: you should have used less than three-quarters of your spares. If you are short, cut the lantern to two hours an evening.") +
      tr("Day 6", "Decide whether to stay or go, using the list below. If anyone is getting colder or weaker each day, go.") +
      tr("Day 7", "The worst case expects power back by now. When it returns, follow the manual: plug in one thing at a time, check food, run the taps, restock.") +
      "</table></div>");

    h += sec("Your water ration", "<p>Seven days of drinking water for your household is <strong>" + s7.water.total + " litres</strong>.</p>" + ul([
      "Each person gets <strong>3 litres a day</strong>: about 2 to drink and 1 for food and teeth. Pour it out each morning.",
      "That is " + (ppl * 3) + " litres a day for " + (ppl === 1 ? "you" : "the " + ppl + " of you") + (s7.water.baby || s7.water.dog || s7.water.cat ? ", plus the baby's and pets' share" : "") + ".",
      "Fill your two 10-litre containers from the tap in the first hour. That is 20 litres of extra drinking water on top of your bottles.",
      "Bath and pan water is for flushing and washing only. Do not drink it.",
      "Purification tablets are a last resort for tap water you are unsure of. They do not make dirty or flood water safe. Follow the packet exactly, including the waiting time.",
      "If your water company or the radio says to boil tap water, you need a way to boil it. If you have none, drink only bottled.",
      "Never cut the ration for children, older people or anyone unwell. Adults in good health give up theirs last."
    ]));

    h += sec("A seven-day menu from your tins", "<p>Your list is built so this works with no cooking. It repeats, which is why variety in what you buy matters.</p>" + ul([
      "<strong>Breakfast:</strong> a cereal bar and half a tin of fruit each. Long-life milk for children.",
      "<strong>Midday:</strong> crackers or oatcakes with tinned fish, meat or beans. Peanut butter or jam on the side.",
      "<strong>Evening:</strong> a tinned meal each, with the other half of the fruit or a tin of vegetables.",
      "<strong>Snack:</strong> the second cereal bar.",
      "Buy at least four different tinned meals and three different proteins. By day five, the same tin again is the thing people refuse.",
      "Open long-life milk only as needed. Without a fridge, use it within a day.",
      "Eat on a routine, at a table, together. It does more for morale than anything else in the box."
    ]));

    h += sec("The toilet plan", "<p>Sewage and water can both be affected. Nobody thinks about this until day three.</p>" + ul([
      "<strong>While you have saved water:</strong> flush once or twice a day by pouring a bucket straight into the bowl.",
      "<strong>When the water runs out:</strong> lift the seat, line the bowl with two strong bin bags, and put the seat down over them.",
      "After each use, add a scoop of something absorbent: cat litter, sawdust, soil or shredded paper.",
      "Tie the bag off once or twice a day, double-bag it, and keep it outside in a lidded bin, away from where you prepare food.",
      "Clean hands with sanitiser every time. Stomach bugs spread fast in a cold house.",
      "A bag of cat litter is the one item worth adding to your seven-day kit for this."
    ]));

    h += sec("Your battery budget", ul([
      "<strong>Lantern:</strong> evenings only, in the one room. Aim for three hours a night.",
      "<strong>Torches:</strong> for moving about, not for sitting. Off when you stop.",
      "<strong>Radio:</strong> ten minutes, morning and evening. A wind-up radio costs you nothing but effort.",
      "<strong>Phones:</strong> off overnight and most of the day. Switch on at agreed times, such as 9am and 6pm, so family know when to try you.",
      "Your seven-day list has " + s7.power.banksListed + " power banks. That is close to one phone charge a day per adult, but only if phones stay in low power mode.",
      "A car can top up a phone. Engine running outdoors only, and remember you cannot refuel."
    ]));

    h += sec("Cooking, cash and fuel", ul([
      r.gasHob ? "<strong>Cooking.</strong> If your gas hob still lights, one hot meal a day makes the week far easier. Have the cold menu ready in case the gas stops."
               : "<strong>Cooking.</strong> Your hob is electric, so the week is cold food unless you add a single-burner camping stove. Use it <strong>outdoors only</strong>, never inside, and store the gas canisters outside too.",
      "<strong>Cash.</strong> Keep enough for a week of basics in small notes and coins. Shops that open will not be able to give much change.",
      "<strong>Fuel.</strong> Petrol pumps need electricity. Make a habit of filling up at half a tank, starting now.",
      "<strong>Medicines.</strong> Ask your pharmacist or GP about keeping seven days in hand."
    ]));

    h += sec("When to leave", "<p>Staying put is usually right. Go if any of these is true:</p>" + ul([
      "Someone is getting colder or more unwell each day and you cannot warm them.",
      "You are down to your last day of drinking water with no supply in sight.",
      "A medical device has no power and no backup.",
      "The radio tells your area to move."
    ]) + "<p><strong>Where:</strong> family or friends who have power, or a rest centre announced on the radio. <strong>Take:</strong> Box 1, medicines, the document wallet, water for the journey, warm clothes. <strong>Before you go:</strong> turn off the water at the stop tap in freezing weather, switch off at the fuse box, lock up, and leave a note on the door saying where you have gone.</p>");

    h += sec("Your seven-day top-up", "<p>Add this to the three-day kit you already have.</p>" +
      '<ul class="items"><li><div class="qty">' + top.bottles5L + '<small>5-litre bottles</small></div><div><strong>Still bottled water</strong><span class="note">' + top.litres + " litres more. Five-litre bottles stack better than small ones.</span></div></li>" +
      top.items.map(row).join("") + "</ul>" +
      (CONFIG.showCost ? '<div class="cost"><span>Guide price<br><span class="small">Your basket shows the exact total.</span></span><b>about £' + guideCost(topItems) + "</b></div>" : "") +
      '<div class="noprint stack">' + basketBtn("I have my 3-day kit: add the top-up", topItems) +
        basketBtn("Starting from scratch: add the full 7-day kit", fullSeven) + "</div>" +
      '<p class="small">Ad: we earn a commission from Amazon on qualifying purchases.</p>', true);
    return h;
  }

  (function boot() {
    var qs = location.search || "";
    if (qs.indexOf("k=" + CONFIG.unlockCode) > -1) {
      store("bb_unlocked", "1");
      try { history.replaceState(null, "", location.pathname); } catch (e) {}
      var saved = store("bb_answers");
      if (saved) { try { build(JSON.parse(saved)); location.hash = "plan"; show("plan"); return; } catch (e) {} }
      wantPack = true; showStep(0); location.hash = "quiz"; show("quiz"); return;
    }
    var prev = store("bb_answers");
    if (prev && (location.hash === "#list" || location.hash === "#plan")) { try { build(JSON.parse(prev)); } catch (e) {} }
    route();
  })();
})();
