// @ts-nocheck
const activeRoots = new WeakMap();

const setup = (root) => {
  if (activeRoots.has(root)) return;

  var $ = function(s, r){ return (r || root).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r || root).querySelectorAll(s)); };
  var clamp = function(v, a, b){ return Math.min(b, Math.max(a, v)); };
  var lerp = function(a, b, t){ return a + (b - a) * t; };
  var easeOut = function(t){ return 1 - Math.pow(1 - t, 3); };
  var easeInOut = function(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var easeBack = function(t){ var c1 = 1.55, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  var seg = function(t, a, b){ return clamp((t - a) / (b - a), 0, 1); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nav = navigator;
  if ((nav.deviceMemory && nav.deviceMemory <= 2) || (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2)) root.setAttribute("data-lite", "");

  var erp = root, erpScene = $("#erpScene"), constel = $("#constel"), hub = $("#hub"), dash = $("#dash"), shock = $("#shock");
  var erpTitle = $("#erpmTitle");
  if (!erpScene || !constel || !hub || !dash || !erpTitle) return;
  var DASH = [1665, 1141], SCR_AR = 1665 / 1057;
  var listeners = [];

  var WIDGETS = $$(".wg").map(function(el){
    var sp = document.createElement("span");
    sp.className = "spark";
    sp.style.setProperty("--c", el.style.getPropertyValue("--c"));
    constel.appendChild(sp);
    var card = el.firstElementChild;
    if (!reduced && card){
      var move = function(e){
        if (e.pointerType !== "mouse") return;
        var r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", (x * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      };
      var leave = function(){ ["--mx", "--my"].forEach(function(k){ card.style.removeProperty(k); }); };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      listeners.push([el, "pointermove", move], [el, "pointerleave", leave]);
    }
    return {el: el, sp: sp, order: +el.dataset.ord, o: el.dataset.o.split(",").map(Number), rot: +el.dataset.rot};
  });

  function dashPoint(o){
    var W = dash.clientWidth, H = dash.clientHeight, ar = DASH[0] / DASH[1];
    var dw = Math.max(W, H * ar), dh = dw / ar, d = offsetIn(dash, constel);
    return [d.x + clamp(o[0] / DASH[0] * dw, 14, W - 14), d.y + clamp(o[1] / DASH[1] * dh, 14, H - 14)];
  }

  var DSH = (function(){
    var root = $("#dsh"), box = $("#dash");
    var W0 = 1665, H0 = 1141;
    var regional = document.documentElement.dataset;
    var regionalMoney = function(n){ var decimals = Number(regional.moneyDecimals); return regional.moneySymbol + (n * Number(regional.moneyFactor)).toLocaleString(regional.numberLocale, {minimumFractionDigits: decimals, maximumFractionDigits: decimals}); };
    var MONEY = function(n){ if (regional.moneySymbol) return regionalMoney(n); return "₡" + (Math.round(n * 100) / 100).toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2}); };
    var MONEY0 = function(n){ if (regional.moneySymbol) return regionalMoney(n); return "₡" + Math.round(n).toLocaleString("en-US") + ".00"; };
    var pad = function(n){ return ("0" + n).slice(-2); };
    var now = new Date(), MM = pad(now.getMonth() + 1), YY = now.getFullYear(), TODAY = pad(now.getDate()) + " / " + MM + " / " + YY;
    var eOut = function(t){ return t === 1 ? 1 : 1 - Math.pow(2, -10 * t); };
    var eIO = function(t){ return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    function anim(dur, step, delay, ease){
      ease = ease || eOut;
      if (reduced) dur = 1;
      var t0 = performance.now() + (delay || 0);
      return new Promise(function(res){
        function f(n){ if (n < t0){ requestAnimationFrame(f); return; } var p = clamp((n - t0) / dur, 0, 1); step(ease(p), p); if (p < 1) requestAnimationFrame(f); else res(); }
        requestAnimationFrame(f);
      });
    }
    function wait(ms){ return new Promise(function(r){ setTimeout(r, reduced ? 0 : ms); }); }
    function mkSeries(total, cr, pe){
      var c = total.map(function(v, i){ return Math.round(v * (cr + (((i * 37) % 9) - 4) / 100)); });
      return {t: total, c: c, g: total.map(function(v, i){ return v - c[i]; }), pe: total.map(function(){ return pe; })};
    }
    var DAYS = [1, 2, 5, 6, 7, 8, 12, 13, 15, 16].map(function(d){ return pad(d) + "/" + MM; });
    var PER = {
      hoy: {grp: "Hora", d1: TODAY, d2: TODAY, x: ["8:00", "9:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"],
        s: mkSeries([12500, 28400, 46200, 31800, 18900, 52600, 39400, 24800, 21300, 15600], .34, 9000),
        v: [262100, 5, 24330, 1], trend: -4.3, meta: 300000, pay: [18500, 1, 0, 0], cob: [64200, 2, 0, 0], docs: 6, prod: "4.1k"},
      mes: {grp: "Día", d1: "01 / " + MM + " / " + YY, d2: TODAY, x: DAYS,
        s: mkSeries([182400, 96300, 1243800, 74100, 168500, 412700, 236900, 118200, 205400, 131600], .3, 62000),
        v: [4492811.77, 58, 369538.63, 7], trend: 18.2, meta: 6000000, pay: [356500, 4, 29740.10, 1], cob: [1106552.47, 9, 142378.08, 2], docs: 65, prod: "4.1k"},
      ano: {grp: "Mes", d1: "01 / 01 / " + YY, d2: TODAY, x: ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct"],
        s: mkSeries([3210400, 3684900, 4123700, 3548200, 4386100, 4892300, 4215800, 4637400, 5023900, 3591200], .42, 2850000),
        v: [37806531.40, 612, 3467379.45, 98], trend: 32.6, meta: 48000000, pay: [1946200, 21, 234260.30, 6], cob: [5102314.62, 48, 733905.53, 11], docs: 742, prod: "4.3k"}
    };
    var ROT = ["mes", "ano", "hoy"];

    var N = {};
    $$("[data-n]", root).forEach(function(el){ N[el.dataset.n] = {el: el, v: 0}; });
    function fmtFor(k){
      if (k.indexOf("kv") === 0) return MONEY;
      if (k.indexOf("ch") === 0) return function(v){ return Math.abs(v).toFixed(1) + "%"; };
      if (k === "docs") return function(v){ return Math.round(v).toString(); };
      return function(v){ return v; };
    }
    var DOCI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M7 3h7l4 4v14H7zM14 3v4h4M9.5 12h5M9.5 16h5"/></svg>';
    var CHKI = '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var CLKI = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
    var F = {};
    function footRow(id, parts){
      var el = $("#" + id), html = "";
      parts.forEach(function(p, i){
        html += '<span class="dt" style="background:' + p.c + '"></span><span class="lbx">' + p.l + '</span><b data-f="' + i + '">' + MONEY(0) + '</b><span class="n">' + p.ic + '<span data-fn="' + i + '">0</span></span>';
      });
      el.innerHTML = html;
      F[id] = {m: $$("[data-f]", el).map(function(e){ return {el: e, v: 0}; }), n: $$("[data-fn]", el).map(function(e){ return {el: e, v: 0}; }), pct: parts.map(function(p){ return !!p.pct; })};
    }
    footRow("dF1", [{c: "#3DAF68", l: "Cont.", ic: DOCI}, {c: "#3B6FE0", l: "Créd.", ic: DOCI}]);
    footRow("dF2", [{c: "#3DAF68", l: "", ic: CHKI, pct: 1}, {c: "#3B6FE0", l: "Pend.", ic: CLKI, pct: 1}]);
    footRow("dF3", [{c: "#3DAF68", l: "Al día", ic: DOCI}, {c: "#E5484D", l: "Venc.", ic: DOCI}]);
    footRow("dF4", [{c: "#3DAF68", l: "Vig.", ic: DOCI}, {c: "#E5484D", l: "+30d", ic: DOCI}]);
    var BARS = ["dB1a", "dB1b", "dB2a", "dB3a", "dB3b", "dB4a", "dB4b"].reduce(function(o, id){ o[id] = {el: $("#" + id), v: 0}; return o; }, {});

    function targets(D){
      var ven = D.v[0] + D.v[2], s1 = D.v[0] / ven * 100;
      var av = Math.min(100, ven / D.meta * 100);
      var pay = D.pay[0] + D.pay[2], sp = pay ? D.pay[0] / pay * 100 : 100;
      var cob = D.cob[0] + D.cob[2], sc = cob ? D.cob[0] / cob * 100 : 100;
      return {
        n: {kv1: ven, ch1: D.trend, kv2: D.meta, ch2: av, kv3: pay, ch3: sp, kv4: cob, ch4: sc, docs: D.docs},
        t: {kd1: s1.toFixed(3) + "% / " + (100 - s1).toFixed(3) + "%", kd2: av.toFixed(1) + "% / " + (100 - av).toFixed(1) + "%", kd3: sp.toFixed(1) + "% / " + (100 - sp).toFixed(1) + "%", kd4: sc.toFixed(1) + "% / " + (100 - sc).toFixed(1) + "%"},
        b: {dB1a: s1, dB1b: 100 - s1, dB2a: av, dB3a: sp, dB3b: 100 - sp, dB4a: sc, dB4b: 100 - sc},
        f: {dF1: [[D.v[0], D.v[1]], [D.v[2], D.v[3]]], dF2: [[ven, av], [Math.max(0, D.meta - ven), 100 - av]], dF3: [[D.pay[0], D.pay[1]], [D.pay[2], D.pay[3]]], dF4: [[D.cob[0], D.cob[1]], [D.cob[2], D.cob[3]]]},
        neg: D.trend < 0
      };
    }
    function applyNums(T, dur, delay, from0){
      var k1 = $("#dK1"), ch1 = $("#dChip1");
      k1.classList.toggle("k-neg", T.neg); k1.classList.toggle("k-pos", !T.neg);
      ch1.classList.toggle("k-dn", T.neg); ch1.classList.toggle("k-up", !T.neg);
      ch1.firstElementChild.style.transform = T.neg ? "" : "scaleY(-1)";
      $("#dK3").classList.add("k-pos"); $("#dK4").classList.add("k-pos");
      var start = {};
      Object.keys(T.n).forEach(function(k){ start[k] = from0 ? 0 : N[k].v; });
      var fs = {};
      Object.keys(T.f).forEach(function(id){ fs[id] = F[id].m.map(function(x, i){ return [from0 ? 0 : x.v, from0 ? 0 : F[id].n[i].v]; }); });
      var bs = {};
      Object.keys(T.b).forEach(function(id){ bs[id] = from0 ? 0 : BARS[id].v; });
      Object.keys(T.t).forEach(function(k){ setTimeout(function(){ N[k].el.textContent = T.t[k]; }, reduced ? 0 : delay + dur * .35); });
      return anim(dur, function(e){
        Object.keys(T.n).forEach(function(k){ var v = start[k] + (T.n[k] - start[k]) * e; N[k].v = v; N[k].el.textContent = fmtFor(k)(v); });
        Object.keys(T.f).forEach(function(id){
          F[id].m.forEach(function(x, i){
            var a = fs[id][i], tv = T.f[id][i];
            x.v = a[0] + (tv[0] - a[0]) * e; x.el.textContent = MONEY(x.v);
            var nv = a[1] + (tv[1] - a[1]) * e; F[id].n[i].v = nv;
            F[id].n[i].el.textContent = F[id].pct[i] ? nv.toFixed(1) + "%" : Math.round(nv);
          });
        });
      }, delay).then(function(){
        Object.keys(T.n).forEach(function(k){ N[k].v = T.n[k]; });
      }).then(function(){}), anim(dur * 1.1, function(e){
        Object.keys(T.b).forEach(function(id){ var v = bs[id] + (T.b[id] - bs[id]) * e; BARS[id].v = v; BARS[id].el.style.width = v + "%"; });
      }, delay + 120, eIO);
    }

    var svg = $("#dSvg"), X0 = 232, DX = 140.75, Y0 = 309, YT = 62, XL = 162, XR = 1569;
    var GY = [-1, 0, 1, 2, 3, 4, 5].map(function(k){ return Y0 - k * (Y0 - YT) / 5; });
    (function grid(){
      var g = "";
      GY.forEach(function(y, i){ g += '<line x1="' + XL + '" x2="' + XR + '" y1="' + y + '" y2="' + y + '" stroke="' + (i === 1 ? "#C9CED8" : "#ECEFF4") + '" stroke-width="' + (i === 1 ? 1.4 : 1) + '"/>'; });
      for (var i = 0; i < 10; i++){ var x = X0 + i * DX; g += '<line x1="' + x + '" x2="' + x + '" y1="' + (Y0 - 4) + '" y2="' + (Y0 + 4) + '" stroke="#C9CED8"/>'; }
      $("#dGrid").innerHTML = g;
      $("#dYl").innerHTML = GY.map(function(y){ return '<text x="149" y="' + (y + 4.5) + '" text-anchor="end">' + MONEY(0) + '</text>'; }).join("");
      $("#dXl").innerHTML = new Array(10).join(",").split(",").map(function(_, i){ return '<text x="' + (X0 + i * DX) + '" y="378" text-anchor="middle"></text>'; }).join("");
      var pts = "";
      ["c", "g", "pe", "t"].forEach(function(k){
        for (var i = 0; i < 10; i++){
          if (k === "t") pts += '<circle class="dpt pk-t" data-i="' + i + '" r="3.6" fill="#2F5BD8" stroke="#fff" stroke-width="1.6"/>';
          else if (k === "pe") pts += '<circle class="dpt pk-pe" data-i="' + i + '" r="3.6" fill="#fff" stroke="#D94040" stroke-width="1.6"/>';
          else pts += '<circle class="dpt pk-' + k + '" data-i="' + i + '" r="2.6" fill="' + (k === "c" ? "#F0A030" : "#2E9E55") + '"/>';
        }
      });
      $("#dPts").innerHTML = pts;
    })();
    var yTexts = $$("#dYl text"), xTexts = $$("#dXl text"), PT = {t: $$(".pk-t"), c: $$(".pk-c"), g: $$(".pk-g"), pe: $$(".pk-pe")};
    function niceMax(m){
      m *= 1.04;
      var p = Math.pow(10, Math.floor(Math.log10(m))), steps = [1, 1.5, 2, 2.5, 3, 5, 6, 7.5, 10];
      for (var i = 0; i < steps.length; i++) if (steps[i] * p >= m) return steps[i] * p;
      return 10 * p;
    }
    function toY(arr, M){ return arr.map(function(v){ return Y0 - v / M * (Y0 - YT); }); }
    function smooth(ys){
      var P = ys.map(function(y, i){ return [X0 + i * DX, y]; }), d = "M" + P[0][0].toFixed(1) + " " + P[0][1].toFixed(1);
      for (var i = 0; i < P.length - 1; i++){
        var p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
        d += "C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + " " + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + " " + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + " " + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
      }
      return d;
    }
    var cur = null;
    function draw(S){
      var dt = smooth(S.t);
      $("#dT").setAttribute("d", dt);
      $("#dArea").setAttribute("d", dt + "L" + (X0 + 9 * DX) + " " + Y0 + "L" + X0 + " " + Y0 + "Z");
      $("#dC").setAttribute("d", smooth(S.c));
      $("#dG").setAttribute("d", smooth(S.g));
      $("#dPE").setAttribute("d", "M" + X0 + " " + S.pe[0].toFixed(1) + "L" + (X0 + 9 * DX) + " " + S.pe[9].toFixed(1));
      ["t", "c", "g", "pe"].forEach(function(k){ PT[k].forEach(function(c, i){ c.setAttribute("cx", X0 + i * DX); c.setAttribute("cy", S[k][i].toFixed(1)); }); });
      var lbl = $("#dPEl"); lbl.setAttribute("transform", "translate(0 " + (S.pe[0] - 8.5).toFixed(1) + ")");
    }
    function chartTarget(D){
      var M = niceMax(Math.max.apply(null, D.s.t));
      return {M: M, S: {t: toY(D.s.t, M), c: toY(D.s.c, M), g: toY(D.s.g, M), pe: toY(D.s.pe, M)}};
    }
    function setLabels(D, M){
      yTexts.forEach(function(t, i){ t.textContent = MONEY0((i - 1) * M / 5).replace("₡-", "₡-"); });
      xTexts.forEach(function(t, i){ t.textContent = D.x[i]; });
      $("#dGrp").textContent = D.grp;
    }
    function reveal(){
      var r = $("#dClipR"), scan = $("#dScan"), allPts = PT.t.concat(PT.c, PT.g, PT.pe);
      allPts.forEach(function(c){ c.classList.remove("on"); });
      return anim(1500, function(e){
        var w = XL - 20 + (XR - XL + 60) * e;
        r.setAttribute("width", w.toFixed(1));
        scan.setAttribute("x", (w - 1).toFixed(1));
        scan.setAttribute("opacity", e < .98 ? .9 : 0);
        allPts.forEach(function(c){ if (!c.classList.contains("on") && +c.getAttribute("cx") < w) c.classList.add("on"); });
      }, 0, eIO);
    }
    function morph(T){
      var from = cur;
      return anim(950, function(e){
        var S = {};
        ["t", "c", "g", "pe"].forEach(function(k){ S[k] = from[k].map(function(y, i){ return y + (T.S[k][i] - y) * e; }); });
        draw(S);
      }, 0, eIO).then(function(){ cur = T.S; });
    }

    var seg = $("#dSeg"), ind = $("#dInd"), curKey = "mes";
    function setPeriod(k, instant){
      curKey = k;
      var on = null;
      $$("span[data-k]", seg).forEach(function(sp){ var a = sp.dataset.k === k; sp.classList.toggle("on", a); if (a) on = sp; });
      if (instant) ind.style.transition = "none";
      ind.style.left = on.offsetLeft + "px"; ind.style.width = on.offsetWidth + "px";
      if (instant){ void ind.offsetWidth; ind.style.transition = ""; }
      var D = PER[k];
      [["dD1", D.d1], ["dD2", D.d2]].forEach(function(a){
        var el = $("#" + a[0]); if (el.textContent === a[1]) return;
        el.classList.add("flip"); setTimeout(function(){ el.textContent = a[1]; el.classList.remove("flip"); }, reduced ? 0 : 220);
      });
    }
    function progressBar(dur){
      var pb = $("#dProg");
      pb.style.transition = "none"; pb.style.opacity = 1; pb.style.transform = "scaleX(0)"; void pb.offsetWidth;
      pb.style.transition = "transform " + dur + "ms cubic-bezier(.3,.7,.2,1)"; pb.style.transform = "scaleX(1)";
      setTimeout(function(){ pb.style.transition = "opacity .4s"; pb.style.opacity = 0; }, reduced ? 0 : dur + 80);
    }
    function pressGo(){ var g = $("#dGo"); g.classList.add("press"); setTimeout(function(){ g.classList.remove("press"); }, 220); }

    var busy = false, loaded = false, active = false, ri = 0, gen = 0;
    function load(first, key){
      if (busy) return;
      busy = true; var my = ++gen;
      key = key || (first ? "mes" : ROT[(ri = (ri + 1) % ROT.length)]);
      if (key !== "mes" || !first) ri = Math.max(0, ROT.indexOf(key));
      var D = PER[key], T = targets(D), C = chartTarget(D);
      setPeriod(key, first);
      pressGo();
            if (first){
        root.classList.add("loading");
        progressBar(800);
        $("#dClipR").setAttribute("width", 0);
        cur = C.S; draw(cur); setLabels(D, C.M);
        $("#dYl").classList.add("fade"); $("#dXl").classList.add("fade");
        wait(820).then(function(){
          if (my !== gen) return;
          root.classList.remove("loading");
          $("#dYl").classList.remove("fade"); $("#dXl").classList.remove("fade");
          applyNums(T, 1300, 0, true);
          $("#dProd").textContent = D.prod;
          return wait(150).then(reveal);
        }).then(function(){ if (my === gen) busy = false; });
      } else {
        progressBar(480);
        root.classList.add("dim");
        $("#dYl").classList.add("fade"); $("#dXl").classList.add("fade");
        wait(430).then(function(){
          if (my !== gen) return;
          root.classList.remove("dim");
          setLabels(D, C.M);
          $("#dYl").classList.remove("fade"); $("#dXl").classList.remove("fade");
          $("#dProd").textContent = D.prod;
          applyNums(T, 900, 0, false);
          return morph(C);
        }).then(function(){ if (my === gen) busy = false; });
      }
      loaded = true;
    }
    function reset(){
      gen++; busy = false; loaded = false; ri = 0;
      root.classList.add("loading");
      $("#dClipR").setAttribute("width", 0);
      Object.keys(N).forEach(function(k){ N[k].v = 0; });
      Object.keys(BARS).forEach(function(id){ BARS[id].v = 0; BARS[id].el.style.width = "0%"; });
      setPeriod("mes", true);
    }
    $$("span[data-k]", seg).forEach(function(sp){
      sp.addEventListener("click", function(){ var k = sp.dataset.k; if (PER[k] && loaded && !busy && k !== curKey) load(false, k); });
    });
    $("#dGo").addEventListener("click", function(){ if (loaded && !busy){ var k = curKey; busy = false; load(false, k); } });

    function fit(){
      var Wb = box.clientWidth, Hb = box.clientHeight; if (!Wb) return;
      var k = Math.max(Wb / W0, Hb / H0);
      root.style.transform = "translateX(" + ((Wb - W0 * k) / 2).toFixed(2) + "px) scale(" + k.toFixed(5) + ")";
      if (!loaded) setPeriod(curKey, true);
    }
    var inView = false;
    var dshObs = null;
    if ("IntersectionObserver" in window){
      dshObs = new IntersectionObserver(function(en){ en.forEach(function(x){ inView = x.isIntersecting; if (inView && E.flow && !loaded) load(true); active = inView && (E.flow || lastQd >= .2); }); }, {threshold: .25});
      dshObs.observe(box);
    }
    var lastQd = 0;
    function progress(q){
      lastQd = q;
      if (!loaded && q >= .2) load(true);
      else if (loaded && q < .04) reset();
      active = inView && q >= .2;
    }
    var rotTimer = setInterval(function(){
      if (reduced || !loaded || busy || document.hidden || !active) return;
      load(false);
    }, 6500);
    setPeriod("mes", true);
    return {fit: fit, progress: progress, destroy: function(){ clearInterval(rotTimer); if (dshObs) dshObs.disconnect(); gen++; }};
  })();

  var E = {flow: false, top: 0, dist: 1, vh: 0, titleY0: 0, titleY1: 0, hubC: [0, 0]};
  function offsetIn(el, root){ var x = 0, y = 0; while (el && el !== root){ x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent; } return {x: x, y: y}; }
  function measureErp(){
    E.flow = innerWidth <= 900 || reduced;
    E.vh = erpScene.clientHeight || innerHeight;
    E.top = erp.getBoundingClientRect().top + scrollY;
    E.dist = Math.max(1, erp.offsetHeight - E.vh);
    erp.classList.toggle("flow", E.flow);
    hub.style.width = ""; hub.style.height = ""; hub.style.removeProperty("--bz");
    $("#cMid").style.gridTemplateColumns = "";
    if (!E.flow){
      var mid = $("#cMid"), mh = mid.clientHeight, mw = mid.clientWidth;
      var sideW = Math.round(clamp(mw * .17, 160, 210));
      var bz = clamp(Math.round(mh * .026), 7, 14), hh = mh;
      var hw = (hh - 2 * bz - 6) * SCR_AR + 2 * bz + 6, maxW = mw - 2 * sideW - clamp(mw * .05, 48, 80);
      if (hw > maxW){ hw = maxW; hh = (hw - 2 * bz - 6) / SCR_AR + 2 * bz + 6; }
      mid.style.gridTemplateColumns = sideW + "px minmax(0, 1fr) " + sideW + "px";
      hub.style.setProperty("--bz", bz + "px");
      hub.style.width = Math.round(hw) + "px"; hub.style.height = Math.round(hh) + "px";
    }
    DSH.fit();
    if (E.flow){
      WIDGETS.forEach(function(w){ w.el.style.transform = ""; w.el.style.opacity = ""; });
      hub.style.transform = ""; hub.style.opacity = ""; erpTitle.style.transform = ""; erpTitle.style.opacity = "";
      var hb = offsetIn(hub, constel), hx = hb.x + hub.offsetWidth / 2, hy = hb.y + hub.offsetHeight / 2;
      WIDGETS.forEach(function(w, i){
        var r = offsetIn(w.el, constel), wx = r.x + w.el.offsetWidth / 2, wy = r.y + w.el.offsetHeight / 2;
        w.el.style.setProperty("--ox", Math.round((hx - wx) * .5) + "px");
        w.el.style.setProperty("--oy", Math.round((hy - wy) * .35) + "px");
        w.el.style.setProperty("--r", w.rot + "deg");
        w.el.style.setProperty("--d", (i * .045).toFixed(3) + "s");
      });
      return;
    }
    var cTop = constel.offsetTop;
    var h2h = erpTitle.offsetHeight;
    E.h2h = h2h;
    E.titleY0 = Math.max(90, E.vh / 2 - h2h / 2 - 10);
    E.titleY1 = 82;
    E.sF = Math.min(.42, Math.max(.22, (cTop - 82 - 40) / h2h));
    var hubO = offsetIn(hub, constel);
    E.hubC = [hubO.x + hub.offsetWidth / 2, hubO.y + hub.offsetHeight / 2];
    var cRect = constel.getBoundingClientRect(), sRect = erpScene.getBoundingClientRect();
    shock.style.left = (cRect.left - sRect.left + E.hubC[0]) + "px";
    shock.style.top = (cTop + E.hubC[1]) + "px";
    WIDGETS.forEach(function(w){
      var o = w.el, ox = o.offsetLeft + o.offsetWidth / 2, oy = o.offsetTop + o.offsetHeight / 2;
      var pt = dashPoint(w.o);
      w.dx = pt[0] - ox; w.dy = pt[1] - oy;
      w.pan = clamp((ox / Math.max(1, constel.offsetWidth)) * 2 - 1, -1, 1) * .8;
      w.sp.style.left = pt[0] + "px"; w.sp.style.top = pt[1] + "px";
    });
    lastQ = -1;
  }
  var lastQ = -1;
  function renderErp(q){
    if (E.flow) return;
    DSH.progress(q);
    if (Math.abs(q - lastQ) < .0004) return;
    lastQ = q;
    var tq = easeInOut(seg(q, .08, .3));
    var y = lerp(E.titleY0, E.titleY1, tq), sc = lerp(1, E.sF, tq);
    erpTitle.style.transform = "translate3d(0," + y.toFixed(1) + "px,0) scale(" + sc.toFixed(4) + ")";
    erpTitle.style.opacity = (1 - easeInOut(seg(q, .15, .3))).toFixed(3);
    var hq = easeBack(seg(q, .12, .28));
    hub.style.opacity = seg(q, .12, .2).toFixed(3);
    hub.style.transform = "scale(" + lerp(.7, 1, hq).toFixed(4) + ")";
    var sq = seg(q, .26, .46);
    shock.style.opacity = (sq > 0 && sq < 1 ? (1 - sq) * .9 : 0).toFixed(3);
    shock.style.transform = "scale(" + lerp(.3, 4.2, easeOut(sq)).toFixed(3) + ")";
    WIDGETS.forEach(function(w){
      var st = .28 + w.order * .014, p = seg(q, st, st + .2), e = easeBack(p);
      var sk = seg(q, st - .03, st + .07);
      w.sp.style.opacity = (sk > 0 && sk < 1 ? Math.sin(sk * Math.PI) : 0).toFixed(3);
      w.sp.style.transform = "scale(" + lerp(.4, 1.8, sk).toFixed(3) + ")";
      w.el.style.opacity = clamp(p * 3, 0, 1).toFixed(3);
      w.el.style.transform = "translate3d(" + (w.dx * (1 - e)).toFixed(1) + "px," + (w.dy * (1 - e)).toFixed(1) + "px,0) scale(" + lerp(.12, 1, e).toFixed(4) + ") rotate(" + (w.rot * (1 - e)).toFixed(2) + "deg)";
      w.el.style.pointerEvents = p > .9 ? "auto" : "none";
      w.el.style.willChange = p > 0 && p < 1 ? "transform, opacity" : "auto";
    });
  }

  var flowObs = "IntersectionObserver" in window ? new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if (en.isIntersecting && E.flow){ erp.classList.remove("pre"); flowObs.disconnect(); } });
  }, {threshold: .12}) : null;

  var eTarget = 0, eCurrent = 0, frameId = 0, inScene = true, measureId = 0;
  function frame(){
    frameId = 0;
    if (!root.isConnected){ cleanup(); return; }
    eTarget = clamp((scrollY - E.top) / E.dist, 0, 1);
    var k = reduced ? 1 : (window.__lenis ? .5 : .16);
    eCurrent += (eTarget - eCurrent) * k;
    if (Math.abs(eTarget - eCurrent) < .00005) eCurrent = eTarget;
    renderErp(eCurrent);
    if (inScene || eCurrent !== eTarget) frameId = requestAnimationFrame(frame);
  }
  function wake(){ if (!frameId) frameId = requestAnimationFrame(frame); }
  function measure(){
    if (measureId) return;
    measureId = requestAnimationFrame(function(){ measureId = 0; measureErp(); wake(); });
  }

  var sceneObs = new IntersectionObserver(function(entries){
    inScene = entries[entries.length - 1].isIntersecting;
    if (inScene){ measureErp(); wake(); }
  }, {rootMargin: "200px 0px"});

  function cleanup(){
    cancelAnimationFrame(frameId);
    cancelAnimationFrame(measureId);
    sceneObs.disconnect();
    if (flowObs) flowObs.disconnect();
    DSH.destroy();
    window.removeEventListener("resize", measure);
    window.removeEventListener("load", measure);
    listeners.forEach(function(l){ l[0].removeEventListener(l[1], l[2]); });
    activeRoots.delete(root);
  }

  window.addEventListener("resize", measure);
  window.addEventListener("load", measure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  erp.classList.add("pre");
  measureErp();
  if (flowObs) flowObs.observe(constel);
  sceneObs.observe(root);
  wake();
  activeRoots.set(root, cleanup);
};

let swapBound = false;

export const initErpModulos = () => {
  document.querySelectorAll("[data-erp-modulos]").forEach(setup);
  if (swapBound) return;
  swapBound = true;
  document.addEventListener("astro:before-swap", () => {
    document.querySelectorAll("[data-erp-modulos]").forEach((root) => activeRoots.get(root)?.());
  });
};
