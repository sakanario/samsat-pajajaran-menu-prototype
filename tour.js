/* SADAYA – Virtual Tour 360°. Data scene ada di data.js (`tour`); penampil memakai Pannellum. */
(function () {
  var T = window.SADAYA && window.SADAYA.tour;
  var $ = function (id) { return document.getElementById(id); };
  if (!T || !window.pannellum) {
    $("tour-load").textContent = "Virtual Tour belum dapat dimuat. Periksa koneksi internet Anda.";
    return;
  }

  var byId = {};
  T.scenes.forEach(function (s) { byId[s.id] = s; });

  // Ponsel tegak: sudut pandang horizontal dipersempit agar atas-bawah foto tidak terlewati.
  function fov() {
    var portrait = window.innerHeight > window.innerWidth;
    return portrait ? { h: 72, max: 82, min: 35 } : { h: 100, max: 110, min: 40 };
  }
  var F = fov();

  var current = null;

  // Tombol pintu: lingkaran dengan panah + label tujuan. Klik = berjalan ke scene tujuan.
  function doorHotspot(div, link) {
    div.classList.add("door");
    div.setAttribute("role", "button");
    div.setAttribute("tabindex", "0");
    div.setAttribute("aria-label", "Pindah ke " + link.label);
    div.innerHTML =
      '<span class="door-ring" aria-hidden="true"></span>' +
      '<span class="door-btn" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 19V6M6.5 11.5L12 6l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '<span class="door-label">' + link.label.replace(/[&<>"]/g, "") + "</span>";
    div.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(link); }
    });
  }

  function sceneConfig(s) {
    return {
      type: "equirectangular",
      panorama: s.image,
      title: s.title,
      haov: 360,
      vaov: s.vaov || 180,
      vOffset: 0,
      yaw: s.yaw || 0,
      pitch: s.pitch || 0,
      hfov: F.h,
      minHfov: F.min,
      maxHfov: F.max,
      // Batas atas-bawah = tepi foto (avoidShowingBackground Pannellum 2.5.6 rusak untuk foto parsial).
      minPitch: s.minPitch != null ? s.minPitch : -(s.vaov || 180) / 2,
      maxPitch: s.maxPitch != null ? s.maxPitch : (s.vaov || 180) / 2,
      hotSpots: (s.links || []).map(function (l) {
        return {
          pitch: l.pitch, yaw: l.yaw, cssClass: "hs",
          createTooltipFunc: doorHotspot, createTooltipArgs: l,
          clickHandlerFunc: function () { go(l); }
        };
      })
    };
  }

  var scenes = {};
  T.scenes.forEach(function (s) { scenes[s.id] = sceneConfig(s); });

  var first = byId[location.hash.slice(1)] ? location.hash.slice(1) : T.first;

  var viewer = pannellum.viewer("pano", {
    "default": {
      firstScene: first,
      sceneFadeDuration: 700,
      autoLoad: true,
      showControls: false,
      compass: false,
      autoRotate: -1.6,
      autoRotateStopDelay: 9000,
      strings: { loadingLabel: "Memuat…", genericWebGLError: "Perangkat Anda tidak mendukung tampilan 360°." }
    },
    scenes: scenes
  });

  // Efek "berjalan": arahkan & zoom ke pintu, lalu pindah scene.
  var busy = false;
  function go(link) {
    if (busy || !byId[link.to]) return;
    busy = true;
    hideHint();
    viewer.stopAutoRotate();
    viewer.lookAt(link.pitch, link.yaw, Math.max(F.min, F.h * 0.55), 650, function () {
      var target = byId[link.to];
      viewer.loadScene(link.to, target.pitch || 0, link.arriveYaw != null ? link.arriveYaw : (target.yaw || 0), F.h);
    });
  }

  function showScene(id) {
    var s = byId[id];
    if (!s) return;
    current = id;
    busy = false;
    $("tour-name").textContent = s.title;
    $("tour-demo").hidden = !s.demo;
    document.title = s.title + " – Virtual Tour 360° – SADAYA";
    try { history.replaceState(null, "", "#" + id); } catch (err) {}
  }

  $("tour-sub").textContent = T.sub || "";
  showScene(first);

  viewer.on("scenechange", function (id) { showScene(id); $("tour-load").hidden = false; });
  viewer.on("load", function () { $("tour-load").hidden = true; });
  viewer.on("error", function () {
    var l = $("tour-load"); l.hidden = false;
    l.textContent = "Foto 360° gagal dimuat. Coba muat ulang halaman.";
  });

  /* Petunjuk geser: hilang saat pengguna mulai menggeser */
  var hint = $("tour-hint");
  function hideHint() { hint.classList.add("gone"); }
  ["mousedown", "touchstart", "pointerdown"].forEach(function (ev) {
    $("pano").addEventListener(ev, hideHint, { passive: true, once: true });
  });
  setTimeout(hideHint, 7000);

  /* Mode gerak ponsel (giroskop). iOS meminta izin lebih dulu. */
  var gyro = $("btn-gyro");
  if ("DeviceOrientationEvent" in window && ("ontouchstart" in window || navigator.maxTouchPoints > 0)) {
    gyro.hidden = false;
    gyro.addEventListener("click", function () {
      if (viewer.isOrientationActive()) {
        viewer.stopOrientation(); gyro.setAttribute("aria-pressed", "false"); return;
      }
      var ask = window.DeviceOrientationEvent.requestPermission;
      var start = function () { viewer.startOrientation(); gyro.setAttribute("aria-pressed", "true"); hideHint(); };
      if (typeof ask === "function") {
        ask().then(function (r) { if (r === "granted") start(); }).catch(function () {});
      } else start();
    });
  }

  /* Layar penuh (tidak tersedia di iPhone) */
  var full = $("btn-full"), tour = $("tour");
  var canFull = tour.requestFullscreen || tour.webkitRequestFullscreen;
  if (canFull) {
    full.hidden = false;
    full.addEventListener("click", function () {
      var on = document.fullscreenElement || document.webkitFullscreenElement;
      if (on) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else canFull.call(tour);
    });
  }

  /* Putar layar: sesuaikan sudut pandang */
  window.addEventListener("resize", function () {
    var n = fov();
    if (n.h === F.h) return;
    F = n;
    viewer.setHfovBounds([F.min, F.max]);
    viewer.setHfov(F.h, false);
  });
})();
