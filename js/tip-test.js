/* Tür testleri: "Tartışma tarzın nasıl?" ve "Sevgi dilin ne?" — en çok seçilen türe göre sonuç + paylaşım kartı */
(function () {
  const T = {
    tartisma: {
      ad: 'Tartışma tarzın nasıl?', etiket: 'TARTIŞMA TARZIN',
      tip: {
        cozum: ['🕊️', 'Çözüm arayan', 'Sorun çıkınca hemen masaya oturur, ortak bir yol ararsın. Sorunları büyütmeden halletmek senin gücün.', 'Eşin her zaman o an konuşmaya hazır olmayabilir. Acele etme, ona da biraz zaman tanı.'],
        dusun: ['🌙', 'Önce sakinleşen', 'Biraz uzaklaşır, düşünür, sonra konuşursun. Bu sayede pişman olacağın sözler söylemezsin.', 'Sessizliğin karşı tarafa ceza gibi gelmesin. "Biraz sakinleşip konuşalım" demen yeter.'],
        sessiz: ['🫖', 'İçine atan', 'Susar, kırgınlığını içinde saklarsın. Sabırlısın ve ortamı germek istemezsin.', 'Biriken kırgınlık zamanla büyür. Hissettiğini uygun bir anda, nazikçe söyle.'],
        ates: ['🔥', 'Hemen parlayan', 'Çabuk parlar, çabuk sönersin. İçinde kin tutmazsın, ertesi gün çoktan unutmuşsundur.', 'Öfkeyle söylenen söz geri alınmaz. Konuşmadan önce bir nefes al, gerekirse ortamdan çık.']
      },
      v: [['https://www.youtube.com/watch?v=jXFKxS3bJtU', 'Tartışma kültürü (TRT)'], ['https://www.youtube.com/shorts/Xa-mBqo65dI', 'Günü küs bitirmeyin']],
      q: [
        ['Tartışma başladığında ilk tepkin ne olur?', [['Konuyu hemen çözmek isterim', 'cozum'], ['Biraz uzaklaşıp sakinleşirim', 'dusun'], ['Susarım', 'sessiz'], ['Sesim biraz yükselir', 'ates']]],
        ['Eşin seni kırdığında ne yaparsın?', [['Hemen konuşup netleştiririm', 'cozum'], ['Düşünüp sonra söylerim', 'dusun'], ['Belli etmem, içime atarım', 'sessiz'], ['Anında tepki veririm', 'ates']]],
        ['Tartışma uzarsa?', [['Ortak bir çözüm bulana kadar konuşurum', 'cozum'], ['"Ara verelim" derim', 'dusun'], ['Konuyu kapatırım', 'sessiz'], ['Daha da hararetlenirim', 'ates']]],
        ['Tartışmadan sonra ne olur?', [['Hemen barışmak isterim', 'cozum'], ['Sakinleşince ilk adımı ben atarım', 'dusun'], ['Karşı taraftan adım beklerim', 'sessiz'], ['Çabuk unuturum, hiçbir şey olmamış gibi davranırım', 'ates']]],
        ['Haklı olduğunu düşündüğünde?', [['Gerekçelerimi sakince anlatırım', 'cozum'], ['Doğru zamanı beklerim', 'dusun'], ['Uzatmam, boş veririm', 'sessiz'], ['Israrla savunurum', 'ates']]],
        ['Yorgunken bir sorun çıkarsa?', [['Yine de konuşup çözeriz', 'cozum'], ['"Sabah konuşalım" derim', 'dusun'], ['Hiç açmam', 'sessiz'], ['Sabrım çabuk tükenir', 'ates']]],
        ['Eşin sesini yükseltirse?', [['Sakinleştirmeye çalışırım', 'cozum'], ['Ortamdan biraz ayrılırım', 'dusun'], ['Susarım', 'sessiz'], ['Ben de yükseltirim', 'ates']]],
        ['Tartışırken en çok neye ihtiyaç duyarsın?', [['Bir çözüme', 'cozum'], ['Biraz zamana', 'dusun'], ['Anlaşılmaya', 'sessiz'], ['Rahatlamaya, içimi dökmeye', 'ates']]]
      ]
    },
    sevgi: {
      ad: 'Sevgi dilin ne?', etiket: 'SEVGİ DİLİN',
      tip: {
        soz: ['💬', 'Güzel sözler', 'Senin için sevgi söylenir. Takdir edilmek, "iyi ki varsın" duymak kalbine en çok dokunan şey.', 'Eşine ipucu: Gün içinde küçük bir mesaj, bir teşekkür ya da "seninle gurur duyuyorum" demek yeter.'],
        zaman: ['⏳', 'Birlikte vakit', 'Senin için sevgi, telefonsuz ve sadece size ait zamandır. Birlikte içilen bir çay her şeye bedel.', 'Eşine ipucu: Haftada bir telefonsuz akşam, birlikte yürüyüş ya da sadece dinlemek yeter.'],
        hizmet: ['🤲', 'Yardım ve emek', 'Senin için sevgi yapılandır. İşlerine el atılması, yükünün hafifletilmesi seni çok mutlu eder.', 'Eşine ipucu: Söylemeden bulaşığı yıkamak ya da sabah çayını demlemek, büyük sözlerden daha etkili.'],
        hediye: ['🎁', 'Küçük hediyeler', 'Senin için sevgi düşünülmüş olmaktır. Pahalısı değil, "aklımdaydın" diyen küçük jestler kalbini kazanır.', 'Eşine ipucu: Dönüş yolunda alınan bir çikolata ya da sevdiği bir kitap yeter.'],
        temas: ['🤗', 'Sarılmak ve yakınlık', 'Senin için sevgi hissedilir. Bir sarılma, el ele tutuşmak sana kelimelerden çok şey anlatır.', 'Eşine ipucu: Sabah ve akşam sıkı bir sarılma, yan yana otururken el ele tutmak yeter.']
      },
      v: [['https://www.youtube.com/watch?v=F_OJsHuUlks', 'Evlenince insan değişir mi?'], ['https://www.youtube.com/shorts/VSXctOjvebA', 'Kadınlar ne söyler, erkekler ne anlar']],
      q: [
        ['Kendini en çok ne zaman sevilmiş hissedersin?', [['Bana güzel bir söz söylendiğinde', 'soz'], ['Birlikte telefonsuz vakit geçirdiğimizde', 'zaman'], ['İşlerime yardım edildiğinde', 'hizmet'], ['Beklemediğim bir hediye aldığımda', 'hediye'], ['Sarıldığımızda', 'temas']]],
        ['Zor bir günün sonunda eşinden ne beklersin?', [['Moral veren sözler', 'soz'], ['Yanımda oturup beni dinlemesi', 'zaman'], ['Akşam işlerini üstlenmesi', 'hizmet'], ['Sevdiğim bir şeyi getirmesi', 'hediye'], ['Sıkıca sarılması', 'temas']]],
        ['Seni en çok ne kırar?', [['Takdir edilmemek, kırıcı sözler', 'soz'], ['Hep meşgul olması', 'zaman'], ['Hiç yardım etmemesi', 'hizmet'], ['Özel günleri unutması', 'hediye'], ['Soğuk ve mesafeli durması', 'temas']]],
        ['Doğum gününde en çok neye sevinirsin?', [['Duygusal bir mesaja', 'soz'], ['Birlikte geçen güzel bir güne', 'zaman'], ['Benim için hazırlanmış bir kahvaltıya', 'hizmet'], ['Düşünülmüş bir hediyeye', 'hediye'], ['Gün boyu el ele olmaya', 'temas']]],
        ['Sevgini en çok nasıl gösterirsin?', [['Söyleyerek', 'soz'], ['Zaman ayırarak', 'zaman'], ['Bir şeyler yaparak', 'hizmet'], ['Hediye alarak', 'hediye'], ['Sarılarak', 'temas']]],
        ['Hangisi bütün gününü güzelleştirir?', [['Gün içinde gelen tatlı bir mesaj', 'soz'], ['Akşam birlikte çay içmek', 'zaman'], ['Bulaşıkların yıkanmış olması', 'hizmet'], ['Çantama konmuş küçük bir sürpriz', 'hediye'], ['Sabah sıkı bir sarılma', 'temas']]],
        ['Uzun bir ayrılıktan sonra ilk ne istersin?', [['Beni ne kadar özlediğini duymak', 'soz'], ['Uzun uzun sohbet etmek', 'zaman'], ['Evin hazırlanmış olması', 'hizmet'], ['Bir hatıra getirmesi', 'hediye'], ['Sarılmak', 'temas']]],
        ['Barıştığınızı en çok ne hissettirir?', [['Özür ve güzel bir söz', 'soz'], ['Birlikte vakit geçirmek', 'zaman'], ['Bir iyilik yapması', 'hizmet'], ['Küçük bir jest', 'hediye'], ['Sarılmak', 'temas']]]
      ]
    }
  };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wrap = (x, t, w) => { const ws = t.split(' '), L = []; let l = ''; for (const s of ws) { const n = l ? l + ' ' + s : s; if (x.measureText(n).width > w && l) { L.push(l); l = s; } else l = n; } if (l) L.push(l); return L; };

  async function card(t, r, pct) {
    try { await Promise.all([document.fonts.load('700 90px Mayeka'), document.fonts.load('700 40px Quicksand'), document.fonts.load('500 40px Quicksand')]); } catch (_) {}
    const logo = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = '/img/logo.png'; });
    const W = 1080, H = 1920, c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d');
    const RR = (X, Y, w, h, rr) => { x.beginPath(); x.moveTo(X + rr, Y); x.arcTo(X + w, Y, X + w, Y + h, rr); x.arcTo(X + w, Y + h, X, Y + h, rr); x.arcTo(X, Y + h, X, Y, rr); x.arcTo(X, Y, X + w, Y, rr); x.closePath(); };
    const blob = (X, Y, R0, col) => { const g = x.createRadialGradient(X, Y, 0, X, Y, R0); g.addColorStop(0, col); g.addColorStop(1, col + '00'); x.fillStyle = g; x.fillRect(0, 0, W, H); };
    const grad = (a, b) => { const g = x.createLinearGradient(a, 0, b, 0); g.addColorStop(0, '#b5189f'); g.addColorStop(1, '#560dad'); return g; };
    x.fillStyle = '#fbf5ef'; x.fillRect(0, 0, W, H);
    blob(950, 200, 620, '#f7c6ea'); blob(120, 760, 560, '#e4d6ff'); blob(980, 1500, 560, '#fbd3ec'); blob(100, 1800, 600, '#e9dcff');
    x.strokeStyle = '#b5189f33'; x.lineWidth = 3; x.setLineDash([2, 14]); x.lineCap = 'round'; RR(50, 50, W - 100, H - 100, 64); x.stroke(); x.setLineDash([]);
    x.textAlign = 'center';
    if (logo) { const lw = 470, lh = lw * logo.height / logo.width, o = document.createElement('canvas'); o.width = lw; o.height = lh; const ox = o.getContext('2d'); ox.drawImage(logo, 0, 0, lw, lh); ox.globalCompositeOperation = 'source-in'; const g = ox.createLinearGradient(0, 0, lw, 0); g.addColorStop(0, '#b5189f'); g.addColorStop(1, '#560dad'); ox.fillStyle = g; ox.fillRect(0, 0, lw, lh); x.drawImage(o, (W - lw) / 2, 215); }
    x.font = '700 30px Quicksand,sans-serif'; x.letterSpacing = '6px'; const lw2 = x.measureText(t.etiket).width + 70;
    x.fillStyle = '#ffffffcc'; RR((W - lw2) / 2, 330, lw2, 64, 32); x.fill(); x.strokeStyle = '#b5189f40'; x.lineWidth = 2; x.stroke();
    x.fillStyle = '#8a1a8c'; x.fillText(t.etiket, W / 2 + 3, 373); x.letterSpacing = '0px';
    const CX = 90, CY = 425, CW = W - 180;
    x.font = '700 96px Mayeka,Quicksand,sans-serif'; const TL = wrap(x, r[1], CW - 120); x.font = '500 40px Quicksand,sans-serif'; const ML = wrap(x, r[2], CW - 150); x.font = '500 34px Quicksand,sans-serif'; const TP = wrap(x, r[3], CW - 190);
    const CH = 420 + (TL.length - 1) * 100 + 80 + ML.length * 56 + 40 + 90 + TP.length * 46 + 60;
    x.save(); x.shadowColor = '#560dad33'; x.shadowBlur = 70; x.shadowOffsetY = 30; x.fillStyle = '#fff'; RR(CX, CY, CW, CH, 56); x.fill(); x.restore();
    const cy = CY + 190; x.fillStyle = '#fbf0f8'; x.beginPath(); x.arc(W / 2, cy, 130, 0, Math.PI * 2); x.fill();
    x.strokeStyle = grad(W / 2 - 130, W / 2 + 130); x.lineWidth = 10; x.beginPath(); x.arc(W / 2, cy, 150, 0, Math.PI * 2); x.stroke();
    x.font = '150px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif'; x.textBaseline = 'middle'; x.fillText(r[0], W / 2, cy + 8); x.textBaseline = 'alphabetic';
    let y = cy + 260; x.fillStyle = '#2a0656'; x.font = '700 96px Mayeka,Quicksand,sans-serif'; TL.forEach((l, i) => x.fillText(l, W / 2, y + i * 100));
    y += (TL.length - 1) * 100 + 80; x.fillStyle = '#5a4a6e'; x.font = '500 40px Quicksand,sans-serif'; ML.forEach((l, i) => x.fillText(l, W / 2, y + i * 56));
    y += ML.length * 56 + 40; const th = 90 + TP.length * 46;
    x.fillStyle = '#fbf0f8'; RR(CX + 50, y, CW - 100, th, 30); x.fill(); x.fillStyle = grad(CX + 50, CX + 60); RR(CX + 50, y, 10, th, 5); x.fill();
    x.textAlign = 'left'; x.fillStyle = '#b5189f'; x.font = '700 30px Quicksand,sans-serif'; x.fillText('♡  %' + pct + ' bu tarz', CX + 95, y + 52);
    x.fillStyle = '#4a3a5e'; x.font = '500 34px Quicksand,sans-serif'; TP.forEach((l, i) => x.fillText(l, CX + 95, y + 102 + i * 46)); x.textAlign = 'center';
    y = CY + CH + 95; x.fillStyle = grad(W / 2 - 260, W / 2 + 260); x.font = '700 70px Mayeka,Quicksand,sans-serif'; x.fillText('Evlilik zor değil', W / 2, y);
    x.fillStyle = '#5a4a6e'; x.font = '600 36px Quicksand,sans-serif'; x.fillText('Biz de okurken evlendik ♡', W / 2, y + 60);
    return c;
  }

  document.querySelectorAll('[data-tiptest]').forEach(box => {
    const t = T[box.dataset.tiptest]; if (!t) return;
    let k = 0, sc = {}, Q = [];
    const start = () => { k = 0; sc = {}; Q = t.q.map(([q, o]) => [q, mix(o)]); ask(); };
    const intro = () => { box.innerHTML = `<div class="qstart"><p>${t.q.length} kısa soru. Doğru ya da yanlış cevap yok, içinden geleni seç.</p><button class="btn g" type="button">Teste başla</button></div>`; box.querySelector('button').onclick = start; };
    const ask = () => {
      const [q, o] = Q[k];
      box.innerHTML = `<div class="qbar"><i style="width:${k / Q.length * 100}%"></i></div><div class="qn">SORU ${k + 1} / ${Q.length}</div><div class="qq">${esc(q)}</div><div class="qo">${o.map(([a, ty]) => `<button type="button" data-t="${ty}">${esc(a)}</button>`).join('')}</div>`;
      box.querySelectorAll('.qo button').forEach(b => b.onclick = () => { sc[b.dataset.t] = (sc[b.dataset.t] || 0) + 1; k++; k < Q.length ? ask() : done(); });
      box.querySelector('.qo button').focus({ preventScroll: true });
    };
    const done = async () => {
      const best = Object.entries(sc).sort((a, b) => b[1] - a[1])[0], r = t.tip[best[0]], pct = Math.round(best[1] / Q.length * 100);
      window.eeKayit && eeKayit({ tur: 'test', test: t.ad.replace('?', ''), sonuc: r[1], puan: pct });
      const second = Object.entries(sc).sort((a, b) => b[1] - a[1])[1];
      const v = t.v[Math.random() * t.v.length | 0];
      box.innerHTML = `<div class="qbar"><i style="width:100%"></i></div><div class="qres"><div class="qcard"><div class="qph">Kartın hazırlanıyor…</div></div><div class="qtx"><div class="emo">${r[0]}</div><div class="pct">%${pct} bu tarz${second ? ', ikinci: ' + esc(t.tip[second[0]][1]) : ''}</div><h3>${esc(r[1])}</h3><p>${esc(r[2])}</p><div class="tip"><b>${t === T.sevgi ? 'Eşine ipucu' : 'Dikkat etmen gereken'}</b>${esc(r[3].replace(/^Eşine ipucu: /, ''))}</div>
        <div class="btns"><button class="btn g" type="button" data-a="sh">Kartı paylaş</button><button class="btn w" type="button" data-a="dl">Kartı indir</button></div>
        <div class="btns" style="margin-top:10px"><a class="btn y" href="${v[0]}" target="_blank" rel="noopener"><svg class="ic pl" aria-hidden="true"><use href="#i-play"/></svg>${esc(v[1])}</a><button class="btn w" type="button" data-a="re">Tekrar çöz</button></div></div></div>`;
      box.querySelector('[data-a=re]').onclick = start;
      const c = await card(t, r, pct), url = c.toDataURL('image/png');
      box.querySelector('.qcard').innerHTML = `<img src="${url}" alt="Sonuç kartı: ${esc(r[1])}">`;
      const blob = await new Promise(res => c.toBlob(res, 'image/png')), file = new File([blob], 'enesveesra-sonucum.png', { type: 'image/png' });
      const dl = () => { const a = document.createElement('a'); a.href = url; a.download = 'enesveesra-sonucum.png'; document.body.appendChild(a); a.click(); a.remove(); };
      box.querySelector('[data-a=dl]').onclick = dl;
      box.querySelector('[data-a=sh]').onclick = async () => {
        const txt = `"${t.ad}" testinde sonucum: ${r[1]} ${r[0]}`;
        if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], text: txt }); } catch (_) {} } else dl();
      };
    };
    intro();
  });
})();
