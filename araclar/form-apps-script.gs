/**
 * Enes ve Esra · soru formu + test istatistikleri
 * Google E-Tablo'ya bağlı Apps Script. Web uygulaması olarak yayınlanır.
 * Telegram bildirimi için: Proje Ayarları > Komut dosyası özellikleri > TG_TOKEN (bot token'ı)
 */
const TG_CHAT = '1916533229';

function doPost(e) {
  let d;
  try { d = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { return cevap({ ok: false }); }
  if (d.tur === 'ziyaret') return ziyaretKaydet(d);   // sayaç kilitsiz, hızlı
  const lock = LockService.getScriptLock();
  lock.tryLock(8000);
  try {
    if (d.hp) return cevap({ ok: true });            // spam tuzağı
    if (d.tur === 'soru') return soruKaydet(d);
    if (d.tur === 'test') return testKaydet(d);
    return cevap({ ok: false });
  } catch (err) {
    return cevap({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

function soruKaydet(d) {
  const soru = temiz(d.soru, 1500);
  if (soru.length < 5) return cevap({ ok: false });
  const c = CacheService.getScriptCache();          // aynı sorunun tekrar gönderimini engelle
  const k = 'q' + Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, soru));
  if (c.get(k)) return cevap({ ok: true });
  c.put(k, '1', 600);
  const satir = [new Date(), soru, temiz(d.rumuz, 40), temiz(d.durum, 20), temiz(d.yas, 10), d.izin ? 'Evet' : 'Hayır', temiz(d.sayfa, 60)];
  sayfa('Sorular', ['Tarih', 'Soru', 'Rumuz', 'Durum', 'Yaş', 'Videoda kullanılabilir', 'Sayfa']).appendRow(satir);
  telegram('💌 Yeni soru geldi\n\n“' + soru + '”\n\n' +
    [satir[2] || 'Rumuz yok', satir[3], satir[4], 'Videoda: ' + satir[5]].filter(String).join(' / '));
  return cevap({ ok: true });
}

function testKaydet(d) {
  const puan = Math.max(0, Math.min(100, Number(d.puan) || 0));
  sayfa('Testler', ['Tarih', 'Test', 'Sonuç', 'Puan']).appendRow([new Date(), temiz(d.test, 30), temiz(d.sonuc, 60), puan]);
  return cevap({ ok: true });
}

function ziyaretKaydet(d) {
  sayfa('Ziyaretler', ['Tarih', 'Sayfa', 'Yeni ziyaretçi', 'Nereden geldi', 'Cihaz'])
    .appendRow([new Date(), temiz(d.sayfa, 80), d.yeni ? 1 : 0, temiz(d.kaynak, 40), temiz(d.cihaz, 12)]);
  return cevap({ ok: true });
}

/** Sitede göstermek için özet: /exec?ozet=1 */
function doGet(e) {
  const sh = SpreadsheetApp.getActive().getSheetByName('Testler');
  const o = {};
  if (sh && sh.getLastRow() > 1) {
    sh.getRange(2, 2, sh.getLastRow() - 1, 3).getValues().forEach(([t, s, p]) => {
      const x = o[t] || (o[t] = { kisi: 0, toplam: 0, sonuc: {} });
      x.kisi++; x.toplam += Number(p) || 0; x.sonuc[s] = (x.sonuc[s] || 0) + 1;
    });
    Object.values(o).forEach(x => { x.ortalama = Math.round(x.toplam / x.kisi); delete x.toplam; });
  }
  return cevap(o);
}

/** Her pazartesi sabah Telegram'a haftalık özet (tetikleyiciyi kurulum() ekler) */
function haftalikOzet() {
  const ss = SpreadsheetApp.getActive(), hafta = Date.now() - 7 * 864e5;
  const say = (ad) => { const sh = ss.getSheetByName(ad); if (!sh || sh.getLastRow() < 2) return [];
    return sh.getRange(2, 1, sh.getLastRow() - 1, sh.getLastColumn()).getValues().filter(r => new Date(r[0]).getTime() > hafta); };
  const s = say('Sorular'), t = say('Testler'), z = say('Ziyaretler'), g = {};
  t.forEach(r => { const x = g[r[1]] || (g[r[1]] = [0, 0]); x[0]++; x[1] += Number(r[3]) || 0; });
  const say2 = (rows, i) => { const o = {}; rows.forEach(r => { if (r[i]) o[r[i]] = (o[r[i]] || 0) + 1; });
    return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([k, n]) => '• ' + k + ': ' + n).join('\n'); };
  const yeni = z.filter(r => r[2] == 1), tel = yeni.filter(r => r[4] === 'Telefon').length;
  telegram('📊 Haftalık özet\n\n👀 Ziyaretçi: ' + yeni.length + ' (sayfa görüntüleme: ' + z.length + ')\n📱 Telefondan: %' + (yeni.length ? Math.round(tel / yeni.length * 100) : 0) +
    '\n\nEn çok bakılan sayfalar:\n' + (say2(z, 1) || '-') + '\n\nNereden geldiler:\n' + (say2(yeni, 3) || '-') +
    '\n\n💌 Yeni soru: ' + s.length + '\n🧪 Test çözen: ' + t.length + '\n' +
    Object.entries(g).map(([k, [n, p]]) => '• ' + k + ': ' + n + ' kişi, ortalama %' + Math.round(p / n)).join('\n'));
}

function kurulum() {
  sayfa('Sorular', ['Tarih', 'Soru', 'Rumuz', 'Durum', 'Yaş', 'Videoda kullanılabilir', 'Sayfa']);
  sayfa('Testler', ['Tarih', 'Test', 'Sonuç', 'Puan']);
  sayfa('Ziyaretler', ['Tarih', 'Sayfa', 'Yeni ziyaretçi', 'Nereden geldi', 'Cihaz']);
  ScriptApp.getProjectTriggers().forEach(x => ScriptApp.deleteTrigger(x));
  ScriptApp.newTrigger('haftalikOzet').timeBased().onWeekDay(ScriptApp.WeekDay.MONDAY).atHour(9).create();
  telegram('✅ Enes ve Esra soru formu bağlandı. Yeni sorular buraya gelecek.');
}

function sayfa(ad, baslik) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(ad);
  if (!sh) { sh = ss.insertSheet(ad); sh.appendRow(baslik); sh.setFrozenRows(1); sh.getRange(1, 1, 1, baslik.length).setFontWeight('bold'); }
  return sh;
}

function temiz(v, n) {
  let s = String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n);
  if (/^[=+\-@]/.test(s)) s = "'" + s;               // tabloda formül çalışmasın
  return s;
}

function telegram(metin) {
  const tok = PropertiesService.getScriptProperties().getProperty('TG_TOKEN');
  if (!tok) return;
  UrlFetchApp.fetch('https://api.telegram.org/bot' + tok + '/sendMessage', {
    method: 'post', muteHttpExceptions: true, payload: { chat_id: TG_CHAT, text: metin.slice(0, 4000) }
  });
}

function cevap(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
