// @ts-nocheck
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const createHeroSound = (root) => {
    var ctx = null, master = null, wetIn = null, on = false, last = {}, budget = 0, unlocked = false;
    function makeIR(sec, decay){
      var len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var c = 0; c < 2; c++){
        var d = buf.getChannelData(c);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay) * (i < 60 ? i / 60 : 1);
      }
      return buf;
    }
    function init(){
      if (ctx) return true;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 3.5; comp.attack.value = .004; comp.release.value = .2;
      master = ctx.createGain(); master.gain.value = .6;
      master.connect(comp); comp.connect(ctx.destination);
      var conv = ctx.createConvolver(); conv.buffer = makeIR(2.8, 3.4);
      var wetOut = ctx.createGain(); wetOut.gain.value = .55;
      var pre = ctx.createBiquadFilter(); pre.type = "highpass"; pre.frequency.value = 180;
      wetIn = ctx.createGain(); wetIn.connect(pre); pre.connect(conv); conv.connect(wetOut); wetOut.connect(master);
      return true;
    }
    function route(node, o){
      var out = node;
      if (o.pan && ctx.createStereoPanner){ var pn = ctx.createStereoPanner(); pn.pan.value = clamp(o.pan, -1, 1); out.connect(pn); out = pn; }
      out.connect(o.bus || master);
      if (o.wet){ var w = ctx.createGain(); w.gain.value = o.wet; out.connect(w); w.connect(wetIn); }
    }
    function env(g, t0, v, a, d, hold){
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(v, t0 + a);
      if (hold) g.gain.setValueAtTime(v, t0 + a + hold);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    }
    function tone(f, d, o){
      o = o || {};
      var t0 = ctx.currentTime + (o.delay || 0), osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = o.type || "sine";
      osc.frequency.setValueAtTime(f, t0);
      if (o.detune) osc.detune.value = o.detune;
      if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t0 + (o.glide || d));
      env(g, t0, o.vol == null ? .15 : o.vol, o.attack || .004, d, o.hold);
      var src = osc;
      if (o.lp){ var f2 = ctx.createBiquadFilter(); f2.type = "lowpass"; f2.Q.value = o.q || .7; f2.frequency.setValueAtTime(o.lp, t0); if (o.lp2) f2.frequency.exponentialRampToValueAtTime(o.lp2, t0 + (o.lpT || d)); osc.connect(f2); src = f2; }
      src.connect(g); route(g, o);
      osc.start(t0); osc.stop(t0 + d + .1);
    }
    var nbuf = null;
    function noise(d, o){
      o = o || {};
      if (!nbuf){
        nbuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        var ch = nbuf.getChannelData(0); for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
      }
      var t0 = ctx.currentTime + (o.delay || 0), src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
      src.buffer = nbuf; src.loop = d > 1.9;
      f.type = o.filter || "bandpass"; f.Q.value = o.q || 1;
      f.frequency.setValueAtTime(o.f0 || 1200, t0);
      if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t0 + (o.fT || d));
      env(g, t0, o.vol == null ? .1 : o.vol, o.attack || .005, d, o.hold);
      src.connect(f); f.connect(g); route(g, o);
      src.start(t0); src.stop(t0 + d + .1);
    }
    var MEL = [587.3, 740, 880, 987.8, 1174.7, 987.8, 880, 740, 659.3, 880, 987.8, 1174.7, 1318.5, 1174.7, 987.8, 880];
    var LIB = {
      tick: function(){ tone(1900, .03, {type: "triangle", vol: .05}); },
      key: function(){ tone(2400 + Math.random() * 500, .025, {type: "triangle", vol: .045}); noise(.02, {filter: "highpass", f0: 3000, vol: .03}); },
      tap: function(){ tone(560, .07, {to: 380, vol: .16}); noise(.015, {filter: "highpass", f0: 2500, vol: .05}); },
      pop: function(p){ var f = 620 * (p || 1); tone(f, .1, {to: f * .38, vol: .14}); },
      page: function(){ noise(.16, {f0: 900, f1: 3200, q: .8, vol: .045, attack: .03}); },
      whoosh: function(){ noise(.55, {f0: 260, f1: 2600, q: .7, vol: .11, attack: .12}); },
      chime: function(){ tone(1318.5, .55, {vol: .1, wet: .2}); tone(1975.5, .65, {vol: .07, delay: .07, wet: .2}); },
      sparkle: function(){ [1568, 2093, 2637, 3136].forEach(function(f, i){ tone(f, .32, {vol: .055, delay: i * .045, wet: .25}); }); },
      coin: function(){ tone(1975.5, .09, {type: "triangle", vol: .09}); tone(2637, .4, {type: "triangle", vol: .09, delay: .075}); },
      shutter: function(){ noise(.045, {filter: "highpass", f0: 1800, vol: .22}); tone(170, .03, {type: "square", vol: .05}); noise(.06, {filter: "highpass", f0: 2600, vol: .16, delay: .07}); },
      pen: function(){ for (var i = 0; i < 5; i++) noise(.07, {f0: 2600 + i * 180, q: 4, vol: .035, delay: i * .08}); },
      rec: function(){ tone(880, .09, {vol: .1}); tone(1318.5, .12, {vol: .1, delay: .1}); },
      check: function(){ tone(987.8, .14, {vol: .1}); tone(1480, .26, {vol: .1, delay: .09}); },
      success: function(){ [523.3, 659.3, 784, 1046.5].forEach(function(f, i){ tone(f, .55, {vol: .1, delay: i * .075, wet: .3}); }); tone(2093, .7, {vol: .04, delay: .3, wet: .4}); },
      notify: function(){ tone(1174.7, .16, {vol: .14}); tone(1568, .28, {vol: .14, delay: .13}); },
    };
    function play(name, arg){
      if (!on || !ctx || ctx.state !== "running" || !LIB[name]) return;
      var now = performance.now();
      var gap = name === "key" || name === "tick" ? 28 : 45;
      if (last[name] && now - last[name] < gap) return;
      if (budget >= 5) return;
      last[name] = now; budget++;
      try { LIB[name](arg); } catch (e) { if (window.console) console.warn("sound", name, e); }
    }
    var btn = root.querySelector("#snd"), btnT = root.querySelector("#sndT");
    function ui(){
      var live = on && unlocked;
      btn.classList.toggle("on", live);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      var english = document.documentElement.lang.toLowerCase().startsWith("en");
      btn.setAttribute("aria-label", on ? (english ? "Disable sound" : "Desactivar sonido") : (english ? "Enable sound" : "Activar sonido"));
      btn.setAttribute("title", on ? (english ? "Disable sound" : "Desactivar sonido") : (english ? "Enable sound effects" : "Activar efectos de sonido"));
      btnT.textContent = live ? (english ? "Sound on" : "Sonido activado") : (english ? "Enable sound" : "Activar sonido");
    }
    function unlock(onReady){
      if (!on || !init()) return false;
      var done = function(){
        unlocked = ctx.state === "running";
        ui();
        if (unlocked && onReady) onReady();
      };
      if (ctx.state !== "running") ctx.resume().then(done, done); else done();
      return true;
    }
    btn.addEventListener("click", function(e){
      e.stopPropagation();
      if (on){
        on = false;
        ui();
        return;
      }
      on = true;
      if (!unlock(function(){ play("chime"); })){
        on = false;
        ui();
        return;
      }
      ui();
    });
    ui();
    return {play: play, frame: function(){ budget = 0; }, isLive: function(){ return on && unlocked; }};
  };

export { createHeroSound };
