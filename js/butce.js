/* Sade düğün bütçe hesaplayıcı. Rakamlar örnek; kullanıcı kendi rakamını yazabilir. Seçimler tarayıcıda saklanır. */
(function () {
  const root = document.getElementById('bcalc');
  if (!root) return;
  const K = [
    { id: 'soz', ic: 'ring', t: 'Söz ve nişan', o: [['Evde, yakın aileyle', 15000], ['Küçük bir salonda', 80000], ['Büyük organizasyon', 250000]] },
    { id: 'dugun', ic: 'spark', t: 'Düğün ve yemek', o: [['Mevlid ya da ev yemeği', 60000], ['Salon düğünü', 400000], ['Otelde gösterişli düğün', 1200000]] },
    { id: 'kiyafet', ic: 'shirt', t: 'Gelinlik ve damatlık', o: [['Kiralık', 20000], ['Orta seviye', 60000], ['Tasarım, özel dikim', 200000]] },
    { id: 'taki', ic: 'gem', t: 'Takı ve altın', o: [['Alyans ve küçük bir set', 60000], ['Bilezik ve set', 250000], ['Tam takım', 700000]] },
    { id: 'foto', ic: 'camera', t: 'Fotoğraf ve video', o: [['Yakın bir dost çeksin', 5000], ['Profesyonel çekim', 40000], ['Klip, drone, albüm', 150000]] },
    { id: 'davet', ic: 'mail', t: 'Davetiye', o: [['Dijital davetiye', 0], ['Basılı davetiye', 10000], ['Kutulu, özel tasarım', 40000]] },
    { id: 'ev', ic: 'home', t: 'Ev eşyası', o: [['Temel ihtiyaçlar', 150000], ['Çoğu eşya tamam', 400000], ['Her şey eksiksiz', 1000000]] },
    { id: 'balayi', ic: 'plane', t: 'Balayı', o: [['Yakın bir yerde birkaç gün', 30000], ['Yurt içinde tatil', 80000], ['Yurt dışı', 250000]] }
  ];
  const LS = 'sadeButce';
  let st = {}; try { st = JSON.parse(localStorage.getItem(LS) || '{}'); } catch (_) {}
  const S = { sel: st.sel || {}, val: st.val || {}, kira: st.kira || 15000, birikim: st.birikim ?? '' };
  K.forEach(k => { if (S.sel[k.id] == null) S.sel[k.id] = 1; });
  const TL = n => Math.round(n).toLocaleString('tr-TR') + ' TL';
  const num = s => +String(s).replace(/[^\d]/g, '') || 0;
  const val = (k, j) => S.val[k.id + j] ?? k.o[j][1];

  root.innerHTML = `<div class="bgrid"><div class="bitems">${K.map(k => `<div class="bit" data-id="${k.id}"><div class="bh"><span class="bic"><svg class="ic" aria-hidden="true"><use href="#i-${k.ic}"/></svg></span><b>${k.t}</b><label class="bval"><input inputmode="numeric" aria-label="${k.t} tutarı" data-v="${k.id}"><span>TL</span></label></div>
      <div class="bseg" role="radiogroup" aria-label="${k.t}">${k.o.map((o, j) => `<button type="button" role="radio" data-k="${k.id}" data-j="${j}"><span>${['Sade', 'Orta', 'Gösterişli'][j]}</span><small>${o[0]}</small></button>`).join('')}</div></div>`).join('')}</div>
    <aside class="bsum" id="bsumm"><div class="bcard">
      <span class="blab">Senin planın</span><div class="btot" id="btot">0 TL</div>
      <div class="bcmp"><div><span>Senin planın</span><i><em id="bme"></em></i></div><div><span>Hepsi gösterişli olsa</span><i><em id="bmax" class="mx"></em></i><small id="bmaxt"></small></div></div>
      <div class="bsave" id="bsave"></div>
      <div class="bin"><label>Aylık kira<input inputmode="numeric" id="bkira"></label><label>Birikiminiz<input inputmode="numeric" id="bbir" placeholder="Yazın"></label></div>
      <div class="bdebt" id="bdebt"></div>
      <div class="bquick"><button type="button" class="btn w" id="bsade">Hepsini sade yap</button><button type="button" class="btn w" id="bsifir">Sıfırla</button></div>
    </div></aside></div><a class="bmini" href="#bsumm"><span>Toplam</span><b id="bmt"></b><small id="bms"></small></a>`;

  const save = () => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (_) {} };
  const fmtIn = el => { const n = num(el.value); el.value = n ? n.toLocaleString('tr-TR') : (el.id === 'bbir' ? '' : '0'); };
  function draw() {
    let me = 0, mx = 0, mn = 0;
    K.forEach(k => {
      const j = S.sel[k.id]; me += val(k, j); mx += val(k, 2); mn += val(k, 0);
      root.querySelectorAll(`.bseg button[data-k="${k.id}"]`).forEach(b => { const on = +b.dataset.j === j; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
      const inp = root.querySelector(`input[data-v="${k.id}"]`); if (document.activeElement !== inp) inp.value = val(k, j).toLocaleString('tr-TR');
    });
    document.getElementById('btot').textContent = TL(me);
    document.getElementById('bmt').textContent = TL(me); document.getElementById('bms').textContent = mx - me > 0 ? TL(mx - me) + ' tasarruf' : '';
    document.getElementById('bme').style.width = (mx ? me / mx * 100 : 0) + '%';
    document.getElementById('bmax').style.width = '100%';
    document.getElementById('bmaxt').textContent = TL(mx);
    const fark = mx - me, kira = S.kira || 1, ay = fark / kira;
    document.getElementById('bsave').innerHTML = fark > 0
      ? `<b>${TL(fark)}</b> tasarruf ediyorsun. Bu para <b>${ay >= 24 ? (ay / 12).toLocaleString('tr-TR', { maximumFractionDigits: 1 }) + ' yıllık' : Math.floor(ay) + ' aylık'}</b> kira demek`
      : `Her şey gösterişli seçili. Birkaç kalemi "Sade" yapınca farkı burada göreceksin.`;
    const b = S.birikim === '' ? null : num(S.birikim), dEl = document.getElementById('bdebt');
    if (b == null) dEl.innerHTML = `<span class="bmut">Birikiminizi yazarsanız borçla başlayıp başlamadığınızı gösteririm.</span>`;
    else if (b >= me) dEl.innerHTML = `<div class="bok">✓ Borçsuz başlıyorsunuz. Bismillah! ${b - me > 0 ? TL(b - me) + ' de cebinizde kalıyor.' : ''}</div>`;
    else dEl.innerHTML = `<div class="bno"><svg class="ic" aria-hidden="true"><use href="#i-alert"/></svg><b>${TL(me - b)}</b> borçla başlıyorsunuz. Sade seçenekleri bir daha düşünün.<a href="https://www.youtube.com/watch?v=BM2uig_Yvus" target="_blank" rel="noopener"><svg class="ic pl" aria-hidden="true"><use href="#i-play"/></svg>Evliliğin ilk hatası: Borçla başlamak</a></div>`;
    save();
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('.bseg button'); if (b) { S.sel[b.dataset.k] = +b.dataset.j; draw(); }
  });
  root.querySelectorAll('input[data-v]').forEach(inp => {
    inp.addEventListener('input', () => { const k = K.find(z => z.id === inp.dataset.v); S.val[k.id + S.sel[k.id]] = num(inp.value); draw(); });
    inp.addEventListener('blur', () => fmtIn(inp));
  });
  const kira = document.getElementById('bkira'), bir = document.getElementById('bbir');
  kira.value = S.kira.toLocaleString('tr-TR'); bir.value = S.birikim === '' ? '' : num(S.birikim).toLocaleString('tr-TR');
  kira.addEventListener('input', () => { S.kira = num(kira.value); draw(); }); kira.addEventListener('blur', () => fmtIn(kira));
  bir.addEventListener('input', () => { S.birikim = bir.value.trim() === '' ? '' : num(bir.value); draw(); }); bir.addEventListener('blur', () => fmtIn(bir));
  document.getElementById('bsade').onclick = () => { K.forEach(k => S.sel[k.id] = 0); draw(); };
  document.getElementById('bsifir').onclick = () => { S.sel = {}; S.val = {}; K.forEach(k => S.sel[k.id] = 1); S.kira = 15000; S.birikim = ''; kira.value = '15.000'; bir.value = ''; draw(); };
  draw();
})();
