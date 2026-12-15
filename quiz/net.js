// Live link between the big screen (host) and phones (players).
// Uses Supabase Realtime broadcast when config.js is filled in; otherwise a BroadcastChannel,
// which only reaches other tabs of the same browser (for testing without Supabase).
window.QuizNet = function (room, onEvent, onStatus) {
  var cfg = window.QUIZ_CONFIG || {};
  var name = "wp-quiz-" + room;
  var EVENTS = ["state", "join", "answer", "hello"];
  var status = function (s) { if (onStatus) onStatus(s); };

  if (cfg.supabaseUrl && cfg.supabaseKey && window.supabase) {
    var sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey, {
      realtime: { params: { eventsPerSecond: 40 } },
    });
    var ch = sb.channel(name, { config: { broadcast: { self: false, ack: false } } });
    EVENTS.forEach(function (ev) {
      ch.on("broadcast", { event: ev }, function (msg) { onEvent(ev, msg.payload); });
    });
    status("connecting");
    ch.subscribe(function (st) {
      if (st === "SUBSCRIBED") status("online");
      else if (st === "CHANNEL_ERROR" || st === "TIMED_OUT") status("offline");
      else if (st === "CLOSED") status("connecting");   // the client reconnects by itself
    });
    return {
      mode: "online",
      send: function (ev, p) { return ch.send({ type: "broadcast", event: ev, payload: p }); },
      close: function () { onEvent = function () {}; onStatus = null; try { sb.removeChannel(ch); } catch (e) {} },
    };
  }

  var bc = new BroadcastChannel(name);
  bc.onmessage = function (e) { onEvent(e.data.ev, e.data.p); };
  setTimeout(function () { status("local"); }, 0);
  return {
    mode: "local",
    send: function (ev, p) { bc.postMessage({ ev: ev, p: p }); },
    close: function () { onEvent = function () {}; onStatus = null; bc.close(); },
  };
};

window.QuizUtil = {
  letters: ["A", "B", "C", "D"],
  esc: function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  },
  store: {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} },
  },
};
