// Statistik Indonesia — routing, charts, and the searchable province table.
// Plain script, no modules, no network. All figures come from data.js.

(function () {
  'use strict';

  var view = document.getElementById('view');

  // ---------- tiny helpers ----------

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Indonesian number style: 1.234,56
  function num(n, decimals) {
    var parts = Number(n).toFixed(decimals === undefined ? 2 : decimals).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return parts.join(',');
  }

  function sourceLine(text) {
    return '<p class="source-line"><strong>Sumber:</strong> ' + esc(text) + '</p>';
  }

  function kpiCard(k) {
    return (
      '<a class="kpi" href="#/' + k.page + '">' +
      '<div class="kpi-label">' + esc(k.label) + '</div>' +
      '<div class="kpi-value">' + esc(k.value) + '</div>' +
      '<p class="kpi-sub">' + esc(k.sub) + '</p>' +
      '<p class="kpi-change">' + esc(k.change) + '</p>' +
      '<p class="kpi-foot">' + esc(k.source) + ' — lihat detail</p>' +
      '</a>'
    );
  }

  // ---------- SVG charts (hand-rolled, no library) ----------

  function gdpChart() {
    var rows = DATA.economy.nominal;
    var max = 25000;
    var W = 640, H = 300, base = 250, top = 34, gap = 14;
    var x0 = 76;
    var plotW = W - x0;
    var bw = (plotW - gap * (rows.length - 1)) / rows.length;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik PDB nominal Indonesia 2021 sampai 2025">';
    for (var g = 0; g <= 4; g++) {
      var y = base - (g * 5000 / max) * (base - top);
      out += '<line class="grid-line" x1="' + x0 + '" y1="' + y.toFixed(1) + '" x2="' + W + '" y2="' + y.toFixed(1) + '"/>';
      out += '<text class="axis" x="' + (x0 - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">Rp' + (g * 5000).toLocaleString('id-ID') + ' T</text>';
    }
    rows.forEach(function (r, i) {
      var h = (r.gdp / max) * (base - top);
      var x = x0 + i * (bw + gap);
      var y = base - h;
      var color = i === rows.length - 1 ? '#c8102e' : '#0f2a43';
      out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="6" fill="' + color + '"/>';
      out += '<text class="bar-value" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 20).toFixed(1) + '" text-anchor="middle">Rp' + num(r.gdp, 0) + ' T</text>';
      out += '<text class="bar-growth" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 6).toFixed(1) + '" text-anchor="middle">+' + num(r.growth, 2) + '%</text>';
      out += '<text class="axis" x="' + (x + bw / 2).toFixed(1) + '" y="' + (base + 22) + '" text-anchor="middle">' + r.year + '</text>';
    });
    out += '</svg>';
    return out;
  }

  function hbarChart(items, valueKey, maxValue, formatValue, barColor) {
    var W = 640, rowH = 44, padTop = 8;
    var H = padTop + items.length * rowH + 8;
    var labelW = 210;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik batang">';
    items.forEach(function (it, i) {
      var y = padTop + i * rowH;
      var w = Math.max(2, (it[valueKey] / maxValue) * (W - labelW - 90));
      out += '<text class="bar-label" x="0" y="' + (y + 20) + '">' + esc(it.name) + '</text>';
      out += '<rect x="' + labelW + '" y="' + (y + 6) + '" width="' + w.toFixed(1) + '" height="20" rx="5" fill="' + barColor + '"/>';
      out += '<text class="bar-value" x="' + (labelW + w + 10).toFixed(1) + '" y="' + (y + 21) + '">' + formatValue(it) + '</text>';
    });
    out += '</svg>';
    return out;
  }

  function sectorChart() {
    var items = DATA.economy.sectors.map(function (s) {
      return { name: s.name, share: s.share, value: s.value, growth: s.growth };
    });
    return hbarChart(items, 'share', 20, function (it) {
      var g = it.growth === null || it.growth === undefined ? '' : ' · ' + (it.growth > 0 ? '+' : '') + num(it.growth, 2) + '%/thn';
      return num(it.share, 2) + '% (Rp' + num(it.value, 0) + ' T)' + g;
    }, '#0e7c7b');
  }

  function generationChart() {
    var items = DATA.population.generations.map(function (g) {
      return { name: g.name + ' — ' + g.note, share: g.value, value: g.value };
    });
    return hbarChart(items, 'value', 75, function (it) {
      return num(it.value, 2) + ' jt jiwa';
    }, '#c8102e');
  }

  function povertyChart() {
    var rows = DATA.work.poverty;
    var max = 10;
    var W = 640, H = 220, base = 180, top = 30, gap = 60;
    var x0 = 44;
    var plotW = W - x0;
    var bw = (plotW - gap * (rows.length - 1)) / rows.length;
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Grafik tingkat kemiskinan">';
    for (var g = 0; g <= 2; g++) {
      var y = base - (g * 5 / max) * (base - top);
      out += '<line class="grid-line" x1="' + x0 + '" y1="' + y.toFixed(1) + '" x2="' + W + '" y2="' + y.toFixed(1) + '"/>';
      out += '<text class="axis" x="' + (x0 - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end">' + (g * 5) + '%</text>';
    }
    rows.forEach(function (r, i) {
      var h = (r.value / max) * (base - top);
      var x = x0 + i * (bw + gap);
      var y = base - h;
      var color = i === rows.length - 1 ? '#0e7c7b' : '#0f2a43';
      out += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="6" fill="' + color + '"/>';
      out += '<text class="bar-value" x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 8).toFixed(1) + '" text-anchor="middle">' + num(r.value, 2) + '%</text>';
      out += '<text class="axis" x="' + (x + bw / 2).toFixed(1) + '" y="' + (base + 22) + '" text-anchor="middle">' + esc(r.period) + '</text>';
    });
    out += '</svg>';
    return out;
  }

  // ---------- pages ----------

  function pageHome() {
    var kpis = DATA.kpi.map(kpiCard).join('');
    var insights = DATA.insights.map(function (ins) {
      return '<article class="insight"><h3>' + esc(ins.title) + '</h3><p>' + esc(ins.body) + '</p></article>';
    }).join('');
    return (
      '<section class="hero">' +
      '<h1>Indonesia dalam <em>angka</em>.</h1>' +
      '<p class="lede">' + esc(DATA.meta.tagline) + ' Penduduk 284,67 juta jiwa, ekonomi Rp23.821 triliun, pengangguran 4,85% — semuanya dari rilis resmi, semuanya bisa diverifikasi.</p>' +
      '<p class="meta">Diperbarui ' + esc(DATA.meta.updated) + ' · Semua angka mencantumkan sumber dan tahunnya</p>' +
      '</section>' +
      '<div class="kpi-grid">' + kpis + '</div>' +
      '<h2>Tiga hal yang perlu tahu</h2>' +
      '<p class="sub">Bacaan cepat dari angka terbaru — tanpa jargon, dengan konteksnya.</p>' +
      '<div class="insights">' + insights + '</div>' +
      '<div class="chart-card" style="margin-top:18px">' +
      '<h3>PDB nominal 2021–2025</h3>' +
      '<p class="chart-sub">Rupiah triliun (harga berlaku). Angka di atas batang = pertumbuhan tahunan.</p>' +
      gdpChart() +
      '<div class="legend"><span><i style="background:#0f2a43"></i>2021–2024</span><span><i style="background:#c8102e"></i>2025 — tahun terbaru</span></div>' +
      '</div>' +
      sourceLine(DATA.economy.source + '; ' + DATA.population.source)
    );
  }

  function pagePopulation() {
    var p = DATA.population;
    var total = p.total2025;
    var rows = p.series.map(function (s) {
      return '<tr><td>' + s.year + '</td><td class="num">' + num(s.value, 1) + '</td><td>' + esc(s.label) + '</td></tr>';
    }).join('');
    return (
      '<section class="hero">' +
      '<h1>Penduduk: <em>284,67 juta</em> jiwa.</h1>' +
      '<p class="lede">Indonesia adalah negara berpenduduk terbesar keempat di dunia. Pertumbuhannya melambat — 1,08% per tahun — tapi jumlahnya masih bertambah sekitar 3 juta jiwa setiap tahun.</p>' +
      '</section>' +
      '<div class="stat-list">' +
      '<div class="stat-box"><div class="big">' + num(p.total2025, 2) + ' jt</div><p>Jiwa pada pertengahan 2025 (SUPAS 2025, BPS). Proyeksi interim BPS: ' + num(p.series[0].value, 1) + ' jt (2024) dan ' + num(p.series[2].value, 1) + ' jt (2026).</p></div>' +
      '<div class="stat-box"><div class="big">' + num(p.javaShare, 2) + '%</div><p>Penduduk tinggal di Pulau Jawa. Konsentrasi ini yang membuat Jawa Barat, Jawa Timur, dan Jawa Tengah menjadi tiga provinsi terbesar.</p></div>' +
      '</div>' +
      '<h2>Siapa saja mereka? Enam generasi</h2>' +
      '<p class="sub">Gen Z adalah kelompok terbesar — 70,98 juta jiwa — diikuti Milenial. Gabungan Gen Z dan Milenial mencapai hampir separuh penduduk.</p>' +
      '<div class="chart-card">' + generationChart() +
      '<p class="section-note">Total keenam generasi: ' + num(55.93 + 70.98 + 69.3 + 56.08 + 29.35 + 3.04, 2) + ' juta jiwa — sesuai total SUPAS 2025 (' + num(total, 2) + ' juta, selisih pembulatan).</p>' +
      '</div>' +
      '<h2>Proyeksi tiga tahun</h2>' +
      '<div class="table-card"><table><thead><tr><th>Tahun</th><th class="num">Penduduk (juta)</th><th>Keterangan</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<div class="callout"><p><strong>Catatan soal dua angka penduduk:</strong> ' + esc(p.dukcapil.note) + ' Hitung Dukcapil: ' + num(p.dukcapil.total, 2) + ' juta jiwa (laki-laki ' + num(p.dukcapil.male, 1) + ' jt, perempuan ' + num(p.dukcapil.female, 1) + ' jt, usia produktif ' + num(p.dukcapil.workingAge, 2) + '%).</p></div>' +
      sourceLine(p.source)
    );
  }

  function pageEconomy() {
    var e = DATA.economy;
    var perCapita = e.perCapita.map(function (r) {
      return '<tr><td>' + r.year + '</td><td class="num">Rp' + num(r.idr, 1) + ' jt</td><td class="num">US$' + num(r.usd, 1) + '</td></tr>';
    }).join('');
    return (
      '<section class="hero">' +
      '<h1>Ekonomi: <em>Rp23.821 triliun</em>.</h1>' +
      '<p class="lede">PDB Indonesia 2025 tumbuh 5,11% — tahun kelima berturut-turut di atas 5%. Triwulan IV 2025 bahkan tumbuh 5,39%, tertinggi sejak pandemi.</p>' +
      '</section>' +
      '<div class="chart-card">' +
      '<h3>PDB nominal dan pertumbuhan, 2021–2025</h3>' +
      '<p class="chart-sub">Harga berlaku, rupiah triliun. Angka hijau di atas batang = pertumbuhan tahunan.</p>' +
      gdpChart() +
      '<p class="section-note">' + esc(e.q4) + '</p>' +
      '</div>' +
      '<h2>Lima sektor penopang ekonomi</h2>' +
      '<p class="sub">Kelima sektor ini menyumbang ' + num(e.top5share, 2) + '% dari seluruh PDB 2025. Industri pengolahan tetap yang terbesar — hampir seperlima ekonomi.</p>' +
      '<div class="chart-card">' + sectorChart() +
      '<p class="section-note">Pertambangan adalah satu-satunya sektor yang menyusut pada 2025 (−0,66%). Pertanian justru pulih kuat (+5,33%) setelah hanya tumbuh 0,67% pada 2024.</p>' +
      '</div>' +
      '<h2>PDB per kapita</h2>' +
      '<p class="sub">Rata-rata nilai ekonomi per orang — ukuran kasar kemakmuran.</p>' +
      '<div class="table-card"><table><thead><tr><th>Tahun</th><th class="num">Rupiah</th><th class="num">Dolar AS</th></tr></thead><tbody>' + perCapita + '</tbody></table></div>' +
      '<div class="callout red"><p><strong>Inflasi 2025: ' + num(e.inflation.full2025, 2) + '%.</strong> ' + esc(e.inflation.target) + ' Inflasi Agustus 2025 (yoy) tercatat ' + num(e.inflation.aug2025, 2) + '%.</p></div>' +
      sourceLine(e.source + '; BPS, Indeks Harga Konsumen 2025')
    );
  }

  function pageWork() {
    var w = DATA.work;
    var edu = w.byEducation.map(function (r) {
      return '<tr><td>' + esc(r.level) + '</td><td class="num">' + num(r.value, 2) + '%</td></tr>';
    }).join('');
    return (
      '<section class="hero">' +
      '<h1>Kerja: pengangguran <em>4,85%</em>.</h1>' +
      '<p class="lede">Tingkat pengangguran terbuka turun ke 4,85% pada Agustus 2025 — 7,46 juta orang. Tapi di balik angka itu, 57,8% pekerja masih informal dan upah naik lebih pelan dari inflasi.</p>' +
      '</section>' +
      '<div class="stat-list">' +
      '<div class="stat-box"><div class="big">' + num(w.tpt, 2) + '%</div><p>Pengangguran terbuka, Agustus 2025 — turun dari ' + num(w.tptPrev, 2) + '% setahun sebelumnya. Jumlah penganggur: ' + num(w.unemployed, 2) + ' juta orang.</p></div>' +
      '<div class="stat-box"><div class="big">' + num(w.tpak, 2) + '%</div><p>Tingkat partisipasi angkatan kerja — tertinggi kedua dalam belasan tahun untuk bulan Agustus.</p></div>' +
      '<div class="stat-box"><div class="big">Rp' + num(w.wage, 2) + ' jt</div><p>Rata-rata upah buruh per bulan, Agustus 2025 — naik ' + num(w.wageGrowth, 2) + '% dari Rp' + num(w.wagePrev, 2) + ' juta. Di bawah inflasi Agustus (' + num(DATA.economy.inflation.aug2025, 2) + '%) — daya beli riil sedikit tergerus.</p></div>' +
      '<div class="stat-box"><div class="big">' + num(w.informal, 1) + '%</div><p>Pekerja informal — ' + num(w.informalPeople, 2) + ' juta orang bekerja tanpa kontrak dan jaminan sosial formal. Setengah penganggur: ' + num(w.underemployed, 2) + '% (' + num(w.underemployedPeople, 1) + ' juta orang).</p></div>' +
      '</div>' +
      '<h2>Kemiskinan terus turun</h2>' +
      '<p class="sub">Dari 8,57% (September 2024) menjadi 8,25% (September 2025).</p>' +
      '<div class="chart-card">' + povertyChart() + '</div>' +
      '<h2>Pengangguran menurut pendidikan</h2>' +
      '<p class="sub">Paradoksnya: lulusan perguruan tinggi justru paling sulit mendapat kerja.</p>' +
      '<div class="table-card"><table><thead><tr><th>Pendidikan tertinggi</th><th class="num">TPT Agustus 2025</th></tr></thead><tbody>' + edu + '</tbody></table></div>' +
      '<p class="section-note">TPT lulusan diploma/sarjana naik 0,14 poin dari tahun sebelumnya menjadi 5,39% — tertinggi di antara semua jenjang pendidikan.</p>' +
      sourceLine(w.source)
    );
  }

  // ---------- regions page: searchable, filterable, sortable table ----------

  var regionState = { q: '', island: 'Semua', sort: 'pop-desc' };

  function filteredProvinces() {
    var q = regionState.q.trim().toLowerCase();
    var list = DATA.provinces.filter(function (p) {
      var okIsland = regionState.island === 'Semua' || p.island === regionState.island;
      var okQ = !q || p.name.toLowerCase().indexOf(q) !== -1 || p.capital.toLowerCase().indexOf(q) !== -1;
      return okIsland && okQ;
    });
    if (regionState.sort === 'name-asc') list.sort(function (a, b) { return a.name.localeCompare(b.name); });
    else if (regionState.sort === 'name-desc') list.sort(function (a, b) { return b.name.localeCompare(a.name); });
    else if (regionState.sort === 'pop-asc') list.sort(function (a, b) { return a.pop - b.pop; });
    else list.sort(function (a, b) { return b.pop - a.pop; });
    return list;
  }

  function provinceRows() {
    var total = DATA.population.total2025;
    var list = filteredProvinces();
    if (list.length === 0) {
      return '<tr><td colspan="4" class="empty">Tidak ada provinsi yang cocok dengan pencarian “' + esc(regionState.q) + '”. Coba kata lain, atau ubah filter pulau.</td></tr>';
    }
    return list.map(function (p, i) {
      var share = (p.pop / total) * 100;
      var width = (p.pop / DATA.provinces[0].pop) * 100;
      return '<tr>' +
        '<td><span class="rank">' + (i + 1) + '.</span> <strong>' + esc(p.name) + '</strong></td>' +
        '<td class="num">' + num(p.pop, 2) + '<span class="bar-track"><span class="bar-fill" style="width:' + width.toFixed(1) + '%"></span></span></td>' +
        '<td class="num">' + num(share, 2) + '%</td>' +
        '<td>' + esc(p.capital) + ' · ' + esc(p.island) + '</td>' +
        '</tr>';
    }).join('');
  }

  function pageRegions() {
    var islands = ['Semua', 'Jawa', 'Sumatera', 'Sulawesi'];
    var chips = islands.map(function (isl) {
      return '<button class="chip" type="button" data-island="' + esc(isl) + '" aria-pressed="' + (regionState.island === isl) + '">' + esc(isl) + '</button>';
    }).join('');
    var count = filteredProvinces().length;
    return (
      '<section class="hero">' +
      '<h1>Daerah: sepuluh provinsi <em>terbesar</em>.</h1>' +
      '<p class="lede">Cari provinsi, saring per pulau, atau urutkan. Tiga provinsi teratas — semuanya di Jawa — menampung ' + num((50.76 + 42.09 + 38.23) / DATA.population.total2025 * 100, 1) + '% penduduk Indonesia.</p>' +
      '</section>' +
      '<div class="controls">' +
      '<input type="search" id="prov-search" placeholder="Cari provinsi atau ibu kota…" value="' + esc(regionState.q) + '" aria-label="Cari provinsi">' +
      '<select id="prov-sort" aria-label="Urutkan">' +
      '<option value="pop-desc"' + (regionState.sort === 'pop-desc' ? ' selected' : '') + '>Penduduk terbanyak</option>' +
      '<option value="pop-asc"' + (regionState.sort === 'pop-asc' ? ' selected' : '') + '>Penduduk tersedikit</option>' +
      '<option value="name-asc"' + (regionState.sort === 'name-asc' ? ' selected' : '') + '>Nama A–Z</option>' +
      '<option value="name-desc"' + (regionState.sort === 'name-desc' ? ' selected' : '') + '>Nama Z–A</option>' +
      '</select>' +
      '</div>' +
      '<div class="controls"><div class="chip-row">' + chips + '</div></div>' +
      '<p class="result-count" id="prov-count">Menampilkan ' + count + ' dari 10 provinsi terbesar.</p>' +
      '<div class="table-card"><table><thead><tr><th>Provinsi</th><th class="num">Penduduk (juta)</th><th class="num">Pangsa nasional</th><th>Ibu kota · Pulau</th></tr></thead><tbody id="prov-body">' + provinceRows() + '</tbody></table></div>' +
      '<p class="section-note">' + esc(DATA.provinceNote) + '</p>' +
      sourceLine(DATA.provinceSource)
    );
  }

  function pageSources() {
    var items = DATA.sources.map(function (s) {
      return '<li><strong>' + esc(s.name) + '</strong><p>' + esc(s.what) + '</p></li>';
    }).join('');
    return (
      '<section class="hero">' +
      '<h1>Sumber <em>data</em>.</h1>' +
      '<p class="lede">Setiap angka di situs ini berasal dari rilis resmi. Tidak ada angka dari media sosial, tidak ada perkiraan kami sendiri — kecuali jelas ditulis sebagai proyeksi lembaga penerbitnya.</p>' +
      '</section>' +
      '<ul class="source-list">' + items + '</ul>' +
      '<p class="section-note">Angka dapat direvisi pada rilis berikutnya (misalnya PDB 2024 tercatat Rp22.139 triliun pada rilis 5 Februari 2026). Bila ada selisih dengan rilis terbaru, rilis terbaru yang berlaku.</p>'
    );
  }

  // ---------- router ----------

  var routes = {
    '': { nav: 'home', render: pageHome },
    'penduduk': { nav: 'penduduk', render: pagePopulation },
    'ekonomi': { nav: 'ekonomi', render: pageEconomy },
    'kerja': { nav: 'kerja', render: pageWork },
    'daerah': { nav: 'daerah', render: pageRegions },
    'sumber': { nav: 'sumber', render: pageSources },
  };

  function render() {
    var hash = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
    var route = routes[hash] || routes[''];
    view.innerHTML = route.render();
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === route.nav);
    });
    document.title = 'Statistik Indonesia — Angka Resmi Negara';
    if (route.nav === 'daerah') wireRegions();
    window.scrollTo(0, 0);
  }

  function wireRegions() {
    var search = document.getElementById('prov-search');
    var sort = document.getElementById('prov-sort');
    var body = document.getElementById('prov-body');
    var count = document.getElementById('prov-count');
    if (!search || !sort || !body) return;
    function refresh() {
      body.innerHTML = provinceRows();
      var n = filteredProvinces().length;
      count.textContent = 'Menampilkan ' + n + ' dari 10 provinsi terbesar.';
    }
    search.addEventListener('input', function () {
      regionState.q = search.value;
      refresh();
    });
    sort.addEventListener('change', function () {
      regionState.sort = sort.value;
      refresh();
    });
    document.querySelectorAll('[data-island]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        regionState.island = chip.getAttribute('data-island');
        document.querySelectorAll('[data-island]').forEach(function (c) {
          c.setAttribute('aria-pressed', String(c === chip));
        });
        refresh();
      });
    });
  }

  window.addEventListener('hashchange', render);
  render();
})();
