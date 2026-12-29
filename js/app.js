{
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const angka = (n, d = 1) => n.toLocaleString('id-ID', { maximumFractionDigits: d });
  const isi = $('#isi'), laci = $('#laci'), cari = $('#cari');

  const semua = [...DATA.mk, ...DATA.pil];
  const MK = Object.fromEntries(semua.map(m => [m.k, m]));
  const CPL = Object.fromEntries(DATA.cpl.map(c => [c.k, c]));
  const CPMK = Object.fromEntries(DATA.cpmk.map(c => [c.k, c]));
  const lanjutan = k => semua.filter(m => m.pr.includes(k));
  const bobot = (m, cpl) => m.c.filter(x => x.cpl === cpl).reduce((a, x) => a + x.b, 0);
  const huruf = m => m.kel || 'D';
  const pendek = m => m.n.split(':')[0];
  const USULAN = !PENGATURAN.bobotUsulan ? '' : '<p class="catat"><b>Catatan.</b> Bobot penilaian masih berstatus usulan rancangan, belum menjadi keputusan program studi.</p>';

  // Penyimpanan di peramban; halaman tetap berjalan bila penyimpanan diblokir.
  const simpan = (k, v) => { try { localStorage.setItem('kur2027-' + k, JSON.stringify(v)); } catch {} };
  const ambil = (k, v) => { try { return JSON.parse(localStorage.getItem('kur2027-' + k)) ?? v; } catch { return v; } };

  /* ---------- Peta kurikulum ---------- */
  let sorot = null;
  const kotak = m => `<button type="button" class="kot k-${huruf(m)}" data-mk="${m.k}" data-f="${m.k}"><span class="kd"><span><b>${m.k}</b> ${huruf(m)}</span><b>${m.sks}</b></span><span class="nm">${esc(pendek(m))}</span><span class="bb"></span></button>`;
  const legenda = () => `<ul class="legenda">${Object.entries(DATA.kel).map(([k, v]) => `<li class="k-${k}"><i></i>${k} ${esc(v)}</li>`).join('')}</ul>`;
  function beranda() {
    const smt = [1, 2, 3, 4, 5, 6, 7, 8].map(s => {
      const l = DATA.mk.filter(m => m.smt === s);
      return `<section class="smt"><h2>Semester ${s} <span>${l.reduce((a, m) => a + m.sks, 0)} SKS</span></h2><div>${l.map(kotak).join('')}</div></section>`;
    }).join('');
    isi.innerHTML = `
      <div class="pengantar"><div><h1>Kurikulum Teknik Informatika 2027</h1>
      <p class="lead">Pilih mata kuliah untuk melihat isi, prasyarat, dan capaiannya. Sorot satu CPL untuk melihat di mana kemampuan itu dibentuk.</p></div>
      <ul class="angka"><li><b>144</b>SKS</li><li><b>${DATA.mk.length}</b>mata kuliah</li><li><b>${DATA.pil.length}</b>MK pilihan</li><li><b>${DATA.cpl.length}</b>CPL</li><li><b>${DATA.cpmk.length}</b>CPMK</li></ul></div>
      <div class="sorot" role="group" aria-label="Sorot CPL">${DATA.cpl.map(c => `<button type="button" class="pil" data-cpl="${c.k}" data-f="s${c.k}" aria-pressed="false">${c.k}</button>`).join('')}</div>
      <p class="ketpeta" id="ket" aria-live="polite"></p>
      <div class="peta">${smt}</div>${legenda()}
      <h2>Jelajahi panduan</h2>
      <div class="pintu">
        <a href="#profil"><b>Lihat profil dan karier</b><span>Empat profil lulusan, contoh profesi, dan jenjang karier setiap trek.</span></a>
        <a href="#capaian"><b>Telusuri capaian</b><span>Dari profil lulusan ke CPL, CPMK, dan mata kuliah pembentuknya.</span></a>
        <a href="#katalog"><b>Cari mata kuliah</b><span>Seluruh mata kuliah wajib dan pilihan, lengkap dengan Sub-CPMK.</span></a>
        <a href="#rencana"><b>Susun rencana studi</b><span>Periksa prasyarat, batas SKS, trek, dan blok pilihan.</span></a>
        <a href="#hitung"><b>Hitung capaian</b><span>Masukkan skor CPMK dan lihat capaian CPL.</span></a>
        <a href="#ekuivalensi"><b>Cek ekuivalensi 2022</b><span>Padanan mata kuliah Kurikulum 2022 dan sisa yang perlu ditempuh.</span></a>
        <a href="#buku"><b>Baca isi buku</b><span>Tahapan perumusan, pemetaan, penilaian, mutu, dan lampiran.</span></a>
        ${FORM ? '<a href="#saran"><b>Beri saran</b><span>Sampaikan masukan tentang kurikulum kepada program studi.</span></a>' : ''}
      </div>`;
    warnai();
  }
  function warnai(fokus) {
    const ket = $('#ket'); if (!ket) return;
    const f = fokus && MK[fokus], next = f ? lanjutan(fokus).map(m => m.k) : [];
    $$('.kot', isi).forEach(b => {
      const m = MK[b.dataset.mk], w = sorot ? bobot(m, sorot) : 0;
      const pra = f && f.pr.includes(m.k), lj = next.includes(m.k), ini = f === m;
      b.classList.toggle('pra', !!pra); b.classList.toggle('lanjut', lj); b.classList.toggle('ini', !!ini);
      b.classList.toggle('pudar', !!sorot && !w && !pra && !lj && !ini);
      $('.bb', b).textContent = pra ? 'Prasyarat' : lj ? 'Lanjutan' : w ? `Bobot ${w}%` : '';
    });
    $$('[data-cpl]', isi).forEach(b => b.setAttribute('aria-pressed', b.dataset.cpl === sorot));
    if (f) {
      const pil = next.filter(k => k.startsWith('PIL'));
      ket.innerHTML = `<b>${f.k} ${esc(f.n)}.</b> Prasyarat: ${esc(f.pra || 'tidak ada')}. Lanjutan: ${next.filter(k => k.startsWith('MK')).join(', ') || 'tidak ada mata kuliah wajib'}${pil.length ? ` dan ${pil.length} mata kuliah pilihan` : ''}.`;
    } else if (sorot) {
      const n = DATA.mk.filter(m => bobot(m, sorot)).length;
      ket.innerHTML = `<b>${sorot}.</b> ${esc(CPL[sorot].d)} Dibentuk di ${n} mata kuliah. <a href="#${sorot.toLowerCase()}">Lihat rinciannya</a>`;
    } else ket.textContent = !matchMedia('(hover: hover)').matches ? 'Angka di kanan kotak adalah SKS. Ketuk kotak untuk membuka rinciannya.' : 'Arahkan penunjuk ke mata kuliah untuk melihat prasyarat (garis penuh) dan lanjutannya (garis putus). Angka di kanan kotak adalah SKS.';
  }

  /* ---------- Profil lulusan dan prospek karier ---------- */
  // Okupasi per trek diambil dari DATA; baris lintas trek dan contoh profesi dibaca dari Tabel 4.3 dan 5.2 buku supaya selalu sama.
  function karier() {
    const tabel = (idBab, id) => {
      const d = new DOMParser().parseFromString(BUKU.find(b => b.id === idBab).h, 'text/html');
      return $$('tbody tr', d.getElementById(id).nextElementSibling).map(r => [...r.children].map(c => c.innerHTML.split(/<br\s*\/?>/).map(x => { const e = d.createElement('i'); e.innerHTML = x; return e.textContent.trim(); })));
    };
    const okupasi = tabel('bab-4', 'tabel-4-3'), profesi = tabel('bab-5', 'tabel-5-2').map(r => ({ n: r[0][0], prof: r[1][0].split(', ') }));
    const lintas = okupasi.find(r => r[0][0].startsWith('Semua trek'));
    return {
      trek: DATA.trek.map((t, i) => ({ n: t.n, prof: [...new Set([...t.prof.split(', '), ...profesi[i].prof])], awal: t.awal, lanjut: t.lanjut, pil: [...t.p7, ...t.p8] })),
      lintas: { n: lintas[0][0], awal: lintas[1], lanjut: lintas[2] },
      lain: profesi.slice(DATA.trek.length)
    };
  }
  // 'TIK.DSC0502 Analis Data Muda (5)' menjadi nama okupasi dan level KKNI.
  const okup = s => { const m = s.match(/^(?:TIK\.\S+\s+)?(.*?)\s*\((\d)\)$/); return m ? { n: m[1], l: m[2] } : { n: s, l: '' }; };
  function profil() {
    const K = karier();
    const daftar = l => `<ul class="okupasi">${l.map(okup).map(o => `<li><span>${esc(o.n)}</span>${o.l ? `<small>KKNI ${o.l}</small>` : ''}</li>`).join('')}</ul>`;
    const jenjang = t => `<div class="jenjang"><div><h4>Jabatan awal</h4>${daftar(t.awal)}</div><div><h4>Jenjang karier</h4>${daftar(t.lanjut)}</div></div>`;
    const profesi = l => `<p>${l.map(x => `<span class="tag">${esc(x)}</span>`).join('')}</p>`;
    isi.innerHTML = `<h1>Profil lulusan dan prospek karier</h1><p class="lead">${BUKU.find(b => b.id === 'bab-5').lead}</p>
      <h2>${DATA.pl.length === 4 ? 'Empat' : DATA.pl.length} profil lulusan</h2>
      <div class="profil">${DATA.pl.map(p => `<section class="panel"><h3>${esc(p.u)} <small>${p.k}</small></h3><p>${esc(p.d)}</p><p class="cplpl">Dibentuk lewat ${DATA.cpl.filter(c => c.pl.includes(p.k)).map(c => `<a href="#${c.k.toLowerCase()}">${c.k}</a>`).join(', ')}</p></section>`).join('')}</div>
      <h2>Prospek karier menurut trek</h2>
      <p>Jabatan awal dan jenjang karier diambil dari Peta Okupasi Nasional Bidang TIK 2025. KKNI menunjukkan level okupasi: level 5 dan 6 untuk jabatan awal, sedangkan jenjang karier umumnya level 7.</p>
      <div class="karier">${K.trek.map(t => `<section class="panel"><h3>${esc(t.n)}</h3><h4>Contoh profesi</h4>${profesi(t.prof)}${jenjang(t)}
        <details><summary>Mata kuliah pilihan yang mendukung</summary><ul class="dukung">${t.pil.map(k => `<li>${taut(MK[k])}<small>${esc(MK[k].prof)}</small></li>`).join('')}</ul></details></section>`).join('')}</div>
      <h2>Terbuka untuk semua trek</h2>
      <div class="karier"><section class="panel"><h3>Keamanan dan tata kelola</h3>${jenjang(K.lintas)}</section>
      <section class="panel">${K.lain.map(x => `<h3>${esc(x.n)}</h3>${profesi(x.prof)}`).join('')}</section></div>
      <p style="margin-top:18px">Peta Okupasi belum memuat okupasi khusus pengembang game, sehingga trek game memakai okupasi yang terdekat. Kode okupasi ada di <a href="#tabel-4-3">Tabel 4.3</a>, dan cara profil ini dirumuskan ada di <a href="#bab-5">Bab 5</a>.</p>${ajakan('Profil lulusan dan prospek karier')}`;
  }

  /* ---------- Capaian ---------- */
  let cplPilih = 'CPL01', plPilih = null;
  function capaian() {
    const c = CPL[cplPilih];
    const maks = Math.max(...DATA.mk.map(m => m.sks * bobot(m, cplPilih) / 100));
    const cpmk = DATA.cpmk.filter(x => x.cpl === cplPilih).map(x => {
      const l = DATA.mk.flatMap(m => m.c.filter(y => y.cpmk === x.k).map(y => ({ m, b: y.b })));
      return `<h3>${x.k}</h3><p>${esc(x.d)}</p>${l.map(({ m, b }) => `<div class="batang"><a href="#${m.k.toLowerCase()}"><span class="huruf k-${huruf(m)}">${huruf(m)}</span>${m.k} ${esc(pendek(m))}</a><span class="ukur" aria-hidden="true"><i style="width:${m.sks * b / 100 / maks * 100}%"></i></span><span class="kanan">${b}% <span class="huruf" style="background:none;font-weight:400">s${m.smt}</span></span></div>`).join('')}`;
    }).join('');
    isi.innerHTML = `<h1>Telusuri capaian</h1>
      <p class="lead">Profil lulusan diuraikan menjadi 10 CPL, lalu CPMK, dan akhirnya dibentuk di mata kuliah.</p>
      <div class="sorot" role="group" aria-label="Saring menurut profil lulusan"><button type="button" class="pil" data-pl="" data-f="pl" aria-pressed="${!plPilih}">Semua profil</button>${DATA.pl.map(p => `<button type="button" class="pil" data-pl="${p.k}" data-f="${p.k}" aria-pressed="${plPilih === p.k}">${p.k} ${esc(p.u)}</button>`).join('')}</div>
      ${plPilih ? `<p>${esc(DATA.pl.find(p => p.k === plPilih).d)}</p>` : ''}
      <div class="dua"><div class="daftar" role="group" aria-label="Pilih CPL">${DATA.cpl.map(x => `<button type="button" data-pilih="${x.k}" data-f="${x.k}" aria-pressed="${x.k === cplPilih}" class="${plPilih && !x.pl.includes(plPilih) ? 'luar' : ''}"><b>${x.k}</b>${esc(x.r)}</button>`).join('')}</div>
      <section class="panel" aria-live="polite"><h2>${c.k}</h2><p>${esc(c.d)}</p>
      <p><span class="tag">${esc(c.r)}</span>${c.pl.map(p => `<span class="tag">${p} ${esc(DATA.pl.find(q => q.k === p).u)}</span>`).join('')}<span class="tag">Setara ${angka(c.sks, 2)} SKS</span></p>
      <p class="catat">Panjang batang menunjukkan SKS × bobot. Persentase adalah bobot CPMK dalam nilai mata kuliah${PENGATURAN.bobotUsulan ? ', masih berstatus usulan' : ''}. Huruf s menandai semester.</p>${cpmk}</section></div>
      ${matriks()}`;
  }

  // Dua cara baca: bobot berjumlah 100% per mata kuliah, porsi berjumlah 100% per CPL.
  let caraMatriks = 'bobot';
  const sksCpl = c => DATA.mk.reduce((a, m) => a + m.sks * bobot(m, c) / 100, 0);
  function matriks() {
    const porsi = caraMatriks === 'porsi', total = Object.fromEntries(DATA.cpl.map(c => [c.k, sksCpl(c.k)]));
    const satu = v => v.toLocaleString('id-ID', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    const sel = (m, c) => {
      const b = bobot(m, c); if (!b) return '<td></td>';
      const v = porsi ? m.sks * b / total[c] : b, [t, s] = porsi ? [25, 10] : [50, 25];
      return `<td class="${v > t ? 'h3' : v > s ? 'h2' : 'h1'}">${porsi ? satu(v) : v}</td>`;
    };
    const kaki = (n, f) => `<tr class="grup"><th scope="row">${n}</th>${DATA.cpl.map(c => `<td><b>${f(c.k)}</b></td>`).join('')}${porsi ? '' : '<td></td>'}</tr>`;
    return `<section id="matriks"><h2>Matriks CPL dan mata kuliah</h2>
      <div class="sorot" role="group" aria-label="Cara membaca matriks"><button type="button" class="pil" data-cara="bobot" data-f="cb" aria-pressed="${!porsi}">Bobot dalam mata kuliah</button><button type="button" class="pil" data-cara="porsi" data-f="cp" aria-pressed="${porsi}">Porsi dalam CPL</button></div>
      <p>${porsi ? '<b>Dibaca per kolom, setiap CPL berjumlah 100%.</b> Angka adalah porsi mata kuliah dalam satu CPL, yaitu SKS × bobot ÷ SKS setara CPL. Karena pembulatan, jumlah angka yang tampil dapat berselisih 0,1. Magang I dihitung dengan paket acuan 18 SKS.' : '<b>Dibaca per baris, setiap mata kuliah berjumlah 100%.</b> Angka adalah persentase nilai mata kuliah yang mengukur CPL tersebut. Kolomnya tidak dijumlahkan.'}</p>
      <div class="scroll matriks" tabindex="0" role="region" aria-label="${porsi ? 'Porsi mata kuliah dalam CPL' : 'Bobot CPL dalam mata kuliah'}"><table><thead><tr><th scope="col">Mata kuliah</th>${DATA.cpl.map(x => `<th scope="col" class="c">${x.k}</th>`).join('')}${porsi ? '' : '<th scope="col" class="c">Jumlah</th>'}</tr></thead><tbody>${DATA.mk.map(m => `<tr><th scope="row"><a href="#${m.k.toLowerCase()}">${m.k} ${esc(pendek(m))}</a></th>${DATA.cpl.map(x => sel(m, x.k)).join('')}${porsi ? '' : `<td><b>${m.c.reduce((a, x) => a + x.b, 0)}</b></td>`}</tr>`).join('')}${porsi ? kaki('Jumlah (%)', () => 100) : ''}${kaki('SKS setara', c => satu(+total[c].toFixed(6)))}</tbody></table></div></section>`;
  }

  /* ---------- Katalog ---------- */
  const saring = { q: '', jenis: '', smt: '', kel: '', cpl: '' };
  const kartu = m => `<a href="#${m.k.toLowerCase()}"><span class="kd"><span class="huruf k-${huruf(m)}">${huruf(m)}</span>${m.k} · ${m.sks} SKS (${m.t}-${m.p}) · semester ${m.smt}</span><span class="nm">${esc(m.n)}</span><span class="ds">${esc(m.d)}</span></a>`;
  function katalog() {
    const pil = (id, label, ops) => `<label>${label}<select data-saring="${id}">${ops.map(([v, t]) => `<option value="${esc(v)}"${String(v) === saring[id] ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
    const bid = [...new Set(DATA.pil.map(p => p.bid))];
    isi.innerHTML = `<h1>Mata kuliah</h1><p class="lead">Katalog ${DATA.mk.length} mata kuliah dalam struktur kurikulum dan ${DATA.pil.length} mata kuliah pilihan. Buka satu kartu untuk melihat CPMK, Sub-CPMK, dan penilaiannya.</p>
      <div class="saring"><label>Kata kunci<input type="search" data-saring="q" value="${esc(saring.q)}" placeholder="Misalnya basis data, jaringan, MK13"></label>
      ${pil('jenis', 'Jenis', [['', 'Semua'], ['w', 'Dalam struktur'], ['p', 'Pilihan']])}
      ${pil('smt', 'Semester', [['', 'Semua'], ...[1, 2, 3, 4, 5, 6, 7, 8].map(s => [s, 'Semester ' + s])])}
      ${pil('kel', 'Kelompok atau bidang', [['', 'Semua'], ...Object.entries(DATA.kel).map(([k, v]) => [k, k + ' ' + v]), ...bid.map(b => [b, 'Pilihan: ' + b])])}
      ${pil('cpl', 'CPL', [['', 'Semua'], ...DATA.cpl.map(c => [c.k, c.k])])}</div>
      <p id="jumlah" aria-live="polite"></p><div class="kartu" id="kartu"></div>`;
    isiKatalog();
  }
  function isiKatalog() {
    const kata = saring.q.toLowerCase().split(/\s+/).filter(Boolean);
    const l = semua.filter(m => {
      if (saring.jenis === 'w' && m.bid || saring.jenis === 'p' && !m.bid) return false;
      if (saring.smt && m.smt !== +saring.smt) return false;
      if (saring.kel && m.kel !== saring.kel && m.bid !== saring.kel) return false;
      if (saring.cpl && !bobot(m, saring.cpl)) return false;
      const t = `${m.k} ${m.n} ${m.en} ${m.d} ${m.prof || ''}`.toLowerCase();
      return kata.every(w => t.includes(w));
    });
    $('#jumlah').textContent = l.length ? `${l.length} mata kuliah ditemukan.` : 'Tidak ada mata kuliah yang cocok. Kurangi saringan atau ganti kata kunci.';
    $('#kartu').innerHTML = l.map(kartu).join('');
  }

  /* ---------- Rincian mata kuliah ---------- */
  const tabelPaket = () => `<h3>Pilihan paket</h3><div class="scroll"><table><thead><tr><th scope="col">Paket</th><th scope="col" class="c">Jam</th><th scope="col">MK pilihan pengganti</th><th scope="col" class="c">Total lulus</th></tr></thead><tbody>${DATA.paket.map(p => `<tr><td><b>${p.sks} SKS</b></td><td class="c">${p.jam}</td><td>${p.mk ? `${p.mk} MK (${p.mk * 3} SKS)` : '–'}</td><td class="c">${p.total} SKS</td></tr>`).join('')}</tbody></table></div><p>MK pilihan pengganti ditempuh di luar blok pilihan 12 SKS. Selengkapnya ada di <a href="#bab-17-4">Bab 17</a>.</p>`;
  let trekLaci = 'AI';
  const taut = m => `<a href="#${m.k.toLowerCase()}">${m.k} ${esc(pendek(m))}</a>`;
  function bukaMK(k) {
    const m = MK[k], lj = lanjutan(k), blok = k === 'MK39' || k === 'MK42';
    const cpl = DATA.cpl.map(c => [c.k, bobot(m, c.k)]).filter(x => x[1]);
    const cpmk = m.c.map(x => `<div class="cpmk"><header><span>${x.cpmk} <a href="#${x.cpl.toLowerCase()}">${x.cpl}</a></span><span>${x.b}%</span></header>
      <p>${esc(CPMK[x.cpmk].d)}</p>${x.s.length ? `<ul>${x.s.map(s => `<li>${esc(s)}</li>`).join('')}</ul>` : ''}
      ${x.t.map((v, i) => v ? `<span class="tag">${esc(DATA.tek[i])} ${v}</span>` : '').join('')}</div>`).join('');
    const tr = DATA.trek.find(t => t.id === trekLaci);
    const capstone = k !== 'MK37' ? '' : `<h3>Sub-CPMK menurut trek</h3><div class="trek">${DATA.trek.map(t => `<button type="button" data-treklaci="${t.id}" aria-pressed="${t.id === trekLaci}">${esc(t.n)}</button>`).join('')}</div>
      ${tr.tahap.map(h => `<p><b>${esc(h)}</b></p><ul>${tr.sub.filter(s => s.tahap === h).map(s => `<li>${s.cpmk}: ${esc(s.s)}</li>`).join('')}</ul>`).join('')}`;
    laci.innerHTML = `<div class="laci-atas"><span>${m.k}</span><button type="button" data-tutup>Tutup</button></div>
      <h2 id="laci-judul">${esc(m.n)}</h2><p class="en" lang="en">${esc(m.en)}</p><p>${esc(m.d)}</p>
      <dl class="fakta"><dt>Beban</dt><dd>${k === 'MK38' ? `Paket ${DATA.paket.map(p => p.sks).join(', ')} SKS, dengan acuan 18 SKS` : `${m.sks} SKS (${m.t} teori, ${m.p} praktik)`}</dd><dt>Semester</dt><dd>${m.smt}</dd>
      <dt>Kategori</dt><dd>${esc(m.kat)}${m.bid ? ', bidang ' + esc(m.bid) : ''}</dd>
      <dt>Prasyarat</dt><dd>${m.pr.length ? m.pr.map(p => taut(MK[p])).join('<br>') : esc(m.pra || 'Tidak ada')}</dd>
      ${lj.length ? `<dt>Lanjutan</dt><dd>${lj.map(taut).join('<br>')}</dd>` : ''}
      ${asalMK(k) ? `<dt>Padanan 2022</dt><dd>${esc(asalMK(k))} (<a href="#ekuivalensi">lihat aturan</a>)</dd>` : ''}
      ${m.prof ? `<dt>Profesi terkait</dt><dd>${esc(m.prof)}</dd>` : ''}
      <dt>Bobot CPL</dt><dd>${cpl.map(([c, b]) => `${c} ${b}%`).join(', ')}</dd>
      ${m.bk.length ? `<dt>Bahan kajian</dt><dd>${m.bk.map(b => b + (DATA.bk[b] ? ' ' + esc(DATA.bk[b]) : '')).join('<br>')}</dd>` : ''}
      ${m.ka.length ? `<dt>Area CS2023</dt><dd>${m.ka.map(a => esc(DATA.area[a] || a)).join(', ')}</dd>` : ''}</dl>
      ${k === 'MK38' ? tabelPaket() : ''}
      ${blok ? '<p><a href="#rencana">Susun isi blok pilihan</a></p>' : ''}
      <h3>CPMK, Sub-CPMK, dan penilaian</h3>${USULAN}${cpmk}${capstone}${ajakan(m.k + ' ' + m.n)}`;
    if (!laci.open) laci.showModal();
    laci.scrollTop = 0;
  }

  /* ---------- Rencana studi ---------- */
  const awalRencana = () => ({ smt: 3, ips: 24, lulus: DATA.mk.filter(m => m.smt < 3).map(m => m.k), ambil: [], pola: 'A', magang: 18, ganti: [], trek: 'AI', p7: [...DATA.trek[0].p7], p8: DATA.trek[0].p8[0] });
  let R = { ...awalRencana(), ...ambil('rencana', {}) };
  const paketR = () => DATA.paket.find(p => p.sks === R.magang);
  // MK dalam rencana: struktur kurikulum ditambah MK pilihan pengganti untuk paket Magang I 12 dan 15 SKS.
  const daftarR = () => [...DATA.mk, ...R.ganti.map(k => MK[k])].filter(m => sksR(m)).sort((a, b) => a.smt - b.smt);
  function aturGanti() {
    const blok = R.pola === 'A' ? [...R.p7, R.p8] : [], tr = DATA.trek.find(t => t.id === R.trek);
    const calon = [...tr.p8, ...tr.p7, ...DATA.pil.map(p => p.k)].filter(k => !blok.includes(k));
    R.ganti = [...new Set(R.ganti.filter(k => MK[k] && !blok.includes(k)))].slice(0, paketR().mk);
    for (const k of calon) if (R.ganti.length < paketR().mk && !R.ganti.includes(k)) R.ganti.push(k);
    const ada = new Set(daftarR().map(m => m.k));
    R.lulus = R.lulus.filter(k => ada.has(k)); R.ambil = R.ambil.filter(k => ada.has(k));
  }
  const sksR = m => m.k === 'MK38' ? R.magang : R.pola === 'B' ? (m.k === 'MK39' ? 12 : m.k === 'MK42' ? 0 : m.sks) : m.sks;
  const namaR = m => m.bid ? m.n + ' (pengganti Magang I)' : m.k === 'MK39' ? (R.pola === 'B' ? 'Magang II penuh' : 'Blok Pilihan 1: tiga mata kuliah pilihan') : m.k === 'MK42' ? 'Blok Pilihan 2: satu mata kuliah pilihan' : m.n;
  const jml = l => l.reduce((a, k) => a + sksR(MK[k]), 0);
  function kurang(m) {
    const sks = jml(R.lulus), k = m.pr.filter(p => !R.lulus.includes(p));
    if (m.k === 'MK33' && sks < 70) k.push('minimal 70 SKS lulus');
    if (m.k === 'MK38') { if (sks < 94) k.push('minimal 94 SKS lulus'); if (!R.lulus.includes('MK37')) k.push('MK37 Capstone Project'); }
    return k;
  }
  const batasR = () => R.smt <= 2 ? (R.smt === 1 ? 20 : Math.min(20, R.ips)) : R.ips;
  function rapikan() { R.ambil = R.ambil.filter(k => !R.lulus.includes(k) && sksR(MK[k]) && !kurang(MK[k]).length); }
  function rencana() {
    aturGanti(); rapikan(); simpan('rencana', R);
    const semuaR = daftarR(), sisa = semuaR.filter(m => !R.lulus.includes(m.k)), bisa = sisa.filter(m => !kurang(m).length), belum = sisa.filter(m => kurang(m).length);
    const tot = jml(R.ambil), batas = batasR(), sudah = jml(R.lulus), tr = DATA.trek.find(t => t.id === R.trek);
    const op = (l, v) => l.map(([a, b]) => `<option value="${a}"${a == v ? ' selected' : ''}>${b}</option>`).join('');
    const terbuka = $$('details[open]', isi).map(d => d.dataset.d);
    const pilOp = (v, smt) => op(DATA.pil.filter(p => p.smt === smt).map(p => [p.k, `${p.k} ${esc(p.n)}`]), v);
    const ganda = new Set(R.p7).size < 3;
    const profil = [...new Set([...R.p7, R.p8].flatMap(k => MK[k].prof.split(', ')))];
    isi.innerHTML = `<h1>Rencana studi</h1><p class="lead">Tandai mata kuliah yang sudah lulus, lalu lihat apa yang dapat diambil. Isian awal hanya contoh dan tersimpan di peramban Anda.</p>
      <div class="tiga"><label>Semester yang akan dijalani<select data-r="smt" data-f="r1">${op([1, 2, 3, 4, 5, 6, 7, 8].map(s => [s, 'Semester ' + s]), R.smt)}</select></label>
      <label>IPS semester sebelumnya<select data-r="ips" data-f="r2">${op([[24, '3,00–4,00 (maks. 24 SKS)'], [21, '2,50–2,99 (maks. 21 SKS)'], [18, '2,00–2,49 (maks. 18 SKS)'], [15, '1,50–1,99 (maks. 15 SKS)'], [12, '0,00–1,49 (maks. 12 SKS)']], R.ips)}</select></label>
      <label>Pola semester 7 dan 8<select data-r="pola" data-f="r3">${op([['A', 'Pola A: mata kuliah pilihan'], ['B', 'Pola B: Magang II penuh']], R.pola)}</select></label>
      <label>Paket Magang I<select data-r="magang" data-f="r4">${op(DATA.paket.map(p => [p.sks, `${p.sks} SKS${p.mk ? ` + ${p.mk} MK pilihan` : p.sks === 18 ? ' (acuan)' : ''}`]), R.magang)}</select></label></div>
      <div class="baris" style="margin:14px 0 26px"><button type="button" data-aksi="tandai" data-f="a1">Tandai lulus semua semester sebelumnya</button><button type="button" data-aksi="ulang" data-f="a2">Kembalikan ke contoh</button></div>
      <div class="dua" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))">
      <section class="panel"><h2>Sudah lulus</h2><p>${sudah} dari ${paketR().total} SKS</p>${[1, 2, 3, 4, 5, 6, 7, 8].map(s => {
        const l = semuaR.filter(m => m.smt === s);
        return `<details data-d="${s}"${terbuka.includes(String(s)) ? ' open' : ''}><summary>Semester ${s}: ${l.filter(m => R.lulus.includes(m.k)).length} dari ${l.length}</summary>${l.map(m => `<label class="cek"><input type="checkbox" data-lulus="${m.k}" data-f="l${m.k}"${R.lulus.includes(m.k) ? ' checked' : ''}><span>${m.k} ${esc(namaR(m))}</span>${sksR(m)} SKS</label>`).join('')}</details>`;
      }).join('')}</section>
      <section class="panel"><h2>Dapat diambil</h2><div class="total" aria-live="polite"><b>${tot}</b> dari maksimal ${batas} SKS${tot > batas ? `<br><span class="lebih">Melebihi batas ${tot - batas} SKS</span>` : ''}</div>
      <button type="button" class="utama" data-aksi="isi" data-f="a3">Isi otomatis sampai semester ${R.smt}</button>
      <div style="margin-top:12px">${bisa.map(m => `<label class="cek"><input type="checkbox" data-ambil="${m.k}" data-f="b${m.k}"${R.ambil.includes(m.k) ? ' checked' : ''}><span>${m.k} ${esc(namaR(m))}<small>Semester ${m.smt}</small></span>${sksR(m)} SKS</label>`).join('') || '<p>Tidak ada mata kuliah yang tersisa untuk diambil.</p>'}</div>
      ${belum.length ? `<details data-d="belum"${terbuka.includes('belum') ? ' open' : ''}><summary>Belum memenuhi prasyarat: ${belum.length}</summary>${belum.map(m => `<div class="cek mati"><span>${m.k} ${esc(namaR(m))}<small>Kurang: ${esc(kurang(m).join(', '))}</small></span>${sksR(m)} SKS</div>`).join('')}</details>` : ''}
      </section></div>
      <p style="margin-top:18px">Semester 1 dan 2 maksimal 20 SKS. Penawaran mata kuliah mengikuti jadwal program studi, dan rencana akhir disetujui penasihat akademik. Dasarnya ada di <a href="#bab-9-5">Bab 9</a>.</p>
      <h2>Trek dan blok pilihan</h2><p>Trek menentukan proyek Capstone. Mata kuliah pilihan boleh diambil dari bidang lain.</p>
      <div class="trek">${DATA.trek.map(t => `<button type="button" data-trek="${t.id}" data-f="t${t.id}" aria-pressed="${t.id === R.trek}">${esc(t.n)}</button>`).join('')}</div>
      <section class="panel"><h3>Capstone Project ${esc(tr.n)}</h3><ol>${tr.tahap.map(h => `<li>${esc(h)}</li>`).join('')}</ol>
      <dl class="fakta"><dt>Prospek profesi</dt><dd>${esc(tr.prof)}</dd><dt>Okupasi awal</dt><dd>${tr.awal.map(esc).join('<br>')}</dd><dt>Okupasi lanjut</dt><dd>${tr.lanjut.map(esc).join('<br>')}</dd></dl>
      ${R.pola === 'A' ? `<h3>Empat mata kuliah pilihan, 12 SKS</h3><div class="tiga">${R.p7.map((k, i) => `<label>Semester 7, pilihan ${i + 1}<select data-p7="${i}" data-f="p${i}">${pilOp(k, 7)}</select></label>`).join('')}<label>Semester 8<select data-p8 data-f="p8">${pilOp(R.p8, 8)}</select></label></div>
      ${ganda ? '<p class="lebih" style="margin-top:12px">Ada mata kuliah pilihan yang sama. Pilih tiga yang berbeda untuk semester 7.</p>' : ''}
      <div class="kartu" style="margin:16px 0">${[...new Set([...R.p7, R.p8])].map(k => kartu(MK[k])).join('')}</div><p><b>Profesi terkait:</b> ${esc(profil.join(', '))}.</p>` : '<p>Pada pola B, 12 SKS blok pilihan diisi Magang II penuh di semester 7. Semester 7 berisi 17 SKS dan semester 8 berisi Tugas Akhir 6 SKS, belum termasuk MK pilihan pengganti Magang I.</p>'}
      ${R.ganti.length ? `<h3>MK pilihan pengganti Magang I, ${R.ganti.length * 3} SKS</h3><p>Paket Magang I ${R.magang} SKS dilengkapi ${R.ganti.length} mata kuliah di luar blok pilihan.</p><div class="tiga">${R.ganti.map((k, i) => `<label>Pengganti ${i + 1}<select data-ganti="${i}" data-f="g${i}">${op(DATA.pil.filter(p => p.k === k || !R.ganti.includes(p.k) && !(R.pola === 'A' && [...R.p7, R.p8].includes(p.k))).map(p => [p.k, `${p.k} ${esc(p.n)} (smt ${p.smt})`]), k)}</select></label>`).join('')}</div>` : ''}</section>`;
  }
  function isiOtomatis() {
    R.ambil = []; let t = 0;
    for (const m of daftarR()) if (m.smt <= R.smt && !R.lulus.includes(m.k) && !kurang(m).length && t + sksR(m) <= batasR()) { R.ambil.push(m.k); t += sksR(m); }
  }

  /* ---------- Hitung capaian ---------- */
  const contoh = () => [{ k: 'MK04', s: { CPMK071: 80, CPMK073: 70 } }, { k: 'MK18', s: { CPMK072: 60 } }];
  let H = ambil('hitung', null) || contoh();
  const sksH = h => h.sks || MK[h.k].sks;     // Magang I memakai SKS paket yang diambil
  function hitung() {
    isi.innerHTML = `<h1>Hitung capaian</h1><p class="lead">Masukkan skor CPMK (0–100) dari beberapa mata kuliah. Capaian CPL dihitung dengan rumus di <a href="#bab-16-4">Bab 16</a>. Isian awal hanya contoh.</p>${USULAN}
      <div class="dua" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))"><div>
      <div class="baris"><select id="tambah" data-f="h0" aria-label="Mata kuliah yang ditambahkan">${semua.filter(m => !H.some(h => h.k === m.k) && m.k !== 'MK39' && m.k !== 'MK42').map(m => `<option value="${m.k}">${m.k} ${esc(pendek(m))}</option>`).join('')}</select><button type="button" class="utama" data-aksi="tambah" data-f="h1">Tambah</button><button type="button" data-aksi="kosong" data-f="h2">Kosongkan</button></div>
      ${H.map((h, i) => { const m = MK[h.k]; return `<section class="panel" style="margin-top:14px"><div class="baris" style="justify-content:space-between"><h3 style="margin:0"><a href="#${m.k.toLowerCase()}">${m.k}</a> ${esc(pendek(m))}${h.k === 'MK38' ? '' : `, ${m.sks} SKS`}</h3>${h.k === 'MK38' ? `<label>Paket <select data-hsks="${i}" data-f="hs">${DATA.paket.map(p => `<option value="${p.sks}"${p.sks === sksH(h) ? ' selected' : ''}>${p.sks} SKS</option>`).join('')}</select></label>` : ''}<button type="button" data-hapus="${i}" aria-label="Hapus ${m.k}">Hapus</button></div><p data-nilai="${i}"></p>${m.c.map(x => `<label class="skor"><span><b>${x.cpmk}</b> (${x.cpl}, bobot ${x.b}%)<br>${esc(CPMK[x.cpmk].d)}</span><input type="number" min="0" max="100" step="any" inputmode="decimal" data-h="${i}" data-c="${x.cpmk}" value="${h.s[x.cpmk] ?? ''}" aria-label="Skor ${x.cpmk} ${m.k}"></label>`).join('')}</section>`; }).join('') || '<p style="margin-top:14px">Belum ada mata kuliah. Pilih satu lalu tekan Tambah.</p>'}
      </div><section class="panel" id="hc" aria-live="polite"></section></div>`;
    hasilHitung();
  }
  function hasilHitung() {
    simpan('hitung', H);
    const sah = v => typeof v === 'number' && v >= 0 && v <= 100, at = {}, ba = {}, dari = {};
    H.forEach((h, i) => {
      const m = MK[h.k]; let n = 0, w = 0;
      for (const x of m.c) { const v = h.s[x.cpmk]; if (!sah(v)) continue; n += x.b * v; w += x.b; at[x.cpl] = (at[x.cpl] || 0) + sksH(h) * x.b * v; ba[x.cpl] = (ba[x.cpl] || 0) + sksH(h) * x.b; (dari[x.cpl] ??= new Set()).add(m.k); }
      const na = n / 100, kat = na >= 80 ? 'sangat baik' : na >= 65 ? 'baik' : na >= 50 ? 'cukup' : 'kurang';
      $(`[data-nilai="${i}"]`).textContent = w === 100 ? `Nilai akhir ${angka(na, 2)}, kategori ${kat}.` : `Skor terisi untuk ${w}% bobot. Nilai akhir muncul setelah semua skor diisi.`;
    });
    $('#hc').innerHTML = `<h2>Capaian CPL</h2>${DATA.cpl.map(c => ba[c.k] ? `<div class="hasil"><b>${c.k}</b><span class="ukur" style="height:14px"><i style="width:${at[c.k] / ba[c.k]}%"></i></span><span class="kanan">${angka(at[c.k] / ba[c.k])}</span></div>` : `<div class="hasil" style="color:var(--redup)"><span>${c.k}</span><span>Belum ada skor</span><span></span></div>`).join('')}
      <p class="rumus" style="margin-top:16px">Capaian CPL = Σ (SKS × bobot CPMK × skor CPMK) ÷ Σ (SKS × bobot CPMK)</p>
      <p>SKS yang dihitung adalah SKS yang benar-benar diambil, termasuk paket Magang I.</p><p>Hasil ini adalah capaian sementara dari mata kuliah yang dimasukkan, bukan nilai resmi.</p>`;
  }

  /* ---------- Ekuivalensi Kurikulum 2022 ---------- */
  const asal22 = DATA.ek.flatMap((e, i) => e.a.map((a, j) => ({ ...a, id: i + '-' + j })));
  const E = ambil('ekuivalensi', {});           // id mata kuliah 2022 -> SKS pada transkrip
  const asalMK = k => DATA.ek.filter(e => e.t.includes(k)).map(e => e.a.map(a => a.n).join(' + ')).join(' atau ');
  function akui(pilih) {
    const h = { penuh: [], tugas: [], tinjau: [], sisa: [], lebih: [], sks22: 0 };
    const sks = l => l.reduce((a, k) => a + MK[k].sks, 0);
    let magang = 0, pilihan = 0; const terpakai = new Set();
    DATA.ek.forEach((e, i) => {
      const ada = e.a.map((a, j) => pilih[i + '-' + j]).filter(v => v > 0), n = ada.reduce((a, v) => a + v, 0);
      if (!ada.length) return;
      h.sks22 += n;
      const x = { t: e.t, asal: e.a.filter((a, j) => pilih[i + '-' + j] > 0).map(a => a.n).join(' + '), at: e.at, sks: sks(e.t) };
      if (e.j === 'magang') { magang += n; return; }
      if (e.j === 'pilihan') { pilihan += n; return; }
      e.t.forEach(k => terpakai.add(k));
      if (e.j === 'tinjau') { h.tinjau.push({ ...x, ket: 'Menunggu tinjauan portofolio oleh program studi' }); if (n > x.sks) h.lebih.push({ asal: x.asal, sks: n - x.sks }); }
      else if (ada.length < e.a.length) h.tinjau.push({ ...x, ket: 'Belum lulus: ' + e.a.filter((a, j) => !(pilih[i + '-' + j] > 0)).map(a => a.n).join(', ') + '. Diakui setelah tugas atau ujian untuk materi yang kurang' });
      else {
        const beda = n - x.sks;
        if (beda < 0) h.tugas.push({ ...x, ket: `Kurang ${-beda} SKS. ${e.at}` }); else h.penuh.push({ ...x, ket: e.at });
        if (beda > 0) h.lebih.push({ asal: x.asal, sks: beda });
      }
    });
    // Magang dan blok pilihan diakui sebagian menurut SKS yang sudah ditempuh.
    const bagi = (kode, n, nama) => {
      const penuh = sks(kode), d = Math.min(n, penuh);
      kode.forEach(k => terpakai.add(k));
      if (d) h.penuh.push({ t: kode, sks: d, asal: nama, ket: `Diakui ${d} dari ${penuh} SKS` });
      if (penuh > d) h.sisa.push({ t: kode, sks: penuh - d, ket: !d ? '' : `Sisa dari ${penuh} SKS` + (kode[0] === 'MK38' && d >= 12 ? '. Dapat diganti MK pilihan menurut paket Magang I' : '') });
      if (n > penuh) h.lebih.push({ asal: nama, sks: n - penuh });
    };
    if (magang) bagi(['MK38'], magang, 'Magang');
    if (pilihan) bagi(['MK39', 'MK42'], pilihan, 'Mata kuliah lintas prodi');
    DATA.mk.forEach(m => { if (!terpakai.has(m.k)) h.sisa.push({ t: [m.k], sks: m.sks, ket: DATA.baru.includes(m.k) && !['MK39', 'MK42'].includes(m.k) ? 'Mata kuliah baru, belum ada padanan 2022' : '' }); });
    h.sisa.sort((a, b) => MK[a.t[0]].smt - MK[b.t[0]].smt || a.t[0].localeCompare(b.t[0]));
    h.jml = Object.fromEntries(['penuh', 'tugas', 'tinjau', 'sisa', 'lebih'].map(k => [k, h[k].reduce((a, x) => a + x.sks, 0)]));
    return h;
  }
  function ekuivalensi() {
    simpan('ekuivalensi', E);
    const h = akui(E), smt = [...new Set(asal22.map(a => a.s))].sort();
    const isian = a => {
      const v = E[a.id];
      if (!v || a.k && a.k.length === 1) return `${a.k ? a.k.join(' atau ') : a.r.join('–')} SKS`;
      return a.k ? `<select data-esks="${a.id}" data-f="k${a.id}" aria-label="SKS ${esc(a.n)} pada transkrip">${a.k.map(k => `<option${k === v ? ' selected' : ''}>${k}</option>`).join('')}</select> SKS`
        : `<input type="number" min="${a.r[0]}" max="${a.r[1]}" value="${v}" data-esks="${a.id}" data-f="k${a.id}" aria-label="SKS ${esc(a.n)} pada transkrip"> SKS`;
    };
    const baris = x => `<div class="akui"><b>${x.sks} SKS</b> ${x.t.map(k => taut(MK[k])).join(', ')}${x.asal ? `<small>Dari ${esc(x.asal)}</small>` : ''}${x.ket ? `<small>${esc(x.ket)}</small>` : ''}</div>`;
    const buka = $$('details[data-e]', isi), terbuka = buka.length ? buka.filter(d => d.open).map(d => d.dataset.e) : ['penuh', 'tugas', 'tinjau'];
    const grup = (k, judul, ket) => h[k].length ? `<details data-e="${k}"${terbuka.includes(k) ? ' open' : ''}><summary>${judul}: ${h.jml[k]} SKS</summary><p>${ket}</p>${h[k].map(baris).join('')}</details>` : '';
    isi.innerHTML = `<h1>Ekuivalensi Kurikulum 2022</h1><p class="lead">Lihat padanan mata kuliah Kurikulum 2022 di Kurikulum 2027, lalu periksa mata kuliah yang dapat diakui dan yang masih perlu ditempuh.</p>
      <p>Angkatan 2026 dan sebelumnya tetap memakai Kurikulum 2022 sampai lulus, kecuali memilih pindah dengan persetujuan program studi. Selengkapnya ada di <a href="#bab-18-3">Bab 18</a>.</p>
      <section class="panel"><h3>Aturan pengakuan</h3><ul>
        <li><b>SKS lama kurang:</b> diakui dengan tugas tambahan, tanpa mengulang mata kuliah.</li>
        <li><b>SKS lama lebih:</b> kelebihannya dicatat dan tidak mengurangi blok pilihan.</li>
        <li><b>Mata kuliah gabungan baru lulus sebagian:</b> diakui setelah tugas atau ujian untuk materi yang kurang.</li>
        <li><b>Blok trek 18–20 SKS:</b> diakui sebagai MK30 dan MK37 setelah program studi meninjau portofolio.</li></ul>
        <p>Hasil di bawah adalah perkiraan. Pengakuan resmi ditetapkan program studi berdasarkan transkrip.</p></section>
      <h2>Cek pengakuan mata kuliah</h2>
      <div class="baris" style="margin-bottom:18px"><button type="button" data-aksi="e14" data-f="e1">Tandai semester 1 sampai 4</button><button type="button" data-aksi="ekosong" data-f="e2">Kosongkan</button></div>
      <div class="dua" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr))">
      <section class="panel"><h2>Sudah lulus di Kurikulum 2022</h2><p>Bila ada pilihan SKS, sesuaikan dengan transkrip.</p>${smt.map(s => `<fieldset class="semester"><legend>Semester ${s}</legend>${asal22.filter(a => a.s === s).map(a => `<div class="cek"><input type="checkbox" id="e${a.id}" data-e22="${a.id}" data-f="e${a.id}"${E[a.id] ? ' checked' : ''}><span><label for="e${a.id}">${esc(a.n)}</label></span>${isian(a)}</div>`).join('')}</fieldset>`).join('')}</section>
      <section class="panel"><h2>Hasil di Kurikulum 2027</h2>${h.sks22 ? `
        <ul class="ringkas" aria-live="polite"><li><b>${h.jml.penuh}</b>SKS diakui</li><li><b>${h.jml.tugas}</b>SKS diakui dengan tugas tambahan</li><li><b>${h.jml.tinjau}</b>SKS diakui setelah ujian atau tinjauan</li><li><b>${h.jml.sisa}</b>SKS masih ditempuh</li></ul>
        <p>Jumlah keempatnya 144 SKS. SKS Kurikulum 2022 yang ditandai: ${h.sks22}.</p>
        ${grup('penuh', 'Diakui', 'SKS dan capaiannya terpenuhi menurut tabel ekuivalensi.')}
        ${grup('tugas', 'Diakui dengan tugas tambahan', 'SKS 2022 lebih kecil daripada SKS 2027, sehingga ada kekurangan yang dipenuhi lewat tugas.')}
        ${grup('tinjau', 'Diakui setelah ujian atau tinjauan', 'Pasangannya belum lengkap, atau portofolionya perlu ditinjau program studi.')}
        ${grup('sisa', 'Masih ditempuh', 'Mata kuliah Kurikulum 2027 yang belum terpenuhi.')}
        ${h.lebih.length ? `<details data-e="lebih"${terbuka.includes('lebih') ? ' open' : ''}><summary>Kelebihan SKS: ${h.jml.lebih} SKS</summary><p>Dicatat dan tidak mengurangi blok pilihan.</p>${h.lebih.map(x => `<div class="akui"><b>${x.sks} SKS</b> dari ${esc(x.asal)}</div>`).join('')}</details>` : ''}
        <p style="margin-top:16px"><button type="button" class="utama" data-aksi="erencana" data-f="e3">Lanjutkan ke Rencana studi</button></p><p>Mata kuliah yang diakui penuh atau dengan tugas tambahan akan ditandai lulus di sana, menggantikan tanda yang sudah ada.</p>` : '<p>Tandai mata kuliah yang sudah lulus untuk melihat hasilnya.</p>'}</section></div>
      <h2>Tabel ekuivalensi</h2>
      <label>Cari mata kuliah 2022 atau 2027<input type="search" id="cari-ek" style="display:block;width:min(100%,420px);margin:4px 0 14px;font-size:16px" placeholder="Misalnya matematika, MK19"></label>
      <div class="scroll"><table class="stack"><thead><tr><th scope="col">Kurikulum 2022</th><th scope="col" class="c">SKS</th><th scope="col">Kurikulum 2027</th><th scope="col" class="c">SKS</th><th scope="col">Aturan pengakuan</th></tr></thead><tbody id="tabel-ek">${DATA.ekv.map(r => `<tr><td><b>${esc(r[0])}</b></td><td class="c" data-l="SKS 2022">${esc(r[1])}</td><td data-l="Kurikulum 2027">${esc(r[2]).replace(/MK\d\d/g, k => `<a href="#${k.toLowerCase()}">${k}</a>`)}</td><td class="c" data-l="SKS 2027">${esc(r[3])}</td><td data-l="Aturan">${esc(r[4])}</td></tr>`).join('')}</tbody></table></div><p id="ek-kosong" hidden>Tidak ada mata kuliah yang cocok.</p>`;
  }

  /* ---------- Isi buku ---------- */
  const bagian = [...new Set(BUKU.map(b => b.bag))];
  function buku() {
    isi.innerHTML = `<h1>Isi buku</h1><p class="lead">Buku Panduan Akademik Kurikulum OBE 2027 dalam bentuk halaman web.</p>
      <div class="isi-buku">${bagian.map(g => `<section><h2>${esc(g)}</h2>${BUKU.filter(b => b.bag === g).map(b => `<a href="#${b.id}"><b>${b.no}</b><span>${esc(b.j)}</span></a>`).join('')}</section>`).join('')}</div>`;
  }
  const BERBOBOT = ['bab-11', 'bab-12', 'bab-13', 'bab-14', 'bab-16', 'lampiran-a', 'lampiran-d'];
  function bab(b, jangkar) {
    if (isi.dataset.bab !== b.id) {
      const i = BUKU.indexOf(b), l = BUKU[i - 1], n = BUKU[i + 1], nm = x => (x.no ? x.no + '. ' : '') + esc(x.j);
      isi.innerHTML = `<div class="bab"><nav class="sisi" aria-label="Daftar isi buku">${bagian.map(g => `<p>${esc(g)}</p>${BUKU.filter(x => x.bag === g).map(x => `<a href="#${x.id}"${x === b ? ' aria-current="page"' : ''}>${nm(x)}</a>${x === b ? x.sub.map(s => `<a class="sub" href="#${s[0]}">${esc(s[1])}</a>`).join('') : ''}`).join('')}`).join('')}</nav>
        <article class="prosa"><p class="pilihbab"><select id="ke-bab" aria-label="Pindah bab">${BUKU.map(x => `<option value="${x.id}"${x === b ? ' selected' : ''}>${nm(x)}</option>`).join('')}</select></p>
        <h1>${nm(b)}</h1>${b.lead ? `<p class="lead">${b.lead}</p>` : ''}${BERBOBOT.includes(b.id) ? USULAN : ''}${b.h}${ajakan((b.no ? b.no + '. ' : '') + b.j)}
        <div class="antar">${l ? `<a href="#${l.id}">Sebelumnya: ${nm(l)}</a>` : '<span></span>'}${n ? `<a href="#${n.id}">Berikutnya: ${nm(n)}</a>` : ''}</div></article></div>`;
      isi.dataset.bab = b.id;
      $$('[data-daftar]', isi).forEach(d => { d.className = 'kartu'; d.innerHTML = DATA[d.dataset.daftar].map(kartu).join(''); });
      $$('.stack', isi).forEach(t => { const h = $$('thead th', t).map(x => x.textContent); if (h.length > 2) $$('tbody tr', t).forEach(r => { if (r.children.length === h.length) [...r.children].forEach((c, j) => j && (c.dataset.l = h[j])); }); });
      $$('.scroll', isi).forEach(s => { if (s.scrollWidth > s.clientWidth) { s.tabIndex = 0; s.setAttribute('role', 'region'); s.setAttribute('aria-label', 'Tabel lebar, geser untuk melihat'); } });
      const s = $('.sisi [aria-current]', isi); if (s) $('.sisi', isi).scrollTop = s.offsetTop - 120;
    }
    const el = jangkar && document.getElementById(jangkar);
    if (el) { el.scrollIntoView(); el.classList.remove('kedip'); void el.offsetWidth; el.classList.add('kedip'); } else scrollTo(0, 0);
  }

  /* ---------- Saran dan masukan ---------- */
  // Hanya tautan Google Form yang diterima; tanpa tautan, menu dan ajakan memberi masukan tidak tampil.
  const FORM = /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/.test(PENGATURAN.formulirSaran || '') ? PENGATURAN.formulirSaran : '';
  let topik = '';
  const ajakan = t => FORM ? `<p><a href="#saran" data-topik="${esc(t)}">Beri masukan tentang ${esc(t)}</a></p>` : '';
  function saran() {
    const u = new URL(FORM), penuh = u.hostname === 'docs.google.com';
    if (penuh && topik && PENGATURAN.isianTopik) { u.searchParams.set('usp', 'pp_url'); u.searchParams.set(PENGATURAN.isianTopik, topik); }
    const s = new URL(u); s.searchParams.set('embedded', 'true');
    isi.innerHTML = `<h1>Saran dan masukan</h1><p class="lead">Sampaikan pendapat Anda tentang kurikulum ini, misalnya isi mata kuliah, urutan semester, capaian, penilaian, atau kebutuhan industri.</p>
      ${topik ? `<p>Topik: <b>${esc(topik)}</b>${penuh && PENGATURAN.isianTopik ? '' : '. Mohon tuliskan topik ini di formulir.'}</p>` : ''}
      <p><a class="tombol" href="${esc(u.href)}" target="_blank" rel="noopener">Buka formulir di tab baru</a></p>
      <p>Masukan dikirim lewat Google Form dan diterima oleh program studi.</p>
      ${penuh ? `<iframe class="formulir" src="${esc(s.href)}" title="Formulir saran dan masukan kurikulum"></iframe>` : ''}`;
  }

  /* ---------- Pencarian ---------- */
  let indeks;
  const polos = h => { const d = document.createElement('div'); d.innerHTML = h.replace(/<\/(p|td|th|li|h2)>/g, ' $&').replace(/<img[^>]*>/g, ''); return d.textContent.replace(/\s+/g, ' ').trim(); };
  function susunIndeks() {
    const K = karier(), nama = l => l.map(o => okup(o).n).join(', ');
    indeks = [
      ...DATA.pl.map(p => ({ g: 'Profil dan karier', h: 'profil', j: `${p.k} ${p.u}`, t: p.d })),
      ...[...K.trek, K.lintas].map(t => ({ g: 'Profil dan karier', h: 'profil', j: `Prospek karier: ${t.n}`, t: [...(t.prof || []), nama(t.awal), nama(t.lanjut)].join(', ') })),
      ...K.lain.map(x => ({ g: 'Profil dan karier', h: 'profil', j: `Prospek karier: ${x.n}`, t: x.prof.join(', ') })),
      ...semua.map(m => ({ g: 'Mata kuliah', h: m.k.toLowerCase(), j: `${m.k} ${m.n}`, t: `${m.d} ${m.en} ${m.c.flatMap(x => x.s).join('. ')}` })),
      ...DATA.cpl.map(c => ({ g: 'Capaian', h: c.k.toLowerCase(), j: `${c.k} ${c.r}`, t: c.d })),
      ...DATA.cpmk.map(c => ({ g: 'Capaian', h: c.cpl.toLowerCase(), j: `${c.k} (${c.cpl})`, t: c.d })),
      ...DATA.ist.map(([a, b]) => ({ g: 'Istilah', h: 'tentang-buku-ini', j: a, t: b })),
      ...BUKU.flatMap(b => {
        const p = b.h.split(/(?=<h2 id=)/);
        return p.map(s => { const m = s.match(/^<h2 id="([^"]+)">(.*?)<\/h2>/); return { g: 'Isi buku', h: m ? m[1] : b.id, j: m ? `${polos(m[2])} (${b.no || b.j})` : `${b.no} ${b.j}`.trim(), t: (m ? '' : polos(b.lead) + ' ') + polos(m ? s.slice(m[0].length) : s) }; });
      })
    ].map(x => ({ ...x, lj: x.j.toLowerCase(), lt: x.t.toLowerCase() }));
  }
  function tampilCari() {
    const q = $('#q').value.trim().toLowerCase(), kata = q.split(/\s+/).filter(Boolean), out = $('#hasil');
    if (q.length < 2) { out.innerHTML = '<p style="margin:10px">Ketik minimal dua huruf.</p>'; return; }
    if (!indeks) susunIndeks();
    const tanda = s => { let o = esc(s); const re = new RegExp('(' + kata.map(w => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi'); return o.split(/(&\w+;)/).map((p, i) => i % 2 ? p : p.replace(re, '<mark>$1</mark>')).join(''); };
    const l = indeks.filter(x => kata.every(w => x.lj.includes(w) || x.lt.includes(w))).map(x => ({ x, n: kata.reduce((a, w) => a + (x.lj.includes(w) ? 10 : 1), 0) + (x.lj.includes(q) ? 20 : 0) })).sort((a, b) => b.n - a.n);
    out.innerHTML = l.length ? ['Mata kuliah', 'Profil dan karier', 'Capaian', 'Istilah', 'Isi buku'].map(g => {
      const r = l.filter(y => y.x.g === g); if (!r.length) return '';
      return `<h3>${g} (${r.length})</h3>` + r.slice(0, 8).map(({ x }) => { const i = Math.max(0, x.lt.indexOf(kata[0]) - 50); return `<a href="#${x.h}">${tanda(x.j)}<small>${i ? '… ' : ''}${tanda(x.t.slice(i, i + 150))}${x.t.length > i + 150 ? ' …' : ''}</small></a>`; }).join('');
    }).join('') : '<p style="margin:10px">Tidak ditemukan. Coba kata lain atau kode mata kuliah.</p>';
  }
  const bukaCari = () => { if (!cari.open) cari.showModal(); $('#q').select(); tampilCari(); };

  /* ---------- Rute ---------- */
  const halaman = { beranda, profil, capaian, katalog, rencana, hitung, ekuivalensi, buku, ...(FORM && { saran }) };
  const judul = { beranda: 'Peta kurikulum', profil: 'Profil lulusan dan prospek karier', capaian: 'Capaian', katalog: 'Mata kuliah', rencana: 'Rencana studi', hitung: 'Hitung capaian', ekuivalensi: 'Ekuivalensi', buku: 'Isi buku', saran: 'Saran dan masukan' };
  let kini = '';
  const ulang = fn => { const f = document.activeElement?.dataset?.f; fn(); if (f) $(`[data-f="${f}"]`)?.focus({ preventScroll: true }); };
  function rute() {
    const h = location.hash.slice(1).toLowerCase() || 'beranda', K = h.toUpperCase();
    if (cari.open) cari.close();
    $('#menu').classList.remove('buka'); $('#b-menu').setAttribute('aria-expanded', 'false');
    if (MK[K]) { if (!kini) tampil('beranda'); bukaMK(K); return; }
    if (laci.open) { laci.dataset.diam = 1; laci.close(); }
    if (h === kini) return;
    tampil(h);
  }
  function tampil(h) {
    const b = halaman[h] || CPL[h.toUpperCase()] ? null : BUKU.find(x => x.id === h || x.h.includes(`id="${h}"`));
    let menu = h;
    if (b) { bab(b, b.id === h ? '' : h); menu = 'buku'; document.title = (b.no ? b.no + ' ' : '') + b.j; }
    else {
      delete isi.dataset.bab;
      if (CPL[h.toUpperCase()]) { cplPilih = h.toUpperCase(); menu = 'capaian'; }
      if (!halaman[menu]) h = menu = 'beranda';
      halaman[menu](); scrollTo(0, 0); document.title = judul[menu] + ', Kurikulum 2027';
    }
    $$('#menu a').forEach(a => a.hash === '#' + menu ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    kini = h;
  }
  laci.addEventListener('close', () => {
    if (laci.dataset.diam) { delete laci.dataset.diam; return; }
    try { history.replaceState(null, '', '#' + (kini || 'beranda')); } catch {}
  });

  document.addEventListener('click', e => {
    if (e.target === laci) return laci.close();
    if (e.target === cari) return cari.close();
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      if (a.hash === '#saran') { topik = a.dataset.topik || ''; if (kini === 'saran') saran(); }
      if ('lompat' in a.dataset) { e.preventDefault(); isi.focus(); return; }
      if (a.hash === location.hash) { e.preventDefault(); if (cari.open) cari.close(); const h = a.hash.slice(1); if (h !== kini) { kini = kini || 'beranda'; rute(); } else if (isi.dataset.bab) tampil(h); }
      return;
    }
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if (d.mk) location.hash = d.mk.toLowerCase();
    else if (d.cpl) { sorot = sorot === d.cpl ? null : d.cpl; warnai(); }
    else if ('pl' in d) { plPilih = d.pl || null; const c = DATA.cpl.find(x => x.pl.includes(plPilih)); if (plPilih && !CPL[cplPilih].pl.includes(plPilih)) cplPilih = c.k; ulang(capaian); }
    else if (d.pilih) { cplPilih = d.pilih; ulang(capaian); if (innerWidth <= 900) $('.panel', isi).scrollIntoView(); }
    else if (d.cara) { caraMatriks = d.cara; ulang(() => { $('#matriks').outerHTML = matriks(); }); }
    else if ('tutup' in d) laci.close();
    else if (d.treklaci) { trekLaci = d.treklaci; const s = laci.scrollTop; bukaMK('MK37'); laci.scrollTop = s; $(`[data-treklaci="${trekLaci}"]`).focus({ preventScroll: true }); }
    else if (d.trek) { const t = DATA.trek.find(x => x.id === d.trek); Object.assign(R, { trek: t.id, p7: [...t.p7], p8: t.p8[0] }); ulang(rencana); }
    else if (d.hapus) { H.splice(+d.hapus, 1); hitung(); $('#tambah').focus({ preventScroll: true }); }
    else if (d.aksi === 'tandai') { R.lulus = daftarR().filter(m => m.smt < R.smt).map(m => m.k); ulang(rencana); }
    else if (d.aksi === 'ulang') { R = awalRencana(); ulang(rencana); }
    else if (d.aksi === 'isi') { isiOtomatis(); ulang(rencana); }
    else if (d.aksi === 'tambah') { const k = $('#tambah').value; if (k) H.push({ k, s: {} }); ulang(hitung); }
    else if (d.aksi === 'kosong') { H = []; ulang(hitung); }
    else if (d.aksi === 'e14') { asal22.filter(a => a.s <= 4).forEach(a => { E[a.id] ??= a.k[0]; }); ulang(ekuivalensi); }
    else if (d.aksi === 'ekosong') { Object.keys(E).forEach(k => delete E[k]); ulang(ekuivalensi); }
    else if (d.aksi === 'erencana') { const h = akui(E), sisa = new Set(h.sisa.flatMap(x => x.t)); R.lulus = [...h.penuh, ...h.tugas].flatMap(x => x.t).filter(k => !sisa.has(k)); R.ambil = []; simpan('rencana', R); location.hash = 'rencana'; }
    else if (b.id === 'b-cari') bukaCari();
    else if (b.id === 'b-menu') b.setAttribute('aria-expanded', $('#menu').classList.toggle('buka'));
    else if (b.id === 'b-tema') { const r = document.documentElement, gelap = getComputedStyle(r).colorScheme === 'dark' || getComputedStyle(r).colorScheme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches; r.dataset.theme = gelap ? 'light' : 'dark'; simpan('tema', r.dataset.theme); }
  });
  document.addEventListener('change', e => {
    const d = e.target.dataset, v = e.target.value;
    if (d.saring) { saring[d.saring] = v; isiKatalog(); }
    else if (d.r) { R[d.r] = d.r === 'pola' ? v : +v; ulang(rencana); }
    else if (d.lulus) { R.lulus = e.target.checked ? [...R.lulus, d.lulus] : R.lulus.filter(k => k !== d.lulus); ulang(rencana); }
    else if (d.ambil) { R.ambil = e.target.checked ? [...R.ambil, d.ambil] : R.ambil.filter(k => k !== d.ambil); ulang(rencana); }
    else if (d.e22) { const a = asal22.find(x => x.id === d.e22); if (e.target.checked) E[a.id] = a.k ? a.k[0] : a.r[0]; else delete E[a.id]; ulang(ekuivalensi); }
    else if (d.esks) { const a = asal22.find(x => x.id === d.esks); E[a.id] = a.r ? Math.min(a.r[1], Math.max(a.r[0], Math.round(+v) || a.r[0])) : +v; ulang(ekuivalensi); }
    else if (d.p7) { R.p7[+d.p7] = v; ulang(rencana); }
    else if (d.ganti) { R.ganti[+d.ganti] = v; ulang(rencana); }
    else if (d.hsks) { H[+d.hsks].sks = +v; simpan('hitung', H); hasilHitung(); }
    else if ('p8' in d) { R.p8 = v; ulang(rencana); }
    else if (e.target.id === 'ke-bab') location.hash = v;
  });
  document.addEventListener('input', e => {
    const d = e.target.dataset;
    if (d.saring === 'q') { saring.q = e.target.value; isiKatalog(); }
    else if (d.h) { const n = e.target.valueAsNumber; if (Number.isNaN(n)) delete H[+d.h].s[d.c]; else H[+d.h].s[d.c] = n; e.target.setCustomValidity(n < 0 || n > 100 ? 'Skor 0 sampai 100' : ''); hasilHitung(); }
    else if (e.target.id === 'q') tampilCari();
    else if (e.target.id === 'cari-ek') { const w = e.target.value.toLowerCase().trim(), l = $$('#tabel-ek tr'); l.forEach(r => { r.hidden = !r.textContent.toLowerCase().includes(w); }); $('#ek-kosong').hidden = l.some(r => !r.hidden); }
  });
  $('.cari-atas').addEventListener('submit', e => { if (e.submitter?.value === 'x' && document.activeElement !== $('#q')) return; e.preventDefault(); const a = $('#hasil a'); if (a) a.click(); });
  const tunjuk = e => { const k = e.target.closest?.('.kot'); warnai(k?.dataset.mk); };
  isi.addEventListener('mouseover', tunjuk); isi.addEventListener('focusin', tunjuk);
  isi.addEventListener('mouseleave', () => warnai());
  document.addEventListener('keydown', e => {
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !e.target.closest('input,select,textarea'))) { e.preventDefault(); bukaCari(); }
  });
  if (!FORM) $('#menu-saran').remove();
  for (const [id, k] of [['draf', 'draf'], ['usulan', 'bobotUsulan'], ['unduh', 'unduhan']]) if (!PENGATURAN[k]) $('#' + id).remove();
  addEventListener('hashchange', rute);
  const tema = ambil('tema', null); if (tema) document.documentElement.dataset.theme = tema;
  rute();
}
