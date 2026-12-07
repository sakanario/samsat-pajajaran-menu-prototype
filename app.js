/* SADAYA – merender halaman dari data.js. Tanpa build step.
   Ikon dibuat sebagai SVG inline; ornamen awan memakai gambar di img/awan/. */
(function () {
  var D = window.SADAYA;
  var page = document.body.getAttribute("data-page");
  var app = document.getElementById("app");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  // **tebal** -> <strong>
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"); }
  function n(v) { return Math.round(v * 10) / 10; }

  /* ---------- Gradien bersama (sprite tersembunyi) ---------- */
  var DEFS =
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa3f7"/><stop offset="1" stop-color="#1655c2"/></linearGradient>' +
    '<linearGradient id="gY" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdc55"/><stop offset="1" stop-color="#f4a600"/></linearGradient>' +
    '<linearGradient id="gL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f9ff"/><stop offset="1" stop-color="#c6e0fb"/></linearGradient>' +
    '<linearGradient id="gG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe08a"/><stop offset="1" stop-color="#16a84a"/></linearGradient>' +
    '<linearGradient id="gGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3d27a"/><stop offset=".5" stop-color="#c9932e"/><stop offset="1" stop-color="#e9c165"/></linearGradient>' +
    '<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5db2f1"/><stop offset=".7" stop-color="#bfe3fb"/><stop offset="1" stop-color="#e6f4ff"/></linearGradient>' +
    '<linearGradient id="gArch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3d52"/><stop offset="1" stop-color="#6d7f93"/></linearGradient>' +
    '<linearGradient id="gGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9c1cb"/><stop offset="1" stop-color="#eef1f4"/></linearGradient>' +
    "</defs></svg>";

  /* ---------- Ornamen mega mendung ----------
     Awan memakai gambar di img/awan/ (PNG transparan -> WebP). */
  var AWAN = "img/awan/";
  function awan(file, cls) {
    return '<img class="awan ' + cls + '" src="' + AWAN + file + '.webp" alt="" aria-hidden="true" decoding="async">';
  }

  function svgWrap(cls, vb, body, par) {
    return '<svg class="' + cls + '" viewBox="' + vb + '" preserveAspectRatio="' + (par || "xMidYMax meet") +
      '" aria-hidden="true" focusable="false">' + body + "</svg>";
  }

  // Pita awan di bawah header: gelombang kuning + awan kiri & kanan
  function heroBand() {
    var body =
      '<path d="M0 64C70 40 140 46 210 64S330 84 400 52V100H0z" fill="#8ccaf7" opacity=".55"/>' +
      '<path d="M0 74C80 54 150 60 220 76S340 92 400 66V100H0z" fill="#e4f2ff"/>' +
      '<path d="M0 74C80 54 150 60 220 76S340 92 400 66" fill="none" stroke="#f7c51e" stroke-width="4.5" stroke-linecap="round"/>';
    return svgWrap("hero-band", "0 0 400 100", body) +
      awan("awan-gunung", "aw-hero-l") + awan("awan-sudut", "aw-hero-r");
  }

  function heroTopCloud() {
    return awan("awan-sudut", "aw-hero-top");
  }

  // Pita awan di atas footer
  function footBand() {
    var body =
      '<path d="M0 66C70 52 140 56 210 68S330 78 400 60V80H0z" fill="#0f47a8"/>' +
      '<path d="M0 66C70 52 140 56 210 68S330 78 400 60" fill="none" stroke="#f7c51e" stroke-width="4" stroke-linecap="round"/>';
    return '<div class="foot-deco"><div class="aw-foot-strip" aria-hidden="true"></div>' +
      awan("awan-gunung", "aw-foot-l") + awan("awan-gunung", "aw-foot-r") +
      svgWrap("foot-band", "0 0 400 80", body) + "</div>";
  }

  function footBottomClouds() {
    return '<div class="foot-clouds" aria-hidden="true"></div>';
  }

  /* ---------- Ilustrasi gedung (placeholder sampai foto tersedia) ---------- */
  function buildingArt() {
    var s = '<rect width="300" height="180" fill="url(#gSky)"/>' +
      '<g fill="#fff" opacity=".75"><ellipse cx="70" cy="34" rx="26" ry="7"/><ellipse cx="92" cy="30" rx="16" ry="6"/><ellipse cx="230" cy="18" rx="22" ry="5"/></g>' +
      // bukit & pepohonan jauh
      '<path d="M0 118C30 96 60 104 90 98S150 92 170 104V140H0z" fill="#5f9f6a"/>' +
      '<g fill="#3f8a4f"><circle cx="18" cy="112" r="14"/><circle cx="40" cy="106" r="15"/><circle cx="64" cy="110" r="12"/><circle cx="96" cy="102" r="13"/><circle cx="124" cy="98" r="12"/></g>' +
      // sayap kiri (arcade panjang, perspektif)
      '<path d="M30 112L150 92V100L30 118z" fill="#c9d1db"/><path d="M30 118L150 100V142L30 136z" fill="#fbfdff"/>';
    var xs = [138, 120, 103, 88, 74, 61, 49, 38], ws = [14, 13, 12, 11, 10, 9, 8, 7];
    xs.forEach(function (x, i) {
      var w = ws[i], base = 142 - (150 - x) * 0.05, top = 103 + (150 - x) * 0.11, h = base - top - 4;
      s += '<path d="M' + n(x - w / 2) + " " + n(base) + "V" + n(top + w / 2) + "A" + n(w / 2) + " " + n(w / 2) + " 0 0 1 " + n(x + w / 2) + " " + n(top + w / 2) + "V" + n(base) + 'z" fill="url(#gArch)" opacity="' + (0.95 - i * 0.05) + '"/>';
      if (h < 0) s += "";
    });
    // blok kanan dua lantai
    s += '<path d="M146 60L176 40L300 34V58z" fill="#d6dce4"/><path d="M146 60L176 40L300 34" fill="none" stroke="#a7b2bf" stroke-width="2"/>' +
      '<rect x="148" y="58" width="152" height="40" fill="#fdfeff"/><rect x="148" y="96" width="152" height="4" fill="#dfe6ee"/>';
    for (var i = 0; i < 6; i++) {
      var wx = 158 + i * 24;
      s += '<path d="M' + wx + ' 90V74a8 8 0 0 1 16 0V90z" fill="#5d7a99"/><path d="M' + (wx + 8) + " 67V90M" + wx + " 80H" + (wx + 16) + '" stroke="#e8f0f8" stroke-width="1.4"/>';
    }
    s += '<rect x="148" y="100" width="152" height="44" fill="#fbfdff"/>';
    for (var j = 0; j < 5; j++) {
      var ax = 156 + j * 30;
      s += '<path d="M' + ax + ' 144V118a12 12 0 0 1 24 0V144z" fill="url(#gArch)"/>';
    }
    s += '<rect x="148" y="100" width="152" height="3" fill="#e3e9f0"/>' +
      // halaman paving
      '<path d="M0 138L300 140V180H0z" fill="url(#gGround)"/>' +
      '<path d="M0 152H300M0 166H300" stroke="#fff" stroke-opacity=".5" stroke-width="1"/>' +
      // pepohonan depan
      '<g><rect x="20" y="128" width="3" height="16" fill="#6b4f2a"/><circle cx="21.5" cy="122" r="11" fill="#2f8a45"/><circle cx="15" cy="127" r="7" fill="#3d9b52"/>' +
      '<rect x="128" y="130" width="3" height="14" fill="#6b4f2a"/><circle cx="129.5" cy="126" r="8" fill="#3d9b52"/>' +
      '<rect x="210" y="132" width="2.5" height="12" fill="#6b4f2a"/><path d="M211 132c-8-2-12 2-14 5 4-4 9-3 14-5zm0 0c8-2 12 2 14 5-4-4-9-3-14-5zm0 0c-3-6-9-7-12-6 5 1 9 3 12 6zm0 0c3-6 9-7 12-6-5 1-9 3-12 6z" fill="#3f9a4a"/></g>';
    return '<svg class="bld-art" viewBox="0 0 300 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' + s + "</svg>";
  }

  /* ---------- Plakat logo ---------- */
  var PH = {
    flower:
      '<svg class="ph-emb" viewBox="0 0 40 40" aria-hidden="true"><g fill="url(#gGold)" stroke="#9a6a14" stroke-width=".8">' +
      '<path d="M20 4c4 6 4 12 0 18-4-6-4-12 0-18z"/><path d="M6 14c7 0 12 4 14 9-7 1-12-3-14-9z"/><path d="M34 14c-7 0-12 4-14 9 7 1 12-3 14-9z"/>' +
      '<path d="M9 27c6-3 9-3 11-3-2 4-6 6-11 3z"/><path d="M31 27c-6-3-9-3-11-3 2 4 6 6 11 3z"/></g>' +
      '<circle cx="20" cy="23" r="3" fill="#fff6d6" stroke="#9a6a14" stroke-width=".8"/><path d="M14 34c4-3 8-3 12 0" fill="none" stroke="#9a6a14" stroke-width="1.6" stroke-linecap="round"/></svg>',
    shield:
      '<svg class="ph-emb ph-shield" viewBox="0 0 48 40" aria-hidden="true">' +
      '<path d="M4 14c6-2 10 0 13 3-5 0-9 1-13-3zm40 0c-6-2-10 0-13 3 5 0 9 1 13-3z" fill="url(#gGold)" stroke="#9a6a14" stroke-width=".7"/>' +
      '<path d="M2 20c6-1 10 1 14 4-6 1-10 0-14-4zm44 0c-6-1-10 1-14 4 6 1 10 0 14-4z" fill="url(#gGold)" stroke="#9a6a14" stroke-width=".7"/>' +
      '<path d="M24 5l12 4v10c0 8-5 14-12 17-7-3-12-9-12-17V9z" fill="#c62c2c" stroke="url(#gGold)" stroke-width="2.4"/>' +
      '<path d="M24 10l7 2.4v6.8c0 5-3 9-7 11-4-2-7-6-7-11v-6.8z" fill="#123f8e"/>' +
      '<path d="M24 14l1.5 3.2 3.4.4-2.5 2.3.7 3.4-3.1-1.7-3.1 1.7.7-3.4-2.5-2.3 3.4-.4z" fill="#ffd54a"/></svg>',
    word: ""
  };

  function logoItem(l) {
    if (l.img) return '<span class="logo-item"><img src="' + esc(l.img) + '" alt="' + esc(l.label) + '"></span>';
    var t = ' title="Logo menyusul"';
    if (l.ph === "flower") {
      var parts = String(l.label).split(" ");
      return '<span class="logo-item lg-flower"' + t + ">" + PH.flower +
        '<span class="lg-txt"><span>' + esc(parts[0] || "") + "</span><b>" + esc(parts.slice(1).join(" ")) + "</b></span></span>";
    }
    if (l.ph === "shield") return '<span class="logo-item lg-shield"' + t + ">" + PH.shield + "</span>";
    return '<span class="logo-item lg-word"' + t + '><svg class="lg-stripes" viewBox="0 0 16 12" aria-hidden="true"><path d="M2 9L14 5M3 6L15 2M4 12L13 9" stroke="#1d7be0" stroke-width="2" stroke-linecap="round"/></svg>' + esc(l.label) + "</span>";
  }

  function scroll(cls) {
    return '<svg class="pl-orn ' + cls + '" viewBox="0 0 24 44" aria-hidden="true" focusable="false">' +
      '<path d="M23 22C16 22 9 18 7 12 5 6 11 3 14 7 16 10 13 13 11 11" fill="none" stroke="url(#gGold)" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M23 22C16 22 9 26 7 32 5 38 11 41 14 37 16 34 13 31 11 33" fill="none" stroke="url(#gGold)" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M2 22l4-3 4 3-4 3z" fill="url(#gGold)"/><circle cx="16" cy="22" r="2.2" fill="#e8c46a"/></svg>';
  }

  function plaque() {
    var label = "Logo: " + D.brand.logos.map(function (l) { return l.label; }).join(", ");
    if (D.brand.plaque) return '<img class="plaque-img" src="' + esc(D.brand.plaque) + '" alt="' + esc(label) + '">';
    var sep = '<span class="logo-sep" aria-hidden="true"><i></i></span>';
    return '<div class="plaque" role="img" aria-label="Logo: ' + esc(D.brand.logos.map(function (l) { return l.label; }).join(", ")) + '">' +
      scroll("pl-l") + '<div class="pl-body">' + D.brand.logos.map(logoItem).join(sep) + "</div>" + scroll("pl-r") + "</div>";
  }

  /* ---------- Ikon menu (SVG inline, dua warna) ---------- */
  var N = "#0d47a1";
  var ICONS = {
    persyaratan:
      '<rect x="10" y="9" width="44" height="51" rx="8" fill="url(#gB)"/>' +
      '<rect x="15" y="15" width="34" height="40" rx="4" fill="#fff"/>' +
      '<rect x="22" y="4" width="20" height="12" rx="5" fill="' + N + '"/><rect x="28" y="7" width="8" height="3.4" rx="1.7" fill="#fff"/>' +
      '<g fill="none" stroke="url(#gY)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 25l3 3 5-6"/><path d="M19 35l3 3 5-6"/><path d="M19 45l3 3 5-6"/></g>' +
      '<g fill="#5aa2f0"><rect x="30" y="24" width="15" height="3.6" rx="1.8"/><rect x="30" y="34" width="15" height="3.6" rx="1.8"/><rect x="30" y="44" width="11" height="3.6" rx="1.8"/></g>',
    layanan:
      '<rect x="29" y="5" width="30" height="37" rx="4.5" fill="url(#gL)" stroke="#2f7fe0" stroke-width="2.6"/>' +
      '<g stroke="#3d8fe8" stroke-width="2.6" stroke-linecap="round"><path d="M35 13h18M35 19.5h18M35 26h18M35 32.5h11"/></g>' +
      '<path d="M3 51v-8c0-3.2 2-5.4 5-6.2l5.2-10.4C14.4 23.8 17 22.5 20 22.5h18c3 0 5.6 1.3 6.8 3.9L50 36.8c3 .8 5 3 5 6.2v8z" fill="url(#gB)"/>' +
      '<path d="M15.5 36l4-8.2c.6-1.3 1.7-1.9 3.1-1.9h12.8c1.4 0 2.5.6 3.1 1.9l4 8.2z" fill="#dff0ff"/>' +
      '<path d="M17 34.5l3.2-6.5h6l-5 6.5z" fill="#fff" opacity=".8"/>' +
      '<rect x="7" y="40.5" width="9" height="4.4" rx="2.2" fill="url(#gY)"/><rect x="42" y="40.5" width="9" height="4.4" rx="2.2" fill="url(#gY)"/>' +
      '<rect x="21" y="42" width="16" height="3" rx="1.5" fill="' + N + '" opacity=".55"/>' +
      '<rect x="7" y="49" width="10" height="9" rx="2.5" fill="' + N + '"/><rect x="41" y="49" width="10" height="9" rx="2.5" fill="' + N + '"/>',
    "bale-asri":
      '<path d="M3 34L32 19L61 34z" fill="' + N + '"/><rect x="7" y="33" width="50" height="4.5" fill="url(#gB)"/>' +
      '<rect x="8" y="37" width="48" height="17" fill="#fff"/><rect x="8" y="37" width="48" height="17" fill="none" stroke="#9cc6f3" stroke-width="1.2"/>' +
      '<g fill="url(#gB)"><rect x="11.5" y="40" width="7" height="10" rx="1"/><rect x="21" y="40" width="6" height="10" rx="1"/><rect x="37" y="40" width="6" height="10" rx="1"/><rect x="45.5" y="40" width="7" height="10" rx="1"/></g>' +
      '<g stroke="#fff" stroke-width="1"><path d="M15 40v10M24 40v10M40 40v10M49 40v10"/></g>' +
      '<rect x="28.5" y="39.5" width="7" height="14.5" rx="1" fill="' + N + '"/>' +
      '<rect x="4" y="53.5" width="56" height="5.5" rx="2.5" fill="url(#gB)"/>' +
      '<path d="M32 1.5c-5.8 0-10 4.4-10 10 0 7 10 15 10 15s10-8 10-15c0-5.6-4.2-10-10-10z" fill="url(#gY)" stroke="#fff" stroke-width="1.6"/>' +
      '<circle cx="32" cy="11.5" r="3.8" fill="#fff"/>',
    jadwal:
      '<rect x="5" y="11" width="44" height="41" rx="7" fill="#fff" stroke="url(#gB)" stroke-width="3.6"/>' +
      '<path d="M5 18a7 7 0 0 1 7-7h30a7 7 0 0 1 7 7v6H5z" fill="url(#gB)"/>' +
      '<rect x="13.5" y="5" width="5.5" height="12" rx="2.75" fill="' + N + '"/><rect x="35" y="5" width="5.5" height="12" rx="2.75" fill="' + N + '"/>' +
      '<g fill="#6aaef3"><rect x="11" y="29" width="7" height="6" rx="1.2"/><rect x="21" y="29" width="7" height="6" rx="1.2"/><rect x="31" y="29" width="7" height="6" rx="1.2"/><rect x="11" y="39" width="7" height="6" rx="1.2"/><rect x="21" y="39" width="7" height="6" rx="1.2"/></g>' +
      '<circle cx="46" cy="46" r="14" fill="#fff" stroke="url(#gY)" stroke-width="4.2"/>' +
      '<path d="M46 38.5V46l5.5 3.5" fill="none" stroke="' + N + '" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="46" cy="46" r="1.8" fill="' + N + '"/>',
    berita:
      '<path d="M11 26L38 12V52L11 38z" fill="url(#gB)"/>' +
      '<path d="M14 27.5L34 17.5V22L14 31z" fill="#fff" opacity=".3"/>' +
      '<rect x="4" y="24.5" width="10" height="15" rx="3.5" fill="' + N + '"/>' +
      '<path d="M15.5 38.5l4.8 15.3c.5 1.6 2 2.6 3.6 2.6h3c1.4 0 2.4-1.4 1.9-2.7L24.5 40.5z" fill="#3a8ae6"/>' +
      '<ellipse cx="39.5" cy="32" rx="6.5" ry="19.5" fill="url(#gL)" stroke="#1d63c9" stroke-width="3.4"/>' +
      '<ellipse cx="39.5" cy="32" rx="2.4" ry="7" fill="#1d63c9" opacity=".35"/>' +
      '<g stroke="url(#gY)" stroke-width="3.8" stroke-linecap="round"><path d="M51.5 19.5l6.5-5"/><path d="M53.5 32h8"/><path d="M51.5 44.5l6.5 5"/></g>',
    pengaduan:
      '<path d="M41 5c10.5 0 19 7.4 19 16.5 0 5.8-3.4 10.9-8.6 13.9l1.6 7.6-8.2-5c-1.2.2-2.5.3-3.8.3-10.5 0-19-7.4-19-16.5S30.5 5 41 5z" fill="url(#gY)"/>' +
      '<path d="M41 29.5c-6-4-8.4-7.2-8.4-10.3 0-2.6 2-4.4 4.3-4.4 1.8 0 3.2 1 4.1 2.5.9-1.5 2.3-2.5 4.1-2.5 2.3 0 4.3 1.8 4.3 4.4 0 3.1-2.4 6.3-8.4 10.3z" fill="#fff"/>' +
      '<path d="M23 22c11 0 19.5 7.6 19.5 17S34 56 23 56c-1.8 0-3.6-.2-5.2-.6L8 60.5l2.6-8.4C6.5 49 4 44.4 4 39c0-9.4 8.5-17 19-17z" fill="url(#gB)" stroke="#fff" stroke-width="2.2"/>' +
      '<rect x="20.8" y="29" width="4.6" height="13" rx="2.3" fill="#fff"/><circle cx="23.1" cy="47.3" r="2.8" fill="#fff"/>'
  };
  function icon(id, cls) {
    return '<svg class="' + (cls || "tile-ico") + '" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + (ICONS[id] || "") + "</svg>";
  }

  /* ---------- Ikon footer ---------- */
  var PHONE = '<path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" fill="currentColor"/>';
  var WA = '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.1-1.5-.75-1.7-.8-.25-.1-.4-.1-.55.1-.2.25-.65.8-.8.95-.15.15-.3.2-.55.05-.25-.1-1.05-.4-2-1.25-.75-.65-1.25-1.45-1.4-1.7-.15-.25 0-.4.1-.5l.35-.4c.1-.15.15-.25.25-.4.1-.15.05-.3 0-.4-.05-.1-.55-1.35-.75-1.85-.2-.5-.4-.4-.55-.4h-.45c-.15 0-.4.05-.65.3-.2.25-.85.85-.85 2.1s.9 2.4 1.05 2.6c.1.15 1.8 2.8 4.4 3.9 1.6.7 2.25.75 3.05.65.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.15-1.2-.05-.1-.2-.15-.45-.3z" fill="#fff"/>';
  var FI = {
    call: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + PHONE + "</svg>",
    wa: '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false"><circle cx="16" cy="16" r="15.5" fill="url(#gG)"/><circle cx="16" cy="16" r="15" fill="none" stroke="#fff" stroke-opacity=".5"/><g transform="translate(4.5 4.3) scale(.96)">' + WA + "</g></svg>",
    web: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9.6"/><ellipse cx="12" cy="12" rx="4.2" ry="9.6"/><path d="M2.4 12h19.2M12 2.4v19.2M4 6.8h16M4 17.2h16"/></g></svg>'
  };

  /* ---------- Bagian halaman ---------- */
  function header(isHome) {
    var photo = D.brand.photo
      ? '<img class="bld-img" src="' + esc(D.brand.photo) + '" alt="">'
      : buildingArt();
    return '<header class="hero' + (isHome ? "" : " hero-inner") + '">' +
      '<div class="hero-photo" aria-hidden="true">' + photo + "</div>" +
      heroTopCloud() +
      '<div class="hero-top">' + plaque() +
      '<p class="hero-title">' + esc(D.brand.title) + "<small>" + esc(D.brand.subtitle) + "</small></p></div>" +
      heroBand() + "</header>";
  }

  // Wordmark: dua huruf "A" terakhir diberi aksen kuning
  function wordmark(name) {
    var chars = String(name).split(""), accents = [], i;
    for (i = chars.length - 1; i >= 0 && accents.length < 2; i--) if (chars[i] === "A") accents.push(i);
    return chars.map(function (c, k) {
      return '<span' + (accents.indexOf(k) > -1 ? ' class="acc"' : "") + ">" + esc(c) + "</span>";
    }).join("");
  }

  function diamonds(text, cls) {
    return '<p class="' + cls + '"><i aria-hidden="true"></i><span>' + esc(text) + '</span><i aria-hidden="true"></i></p>';
  }

  function brandBlock() {
    return '<section class="brand">' +
      '<h1 class="wordmark" aria-label="' + esc(D.brand.name) + '"><span aria-hidden="true">' + wordmark(D.brand.name) + "</span></h1>" +
      '<p class="pill">' + esc(D.brand.tagline) + "</p>" +
      diamonds(D.brand.subTagline, "subtag") + "</section>";
  }

  function grid() {
    return '<nav class="grid" aria-label="Menu layanan">' + D.menu.map(function (m) {
      return '<a class="tile" href="' + esc(m.href) + '">' + (m.new ? '<span class="badge-new">BARU</span>' : "") +
        icon(m.id) + '<span class="tile-label">' + esc(m.label) + "</span></a>";
    }).join("") + "</nav>";
  }

  /* Kartu Virtual Tour 360° di bawah grid menu (virtual-tour.html) */
  function tourCard() {
    var T = D.tour;
    if (!T || !T.scenes || !T.scenes.length) return "";
    var img = T.scenes[0].image;
    return '<a class="tour-card" href="virtual-tour.html">' +
      '<span class="tc-pano" aria-hidden="true" style="background-image:url(&quot;' + esc(img) + '&quot;)"></span>' +
      '<span class="tc-shade" aria-hidden="true"></span>' +
      '<span class="tc-badge" aria-hidden="true">360°</span>' +
      '<span class="tc-txt"><b>' + esc(T.heading) + '</b><small>' + esc(T.desc || T.sub || "") + "</small></span>" +
      '<span class="tc-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9.5 5.5L16 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></a>';
  }

  /* Tombol kembali: lingkaran kaca "‹" sebaris dengan judul halaman, jadi judul dan jalan pulang terbaca
     sebagai satu kesatuan (tidak ada baris tombol yang melayang sendiri). Tampil 40px, area sentuh 44px. */
  function backBtn(extra) {
    return '<a class="back-circ' + (extra ? " " + extra : "") + '" href="index.html" aria-label="Kembali ke Beranda" title="Beranda">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a>';
  }

  function faqIcon() {
    return '<svg class="faq-ico" viewBox="0 0 64 58" aria-hidden="true" focusable="false">' +
      '<path d="M22 3c10.5 0 19 7.6 19 17s-8.5 17-19 17c-1.6 0-3.1-.2-4.6-.5L8 41l2.6-8C6.5 29.9 3 25.2 3 20 3 10.6 11.5 3 22 3z" fill="url(#gY)"/>' +
      '<text x="22" y="29" text-anchor="middle" font-size="24" font-weight="900" font-family="Arial, sans-serif" fill="' + N + '">?</text>' +
      '<path d="M45 22c9.4 0 17 6.3 17 14 0 4.4-2.4 8.4-6.3 11l1.6 6.8-7.8-4.6c-1.4.3-2.9.5-4.5.5-9.4 0-17-6.3-17-14S35.6 22 45 22z" fill="#fff" stroke="#1a5fc8" stroke-width="3"/>' +
      '<g fill="#1a5fc8"><circle cx="37.5" cy="36" r="2.5"/><circle cx="45" cy="36" r="2.5"/><circle cx="52.5" cy="36" r="2.5"/></g></svg>';
  }

  function faqPage() {
    var f = D.faq;
    return '<section class="faq-head"><div class="faq-title">' + backBtn() +
      '<h1 class="h-italic">' + esc(f.heading) + "</h1>" + faqIcon() + "</div>" +
      '<p class="pill pill-sm">' + esc(f.sub) + "</p>" + diamonds(f.place, "faq-place") + "</section>" +
      '<section class="faq-list" aria-label="Daftar tanya jawab">' + f.items.map(function (it) {
        return '<article class="qa"><div class="qa-row q"><span class="qa-badge qb" aria-hidden="true">Q</span><h2><span class="sr">Pertanyaan: </span>' + esc(it.q) + "</h2></div>" +
          '<div class="qa-row a"><span class="qa-badge ab" aria-hidden="true">A</span><p><span class="sr">Jawaban: </span>' + rich(it.a) + "</p></div></article>";
      }).join("") + "</section>";
  }

  /* ---------- Halaman Persyaratan ---------- */
  var RQ_ICO = {
    tahunan: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M9 14.5l2 2 4-4"/>',
    lima: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/><path d="M13.6 8.6h-3.1l-.4 3.1c.4-.3.9-.4 1.5-.4 1.4 0 2.3.9 2.3 2.2s-1 2.3-2.4 2.3c-1 0-1.8-.5-2.1-1.2"/>',
    bbn: '<circle cx="8" cy="8" r="3"/><path d="M2.5 19c.4-3 2.6-5 5.5-5"/><circle cx="16.5" cy="12.5" r="3"/><path d="M11 21c.4-2.8 2.6-4.6 5.5-4.6s5.1 1.8 5.5 4.6"/><path d="M13 4.5h5.5V10M16.5 6.5l2-2"/>',
    duplikat: '<rect x="8" y="7" width="12" height="14" rx="2.5"/><path d="M16 4.5A2.5 2.5 0 0 0 13.5 3H6.5A2.5 2.5 0 0 0 4 5.5v10A2.5 2.5 0 0 0 6.5 18"/><path d="M11 12h6M11 15.5h4"/>',
    cek: '<path d="M4.5 15.5l1.6-4.4A2 2 0 0 1 8 9.8h8a2 2 0 0 1 1.9 1.3l1.6 4.4"/><rect x="3" y="15.5" width="18" height="4" rx="1.6"/><path d="M6 19.5v1.5M18 19.5v1.5"/><circle cx="17" cy="5" r="2.6"/><path d="M19 7l2 2"/>'
  };
  function rqIcon(k) {
    return '<span class="rq-ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + RQ_ICO[k] + "</svg></span>";
  }
  var CHEV = '<svg class="rq-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function docItem(it) {
    var o = typeof it === "string" ? { t: it } : Array.isArray(it) ? { t: it[0], n: it[1] } : it;
    var note = "";
    if (o.n) {
      var cond = /^(Jika|Khusus)/.test(o.n);
      note = cond ? '<span class="doc-cond">' + esc(o.n) + "</span>" : '<span class="doc-note">' + esc(o.n) + "</span>";
    }
    if (o.cek) note += '<a class="doc-link" href="#cek-fisik" data-open="cek-fisik">Lihat SOP Cek Fisik</a>';
    return '<li><span class="doc-n" aria-hidden="true"></span><span class="doc-t">' + esc(o.t) + note + "</span></li>";
  }
  function docList(items) {
    return '<ol class="doc-list">' + items.map(docItem).join("") + "</ol>";
  }
  function svcItems(s, owner) { return s.all || s[owner]; }

  function rqCard(id, icon, title, meta, body) {
    return '<article class="rq" id="' + id + '">' +
      '<h2 class="rq-h"><button class="rq-head" type="button" aria-expanded="false" aria-controls="' + id + '-body">' +
      rqIcon(icon) + '<span class="rq-tt"><span class="rq-title">' + esc(title) + '</span><span class="rq-meta">' + meta + "</span></span>" + CHEV +
      "</button></h2>" +
      '<div class="rq-body" id="' + id + '-body" role="region" aria-label="' + esc(title) + '" inert><div class="rq-clip"><div class="rq-inner">' + body + "</div></div></div></article>";
  }

  function countLabel(nItems) { return nItems + " dokumen"; }

  function persyaratanPage(owner) {
    var P = D.persyaratan, idx = 0;
    P.owners.forEach(function (o, i) { if (o.id === owner) idx = i; });
    var seg = '<div class="seg" role="radiogroup" aria-label="Jenis pemilik kendaraan" style="--i:' + idx + '"><span class="seg-thumb" aria-hidden="true"></span>' +
      P.owners.map(function (o) {
        return '<button class="seg-btn" type="button" role="radio" data-owner="' + o.id + '" aria-checked="' + (o.id === owner) + '">' + esc(o.label) + "</button>";
      }).join("") + "</div>";

    var cards = P.services.map(function (s) {
      var items = svcItems(s, owner);
      var body = '<p class="rq-desc">' + esc(s.desc) + "</p>" +
        (s.all ? '<p class="rq-all">Berlaku untuk perorangan dan PT / badan hukum</p>' : "") +
        '<div class="rq-docs" data-svc="' + s.id + '">' + docList(items) + "</div>" +
        '<p class="rq-basis"><b>Dasar hukum</b>' + esc(P.basis) + "</p>";
      return rqCard(s.id, s.icon, s.title, '<span data-count="' + s.id + '">' + countLabel(items.length) + "</span>", body);
    }).join("");

    var C = P.cekFisik;
    var cekBody = '<p class="rq-desc">' + esc(C.desc) + "</p>" +
      '<h3 class="rq-sub">Alur pemeriksaan</h3><ol class="steps">' + C.steps.map(function (st) {
        return '<li><span class="step-n" aria-hidden="true"></span><span><b>' + esc(st.t) + "</b>" + esc(st.d) + "</span></li>";
      }).join("") + "</ol>" +
      '<h3 class="rq-sub">Item yang diperiksa</h3><ul class="checks">' + C.checks.map(function (c) {
        return '<li><span class="chk" aria-hidden="true">' + TICK + "</span>" + esc(c) + "</li>";
      }).join("") + "</ul>" +
      '<div class="rq-basis"><b>Dasar hukum</b><ul>' + C.basis.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul></div>";

    return '<section class="rq-headline"><div class="title-row">' + backBtn() + '<h1 class="h-italic">' + esc(P.heading) + '</h1></div><p class="pill pill-sm">' + esc(P.sub) + "</p>" +
      '<p class="rq-intro">' + esc(P.intro) + "</p></section>" +
      '<div class="seg-wrap">' + seg + "</div>" +
      '<section class="rq-list" aria-label="Daftar persyaratan layanan">' + cards +
      rqCard(C.id, "cek", C.title, C.steps.length + " tahap · " + C.checks.length + " item", cekBody) + "</section>";
  }

  function initPersyaratan() {
    var P = D.persyaratan, KEY = "sadaya.owner";

    /* Buka/tutup kartu tanpa menganimasikan tinggi (yang memicu layout + paint tiap frame dan patah-patah di HP).
       Tata letak berubah sekali; yang dianimasikan hanya "h" = berapa px isi kartu yang masih tersembunyi:
       - kartu-kartu di bawahnya digeser translateY(-h) (dikerjakan GPU) sehingga menutupi isi lalu meluncur membukanya;
       - kartu itu sendiri dipotong clip-path dari bawah setinggi h, dengan sudut membulat, jadi tepinya ikut turun mulus.
       Kurva = pegas teredam kritis (gaya Apple, damping 1.0, response 0.4 dtk): mulai dari diam, tanpa pantulan.
       Bisa dibalik di tengah gerakan: animasi baru dimulai dari h yang sedang tampil. */
    var DUR = 600, OMEGA = 2 * Math.PI / 0.4, STEPS = 40, SHADOW = 30, run = null;

    function spring(t) { return 1 - (1 + OMEGA * t) * Math.exp(-OMEGA * t); }
    // h -> batas bawah clip. h = 0 memberi -SHADOW px supaya bayangan kartu tidak terpotong di akhir.
    function clipFor(h, H) { return "inset(-" + SHADOW + "px 0px " + (h * (H + SHADOW) / H - SHADOW) + "px 0px round 20px)"; }
    function hiddenNow(card, H) {
      var m = (getComputedStyle(card).clipPath || "").match(/-?[\d.]+px/g);
      if (!m || m.length < 3) return null;
      return (parseFloat(m[2]) + SHADOW) * H / (H + SHADOW);
    }
    function finishRun() {
      if (!run) return;
      var r = run; run = null;
      if (r.scroll) cancelAnimationFrame(r.scroll.id);
      if (r.commit) r.commit(); // tata letak dilipat dulu, lalu animasi dilepas: satu frame yang sama, tanpa loncatan
      r.anims.forEach(function (a) { a.cancel(); });
    }
    function setExpanded(card, open) {
      card.classList.toggle("expanded", open);
      card.querySelector(".rq-head").setAttribute("aria-expanded", String(open));
      var body = card.querySelector(".rq-body");
      if (open) body.removeAttribute("inert"); else body.setAttribute("inert", "");
    }

    function toggle(card, open, instant) {
      if (run && run.card !== card) finishRun();
      var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      var h0 = null;
      if (run) { // kartu yang sama sedang bergerak: baca posisi yang tampil, lalu hentikan
        h0 = hiddenNow(card, run.H);
        if (run.scroll) cancelAnimationFrame(run.scroll.id); // posisi gulir berhenti di tempatnya
        run.anims.forEach(function (a) { a.cancel(); });
        run = null;
      }
      setExpanded(card, open);
      if (instant || reduce) { card.classList.toggle("open", open); return; }

      var wasLaidOut = card.classList.contains("open");
      card.classList.add("open");
      var H = card.querySelector(".rq-body").offsetHeight;
      if (h0 === null) h0 = wasLaidOut ? 0 : H;
      var h1 = open ? 0 : H;

      var els = [], el = card.nextElementSibling;
      for (; el; el = el.nextElementSibling) els.push(el);
      var kMove = [], kClip = [];
      for (var i = 0; i <= STEPS; i++) {
        var f = i / STEPS, h = h0 + (h1 - h0) * (i === STEPS ? 1 : spring(f * DUR / 1000));
        kMove.push({ offset: f, transform: "translateY(" + (-h) + "px)" });
        kClip.push({ offset: f, clipPath: clipFor(h, H) });
      }
      var opts = { duration: DUR, easing: "linear", fill: "forwards" };
      var anims = [card.animate(kClip, opts)].concat(els.map(function (e) { return e.animate(kMove, opts); }));
      var r = run = { card: card, H: H, anims: anims, commit: open ? null : function () { card.classList.remove("open"); } };
      anims[0].onfinish = function () { if (run === r) finishRun(); };

      /* Menutup di dekat dasar halaman: setelah dilipat, halaman lebih pendek dari posisi gulir sekarang
         dan browser akan memaksa gulir naik sekaligus (terasa "jeglek"). Maka posisi gulir ikut diturunkan
         dengan kurva pegas yang sama selama animasi, sehingga saat dilipat tidak ada yang meloncat. */
      if (!open) {
        var y0 = window.scrollY;
        var yEnd = Math.max(0, document.documentElement.scrollHeight - H - window.innerHeight);
        if (y0 > yEnd) {
          var t0 = performance.now(), sc = r.scroll = { id: 0 };
          var step = function (now) {
            var t = Math.min(1, (now - t0) / DUR);
            window.scrollTo(0, y0 - (y0 - yEnd) * (t >= 1 ? 1 : spring(t * DUR / 1000)));
            if (t < 1) sc.id = requestAnimationFrame(step);
          };
          sc.id = requestAnimationFrame(step);
        }
      }
    }

    app.addEventListener("click", function (e) {
      var head = e.target.closest(".rq-head");
      if (head) { var c = head.closest(".rq"); toggle(c, !c.classList.contains("expanded")); return; }
      var link = e.target.closest("[data-open]");
      if (link) {
        e.preventDefault();
        var target = document.getElementById(link.getAttribute("data-open"));
        if (!target) return;
        if (!target.classList.contains("expanded")) toggle(target, true);
        history.replaceState(null, "", "#" + target.id);
        target.querySelector(".rq-head").focus({ preventScroll: true });
        // Tata letak sudah final sejak awal animasi, jadi bisa langsung digulir.
        target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      }
    });

    // Segmented control: Perorangan / PT-Badan Hukum
    var seg = app.querySelector(".seg"), btns = seg.querySelectorAll(".seg-btn");
    var current = (seg.querySelector('[aria-checked="true"]') || btns[0]).getAttribute("data-owner");
    function setOwner(owner, focus) {
      if (owner === current) { if (focus) seg.querySelector('[data-owner="' + owner + '"]').focus(); return; }
      current = owner; finishRun(); // tinggi kartu akan berubah: selesaikan animasi yang berjalan
      var i = 0;
      Array.prototype.forEach.call(btns, function (b, k) {
        var on = b.getAttribute("data-owner") === owner;
        b.setAttribute("aria-checked", String(on));
        b.tabIndex = on ? 0 : -1;
        if (on) { i = k; if (focus) b.focus(); }
      });
      seg.style.setProperty("--i", i);
      P.services.forEach(function (s) {
        if (s.all) return;
        var items = svcItems(s, owner);
        var box = app.querySelector('[data-svc="' + s.id + '"]');
        box.innerHTML = docList(items);
        box.classList.remove("swap"); void box.offsetWidth; box.classList.add("swap");
        app.querySelector('[data-count="' + s.id + '"]').textContent = countLabel(items.length);
      });
      try { localStorage.setItem(KEY, owner); } catch (err) {}
    }
    Array.prototype.forEach.call(btns, function (b, k) {
      b.tabIndex = b.getAttribute("aria-checked") === "true" ? 0 : -1;
      // Umpan balik saat ditekan (pointerdown), bukan saat dilepas
      b.addEventListener("pointerdown", function () { setOwner(b.getAttribute("data-owner")); });
      b.addEventListener("click", function () { setOwner(b.getAttribute("data-owner")); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        setOwner(btns[(k + d + btns.length) % btns.length].getAttribute("data-owner"), true);
      });
    });

    // Tautan langsung, mis. persyaratan.html#bbn-2
    var h = location.hash.slice(1), first = h && document.getElementById(h);
    if (first && first.classList.contains("rq")) {
      toggle(first, true, true);
      first.scrollIntoView({ block: "start" });
    }
  }

  /* ---------- Halaman Jadwal Samsat Keliling ---------- */
  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></g></svg>';
  var PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c-4 0-7 3-7 6.9 0 5 7 12.1 7 12.1s7-7.1 7-12.1c0-3.9-3-6.9-7-6.9z" fill="currentColor"/><circle cx="12" cy="9.4" r="2.6" fill="#fff"/></svg>';

  // Indeks hari ini di daftar jadwal (Senin = 0). -1 jika hari ini tidak ada di daftar.
  function todayIdx(days) {
    var names = ["minggu", "senin", "selasa", "rabu", "kamis", "jumat", "sabtu"], id = names[new Date().getDay()];
    for (var i = 0; i < days.length; i++) if (days[i].id === id) return i;
    return -1;
  }

  function jadwalPage(sel, today) {
    var J = D.jadwal;
    var tabs = '<div class="seg seg-days" role="tablist" aria-label="Pilih hari" style="--i:' + sel + '"><span class="seg-thumb" aria-hidden="true"></span>' +
      J.days.map(function (d, i) {
        return '<button class="seg-btn' + (i === today ? " is-today" : "") + '" type="button" role="tab" id="tab-' + d.id + '" aria-controls="jd-' + d.id + '"' +
          ' aria-selected="' + (i === sel) + '" tabindex="' + (i === sel ? 0 : -1) + '" data-day="' + i + '"><span aria-hidden="true">' + esc(d.short) + '</span><span class="sr">' + esc(d.label) + "</span></button>";
      }).join("") + "</div>";

    var panels = J.days.map(function (d, i) {
      var stops = d.stops.map(function (s, k) {
        var q = encodeURIComponent(s.spot + (s.at ? ", " + s.at : "") + ", Bandung");
        var unit = s.unit || (k === 0 ? "Samling I" : "Samling II");
        return '<li class="jd-stop' + (s.kind ? " jd-" + s.kind : "") + '"><div class="jd-stop-top"><span class="jd-unit">' + esc(unit) + '</span>' +
          '<span class="jd-jam">' + CLOCK + esc(s.jam || d.jam) + " WIB</span></div>" +
          '<p class="jd-spot">' + esc(s.spot) + "</p>" +
          (s.at ? '<p class="jd-at">' + PIN + esc(s.at) + "</p>" : "") +
          '<a class="jd-map" href="https://www.google.com/maps/search/?api=1&amp;query=' + q + '" target="_blank" rel="noopener">Buka di Maps<span class="sr"> (' + esc(s.spot) + ")</span></a></li>";
      }).join("");
      return '<section class="jd-panel" id="jd-' + d.id + '" role="tabpanel" aria-labelledby="tab-' + d.id + '" tabindex="0"' + (i === sel ? "" : " hidden") + ">" +
        '<h2 class="jd-day">' + esc(d.label) + (i === today ? '<span class="jd-today">Hari ini</span>' : "") + "</h2>" +
        '<ol class="jd-stops">' + stops + "</ol></section>";
    }).join("");

    var hours = '<section class="jd-hours" aria-label="Jam layanan"><h2 class="rq-sub">Jam layanan</h2><dl>' +
      J.hours.map(function (h) { return "<div><dt>" + esc(h.d) + "</dt><dd>" + esc(h.t) + "</dd></div>"; }).join("") + "</dl></section>";

    return '<section class="rq-headline"><div class="title-row">' + backBtn() + '<h1 class="h-italic">' + esc(J.heading) + '</h1></div><p class="pill pill-sm">' + esc(J.sub) + "</p>" +
      '<p class="rq-intro">' + esc(J.intro) + "</p></section>" +
      (today < 0 && J.closed ? '<p class="jd-closed">' + esc(J.closed) + "</p>" : "") +
      '<div class="seg-wrap">' + tabs + "</div>" + panels + hours;
  }

  function initJadwal() {
    var seg = app.querySelector(".seg-days"), btns = seg.querySelectorAll(".seg-btn"), panels = app.querySelectorAll(".jd-panel");
    function select(i, focus) {
      seg.style.setProperty("--i", i);
      Array.prototype.forEach.call(btns, function (b, k) {
        b.setAttribute("aria-selected", k === i); b.tabIndex = k === i ? 0 : -1;
        panels[k].hidden = k !== i;
      });
      if (focus) btns[i].focus();
      try { history.replaceState(null, "", "#" + D.jadwal.days[i].id); } catch (err) {}
    }
    Array.prototype.forEach.call(btns, function (b, k) {
      b.addEventListener("click", function () { select(k); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (e.key === "Home") return e.preventDefault(), select(0, true);
        if (e.key === "End") return e.preventDefault(), select(btns.length - 1, true);
        if (!d) return;
        e.preventDefault();
        select((k + d + btns.length) % btns.length, true);
      });
    });
  }

  function placeholderPage(id) {
    var m = D.menu.filter(function (x) { return x.id === id; })[0];
    if (!m) return backBtn();
    return '<section class="soon">' + backBtn("back-corner") +
      '<span class="soon-ico">' + icon(id) + "</span>" +
      '<h1 class="h-italic">' + esc(m.label.toUpperCase()) + "</h1>" +
      '<p class="pill pill-sm">Segera Hadir</p>' +
      '<p class="soon-desc">' + esc(m.desc || "") + "</p>" +
      '<p class="muted">Halaman ini sedang disiapkan. Konten lengkap akan tersedia segera.</p></section>';
  }

  function footer() {
    var c = D.contacts;
    function act(cls, href, ico, l1, l2, tbd, extra) {
      return '<a class="act ' + cls + '" href="' + (href || "#") + '"' + extra +
        (tbd ? ' data-tbd="' + esc(tbd) + '" aria-disabled="true"' : "") + ">" + FI[ico] +
        "<span>" + l1 + "<br>" + l2 + (tbd ? ' <em class="tbd">TBD</em>' : "") + "</span></a>";
    }
    return '<footer class="foot">' + footBand() +
      '<div class="foot-bar"><div class="foot-acts">' +
      act("act-call", c.callCenter, "call", "Hubungi", "Call Center", c.callCenter ? "" : "Nomor Call Center belum tersedia (TBD).", "") +
      act("act-wa", c.whatsapp, "wa", "WhatsApp", "Layanan", "", ' target="_blank" rel="noopener"') +
      act("act-web", c.website, "web", "Kunjungi", "Website", c.website ? "" : "URL website belum tersedia (TBD).", c.website ? ' target="_blank" rel="noopener"' : "") +
      "</div>" + footBottomClouds() + "</div></footer>";
  }

  /* ---------- Rakit ---------- */
  var main;
  if (page === "home") main = brandBlock() + grid() + tourCard();
  else if (page === "bale-asri") main = faqPage();
  else if (page === "persyaratan" && D.persyaratan) {
    var owner = D.persyaratan.owners[0].id;
    try { var saved = localStorage.getItem("sadaya.owner"); if (saved && D.persyaratan.owners.some(function (o) { return o.id === saved; })) owner = saved; } catch (err) {}
    main = persyaratanPage(owner);
  }
  else if (page === "jadwal" && D.jadwal) {
    // Hari terpilih: dari tautan (#rabu), lalu hari ini, lalu Senin.
    var today = todayIdx(D.jadwal.days), sel = Math.max(today, 0), hd = location.hash.slice(1);
    D.jadwal.days.forEach(function (d, i) { if (d.id === hd) sel = i; });
    main = jadwalPage(sel, today);
  }
  else main = placeholderPage(page);

  app.innerHTML = DEFS + header(page === "home") + '<main class="content' + (page === "home" ? " content-home" : "") + '">' + main + "</main>" + footer();
  if (page === "persyaratan" && D.persyaratan) initPersyaratan();
  if (page === "jadwal" && D.jadwal) initJadwal();

  /* Toast untuk tombol TBD */
  var toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  var t;
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-tbd]");
    if (!a) return;
    e.preventDefault();
    toast.textContent = a.getAttribute("data-tbd");
    toast.classList.add("show");
    clearTimeout(t); t = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  });
})();
