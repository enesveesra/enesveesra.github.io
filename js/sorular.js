/* "Birlikte cevaplayın" soru kartları: rastgele soru, kategori, kaydırınca uçan kart */
(function () {
  const root = document.getElementById('sk');
  if (!root) return;
  const C = {
    ani: ['💭', 'Anılarımız', ['İlk tanıştığımız günü hatırlıyor musun? En çok neyi hatırlıyorsun?', 'Bana ilk ne zaman "işte o" dedin?', 'Birlikte güldüğümüz en komik anımız hangisi?', 'Nişan ya da düğün gününden aklında kalan en güzel an ne?', 'Evliliğimizin ilk haftasından neyi hatırlıyorsun?', 'Birlikte yaptığımız en güzel yolculuk hangisiydi?', 'Beni ilk gördüğünde ne düşündün?', 'Unutamadığın bir sürprizim var mı?', 'Birlikte aşıp en çok güçlendiğimiz zorluk neydi?', 'Ailenle ilk tanıştığım günü nasıl hatırlıyorsun?', 'Bizim şarkımız ya da ilahimiz sence hangisi?', 'İlk tartışmamızı hatırlıyor musun? Şimdi düşününce ne hissediyorsun?']],
    bir: ['🫖', 'Birlikte', ['Birlikte en çok ne yapmak hoşuna gidiyor?', 'İdeal bir pazar günümüz nasıl geçer?', 'Evde en sevdiğin köşemiz neresi?', 'Birlikte öğrenmek istediğin bir şey var mı?', 'Bu ay birlikte deneyebileceğimiz yeni bir şey söyle.', 'Bir akşamımızı tamamen sen planlasan ne yapardık?', 'Birlikte en sevdiğin yemeğimiz hangisi?', 'Hangi alışkanlığımız seni mutlu ediyor?', 'Bana en çok hangi konuda güveniyorsun?', 'Seni en çok ne rahatlatır, ben bunu nasıl kolaylaştırabilirim?', 'Birlikte dua ettiğimiz bir anı hatırlıyor musun?', 'Haftada bir telefonsuz akşam yapsak ne yapardık?']],
    gel: ['🌱', 'Gelecek', ['Gelecekte en çok neyi hayal ediyorsun?', '5 yıl sonra bizi nerede görüyorsun?', 'Hayalindeki evimiz nasıl?', 'Çocuklarımıza mutlaka aktarmak istediğin bir değer ne?', 'Birlikte gitmek istediğin bir yer var mı?', 'Bu yıl birlikte başarmak istediğimiz bir hedef söyle.', 'Yaşlandığımızda nasıl bir çift olmak isterdin?', 'Evimizin hiç değişmesin dediğin bir kuralı olsa ne olurdu?', 'Birlikte başlatmak istediğin bir iyilik ya da gönüllü iş var mı?', 'Hangi konuda birlikte daha çok büyümek istersin?']],
    der: ['💜', 'Derin sorular', ['Bende değiştirmek istediğin bir şey var mı? Nazikçe söyle 🙂', 'Sana kendini en çok sevilmiş hissettiren şey ne?', 'Son zamanlarda seni en çok ne düşündürüyor?', 'Ben sana nasıl daha iyi destek olabilirim?', 'Tartıştığımızda en çok neye ihtiyaç duyuyorsun?', 'Bana söylemekte zorlandığın bir şey var mı?', 'Kendinde en çok neyi geliştirmek istiyorsun?', 'Evliliğimizde en çok neye şükrediyorsun?', 'Hangi anlarda kendini yalnız hissediyorsun?', 'Benden duymak istediğin ama henüz duymadığın bir söz var mı?', 'Ailelerimizle ilişkimizde neyi daha iyi yapabiliriz?', 'Benim yaptığım hangi küçük şey senin gününü güzelleştiriyor?']],
    egl: ['😄', 'Eğlenceli', ['Bir film olsaydık adımız ne olurdu?', 'Evde kim daha dağınık? Dürüst ol!', 'Bir gün yer değiştirsek ilk ne yapardın?', 'Benim en komik huyum hangisi?', 'Bir süper gücün olsa evde ne işe yarardı?', 'Bizim evin bir sloganı olsa ne olurdu?', 'Hangi yemeği yapınca evde bayram oluyor?', 'Çay mı kahve mi? Bu evlilik bu konuda nasıl ayakta kalıyor?', 'Bana bir lakap taksan ne olurdu?', 'Birlikte bir YouTube kanalı açsak ne çekerdik? 😄', 'Birbirimizin taklidini yapsak kim daha iyi yapar?', 'Seni en çok güldüren tatlı kavgamız hangisiydi?']]
  };
  const all = Object.entries(C).flatMap(([k, [e, n, qs]]) => qs.map(q => ({ k, e, n, q })));
  const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let cat = 'hepsi', deck = mix(all), i = 0, busy = false;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.innerHTML = `<div class="sk-chips" role="tablist" aria-label="Soru türü"><button type="button" class="on" data-c="hepsi">Hepsi</button>${Object.entries(C).map(([k, [e, n]]) => `<button type="button" data-c="${k}">${e} ${n}</button>`).join('')}</div>
    <div class="sk-stage"><div class="sk-back b2"></div><div class="sk-back b1"></div><div class="sk-card" id="skc" tabindex="0" aria-live="polite"></div>
    <svg class="sk-doodle" viewBox="0 0 120 90" aria-hidden="true"><path d="M8 60 C 30 10, 80 0, 100 30" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 7" stroke-linecap="round"/><path d="M92 18 l10 12 l-15 4" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div class="sk-ctl"><button type="button" class="btn w" id="skp" aria-label="Önceki soru">←</button><button type="button" class="btn g" id="skn">Sonraki soru</button><button type="button" class="btn w" id="sks" aria-label="Karıştır"><svg class="ic" aria-hidden="true"><use href="#i-shuffle"/></svg></button></div>
    <p class="sk-hint">Sırayla sorun, birlikte cevaplayın. Kartı yana kaydırarak da geçebilirsiniz.</p>`;
  const card = document.getElementById('skc');
  const draw = () => {
    const d = deck[i];
    card.innerHTML = `<span class="sk-top"><span class="sk-e">${d.e}</span><span class="sk-n">${d.n}</span></span><p>${esc(d.q)}</p><span class="sk-no">${String(i + 1).padStart(2, '0')} <small>/ ${deck.length}</small></span>`;
  };
  const go = dir => {
    if (busy) return; busy = true;
    const out = dir > 0 ? 'fly-l' : 'fly-r';
    const swap = () => { i = (i + dir + deck.length) % deck.length; draw(); card.classList.remove('fly-l', 'fly-r'); card.style.transform = ''; card.classList.add('in'); setTimeout(() => { card.classList.remove('in'); busy = false; }, reduce ? 0 : 420); };
    if (reduce) { swap(); return; }
    card.classList.add(out); setTimeout(swap, 300);
  };
  document.getElementById('skn').onclick = () => go(1);
  document.getElementById('skp').onclick = () => go(-1);
  document.getElementById('sks').onclick = () => { deck = mix(deck); i = deck.length - 1; go(1); };
  card.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
  root.querySelector('.sk-chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    cat = b.dataset.c; root.querySelectorAll('.sk-chips button').forEach(x => x.classList.toggle('on', x === b));
    deck = mix(cat === 'hepsi' ? all : all.filter(q => q.k === cat)); i = deck.length - 1; go(1);
  });
  // kaydırma
  let sx = null, dx = 0;
  card.addEventListener('pointerdown', e => { sx = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); card.classList.add('drag'); });
  card.addEventListener('pointermove', e => { if (sx === null) return; dx = e.clientX - sx; card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; });
  const end = () => { if (sx === null) return; sx = null; card.classList.remove('drag'); if (Math.abs(dx) > 70) { card.style.transform = ''; go(dx < 0 ? 1 : -1); } else card.style.transform = ''; };
  card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
  draw();
})();
