/* Evlilik yolculuğu rehberi: 5 aşama, işaretlenen adımlar tarayıcıda saklanır.
   "İlk ev" aşaması eski sade başlangıç listesiyle (sadeListe, a0..a7) aynı kaydı kullanır. */
(function () {
  const root = document.getElementById('yol');
  if (!root) return;
  const A = [
    ['karar', 'bulb', 'Karar', 'Acele etmeyin ama gereksiz yere de ertelemeyin. Önemli olan aynı yöne bakmak.', [
      ['Dini ve ahlâkı konusunda içim rahat', 'k0'], ['Gelecek hayallerimizi açıkça konuştuk', 'k1'], ['Para ve iş konularını konuştuk', 'k2'],
      ['Birbirimizin ailesini tanıdık', 'k3'], ['Birbirimizin kırmızı çizgilerini biliyoruz', 'k4'], ['İstihare ettik, dua ettik', 'k5']]],
    ['nisan', 'ring', 'Söz ve nişan', 'Nişanlılık uzadıkça zorlaşır. Sade ve kısa tutmak ikinizi de rahatlatır.', [
      ['Söz ve nişanı sade tutmaya karar verdik', 'n0'], ['Nişanlılık süresini konuştuk, uzatmıyoruz', 'n1'], ['Ailelerin beklentilerini dinledik', 'n2'],
      ['Takı ve masrafları birlikte belirledik', 'n3'], ['Nişanlılıkta sınırlarımızı konuştuk', 'n4'], ['İki aileye de vakit ayırdık', 'n5']]],
    ['dugun', 'spark', 'Düğün hazırlığı', 'Düğün bir gün, evlilik bir ömür. Borçsuz başlamak en güzel hediye.', [
      ['Bütçeyi borçsuz olacak şekilde belirledik', 'd0'], ['Tarih ve yer belli', 'd1'], ['Davetli listesini sadeleştirdik', 'd2'],
      ['Nikâh için gereken evrakları tamamladık', 'd3'], ['Kıyafetler belli', 'd4'], ['O gün stres yapmama sözü verdik', 'd5']]],
    ['ev', 'home', 'İlk ev', 'Ev bir günde dolmaz. Bunlar varsa yeter, gerisi zamanla, birlikte gelir: koltuk takımı, vitrin, bulaşık makinesi…', [
      ['Yatak ve nevresim', 'a0'], ['Buzdolabı', 'a1'], ['Ocak ya da fırın', 'a2'], ['Çaydanlık ve birkaç bardak', 'a3'],
      ['Birkaç tencere, tabak, çatal kaşık', 'a4'], ['Çamaşır makinesi', 'a5'], ['Bir masa, iki sandalye', 'a6'], ['Perde', 'a7']]],
    ['otuz', 'sprout', 'İlk 30 gün', 'İlk aylar bir alışma dönemi. Küçük alışkanlıklar büyük huzur getirir.', [
      ['Ev işlerini paylaştık', 'o0'], ['Aylık bütçemizi yaptık', 'o1'], ['Aile ziyaretlerini birlikte planladık', 'o2'],
      ['Küs yatmama sözü verdik', 'o3'], ['Birlikte bir dua ya da ibadet alışkanlığı başlattık', 'o4'], ['Telefonsuz bir akşam geçirdik', 'o5'], ['İlk tartışmamızı sakince çözdük', 'o6']]]
  ];
  const ld = k => { try { return JSON.parse(localStorage.getItem(k) || '{}'); } catch (_) { return {}; } };
  const sv = (k, o) => { try { localStorage.setItem(k, JSON.stringify(o)); } catch (_) {} };
  let Y = ld('yolculuk'), L = ld('sadeListe');
  const has = id => id[0] === 'a' ? !!L[id] : !!Y[id];
  const set = (id, v) => { const o = id[0] === 'a' ? L : Y; if (v) o[id] = 1; else delete o[id]; sv('yolculuk', Y); sv('sadeListe', L); };
  const total = A.reduce((n, a) => n + a[4].length, 0);
  let cur = location.hash === '#liste' ? 'ev' : (A.find(a => a[4].some(([, id]) => !has(id))) || A[0])[0];

  root.innerHTML = `<div class="yh"><div class="yring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="yr" cx="60" cy="60" r="52"/></svg><span><b id="ypct">%0</b><small id="ycnt"></small></span></div>
    <div class="yht"><b id="ymsg"></b><small>İşaretledikleriniz bu cihazda saklanır, istediğiniz zaman kaldığınız yerden devam edin.</small></div></div>
    <div class="ysteps" role="tablist" aria-label="Aşamalar">${A.map(([k, e, n], i) => `<button type="button" role="tab" data-k="${k}"><span class="ye"><svg class="ic" aria-hidden="true"><use href="#i-${e}"/></svg></span><span class="yn"><small>${i + 1}. aşama</small>${n}</span><i><em></em></i></button>`).join('')}</div>
    <div class="ypanel" id="yp" role="tabpanel"></div>`;
  const ring = root.querySelector('.yr'), C = 2 * Math.PI * 52; ring.style.strokeDasharray = C;
  const draw = () => {
    let done = 0;
    A.forEach(([k, , , , items]) => {
      const d = items.filter(([, id]) => has(id)).length; done += d;
      const b = root.querySelector(`.ysteps [data-k="${k}"]`);
      b.querySelector('em').style.width = d / items.length * 100 + '%';
      b.classList.toggle('on', k === cur); b.classList.toggle('ok', d === items.length); b.setAttribute('aria-selected', k === cur);
    });
    const p = Math.round(done / total * 100);
    document.getElementById('ypct').textContent = '%' + p;
    document.getElementById('ycnt').textContent = `${done} / ${total} adım`;
    ring.style.strokeDashoffset = C * (1 - done / total);
    document.getElementById('ymsg').textContent = p === 100 ? 'Maşallah, yolculuğun bütün adımları tamam 💍' : p >= 60 ? 'Çok yol aldınız, az kaldı!' : p > 0 ? 'Güzel bir başlangıç, adım adım devam.' : 'Evlilik yolculuğunuza hoş geldiniz.';
    const [k, e, n, tip, items] = A.find(a => a[0] === cur);
    const d = items.filter(([, id]) => has(id)).length;
    document.getElementById('yp').innerHTML = `<div class="ypt"><span class="ye big"><svg class="ic" aria-hidden="true"><use href="#i-${e}"/></svg></span><div><b>${n}</b><small>${d} / ${items.length} tamam</small></div></div><p class="ytip">${tip}</p>
      <div class="ylist">${items.map(([t, id]) => `<label class="chk"><input type="checkbox" data-id="${id}"${has(id) ? ' checked' : ''}><span>${t}</span></label>`).join('')}</div>
      ${d === items.length ? `<p class="ydone">✓ Bu aşama tamam! ${A.findIndex(a => a[0] === cur) < A.length - 1 ? '<button type="button" class="lnk" id="ynext">Sonraki aşamaya geç</button>' : ''}</p>` : ''}`;
    document.querySelectorAll('#yp input').forEach(c => c.addEventListener('change', () => { set(c.dataset.id, c.checked); draw(); }));
    const nx = document.getElementById('ynext'); if (nx) nx.onclick = () => { cur = A[A.findIndex(a => a[0] === cur) + 1][0]; draw(); };
  };
  root.querySelector('.ysteps').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cur = b.dataset.k; draw(); } });
  draw();
})();
