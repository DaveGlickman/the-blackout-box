/* Pure calculation for the three-day household list. No DOM here so it can be tested on its own. */
(function (root) {
  "use strict";

  // Planning figures. Sources are named on the page.
  var WATER_L_PER_PERSON_DAY = 3;   // UK government checklist: drinking water
  var WATER_COMFORT_L = 10;         // government "more comfortable" figure incl. cooking and washing
  var PHONE_WH_PER_DAY = 15;        // one full smartphone charge, estimate
  var BANK_20K_USABLE_WH = 50;      // 20,000mAh bank, about 74Wh nominal, about 50Wh delivered, estimate
  var CPAP_WH_PER_NIGHT = 320;      // about 40W for 8 hours without humidifier, estimate
  var INVERTER_EFFICIENCY = 0.85;

  function ceil(n) { return Math.ceil(n); }

  function compute(a, days) {
    var DAYS = days || 3;
    var long = DAYS > 3;
    var adults = Math.max(1, a.adults | 0);
    var young = Math.max(0, a.young | 0);
    var children = Math.max(0, a.children | 0) + young;
    var people = adults + children;
    var feeding = a.feeding || "formula";
    var babyAge = a.babyAge || "6to12";
    var gasHob = a.hob === "gas";
    var house = a.home === "house";

    var water = {
      people: WATER_L_PER_PERSON_DAY * DAYS * people,
      baby: a.baby ? DAYS : 0,
      dog: a.dog ? DAYS : 0,
      cat: a.cat ? ceil(DAYS / 3) : 0
    };
    water.total = water.people + water.baby + water.dog + water.cat;
    water.bottles2L = ceil(water.total / 2);
    water.comfort = WATER_COMFORT_L * DAYS * people;

    var food = [
      { key: "protein", name: "Tinned fish, beans or pulses", qty: DAYS * people, unit: "tins",
        note: "One per person per day. Mix fish and beans. Ring-pull lids save hunting for the opener." },
      { key: "meals", name: "Ready-to-eat tinned meals",
        qty: DAYS * people, unit: "tins",
        note: "Choose ones whose label says ready to eat, with no heating needed: tuna or bean salads, rice pudding, tinned pasta salads. Buy several kinds." },
      { key: "fruitveg", name: "Tinned fruit in juice", qty: ceil(DAYS * people * 2 / 3), unit: "tins",
        note: "The juice counts as a drink." },
      { key: "veg", name: "Tinned sweetcorn or other vegetables", qty: ceil(DAYS * people / 3), unit: "tins",
        note: "Ready to eat cold, straight from the tin." },
      { key: "granola", name: "Muesli or granola", qty: ceil(DAYS * people / 20), unit: people * DAYS > 20 ? "boxes" : "box",
        note: "Breakfast, with long-life milk. A change from tins." },
      { key: "bars", name: "Cereal bars or flapjacks", qty: DAYS * people, unit: "bars",
        note: "One a day each, as a snack." },
      { key: "crackers", name: "Crackers and oatcakes", qty: Math.max(3, ceil(people * DAYS / 3)), unit: "packs",
        note: "Plain oatcakes, cheese oatcakes and cream crackers. They stand in for bread." },
      { key: "nuts", name: "Mixed nuts and raisins, 1kg bag", qty: ceil(DAYS * people / 30), unit: "",
        note: "A lot of energy in a small space. Check for nut allergies." + (young || a.baby ? " Whole nuts are a choking risk for children under five: do not give them." : "") },
      { key: "milk", name: "Long-life milk, 1 litre", qty: ceil(people * DAYS / 6), unit: "cartons",
        note: "Use within a day once opened if the fridge is off." },
      { key: "spread", name: "Peanut butter or jam", qty: ceil(people * DAYS / 9), unit: "jars", note: "Keeps without a fridge." }
    ];
    if (a.pregnant) {
      food.splice(1, 0, { key: "beans", name: "Extra tinned beans", qty: DAYS, unit: "tins",
        note: "NHS advice in pregnancy is no more than four medium tins of tuna a week. These stand in for some of the tuna." });
    }
    if (gasHob) {
      food.push({ key: "tea", name: "Tea bags or instant coffee", qty: 1, unit: "box", note: "A hot drink matters more than you expect on day two." });
    }

    var torches = Math.max(2, ceil(people / 2));
    var kit = [
      { key: "torch", name: "LED torch", qty: torches, unit: "", note: "One by the bed, one by the front door. Safer than candles, and saves your phone battery." },
      { key: "headtorch", name: "Head torch", qty: adults > 1 ? 2 : 1, unit: "", note: "Leaves both hands free for the fuse box, the stairs and cooking." },
      { key: "lantern", name: "LED lantern", qty: (house ? 2 : 1) + (long ? 1 : 0), unit: "", note: "Lights a whole room so you are not holding a torch all evening." },
      { key: "batteries", name: "Spare AA and AAA batteries", qty: torches * (long ? 4 : 2), unit: "sets", note: "Check which size each torch, lantern and radio takes before you buy." },
      { key: "radio", name: "Wind-up or battery FM radio", qty: 1, unit: "", note: "How official updates reach you if phones and broadband are down." },
      { key: "bank", name: "Power bank, 20,000mAh", qty: Math.min(adults, 4) * (long ? 2 : 1), unit: "", note: "One per phone. Charge them now and top up every three months." },
      { key: "firstaid", name: "First aid kit", qty: 1, unit: "", note: "Plasters, dressings, antiseptic wipes, pain relief you already use." },
      { key: "opener", name: "Manual tin opener", qty: 1, unit: "", note: "The item most people forget." },
      { key: "blanket", name: "Warm blanket", qty: people, unit: "", note: "One each, kept with the kit and not on a bed." },
      { key: "hygiene", name: "Hand sanitiser, body wipes and bin bags", qty: long ? 2 : 1, unit: "set", note: "For when soap and water are not possible. Body wipes are for skin; they are not surface wipes." }
    ];
    kit.push({ key: "soap", name: "Bar soap", qty: 1, unit: "pack", note: "Soap and water beats hand sanitiser. One shared bowl of soapy water does the whole household." });
    kit.push({ key: "thermo", name: "Fridge thermometer", qty: 1, unit: "", note: "Food safety goes by temperature, not by guesswork. Put it in the fridge today." });
    kit.push({ key: "coolbox", name: "Cool box and ice packs", qty: 1, unit: "set", note: "Keep the ice packs in the freezer from now on. For medicines, baby milk and the food you most want to save." });
    kit.push({ key: "cables", name: "Spare phone charging cables", qty: 1, unit: "pack", note: "A power bank is useless without the right lead. Check which port each phone uses." });
    if (gasHob) kit.push({ key: "coalarm", name: "Carbon monoxide alarm (BS EN 50291)", qty: 1, unit: "", note: "Essential if you will light a gas hob by hand. Skip it only if you already have a working one." });
    if (long) kit.push({ key: "liners", name: "Heavy-duty bags for the toilet plan, 20 or more", qty: 2, unit: "packs", note: "With cat litter, for when the sewers are not working." });
    kit.push({ key: "loo", name: "Toilet roll, large pack", qty: long ? 2 : 1, unit: "", note: "Easy to forget, and shops may be shut." });
    kit.push({ key: "fireblanket", name: "Fire blanket", qty: 1, unit: "", note: "Torches, matches and cold hands raise the risk of a kitchen fire, and help may be slower to arrive." });
    if (long) {
      kit.push({ key: "container", name: "Water container, 10 litres, food-grade", qty: 2, unit: "", note: "Empty until you fill them, so they are not counted in your stored water. Fill in the first hour if the tap still runs." });
      kit.push({ key: "tablets", name: "Water purification tablets", qty: 1, unit: "pack", note: "A last resort for tap water you are unsure of. Follow the packet exactly." });
      kit.push({ key: "litter", name: "Cat litter, one bag", qty: 1, unit: "", note: "For the toilet plan if the water stops." });
    }
    kit.push({ key: "box", name: "Stackable storage box with lid, about 60 litres", qty: Math.max(1, ceil(people / 2)) * (long ? 2 : 1), unit: "",
      note: "Everything except the water lives in here, so nobody has to hunt for it in the dark." });
    kit.push({ key: "docs", name: "Waterproof document folder with dividers", qty: 1, unit: "",
      note: "For paper copies of ID, insurance, prescriptions and bank details. Lives in Box 1." });
    kit.push({ key: "labels", name: "Sticky labels and a permanent marker", qty: 1, unit: "set",
      note: "Label each box with what is inside and the date to check it." });
    if (gasHob) {
      kit.push({ key: "matches", name: "Matches or a gas lighter", qty: 1, unit: "box", note: "A gas hob ring can often be lit by hand in a power cut. The oven will not work." });
      kit.push({ key: "hwb", name: "Hot water bottle", qty: people, unit: "", note: "Only useful if your hob still lights. Check each one for cracks before use." });
    }

    var extras = [];
    if (a.baby) {
      if (feeding !== "breast") extras.push({ key: "formula", name: "Ready-to-feed formula, your baby's usual brand", qty: null, unit: "", note: "Your baby's usual amount for every day" + (feeding === "both" ? ", as if breastfeeding were not possible" : "") + ". Ready-to-feed cartons need no water and no boiling. Choose the brand yourself: it is not in the basket." });
      if (babyAge === "6to12") extras.push({ key: "babyfood", name: "Baby food jars or pouches, 6 months plus", qty: 3 * DAYS, unit: "", note: "Three small meals a day that need no cooking. Check the age on the label." });
      extras.push({ key: "nappies", name: "Nappies", qty: 8 * DAYS, unit: "", note: "About eight a day, in your baby's size. Not in the Amazon order." });
      extras.push({ key: "babywipes", name: "Baby wipes and nappy bags", qty: ceil(DAYS * 2 / 3), unit: "packs", note: "" });
    }
    if (a.dog) extras.push({ key: "dogfood", name: "Dog food", qty: DAYS, unit: "days' worth", note: "Dry or tinned, the brand your dog already eats. Not in the Amazon order. The dog's water is already counted." });
    if (a.cat) extras.push({ key: "catfood", name: "Cat food and litter", qty: DAYS, unit: "days' worth", note: "The brand your cat already eats. Not in the Amazon order. The cat's water is already counted." });

    var power = { phoneWh: adults * PHONE_WH_PER_DAY * DAYS };
    power.banksNeeded = ceil(power.phoneWh / BANK_20K_USABLE_WH);
    power.banksListed = Math.min(adults, 4) * (long ? 2 : 1);
    power.phonesCovered = power.banksListed >= power.banksNeeded;
    if (a.medical === "overnight") {
      power.deviceWh = CPAP_WH_PER_NIGHT * DAYS;
      power.stationWh = ceil(power.deviceWh / INVERTER_EFFICIENCY / 100) * 100;
      power.verdict = "station";
    } else if (a.medical === "constant") {
      power.verdict = "clinical";
    } else {
      power.verdict = "none";
    }

    return {
      days: DAYS, people: people, adults: adults, children: children, young: young, feeding: a.baby ? feeding : "", babyAge: a.baby ? babyAge : "", gasHob: gasHob, house: house,
      water: water, food: food, kit: kit, extras: extras, power: power,
      meals: people * 3 * DAYS, itemCount: food.length + kit.length + extras.length + 1
    };
  }

  /* Builds an Amazon "add to basket" link. items: [{asin, qty}]. Returns null until a tag and at least one ASIN exist. */
  function buildBasketUrl(tag, items) {
    var usable = (items || []).filter(function (i) { return i && i.asin && i.qty > 0; });
    if (!tag || !usable.length) return null;
    var parts = ["AssociateTag=" + encodeURIComponent(tag), "tag=" + encodeURIComponent(tag)];
    usable.forEach(function (i, n) {
      parts.push("ASIN." + (n + 1) + "=" + encodeURIComponent(i.asin));
      parts.push("Quantity." + (n + 1) + "=" + Math.min(i.qty | 0, 99));
    });
    return "https://www.amazon.co.uk/gp/aws/cart/add.html?" + parts.join("&");
  }

  /* What to add to a three-day kit to reach seven days. */
  function topUp(a) {
    var t = compute(a, 3), s = compute(a, 7), items = [];
    function all(r) { return r.food.concat(r.kit, r.extras); }
    var base = {};
    all(t).forEach(function (i) { base[i.key] = i.qty; });
    all(s).forEach(function (i) {
      if (i.qty === null) { items.push({ key: i.key, name: i.name, qty: null, unit: "", note: "Four more days of your baby's usual amount. Not in the basket: choose the brand yourself." }); return; }
      var extra = i.qty - (base[i.key] || 0);
      if (extra > 0) items.push({ key: i.key, name: i.name, qty: extra, unit: i.unit, note: "" });
    });
    var litres = s.water.total - t.water.total;
    return { litres: litres, bottles5L: ceil(litres / 5), items: items, seven: s };
  }

  var api = { compute: compute, topUp: topUp, buildBasketUrl: buildBasketUrl };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.ThreeDays = api;
})(typeof window !== "undefined" ? window : globalThis);
