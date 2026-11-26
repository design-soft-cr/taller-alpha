// @ts-nocheck
import { regionalizeText } from "./regionalize";
import { createHeroSound } from "./heroSound";
import { translateDemoLabel } from "../i18n/home/demoLabels";

const activeRoots = new WeakMap();

const setupHeroShowcase = (root) => {
  if (activeRoots.has(root)) return;
  "use strict";
  var $ = function(s, r){ return (r || root).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var clamp = function(v, a, b){ return Math.min(b, Math.max(a, v)); };
  var lerp = function(a, b, t){ return a + (b - a) * t; };
  var easeOut = function(t){ return 1 - Math.pow(1 - t, 3); };
  var easeInOut = function(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var easeBack = function(t){ var c1 = 1.55, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  var seg = function(t, a, b){ return clamp((t - a) / (b - a), 0, 1); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var regional = document.documentElement.dataset;
  var formatRegional = function(n){ var decimals = Number(regional.moneyDecimals); return regional.moneySymbol + (n * Number(regional.moneyFactor)).toLocaleString(regional.numberLocale, {minimumFractionDigits: decimals, maximumFractionDigits: decimals}); };
  var crc = function(n){ return regional.moneySymbol ? formatRegional(n) : "₡" + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  var km = function(n){ return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
  var SVGNS = "http://www.w3.org/2000/svg";
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
  function icon(d, fill){ return '<svg viewBox="0 0 24 24" fill="' + (fill ? "currentColor" : "none") + '" stroke="' + (fill ? "none" : "currentColor") + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '"/></svg>'; }
  var IC = {
    home: "M4 11l8-7 8 7v9H4zM10 20v-5h4v5",
    facturar: "M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2M9 20h.01M17 20h.01M12 9v4M10 11h4",
    cart: "M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6.2M9 20h.01M17 20h.01",
    users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c1-3.5 3.6-5.5 6.5-5.5s5.5 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .6 3.2 2.5 3.8 5.5",
    doc: "M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5",
    car: "M5 17h14M6 17l1.5-6h9L18 17M7 17v2M17 17v2M8 11l1.5-4h5L16 11",
    cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4",
    bag: "M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2",
    box: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5",
    fe: "M7 3h7l4 4v14H7zM14 3v4h4M9.5 14l2 2 3.5-4",
    chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
    gear: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1",
    bank: "M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18",
    person: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6",
    calc: "M6 3h12v18H6zM9 7h6M9 11h.01M12 11h.01M15 11h.01M9 15h.01M12 15h.01M15 15h.01M9 18h6",
    pin: "M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
    chat: "M4 20l1.3-3.9A8 8 0 1 1 8 18.7z",
    spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z",
    face: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10h.01M15 10h.01M9.5 15a3.5 3.5 0 0 0 5 0",
    store: "M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6",
    paint: "M4 4h12v6H4zM16 7h3v5h-8v3M11 15v6",
    funnel: "M3 4h18l-7 8v7l-4 2v-9z",
    kanban: "M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z",
    pos: "M5 3h14v18H5zM8 7h8M8 11h2M11 11h2M14 11h2M8 15h2M11 15h2M14 15h2",
    list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
    checklist: "M10 6h10M10 12h10M10 18h10M4 6l1.2 1.2L7.5 5M4 12l1.2 1.2L7.5 11M4 18l1.2 1.2L7.5 17",
    money: "M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM6 10v4M18 10v4",
    image: "M4 5h16v14H4zM4 16l4.5-4.5 3.5 3.5 2.5-2.5L20 17M15.5 9.5h.01",
    brush: "M4 20l4-1 11-11-3-3L5 16zM14 6l3 3",
    mic: "M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v4",
    sign: "M3 17c3-6 5-9 7-9 3 0-2 9 1 9 2 0 3-4 5-4 1.5 0 1 3 3 3"
  };

  var TOTAL = parseFloat(getComputedStyle(root).getPropertyValue("--units")) || 10.2;
  var INTRO_EXTRA = .25, DWELL = .9, SCROLL_TOTAL = TOTAL + INTRO_EXTRA + DWELL;
  var SND = createHeroSound(root);
  var toS = function(t){ return (t <= 1 ? t * (1 + INTRO_EXTRA) : t + INTRO_EXTRA) + DWELL * seg(t, .62, .86); };
  var toT = function(sc){
    var lo = 0, hi = TOTAL;
    for (var k = 0; k < 22; k++){ var mid = (lo + hi) / 2; if (toS(mid) < sc) lo = mid; else hi = mid; }
    return hi;
  };
  var exp = root, scene = $("#scene"), hero = $("#hero"), tablet = $("#tablet"), slot = $("#slot");
  var floor = $("#floor"), glare = $("#glare"), aurora = $("#aurora"), chapters = $("#chapters");
  var phone = $("#phone");
  var chapterEls = $$(".chapter"), paneEls = $$(".pane");

  var english = document.documentElement.lang.toLowerCase().startsWith("en");
  var regionalCopy = regional.regionalCopy ? JSON.parse(regional.regionalCopy) : null;
  var t = function(value){ var label = translateDemoLabel(english ? "en" : "es", value); return regionalCopy ? regionalizeText(label, regionalCopy) : label; };
  var STEPS = english ? ["Select vehicle", "Select customer", "Vehicle details", "Select services", "Inspection", "Payments", "Vehicle parts", "Select photos", "Mark damage", "General notes", "Customer signature"] : ["Seleccionar vehículo", "Seleccionar cliente", "Detalles del vehículo", "Seleccionar servicios", "Inspección", "Abonos", "Partes del vehículo", "Seleccionar fotos", "Marcación de daños", "Observaciones generales", "Firma del cliente"];
  var CH_OF_STEP = [1, 1, 2, 3, 4, 3, 4, 5, 6, 7, 8];
  var CH_LABEL = english ? {1: "Steps 1 and 2 of 11: vehicle and customer", 2: "Step 3 of 11: vehicle details", 3: "Steps 4 and 6 of 11: services and payments", 4: "Steps 5 and 7 of 11: inspection and parts", 5: "Step 8 of 11: photos", 6: "Step 9 of 11: damage", 7: "Step 10 of 11: notes", 8: "Step 11 of 11: customer signature"} : {1: "Pasos 1 y 2 de 11: vehículo y cliente", 2: "Paso 3 de 11: detalles del vehículo", 3: "Pasos 4 y 6 de 11: servicios y abonos", 4: "Pasos 5 y 7 de 11: inspección y partes", 5: "Paso 8 de 11: fotos", 6: "Paso 9 de 11: marcación de daños", 7: "Paso 10 de 11: observaciones", 8: "Paso 11 de 11: firma del cliente"};

  var state = {
    name: "María Rodríguez", nameEdited: false,
    plate: regional.licensePlate || "BTR-482", plateEdited: false,
    fuel: null, miles: false,
    cart: {}, autoCart: {}, qtyOv: {}, lastAdded: null,
    parts: {}, autoParts: {}, qty: {},
    aiAdded: {}, aiAuto: false, aiTouched: false,
    dmColor: "#E53935", annoHidden: false,
    sigColor: "#1F2633", userSigned: false,
    t0: null, t1: null
  };

  function carSvg(c){ return '<svg viewBox="0 0 60 34" aria-hidden="true"><path d="M3 26v-6q0-4 4-5l8-2 7-7q2-2 5-2h14q3 0 5 2l6 7q5 1 5 5v8z" fill="' + c + '"/><path d="M24 7h8v7H17zM34 7h7q2 0 3 2l4 5H34z" fill="#DCE6F5"/><circle cx="15" cy="27" r="5" fill="#2A2F38"/><circle cx="45" cy="27" r="5" fill="#2A2F38"/></svg>'; }
  var COLS = [
    {name: "Recepción", color: "#3E6FE6", count: 173, cards: [
      {n: 1047, d: "17/10/2026", days: "1 día", plate: "BCR-118", brand: "HYUNDAI", model: "Tucson", client: "Laura Méndez", amt: 0, car: "#C9302C"},
      {n: 1046, d: "16/10/2026", days: "2 días", plate: "MKT-902", brand: "NISSAN", model: "Frontier", client: "Transportes Ruiz", amt: 165000, car: "#9AA3B2"},
      {n: 1045, d: "15/10/2026", days: "3 días", plate: "CL-30412", brand: "ISUZU", model: "D-Max", client: "Andrés Solano", amt: 42500, car: "#2F3A4A"}]},
    {name: "Diagnóstico", color: "#7B4FDC", count: 33, cards: [
      {n: 1041, d: "14/10/2026", days: "4 días", plate: "SJB-334", brand: "KIA", model: "Sportage", client: "Carlos Vargas", amt: 143169, st: "En proceso", run: 1, car: "#E9EDF3"},
      {n: 1038, d: "12/10/2026", days: "6 días", plate: "FPR-271", brand: "MITSUBISHI", model: "L200", client: "Fernanda Rojas", amt: 89900, st: "Pendiente", car: "#C9302C"},
      {n: 1036, d: "11/10/2026", days: "7 días", plate: "HDT-650", brand: "SUZUKI", model: "Vitara", client: "José Cordero", amt: 0, st: "Pendiente", car: "#9AA3B2"}]},
    {name: "Presupuesto", color: "#EFA23A", count: 39, cards: [
      {n: 1033, d: "10/10/2026", days: "8 días", plate: "GHW-118", brand: "TOYOTA", model: "Hilux", client: "Ferretería El Roble", amt: 225600, st: "Pendiente", car: "#E9EDF3"},
      {n: 1029, d: "08/10/2026", days: "10 días", plate: "BMN-447", brand: "HONDA", model: "CR-V", client: "Daniela Chaves", amt: 31000, st: "En proceso", run: 1, car: "#2F3A4A"},
      {n: 1027, d: "07/10/2026", days: "11 días", plate: "RTX-209", brand: "MAZDA", model: "CX-5", client: "Pablo Arias", amt: 118400, st: "Pendiente", car: "#C9302C"}]},
    {name: "Espera de aprobación", color: "#E8833A", count: 23, cards: [
      {n: 1024, d: "05/10/2026", days: "13 días", plate: "CL-28870", brand: "CHEVROLET", model: "Colorado", client: "Agro Sarapiquí", amt: 312000, st: "Pendiente", car: "#9AA3B2"},
      {n: 1019, d: "02/10/2026", days: "16 días", plate: "KLM-551", brand: "NISSAN", model: "Kicks", client: "Sofía Jiménez", amt: 64900, st: "Pendiente", car: "#E9EDF3"},
      {n: 1016, d: "30/09/2026", days: "18 días", plate: "PQS-310", brand: "HYUNDAI", model: "Accent", client: "Mario Solís", amt: 27800, st: "Pendiente", car: "#2F3A4A"}]}
  ];
  if (regional.licensePlate) {
    var plateFormats = {
      "es-MX": function(n){ return "PX" + String.fromCharCode(65 + n) + "-48-" + String(10 + n); },
      "es-CO": function(n){ return "KL" + String.fromCharCode(65 + n) + "-" + String(410 + n); },
      "es-PA": function(n){ return "AB" + String(1000 + n); },
      "es-GT": function(n){ return "P" + String(100 + n) + "ABC"; },
      "es-CL": function(n){ return "KJP" + String.fromCharCode(65 + n) + "-" + String(10 + n); }
    };
    var plateFormat = plateFormats[regional.numberLocale];
    var plateIndex = 0;
    COLS.forEach(function(col){ col.cards.forEach(function(card){
      card.plate = plateFormat ? plateFormat(plateIndex++) : regional.licensePlate;
      if (card.client === "Agro Sarapiquí") card.client = "Transportes del Norte";
    }); });
  }
  if (english) COLS.forEach(function(col){ col.name = t(col.name); col.cards.forEach(function(card){ card.days = card.days.replace(/(\d+) días?/, function(_, n){ return n + (n === "1" ? " day" : " days"); }); if (card.st) card.st = t(card.st); }); });
  function bcard(c, col, extra){
    return '<div class="bcard' + (extra || "") + '"><div class="bc-top"><span class="bc-n" style="background:' + col + '">' + c.n + '</span><span>' + c.d + '</span><span>' + c.days + '</span></div>' +
      '<div class="bc-mid">' + carSvg(c.car) + '<div><span>' + t("Placa:") + ' <b' + (c.bindPlate ? ' data-bind="plate"' : "") + '>' + c.plate + '</b></span><span>' + t("Marca:") + ' <b>' + c.brand + '</b></span><span>' + t("Modelo:") + ' <b>' + c.model + '</b></span></div></div>' +
      '<div class="bc-client"' + (c.bindName ? ' data-bind="name"' : "") + '>' + c.client + '</div>' +
      '<div class="bc-foot"><span class="bc-st' + (c.run ? " run" : "") + (c.isNew ? " new" : "") + '">' + t(c.st || "Pendiente") + '</span><span class="bc-amt"' + (c.bindTotal ? ' data-bind="total"' : "") + '>' + crc(c.amt) + '</span></div></div>';
  }
  (function buildBoard(){
    var now = new Date(), dd = ("0" + now.getDate()).slice(-2), mm = ("0" + (now.getMonth() + 1)).slice(-2);
    var html = "";
    COLS.forEach(function(col, i){
      html += '<div class="b-col"><div class="b-col-h" style="background:' + col.color + '"><span>' + col.name + '</span><em' + (i === 0 ? ' id="recCount"' : "") + '>' + col.count + '</em></div>';
      if (i === 0) html += bcard({n: 1048, d: dd + "/" + mm + "/" + now.getFullYear(), days: t("Hoy"), plate: regional.licensePlate || "BTR-482", brand: "TOYOTA", model: "RAV4", client: "María Rodríguez", amt: 0, st: "Nueva", isNew: 1, car: "#B8C0CC", bindPlate: 1, bindName: 1, bindTotal: 1}, col.color, " newcard");
      col.cards.forEach(function(c){ html += bcard(c, col.color); });
      html += "</div>";
    });
    $("#bCols").innerHTML = html;
  })();

  (function buildRail(){
    var rail = $("#rail"), dots = $("#rnDots"), html = "", d = "";
    STEPS.forEach(function(s, i){
      html += '<li data-s="' + (i + 1) + '"><span>' + s + '</span><span class="ck">' + CHECK + '</span></li>';
      d += "<i></i>";
    });
    rail.innerHTML = html; dots.innerHTML = d;
    $$("#rail li").forEach(function(li){ li.addEventListener("click", function(){ goTo(CH_OF_STEP[+li.dataset.s - 1]); }); });
    var dh = "";
    for (var c = 1; c <= 8; c++) dh += '<button aria-label="' + (english ? 'Go to step ' : 'Ir al paso ') + c + '" data-go="' + c + '"></button>';
    $("#dots").innerHTML = dh;
  })();
  var railLis = $$("#rail li"), rnDots = $$("#rnDots i"), dotEls = $$("#dots button");

  function setOdo(v){ var el = $("#kmNow"); if (el) el.textContent = km(v); }
  $("#miles").addEventListener("change", function(e){
    state.miles = e.target.checked;
    $("#odoUnit").textContent = state.miles ? "mi" : "km";
    $("#recKm").textContent = state.miles ? "51.357 mi" : "53.250 km";
  });

  var ARC = 221.5, CIRC = 295.3, FUEL_TXT = ["E", "1/4", "1/2", "3/4", "F"];
  function setGauge(arc, ndl, lv){
    if (arc) $(arc).setAttribute("stroke-dasharray", (ARC * lv).toFixed(1) + " " + CIRC);
    $(ndl).style.transform = "rotate(" + (-135 + 270 * lv).toFixed(1) + "deg)";
  }
  function setFuel(lv){
    setGauge("#arcFuel", "#ndlFuel", lv);
    $("#txtFuel").textContent = FUEL_TXT[Math.round(lv * 4)];
  }
  function setTemp(lv){
    setGauge(null, "#ndlTemp", lv);
    $("#txtTemp").textContent = lv < .75 ? "Cool" : "Hot";
  }
  var fuelBtns = [];
  (function(){
    var svg = $("#gFuel > svg"), drag = false;
    function at(e){
      var r = svg.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      var a = Math.atan2(dx, -dy) * 180 / Math.PI;
      var lv = Math.round(clamp((a + 135) / 270, 0, 1) * 4) / 4;
      if (lv !== state.fuel){ state.fuel = lv; setFuel(lv); SND.play("tick"); }
    }
    svg.addEventListener("pointerdown", function(e){ e.preventDefault(); drag = true; try { svg.setPointerCapture(e.pointerId); } catch (err) {} at(e); });
    svg.addEventListener("pointermove", function(e){ if (drag) at(e); });
    ["pointerup", "pointercancel"].forEach(function(ev){ svg.addEventListener(ev, function(){ drag = false; }); });
  })();

  var PRODUCTS = [
    {id: "oil", name: "Aceite sintético 5W-30 (4 L) - Castrol Edge", stock: 18, unit: "UND", code: "10045", price: 28500, tint: "#E9DDCB"},
    {id: "flt", name: "Filtro de aceite 90915-YZZD1 - Toyota", stock: 9, unit: "UND", code: "11666", price: 6900, tint: "#D9DCE2"},
    {id: "pad", name: "Pastillas de freno delanteras - Brembo", stock: 6, unit: "JG", code: "12420", price: 34000, tint: "#D9DCE2"},
    {id: "wip", name: "Plumillas 24\" y 16\" - Bosch Aerotwin", stock: 12, unit: "UND", code: "12411", price: 11500, tint: "#D3DEEB"},
    {id: "bat", name: "Batería 12V 65Ah - Bosch S4", stock: 3, unit: "UND", code: "13020", price: 68500, tint: "#CDE7E2"},
    {id: "cool", name: "Refrigerante rosado 50/50 (1 gal) - Toyota", stock: 22, unit: "GL", code: "13105", price: 9800, tint: "#D9DCE2"},
    {id: "spk", name: "Bujías de iridio (juego de 4) - NGK", stock: 8, unit: "JG", code: "13311", price: 24900, tint: "#D3E3EE"},
    {id: "tir", name: "Llanta 225/65R17 Firestone Destination", stock: 4, unit: "UND", code: "16560", price: 62000, tint: "#CCEDE3"},
    {id: "tir2", name: "Llanta 215/60R16 Gitti Comfort", stock: 16, unit: "UND", code: "16565", price: 48300, tint: "#D2DDF3"},
    {id: "air", name: "Filtro de aire de motor - Toyota", stock: 11, unit: "UND", code: "17040", price: 8900, tint: "#F5E8B3"},
    {id: "dot", name: "Líquido de frenos DOT 4 (500 ml) - Bosch", stock: 14, unit: "UND", code: "17212", price: 5400, tint: "#DDD4F4"},
    {id: "lab", name: "Mano de obra: cambio de aceite", stock: null, unit: "SERV", code: "SERV-004", price: 12000, svc: 1}
  ];
  var AI = [
    {id: "ai1", name: "Revisión de frenos delanteros", why: "Por el ruido al frenar", price: 15000},
    {id: "ai2", name: "Alineado y balanceo", why: "Por la vibración a más de 80 km/h", price: 18000},
    {id: "ai3", name: "Mantenimiento de 50.000 km", why: "El auto llega con 48.250 km", price: 45000}
  ];
  if (english || regionalCopy) { PRODUCTS.forEach(function(product){ product.name = t(product.name); }); AI.forEach(function(item){ item.name = t(item.name); item.why = t(item.why); }); }
  var USD_RATE = 454.2;
  function crc2(n){ if (regional.moneySymbol) return formatRegional(n); var c = Math.round(n * 100), ent = Math.floor(c / 100), dec = ("0" + (c % 100)).slice(-2); return "₡" + ent.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "," + dec; }
  var IMG_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v14H4zM4 16l4.5-4.5 3.5 3.5 2.5-2.5L20 17M15.5 9.5h.01"/></svg>';
  var EYE_I = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 5C5.5 5 2 12 2 12s3.5 7 10 7 10-7 10-7-3.5-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-2a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/></svg>';
  $("#posGrid").innerHTML = '<button class="pcard new" aria-label="' + t("Crear producto") + '"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></i>' + t("Crear Producto") + '</button>' +
    PRODUCTS.filter(function(p){ return !p.svc; }).map(function(p){
      return '<button class="pcard" data-id="' + p.id + '" style="--tint:' + p.tint + '"><span class="pc-top"><span class="pc-stk' + (p.stock < 5 ? " low" : "") + '">' + p.stock.toFixed(2) + ' ' + p.unit + '</span><span class="pc-ics">' + IMG_I + '<span>' + EYE_I + '</span></span></span><span class="pc-name">' + p.name + '</span><span class="pc-price">' + crc2(p.price) + '</span></button>';
    }).join("");
  function qtyOf(id){
    if (state.qtyOv[id] != null) return state.qtyOv[id];
    return (state.cart[id] || 0) + (state.autoCart[id] ? 1 : 0);
  }
  function hitCard(id){ var c = $('#posGrid .pcard[data-id="' + id + '"]'); if (c){ c.classList.remove("hit"); void c.offsetWidth; c.classList.add("hit"); } }
  $$("#posGrid .pcard[data-id]").forEach(function(c){
    c.addEventListener("click", function(){
      var id = c.dataset.id;
      if (state.qtyOv[id] != null) state.qtyOv[id]++; else state.cart[id] = (state.cart[id] || 0) + 1;
      state.lastAdded = id; hitCard(id); renderCart();
    });
  });
  function cartItems(){
    var items = [];
    PRODUCTS.forEach(function(p){
      var q = qtyOf(p.id);
      if (q > 0) items.push({id: p.id, name: p.name, q: q, price: p.price, svc: p.svc, code: p.code, unit: p.unit});
    });
    AI.forEach(function(a){
      if (state.aiAdded[a.id] || (a.id === "ai1" && state.aiAuto && !state.aiTouched)) items.push({id: a.id, name: a.name, q: 1, price: a.price, svc: 1, code: "SERV-IA", unit: "SERV", ai: 1});
    });
    return items;
  }
  function cartTotal(){ return cartItems().reduce(function(s, i){ return s + i.q * i.price; }, 0); }
  var MOVE_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/></svg>';
  var EDIT_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/><path d="M14 20h6"/></svg>';
  var USER_I = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21c1.2-4.3 4.4-6.5 8.5-6.5s7.3 2.2 8.5 6.5z"/></svg>';
  var CHAT_I = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h16v12H9l-5 4z"/></svg>';
  var TRASH_I = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/></svg>';
  function renderCart(){
    var items = cartItems().slice().reverse(), el = $("#posItems");
    el.innerHTML = items.length ? items.map(function(i){
      var n = regional.moneySymbol ? formatRegional(i.price) : (i.price).toFixed(2), totalPrice = regional.moneySymbol ? formatRegional(i.q * i.price) : (i.q * i.price).toFixed(2);
      return '<div class="pitem' + (i.id === state.lastAdded ? " hl" : "") + '" data-id="' + i.id + '"><div class="pi-top"><span class="pi-box pi-move">' + MOVE_I + '</span><span class="pi-box pi-edit">' + EDIT_I + '</span><div class="pi-name"><b><span>' + i.name + '</span><i>' + USER_I + '</i></b><small>' + t("CÓDIGO") + ' ' + i.code + '</small></div><span class="pi-box pi-chat">' + CHAT_I + '</span><button class="pi-box pi-del" data-a="del" aria-label="' + t("Quitar") + '">' + TRASH_I + '</button></div>' +
        '<div class="pi-bot"><button class="pi-btn pi-minus" data-a="minus" aria-label="' + t("Menos") + '">−</button><span class="pi-in q">' + i.q.toFixed(2) + '</span><button class="pi-btn pi-plus" data-a="plus" aria-label="' + t("Más") + '">+</button><span class="pi-in">' + n + '</span><span class="pi-in">0.00</span><span class="pi-tot">' + totalPrice + '</span><span class="pi-unit">' + i.unit + '</span></div></div>';
    }).join("") : '<div class="pos-empty">' + t("Toca un producto para agregarlo a la orden") + '</div>';
    var tot = cartTotal();
    $("#posCrc").textContent = crc2(tot);
    $("#posUsd").textContent = (regional.moneySymbol ? "US$" : "$") + (tot / USD_RATE).toFixed(2);
    bind();
  }
  $("#posItems").addEventListener("click", function(e){
    var b = e.target.closest("[data-a]"); if (!b) return;
    var row = b.closest(".pitem"), id = row.dataset.id, a = b.dataset.a;
    if (id.indexOf("ai") === 0){ if (a === "del" || a === "minus"){ state.aiTouched = true; if (state.aiAuto) state.aiAdded.ai1 = true; state.aiAdded[id] = false; renderAI(); } renderCart(); return; }
    var q = qtyOf(id);
    state.qtyOv[id] = a === "plus" ? q + 1 : (a === "minus" ? Math.max(0, q - 1) : 0);
    if (a === "plus") state.lastAdded = id;
    renderCart();
  });
  $("#posFact").addEventListener("click", function(){ goTo(4); });

  var PARTS = english ? ["Mirrors", "Tires", "Radio", "Radio antenna", "Warning triangles", "Turn signals", "Wheels", "Jack and wrench"] : ["Retrovisores", "Llantas", "Radio", "Antena de radio", "Triángulos", "Direccionales", "Aros", "Gata y llave"];
  var AUTO_PARTS = [0, 1, 0, 0, 2, 0, 0, 3];
  var FACES = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 15h7M9 9.5h.01M15 9.5h.01"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M8.5 16a4.5 4.5 0 0 1 7 0M9 9.5h.01M15 9.5h.01"/></svg>',
    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l10 18H2z"/><path d="M12 10v5M12 17.5v.01" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'
  ];
  var FACE_T = english ? ["Good", "Fair", "Bad", "Needs attention"] : ["Bien", "Regular", "Mal", "Requiere atención"];
  $("#parts").innerHTML = PARTS.map(function(p, i){
    return '<div class="part" data-i="' + i + '"><b>' + icon(IC.gear) + p + '</b><div class="faces">' +
      FACES.map(function(f, k){ return '<button class="face f' + k + '" data-k="' + k + '" aria-label="' + p + ': ' + FACE_T[k] + '">' + f + '</button>'; }).join("") + '</div><div class="qty"><button data-d="-1" aria-label="' + t("Menos") + '">−</button><span>' + t("Cantidad") + '</span><button data-d="1" aria-label="' + t("Más") + '">+</button></div></div>';
  }).join("");
  $$("#parts .part").forEach(function(part){
    var i = +part.dataset.i;
    $$(".face", part).forEach(function(f){
      f.addEventListener("click", function(){ state.parts[i] = +f.dataset.k; renderParts(); });
    });
    $$(".qty button", part).forEach(function(b){
      b.addEventListener("click", function(){ state.qty[i] = Math.max(0, partQty(i) + +b.dataset.d); renderParts(); });
    });
  });
  var AUTO_QTY = [2, 4, 1, 1, 2, 4, 4, 1];
  function partQty(i){ return state.qty[i] != null ? state.qty[i] : (state.autoParts[i] ? AUTO_QTY[i] : 0); }
  function renderParts(){
    var n = 0;
    $$("#parts .part").forEach(function(part){
      var i = +part.dataset.i;
      var s = state.parts[i] != null ? state.parts[i] : (state.autoParts[i] ? AUTO_PARTS[i] : null);
      if (s != null) n++;
      $$(".face", part).forEach(function(f){ f.classList.toggle("on", +f.dataset.k === s); });
      var q = partQty(i), sp = $(".qty span", part);
      sp.textContent = q ? q : t("Cantidad"); sp.className = q ? "n" : "";
    });
    $("#partsCount").textContent = n + " " + t("de 8 revisadas");
  }

  var phEls = $$("#photos .ph"), photosLoaded = false, phTaken = phEls.map(function(){ return 0; });
  $("#phClear").addEventListener("click", function(){ phEls.forEach(function(el, i){ setPh(i, false); }); });
  function loadPhotos(){
    if (photosLoaded) return;
    photosLoaded = true;
    phEls.forEach(function(el){
      var image = $("img", el);
      if (image && !image.getAttribute("src")) image.src = image.dataset.src || "";
    });
  }
  function flash(el){ el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  phEls.forEach(function(el, i){ el.addEventListener("click", function(){ flash(el); setPh(i, true); }); });
  function setPh(i, on){
    if (!!phTaken[i] === on) return;
    phTaken[i] = on ? 1 : 0;
    phEls[i].classList.toggle("taken", on);
    if (on && !reduced) flash(phEls[i]);
    var n = phTaken.reduce(function(a, b){ return a + b; }, 0);
    $("#photoCount").textContent = n + " " + t(n === 1 ? "foto" : "fotos");
  }

  function Pad(canvas, opts){
    var ctx = canvas.getContext("2d"), strokes = [], cur = null, w = 0, h = 0, drawing = false;
    function resize(){
      var dpr = Math.min(2, window.devicePixelRatio || 1), nw = canvas.clientWidth, nh = canvas.clientHeight;
      if (!nw || (nw === w && nh === h)) return;
      w = nw; h = nh; canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); redraw();
    }
    function style(s){ ctx.strokeStyle = s.c; ctx.lineWidth = s.wd; ctx.lineCap = "round"; ctx.lineJoin = "round"; }
    function line(s){
      style(s); ctx.beginPath();
      s.p.forEach(function(p, i){ var x = p[0] * w, y = p[1] * h; if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); });
      if (s.p.length === 1) ctx.lineTo(s.p[0][0] * w + .1, s.p[0][1] * h);
      ctx.stroke();
    }
    function redraw(){ ctx.clearRect(0, 0, w, h); strokes.forEach(line); }
    function pt(e){ var r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
    canvas.addEventListener("pointerdown", function(e){
      e.preventDefault(); resize(); drawing = true;
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      cur = {c: opts.color(), wd: opts.width || 2.6, p: [pt(e)]}; strokes.push(cur);
      if (opts.onStart) opts.onStart();
      line(cur);
    });
    canvas.addEventListener("pointermove", function(e){
      if (!drawing) return;
      var p = pt(e), l = cur.p[cur.p.length - 1]; cur.p.push(p);
      style(cur); ctx.beginPath(); ctx.moveTo(l[0] * w, l[1] * h); ctx.lineTo(p[0] * w, p[1] * h); ctx.stroke();
    });
    ["pointerup", "pointercancel"].forEach(function(ev){ canvas.addEventListener(ev, function(){ drawing = false; }); });
    return {resize: resize, clear: function(){ strokes = []; redraw(); }};
  }
  function swatches(el, colors, get, set){
    el.innerHTML = colors.map(function(c){ return '<button style="background:' + c + '" data-c="' + c + '" aria-label="' + t("Color") + '"></button>'; }).join("");
    var bs = $$("button", el);
    function mark(){ bs.forEach(function(b){ b.classList.toggle("on", b.dataset.c === get()); }); }
    bs.forEach(function(b){ b.addEventListener("click", function(){ set(b.dataset.c); mark(); }); });
    mark();
  }
  var dmPad = Pad($("#dmCanvas"), {color: function(){ return state.dmColor; }, width: 3});
  swatches($("#dmSw"), ["#E53935", "#F5A623", "#4A7BF0", "#1F2633"], function(){ return state.dmColor; }, function(c){ state.dmColor = c; });
  $("#dmClear").addEventListener("click", function(){ dmPad.clear(); state.annoHidden = true; $("#annoMarks").style.display = "none"; });
  var annoBox = $("#annoBox"), annoArrow = $("#annoArrow"), annoTxt = $("#annoTxt"), boxLen = 140, arrLen = 80;
  try { boxLen = annoBox.getTotalLength(); arrLen = annoArrow.getTotalLength(); } catch (e) {}
  annoBox.style.strokeDasharray = boxLen; annoArrow.style.strokeDasharray = arrLen;

  var sigPath = $("#sigPath"), sigAuto = $("#sigAuto"), sigLen = 900;
  try { sigLen = sigPath.getTotalLength(); } catch (e) {}
  sigPath.style.strokeDasharray = sigLen; sigPath.style.strokeDashoffset = sigLen;
  var sigPad = Pad($("#sigCanvas"), {color: function(){ return state.sigColor; }, width: 2.8, onStart: function(){
    if (!state.userSigned){ state.userSigned = true; sigAuto.style.opacity = 0; }
    signedUI(true);
  }});
  swatches($("#pal"), ["#1F2633", "#4A7BF0", "#2E7D32", "#C53030"], function(){ return state.sigColor; }, function(c){ state.sigColor = c; sigPath.setAttribute("stroke", c); });
  function signedUI(on){
    $("#sigState").textContent = t(on ? "Firmado" : "Listo para firmar");
    $("#readyTxt").textContent = t(on ? "Firma registrada" : "Listo para firmar");
    $("#ready").classList.toggle("on", on);
    $("#agree").classList.toggle("on", on);
  }
  $("#sigClear").addEventListener("click", function(){ sigPad.clear(); state.userSigned = false; sigAuto.style.opacity = 1; lastLocal[8] = -1; lastT = -1; });

  var OBS = english ? "Customer reports noise when braking and steering wheel vibration above 80 km/h. Maintenance warning light is on." : "Cliente indica ruido al frenar y vibración en el volante a más de 80 km/h. Testigo de mantenimiento encendido.";
  $("#wave").innerHTML = new Array(24).join("<i></i>");
  $("#aiList").innerHTML = AI.map(function(a){
    return '<li data-id="' + a.id + '"><div><b>' + a.name + '</b><small>' + a.why + '</small></div><span class="p">' + crc(a.price) + '</span><button class="ai-add" data-id="' + a.id + '">' + t("Agregar") + '</button></li>';
  }).join("");
  var aiLis = $$("#aiList li");
  $$("#aiList .ai-add").forEach(function(b){
    b.addEventListener("click", function(){
      if (state.aiAuto && !state.aiTouched) state.aiAdded.ai1 = true;
      state.aiTouched = true;
      state.aiAdded[b.dataset.id] = !state.aiAdded[b.dataset.id];
      renderAI(); renderCart();
    });
  });
  function renderAI(){
    $$("#aiList .ai-add").forEach(function(b){
      var id = b.dataset.id;
      var on = !!state.aiAdded[id] || (id === "ai1" && state.aiAuto && !state.aiTouched);
      b.classList.toggle("added", on);
      b.textContent = t(on ? "Agregado" : "Agregar");
    });
  }

  var nameInput = $("#nameInput"), plateInput = $("#plateInput"), search = $("#search"), avatar = $("#avatar");
  function initials(n){
    var parts = n.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "?";
    return ((parts[0][0] || "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
  }
  nameInput.addEventListener("input", function(){ state.name = nameInput.value || "Cliente"; state.nameEdited = true; bind(); });
  plateInput.addEventListener("input", function(){
    var v = plateInput.value.toUpperCase().replace(/[^A-Z0-9-]/g, "");
    plateInput.value = v; state.plate = v || "SIN PLACA"; state.plateEdited = true; search.value = state.plate; bind();
  });
  [nameInput, plateInput].forEach(function(el){ el.addEventListener("focus", function(){ el.select(); }); });

  function bind(){
    var first = state.name.trim().split(/\s+/)[0] || "Cliente", total = crc(cartTotal());
    $$('[data-bind="name"]').forEach(function(el){ el.textContent = state.name; });
    $$('[data-bind="first"]').forEach(function(el){ el.textContent = first; });
    $$('[data-bind="plate"]').forEach(function(el){ el.textContent = state.plate; });
    $$('[data-bind="total"]').forEach(function(el){ el.textContent = total; });
    avatar.textContent = initials(state.name);
    $("#sigWho").textContent = state.name;
  }

  var curCh = -1, curScreen = "";
  function setChapter(c){
    if (c === curCh) return;
    curCh = c;
    chapterEls.forEach(function(el){ el.classList.toggle("is-active", +el.dataset.step === c); });
    var pane = clamp(c, 1, 8);
    paneEls.forEach(function(p){ var on = +p.dataset.p === pane; p.classList.toggle("is-active", on); p.setAttribute("aria-hidden", on ? "false" : "true"); });
    railLis.forEach(function(li, i){
      var ch = CH_OF_STEP[i];
      li.classList.toggle("is-current", ch === c);
      li.classList.toggle("is-done", ch < c || c >= 9);
    });
    rnDots.forEach(function(d, i){ var ch = CH_OF_STEP[i]; d.className = ch < c ? "d" : (ch === c ? "c" : ""); });
    $("#railNow").innerHTML = c >= 1 && c <= 8 ? "<span>" + CH_LABEL[c].split(":")[0] + ":</span>" + CH_LABEL[c].split(":")[1] : (english ? "Check-in complete" : "Recepción completa");
    var next = $("#obNext");
    next.textContent = c === 8 ? (english ? "Generate" : "Generar") : (english ? "Next" : "Siguiente");
    next.classList.toggle("gen", c === 8);
    $("#dots").classList.toggle("is-on", c >= 1 && c <= 8);
    if (pane === 6 || pane === 8) requestAnimationFrame(function(){ dmPad.resize(); sigPad.resize(); });
  }
  function setScreen(s){
    if (s === curScreen) return;
    curScreen = s;
    $("#scrBoard").classList.toggle("is-on", s === "board");
    $("#scrOrder").classList.toggle("is-on", s === "order");
  }

  var M = {dx: 0, dy: 0, vh: innerHeight, vw: innerWidth, mobile: false, dist: 1, top: 0};
  function goToT(t){
    var y = M.top + (toS(t) / SCROLL_TOTAL) * M.dist;
    if (window.__lenis) window.__lenis.scrollTo(y, {duration: reduced ? 0 : 1.3});
    else window.scrollTo({top: y, behavior: reduced ? "auto" : "smooth"});
  }
  function goTo(c){ goToT(c <= 0 ? 0 : (c >= 9 ? 9.7 : c + .66)); }
  dotEls.forEach(function(d){ d.addEventListener("click", function(){ goTo(+d.dataset.go); }); });
  $("#obNext").addEventListener("click", function(){ goTo(curCh === 8 ? 9 : Math.min(9, Math.max(1, curCh) + 1)); });
  $("#obPrev").addEventListener("click", function(){ goTo(Math.max(0, curCh - 1)); });
  $("#obBack").addEventListener("click", function(){ goTo(0); });
  $("#newRec").addEventListener("click", function(){ goTo(1); });

  function typed(full, p){ return full.slice(0, Math.round(full.length * p)); }
  var R = {};
  R[1] = function(l){
    if (document.activeElement !== plateInput) search.value = state.plateEdited ? state.plate : typed(state.plate, seg(l, .04, .24));
    $("#vcard").classList.toggle("show", l > .28);
    $("#ccard").classList.toggle("show", l > .4);
    $("#editTip").classList.toggle("show", l > .55 && !state.nameEdited && !state.plateEdited);
  };
  R[2] = function(l){
    $$(".pane-dv .fsel[data-fill]").forEach(function(el){ el.classList.toggle("filled", l > .08 + (+el.dataset.fill) * .07); });
    $("#batTxt").textContent = Math.round(90 * easeOut(seg(l, .1, .34)));
    setOdo(48250 * easeOut(seg(l, .14, .44)));
    if (state.fuel == null) setFuel(.75 * easeOut(seg(l, .2, .48)));
    setTemp(.6 * easeOut(seg(l, .26, .52)));
    $("#rec").classList.toggle("show", l > .5);
  };
  R[3] = function(l){
    var a = {oil: l > .12, flt: l > .22, lab: l > .32}, changed = false, newest = null;
    Object.keys(a).forEach(function(k){ if (!!state.autoCart[k] !== a[k]){ state.autoCart[k] = a[k]; changed = true; if (a[k]) newest = k; } });
    if (changed){
      if (newest){ state.lastAdded = newest; if (newest !== "lab") hitCard(newest); }
      else if (!a.oil) state.lastAdded = null;
      renderCart();
    }
    $("#abono").classList.toggle("show", l > .45 && l < .8);
  };
  R[4] = function(l){
    var changed = false;
    for (var i = 0; i < 8; i++){ var on = l > .08 + i * .055; if (!!state.autoParts[i] !== on){ state.autoParts[i] = on; changed = true; } }
    if (changed) renderParts();
    if (l > .72) loadPhotos();
  };
  R[5] = function(l){
    loadPhotos();
    for (var i = 0; i < phEls.length; i++) setPh(i, l > .05 + i * .042);
  };
  R[6] = function(l){
    annoBox.style.strokeDashoffset = (boxLen * (1 - easeInOut(seg(l, .08, .3)))).toFixed(1);
    annoArrow.style.strokeDashoffset = (arrLen * (1 - easeInOut(seg(l, .3, .46)))).toFixed(1);
    annoTxt.classList.toggle("show", l > .46);
  };
  R[7] = function(l){
    var rec = l > .04 && l < .46;
    $("#mic").classList.toggle("rec", rec); $("#wave").classList.toggle("rec", rec);
    var p = seg(l, .06, .44), ot = $("#obsTxt");
    ot.textContent = typed(OBS, p); ot.classList.toggle("typing", rec);
    $("#ai").classList.toggle("show", l > .48);
    aiLis.forEach(function(li, i){ li.classList.toggle("show", l > .52 + i * .06); });
    var auto = l > .74;
    if (auto !== state.aiAuto){ state.aiAuto = auto; renderAI(); renderCart(); }
  };
  R[8] = function(l){
    if (!state.userSigned){
      sigPath.style.strokeDashoffset = (sigLen * (1 - easeInOut(seg(l, .06, .46)))).toFixed(1);
      signedUI(l > .48);
    }
    $("#obNext").classList.toggle("press", l > .76 && l < .84);
    $("#genOv").classList.toggle("show", l > .8);
  };
  var lastLocal = {};

  var lastT = -1;
  function render(t){
    if (Math.abs(t - lastT) < .0004) return;
    lastT = t;

    var u = easeInOut(seg(t, 0, 1));
    var heroOut = seg(t, 0, .55);
    hero.style.opacity = (1 - heroOut).toFixed(3);
    hero.style.transform = "translate3d(0," + (-heroOut * M.vh * .07).toFixed(1) + "px,0) scale(" + (1 - heroOut * .05).toFixed(4) + ")";
    hero.style.visibility = heroOut >= 1 ? "hidden" : "visible";

    var chIn = easeOut(seg(t, .62, 1));
    chapters.style.opacity = chIn.toFixed(3);
    chapters.style.transform = M.mobile ? "translate3d(0," + ((1 - chIn) * 24).toFixed(1) + "px,0)" : "translate3d(" + ((1 - chIn) * -30).toFixed(1) + "px,0,0)";

    var lf = seg(t, 9, TOTAL);
    var ph = easeOut(seg(t, 9.04, 9.4));
    var shiftX = M.mobile ? 0 : ph * (slot.offsetWidth * .09);
    var shrink = 1 - ph * (M.mobile ? .04 : .06);
    var rx = lerp(34, 0, u), sc = lerp(.9, 1, u) * shrink;
    var tx = lerp(M.dx, 0, u) + shiftX, ty = lerp(M.dy, 0, u);
    tablet.style.transform = "translate3d(" + tx.toFixed(1) + "px," + ty.toFixed(1) + "px,0) rotateX(" + rx.toFixed(2) + "deg) scale(" + sc.toFixed(4) + ")";
    tablet.style.opacity = M.mobile ? (1 - ph * .55).toFixed(3) : "1";
    floor.style.transform = "translate3d(" + tx.toFixed(1) + "px," + (ty + (1 - u) * 40).toFixed(1) + "px,0) scale(" + (lerp(1.25, 1, u) * shrink).toFixed(3) + ")";
    floor.style.opacity = lerp(.5, 1, u).toFixed(3);
    glare.style.setProperty("--g", lerp(-70, 90, seg(t, 0, 1.2)).toFixed(1) + "%");
    aurora.style.transform = "translate3d(" + (-u * 6).toFixed(2) + "%," + (-u * 8 + seg(t, 1, TOTAL) * 6).toFixed(2) + "%,0) scale(" + (1 + u * .08).toFixed(3) + ")";
    phone.style.transform = "translateY(" + ((1 - ph) * 130).toFixed(1) + "%) rotate(" + ((1 - ph) * 4).toFixed(2) + "deg)";

    $("#newRec").classList.toggle("press", t > .86 && t < 1.05);
    setScreen(t < 1.05 || t >= 9 ? "board" : "order");
    var c = t < 1 ? 0 : Math.min(9, Math.floor(t));
    setChapter(c);
    for (var s = 1; s <= 8; s++){
      var l = seg(t, s, s + 1);
      if (lastLocal[s] !== l){ lastLocal[s] = l; R[s](l); }
    }
    var showNew = t >= 9.02;
    $("#board").classList.toggle("has-new", showNew);
    var rc = $("#recCount"), want = showNew ? "174" : "173";
    if (rc.textContent !== want){ rc.textContent = want; if (showNew){ rc.classList.remove("bump"); void rc.offsetWidth; rc.classList.add("bump"); } }
    $("#toast").classList.toggle("show", t >= 9.06 && t < 9.9);
    $("#notif").classList.toggle("show", lf > .14 && lf < .32);
    $("#typing1").classList.toggle("show", lf > .22 && lf < .3);
    $("#typing2").classList.toggle("show", lf > .3 && lf < .38);
    $("#typing3").classList.toggle("show", lf > .38 && lf < .46);
    $("#b1").classList.toggle("show", lf > .3);
    $("#b2").classList.toggle("show", lf > .38);
    $("#b3").classList.toggle("show", lf > .46);
    dotEls.forEach(function(d, i){ d.style.setProperty("--f", seg(t, i + 1, i + 2).toFixed(3)); });

    var now = performance.now();
    if (t >= 1 && state.t0 == null) state.t0 = now;
    if (t >= 8.8 && state.t1 == null && state.t0 != null){
      state.t1 = now;
      var sec = Math.max(1, Math.round((state.t1 - state.t0) / 1000));
    $("#elapsed").textContent = sec < 60 ? sec + (english ? (sec === 1 ? " second" : " seconds") : (sec === 1 ? " segundo" : " segundos")) : Math.floor(sec / 60) + " min " + (sec % 60) + " s";
    }
  }

  root.addEventListener("click", function(e){
    var el = e.target.closest ? e.target.closest("button, a") : null;
    if (!el || el.id === "snd") return;
    if (el.matches(".tile, .pcard")) SND.play("pop", 1.2);
    else if (el.matches(".pi-plus, .pi-minus")) SND.play("tick");
    else if (el.matches(".pi-del")) SND.play("page");
    else if (el.matches(".ph")) SND.play("shutter");
    else if (el.matches(".ai-add")) SND.play(el.classList.contains("added") ? "sparkle" : "tick");
    else if (el.matches(".face, .qty button, .fuel-btns button, .sw button, .pal button")) SND.play("tick");
    else if (el.matches(".ob-next, .b-btn, .dots button")) SND.play("tap");
    else if (el.matches("#sigClear, #dmClear")) SND.play("page");
    else SND.play("tap");
  });
  root.addEventListener("click", function(e){ if (e.target.closest && e.target.closest(".ph")) SND.play("shutter"); }, true);
  [nameInput, plateInput].forEach(function(el){ el.addEventListener("input", function(){ SND.play("key"); }); });
  [$("#dmCanvas"), $("#sigCanvas")].forEach(function(c){ c.addEventListener("pointerdown", function(){ SND.play("pen"); }); });

  var CUES = [
    [.86, "tap"], [1.02, "whoosh"], [1.28, "pop", 1], [1.4, "pop", 1.15],
    [2, "page"], [2.5, "chime"], [3, "page"], [3.12, "pop", 1], [3.22, "pop", 1.1], [3.32, "pop", 1.2], [3.45, "coin"],
    [4, "page"], [5, "page"], [6, "page"], [6.08, "pen"], [6.46, "pop", 1.3],
    [7, "page"], [7.04, "rec"], [7.48, "sparkle"], [7.52, "pop", 1.1], [7.58, "pop", 1.25], [7.64, "pop", 1.4], [7.74, "chime"],
    [8, "page"], [8.08, "pen"], [8.48, "check"], [8.76, "tap"], [9.02, "success"],
    [9.168, "notify"], [9.36, "pop", .9], [9.456, "pop", 1], [9.552, "pop", 1.1]
  ];
  for (var pi = 0; pi < 8; pi++) CUES.push([4.08 + pi * .055, "tick"]);
  for (var si = 0; si < 10; si++) CUES.push([5.05 + si * .042, "shutter"]);
  var prevT = 0, prevTyped = -1, prevOdo = -1, prevObs = -1;
  function sound(t){
    SND.frame();
    if (t > prevT){
      CUES.forEach(function(c){ if (prevT < c[0] && t >= c[0]) SND.play(c[1], c[2]); });
      var ty = Math.round(state.plate.length * seg(t - 1, .04, .24));
      if (t > 1 && t < 1.3 && ty > prevTyped && !state.plateEdited) SND.play("key");
      prevTyped = ty;
      var od = Math.floor(48250 * easeOut(seg(t - 2, .08, .42)) / 4000);
      if (t > 2 && t < 2.5 && od > prevOdo) SND.play("tick");
      prevOdo = od;
      var ob = Math.floor(OBS.length * seg(t - 7, .06, .44) / 5);
      if (t > 7 && t < 7.46 && ob > prevObs) SND.play("key");
      prevObs = ob;
    } else {
      prevTyped = Math.round(state.plate.length * seg(t - 1, .04, .24));
      prevOdo = Math.floor(48250 * easeOut(seg(t - 2, .08, .42)) / 4000);
      prevObs = Math.floor(OBS.length * seg(t - 7, .06, .44) / 5);
    }
    prevT = t;
  }

  function offsetIn(el, parent){
    var x = 0, y = 0;
    while (el && el !== parent){ x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; }
    return {x: x, y: y};
  }

  function measure(){
    M.vw = innerWidth;
    M.vh = scene.clientHeight || innerHeight;
    M.mobile = M.vw <= 900;
    var o = offsetIn(slot, scene), w = slot.offsetWidth;
    var introTop = clamp(hero.offsetHeight + (M.mobile ? 22 : 40), M.vh * .5, M.vh * .8);
    M.dx = M.vw / 2 - (o.x + w / 2);
    M.dy = introTop - o.y;
    M.top = exp.getBoundingClientRect().top + scrollY;
    M.dist = Math.max(1, exp.offsetHeight - M.vh);
    dmPad.resize();
    sigPad.resize();
    lastT = -1;
  }

  var scopeAttr = root.getAttributeNames().find(function(name){ return name.indexOf("data-astro-cid-") === 0; });
  function applyAstroScope(node){
    if (!scopeAttr || !(node instanceof Element)) return;
    node.setAttribute(scopeAttr, "");
    node.querySelectorAll("*").forEach(function(child){ child.setAttribute(scopeAttr, ""); });
  }
  applyAstroScope(root);
  var scopeObserver = scopeAttr ? new MutationObserver(function(records){
    records.forEach(function(record){ record.addedNodes.forEach(applyAstroScope); });
  }) : null;
  if (scopeObserver) scopeObserver.observe(root, {childList:true, subtree:true});

  var target = 0, current = 0, frameId = 0, inView = true, measureId = 0, lastW = innerWidth, lastH = innerHeight;
  function frame(){
    frameId = 0;
    if (!root.isConnected){ cleanup(); return; }
    target = clamp((scrollY - M.top) / M.dist, 0, 1);
    var smoothing = reduced ? 1 : (window.__lenis ? .5 : .16);
    current += (target - current) * smoothing;
    if (Math.abs(target - current) < .00005) current = target;
    var tt = toT(current * SCROLL_TOTAL);
    render(tt);
    sound(tt);
    if (inView || current !== target) frameId = requestAnimationFrame(frame);
  }
  function wake(){
    if (!frameId) frameId = requestAnimationFrame(frame);
  }
  function queueMeasure(){
    if (measureId) return;
    measureId = requestAnimationFrame(function(){
      measureId = 0;
      measure();
      wake();
    });
  }
  function onResize(){
    var w = innerWidth, h = innerHeight;
    if (w === lastW && Math.abs(h - lastH) < 120) return;
    lastW = w;
    lastH = h;
    queueMeasure();
  }
  var viewObserver = "IntersectionObserver" in window ? new IntersectionObserver(function(entries){
    inView = entries[entries.length - 1].isIntersecting;
    if (inView) wake();
  }, {rootMargin: "200px 0px"}) : null;
  var heroObserver = "ResizeObserver" in window ? new ResizeObserver(queueMeasure) : null;
  if (viewObserver) viewObserver.observe(root);
  if (heroObserver) heroObserver.observe(hero);

  function cleanup(){
    cancelAnimationFrame(frameId);
    cancelAnimationFrame(measureId);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", queueMeasure);
    if (viewObserver) viewObserver.disconnect();
    if (heroObserver) heroObserver.disconnect();
    if (scopeObserver) scopeObserver.disconnect();
    activeRoots.delete(root);
  }

  window.addEventListener("resize", onResize, {passive:true});
  window.addEventListener("load", queueMeasure, {once:true});
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMeasure);
  measure();
  renderCart();
  renderParts();
  renderAI();
  bind();
  setOdo(0);
  setFuel(0);
  setTemp(0);
  wake();
  activeRoots.set(root, cleanup);
  return cleanup;
};

let swapBound = false;
export const initHeroShowcase = () => {
  document.querySelectorAll("[data-guide-hero]").forEach(setupHeroShowcase);
  if (!swapBound){
    swapBound = true;
    document.addEventListener("astro:before-swap", () => {
      document.querySelectorAll("[data-guide-hero]").forEach((root) => activeRoots.get(root)?.());
    });
  }
};
