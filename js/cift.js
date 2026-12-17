/* "Eşini ne kadar tanıyorsun?" çift testi.
   Sunucu yok: soru numaraları, isimler ve cevaplar linkin # kısmında taşınır (sunucuya gitmez). */
(function () {
  const box = document.getElementById('cbox');
  if (!box) return;
  const S = [
    ['En sevdiğin yemek hangisi?', '{n} en çok hangi yemeği sever?', ['Ev yemeği', 'Kebap ve ızgara', 'Hamur işi ve börek', 'Tatlılar']],
    ['Senin için ideal hafta sonu?', '{n} için ideal hafta sonu hangisi?', ['Evde dinlenmek', 'Doğada yürüyüş', 'Aile ziyareti', 'Şehirde gezmek']],
    ['Sinirlendiğinde ne yaparsın?', '{n} sinirlendiğinde ne yapar?', ['Susmak', 'Hemen konuşmak', 'Biraz dışarı çıkmak', 'Uyuyup unutmak']],
    ['En sevdiğin içecek?', '{n} en çok hangi içeceği sever?', ['Çay', 'Türk kahvesi', 'Ayran', 'Meyve suyu']],
    ['Hayalindeki tatil?', '{n} için hayaldeki tatil hangisi?', ['Deniz kenarı', 'Yayla ve doğa', 'Umre', 'Yurt dışında şehir turu']],
    ['Sabahları nasılsın?', '{n} sabahları nasıldır?', ['Erkenci ve enerjik', 'Alarmı defalarca erteler', 'Kahvaltısız güne başlamaz', 'Önce çay, sonra konuşma']],
    ['Seni en çok ne mutlu eder?', '{n} en çok neyle mutlu olur?', ['Küçük sürprizler', 'Birlikte vakit geçirmek', 'İşlerine yardım edilmesi', 'Güzel bir söz']],
    ['En çok neyden korkarsın?', '{n} en çok neyden korkar?', ['Böcekler', 'Yükseklik', 'Karanlık', 'Hastane ve iğne']],
    ['Bir günün boş kalsa ne yaparsın?', 'Boş bir günde {n} ne yapar?', ['Kitap okur', 'Dizi ya da film izler', 'Yemek yapar', 'Uyur']],
    ['En sevdiğin mevsim?', '{n} en çok hangi mevsimi sever?', ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış']],
    ['Hangi hediyeye en çok sevinirsin?', '{n} hangi hediyeye en çok sevinir?', ['Çiçek', 'Kitap', 'Takı ya da aksesuar', 'El yapımı bir şey']],
    ['Stresliyken sana ne iyi gelir?', 'Stresliyken {n} için en iyisi ne?', ['Dua etmek', 'Yürüyüş', 'Biriyle konuşmak', 'Bir şeyler yemek']],
    ['Tartışmadan sonra genelde ne yaparsın?', 'Tartışmadan sonra {n} genelde ne yapar?', ['Hemen ilk adımı atar', 'Biraz bekleyip barışır', 'Karşı taraftan adım bekler', 'Hiç küs kalamaz']],
    ['En sevdiğin renk?', '{n} en çok hangi rengi sever?', ['Mor', 'Mavi', 'Yeşil', 'Pembe']]
  ];
  const N = 10;
  const R = [
    { min: 90, e: '💞', t: 'Birbirinizin aynasısınız', d: 'Neredeyse her şeyi bildin. Bu kadar tanımak ancak gerçekten dinleyen birinin işi.' },
    { min: 70, e: '😍', t: 'Çok iyi tanıyorsun', d: 'Çoğunu bildin. Birkaç küçük sürpriz kaldı, onları da bir çay sohbetinde öğrenirsin.' },
    { min: 50, e: '🌱', t: 'Keşfedecek çok şey var', d: 'Yarısını bildin. Birbirinizi tanımak ömür boyu süren güzel bir yolculuk.' },
    { min: 0, e: '☕', t: 'Bu akşam uzun bir çay sohbeti şart', d: 'Az bildin ama dert değil. Bir çay koyun, bu soruları birlikte konuşun.' }
  ];
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enc = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const dec = s => { try { s = s.replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (_) { return null; } };
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const nm = s => s.trim().replace(/\s+/g, ' ').slice(0, 20);
  const bar = (k) => `<div class="qbar"><i style="width:${k / N * 100}%"></i></div><div class="qn">SORU ${k + 1} / ${N}</div>`;

  /* 1) Başlangıç: isimler */
  function intro(pre) {
    box.innerHTML = `<div class="cstart"><p>Önce sen kendinle ilgili ${N} soruyu cevapla. Sonra sana özel bir link çıkacak, onu eşine ya da nişanlına gönder. Bakalım seni ne kadar tanıyor?</p>
      <div class="cin"><label>Senin adın<input id="cn" maxlength="20" placeholder="Örn. Esra" value="${esc(pre && pre.n || '')}" autocomplete="off"></label>
      <label>Eşinin / nişanlının adı<input id="cp" maxlength="20" placeholder="Örn. Enes" value="${esc(pre && pre.p || '')}" autocomplete="off"></label></div>
      <p class="cerr" id="cerr"></p><button class="btn g" type="button" id="cgo">Soruları cevapla</button></div>`;
    document.getElementById('cgo').onclick = () => {
      const n = nm(document.getElementById('cn').value), p = nm(document.getElementById('cp').value);
      if (!n || !p) { document.getElementById('cerr').textContent = 'İki ismi de yazar mısın?'; return; }
      const q = mix(S.map((_, i) => i)).slice(0, N);
      selfAsk({ n, p, q, a: [] }, 0);
    };
  }

  /* 2) Kişi kendi cevaplarını verir */
  function selfAsk(st, k) {
    const [qs, , o] = S[st.q[k]];
    box.innerHTML = bar(k) + `<div class="qq">${esc(qs)}</div><div class="qo q4">${o.map((t, j) => `<button type="button" data-j="${j}">${esc(t)}</button>`).join('')}</div>`;
    box.querySelectorAll('.qo button').forEach(b => b.onclick = () => { st.a.push(+b.dataset.j); k + 1 < N ? selfAsk(st, k + 1) : linkOut(st); });
    box.querySelector('.qo button').focus({ preventScroll: true });
  }

  /* 3) Paylaşılacak link */
  function linkOut(st) {
    const url = location.origin + location.pathname + '#cift=' + enc(st);
    const msg = `${st.p}, seni ne kadar tanıyorum değil, sen beni ne kadar tanıyorsun? 😄 ${N} soruluk testi çöz, bakalım kaç tane bileceksin:`;
    box.innerHTML = `<div class="clink"><div class="emo">💌</div><h3>Testin hazır</h3><p>Şimdi bu linki <b>${esc(st.p)}</b> ile paylaş. O senin cevaplarını tahmin edecek, sonunda ikinize de bir sonuç kartı çıkacak.</p>
      <div class="curl"><input readonly value="${esc(url)}" id="curl" aria-label="Test linki"><button class="btn w" type="button" id="ccp">Kopyala</button></div>
      <div class="btns"><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(msg + ' ' + url)}" target="_blank" rel="noopener">WhatsApp ile gönder</a><button class="btn g" type="button" id="csh">Paylaş</button></div>
      <p class="cnote">Linki kendin açma, tahmin etmek onun işi 😄</p><button class="btn w" type="button" id="cnew">Baştan başla</button></div>`;
    document.getElementById('ccp').onclick = async e => { try { await navigator.clipboard.writeText(url); e.target.textContent = 'Kopyalandı ✓'; } catch (_) { const i = document.getElementById('curl'); i.select(); } };
    document.getElementById('csh').onclick = async () => { if (navigator.share) { try { await navigator.share({ title: 'Beni ne kadar tanıyorsun?', text: msg, url }); } catch (_) {} } else { document.getElementById('ccp').click(); } };
    document.getElementById('cnew').onclick = () => intro(st);
  }

  /* 4) Linki açan kişi tahmin eder */
  function guessIntro(st) {
    box.innerHTML = `<div class="cstart"><div class="emo">💞</div><h3 class="cbig">${esc(st.n)} seni test ediyor</h3><p>${esc(st.n)}, kendisiyle ilgili ${N} soruyu cevapladı. Şimdi sıra sende: onu ne kadar tanıyorsun?</p><button class="btn g" type="button" id="cgs">Tahmin etmeye başla</button><p class="cnote">Testin sahibi değil misin? <button type="button" class="lnk" id="cown">Kendi testini oluştur</button></p></div>`;
    document.getElementById('cgs').onclick = () => guess(st, 0, []);
    document.getElementById('cown').onclick = () => { history.replaceState(null, '', location.pathname + '#cift-testi'); intro(); };
  }
  function guess(st, k, g) {
    const [, qg, o] = S[st.q[k]];
    box.innerHTML = bar(k) + `<div class="qq">${esc(qg.replace('{n}', st.n))}</div><div class="qo q4">${o.map((t, j) => `<button type="button" data-j="${j}">${esc(t)}</button>`).join('')}</div>`;
    box.querySelectorAll('.qo button').forEach(b => b.onclick = () => {
      const j = +b.dataset.j, ok = j === st.a[k];
      b.classList.add(ok ? 'ok' : 'no');
      if (!ok) box.querySelector(`.qo button[data-j="${st.a[k]}"]`).classList.add('ok');
      box.querySelectorAll('.qo button').forEach(x => x.disabled = true);
      g.push(j);
      setTimeout(() => k + 1 < N ? guess(st, k + 1, g) : result(st, g), 900);
    });
  }

  /* 5) Sonuç + kart */
  async function result(st, g) {
    const hit = g.filter((x, i) => x === st.a[i]).length, pct = Math.round(hit / N * 100), r = R.find(z => pct >= z.min);
    window.eeKayit && eeKayit({ tur: 'test', test: 'Eşini tanı', sonuc: r.t, puan: pct });
    const rows = st.q.map((qi, i) => { const [, qg, o] = S[qi], ok = g[i] === st.a[i]; return `<li class="${ok ? 'ok' : 'no'}"><span>${ok ? '✓' : '✕'}</span><div><b>${esc(qg.replace('{n}', st.n))}</b><small>${ok ? 'Bildin: ' + esc(o[st.a[i]]) : 'Doğrusu: ' + esc(o[st.a[i]]) + '. Senin tahminin: ' + esc(o[g[i]])}</small></div></li>`; }).join('');
    box.innerHTML = `<div class="qres"><div class="qcard"><div class="qph">Kartınız hazırlanıyor…</div></div><div class="qtx"><div class="emo">${r.e}</div><div class="pct">${N} sorunun ${hit} tanesini bildin</div><h3>${esc(r.t)}</h3><p>${esc(r.d)}</p>
      <div class="btns"><button class="btn g" type="button" id="csh2">Kartı paylaş</button><button class="btn w" type="button" id="cdl">Kartı indir</button></div>
      <div class="btns" style="margin-top:10px"><button class="btn w" type="button" id="crev">Şimdi sen hazırla, ${esc(st.n)} çözsün</button></div></div></div>
      <details class="cdet"><summary>Cevapları tek tek gör</summary><ul class="clist">${rows}</ul></details>`;
    document.getElementById('crev').onclick = () => { history.replaceState(null, '', location.pathname + '#cift-testi'); intro({ n: st.p, p: st.n }); };
    const c = await card(st, hit, pct, r), url = c.toDataURL('image/png');
    box.querySelector('.qcard').innerHTML = `<img src="${url}" alt="Sonuç kartı: ${esc(st.p)} ve ${esc(st.n)}, yüzde ${pct}">`;
    const blob = await new Promise(res => c.toBlob(res, 'image/png')), file = new File([blob], 'enesveesra-cift-testi.png', { type: 'image/png' });
    const dl = () => { const a = document.createElement('a'); a.href = url; a.download = 'enesveesra-cift-testi.png'; document.body.appendChild(a); a.click(); a.remove(); };
    document.getElementById('cdl').onclick = dl;
    document.getElementById('csh2').onclick = async () => {
      const txt = `${st.n} ile çift testini çözdük, ${N} sorunun ${hit} tanesini bildim ${r.e}`;
      if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: txt }); } catch (_) {} } else dl();
    };
  }

  const wrap = (x, t, w) => { const ws = t.split(' '), L = []; let l = ''; for (const s of ws) { const n = l ? l + ' ' + s : s; if (x.measureText(n).width > w && l) { L.push(l); l = s; } else l = n; } if (l) L.push(l); return L; };
  async function card(st, hit, pct, r) {
    try { await Promise.all([document.fonts.load('700 90px Mayeka'), document.fonts.load('700 40px Quicksand'), document.fonts.load('500 40px Quicksand'), document.fonts.load('600 40px Quicksand')]); } catch (_) {}
    const logo = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = 'img/logo.png'; });
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const RR = (X, Y, w, h, rr) => { x.beginPath(); x.moveTo(X + rr, Y); x.arcTo(X + w, Y, X + w, Y + h, rr); x.arcTo(X + w, Y + h, X, Y + h, rr); x.arcTo(X, Y + h, X, Y, rr); x.arcTo(X, Y, X + w, Y, rr); x.closePath(); };
    const blob = (X, Y, R0, col) => { const g = x.createRadialGradient(X, Y, 0, X, Y, R0); g.addColorStop(0, col); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, W, H); };
    const grad = (a, b) => { const g = x.createLinearGradient(a, 0, b, 0); g.addColorStop(0, '#b5189f'); g.addColorStop(1, '#560dad'); return g; };
    x.fillStyle = '#fbf5ef'; x.fillRect(0, 0, W, H);
    blob(120, 160, 600, '#f7c6ea'); blob(1000, 700, 560, '#e4d6ff'); blob(80, 1400, 560, '#fbd3ec'); blob(980, 1820, 600, '#e9dcff');
    x.strokeStyle = '#b5189f33'; x.lineWidth = 3; x.setLineDash([2, 14]); x.lineCap = 'round'; RR(50, 50, W - 100, H - 100, 64); x.stroke(); x.setLineDash([]);
    x.textAlign = 'center';
    if (logo) { const lw = 470, lh = lw * logo.height / logo.width, o = document.createElement('canvas'); o.width = lw; o.height = lh; const ox = o.getContext('2d'); ox.drawImage(logo, 0, 0, lw, lh); ox.globalCompositeOperation = 'source-in'; const g = ox.createLinearGradient(0, 0, lw, 0); g.addColorStop(0, '#b5189f'); g.addColorStop(1, '#560dad'); ox.fillStyle = g; ox.fillRect(0, 0, lw, lh); x.drawImage(o, (W - lw) / 2, 215); }
    x.font = '700 30px Quicksand,sans-serif'; x.letterSpacing = '6px'; const lab = 'EŞİNİ NE KADAR TANIYORSUN?'; const lw2 = x.measureText(lab).width + 70;
    x.fillStyle = '#ffffffcc'; RR((W - lw2) / 2, 330, lw2, 64, 32); x.fill(); x.strokeStyle = '#b5189f40'; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#8a1a8c'; x.fillText(lab, W / 2 + 3, 373); x.letterSpacing = '0px';
    const CX = 90, CY = 425, CW = W - 180;
    x.font = '700 84px Mayeka,Quicksand,sans-serif'; const TL = wrap(x, r.t, CW - 120); x.font = '500 40px Quicksand,sans-serif'; const ML = wrap(x, r.d, CW - 150);
    const CH = 160 + 340 + 120 + (TL.length - 1) * 92 + 70 + ML.length * 56 + 70;
    x.save(); x.shadowColor = '#560dad33'; x.shadowBlur = 70; x.shadowOffsetY = 30; x.fillStyle = '#fff'; RR(CX, CY, CW, CH, 56); x.fill(); x.restore();
    // isimler
    const n1 = st.p, n2 = st.n; x.font = '700 76px Mayeka,Quicksand,sans-serif'; const w1 = x.measureText(n1).width, w2 = x.measureText(n2).width, gap = 110, tot = w1 + gap + w2;
    let sc = Math.min(1, (CW - 100) / tot); x.save(); x.translate(W / 2, CY + 120); x.scale(sc, sc); x.textAlign = 'left'; x.fillStyle = '#2a0656';
    x.fillText(n1, -tot / 2, 0); x.fillText(n2, -tot / 2 + w1 + gap, 0); x.fillStyle = grad(-30, 30); x.font = '700 66px Quicksand,sans-serif'; x.textAlign = 'center'; x.fillText('♡', -tot / 2 + w1 + gap / 2, -4); x.restore();
    // halka
    const cy = CY + 160 + 170, rr = 150; x.lineWidth = 30; x.lineCap = 'round'; x.strokeStyle = '#f1e8f6'; x.beginPath(); x.arc(W / 2, cy, rr, 0, Math.PI * 2); x.stroke();
    x.strokeStyle = grad(W / 2 - rr, W / 2 + rr); x.beginPath(); x.arc(W / 2, cy, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(pct, 1) / 100); x.stroke();
    for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2 - Math.PI / 2 + Math.PI / N, px = W / 2 + Math.cos(a) * (rr + 52), py = cy + Math.sin(a) * (rr + 52); x.beginPath(); x.arc(px, py, 11, 0, Math.PI * 2); x.fillStyle = i < hit ? '#b5189f' : '#2a065618'; x.fill(); }
    x.fillStyle = grad(W / 2 - 110, W / 2 + 110); x.font = '700 104px Quicksand,sans-serif'; x.textBaseline = 'middle'; x.fillText('%' + pct, W / 2, cy - 8);
    x.fillStyle = '#8a7d99'; x.font = '600 32px Quicksand,sans-serif'; x.fillText(hit + ' / ' + N + ' doğru', W / 2, cy + 66); x.textBaseline = 'alphabetic';
    let y = cy + rr + 150; x.fillStyle = '#2a0656'; x.font = '700 84px Mayeka,Quicksand,sans-serif'; TL.forEach((l, i) => x.fillText(l, W / 2, y + i * 92));
    y += (TL.length - 1) * 92 + 70; x.fillStyle = '#5a4a6e'; x.font = '500 40px Quicksand,sans-serif'; ML.forEach((l, i) => x.fillText(l, W / 2, y + i * 56));
    y = CY + CH + 95; x.fillStyle = grad(W / 2 - 260, W / 2 + 260); x.font = '700 70px Mayeka,Quicksand,sans-serif'; x.fillText('Evlilik zor değil', W / 2, y);
    x.fillStyle = '#5a4a6e'; x.font = '600 36px Quicksand,sans-serif'; x.fillText('Biz de okurken evlendik ♡', W / 2, y + 60);
    return c;
  }

  const h = location.hash;
  if (h.startsWith('#cift=')) {
    const st = dec(h.slice(6));
    if (st && st.n && st.p && Array.isArray(st.q) && st.q.length === N && st.a && st.a.length === N && st.q.every(i => S[i])) {
      guessIntro(st);
      requestAnimationFrame(() => document.getElementById('cift-testi').scrollIntoView());
    } else intro();
  } else intro();
})();
