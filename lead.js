/* Yozilish formasi: lid CRM'ga va Telegram guruhga tushadi. Kalit ochiq (anon), maxfiy ma'lumot emas. */
(function () {
  var URL_ = 'https://abulcpkgedlwsloxgjsm.supabase.co', KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFidWxjcGtnZWRsd3Nsb3hnanNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU5NTE0MDQsImV4cCI6MjExMTUyNzQwNH0.zIR1Yil8Wm_RCFcN-g2w5qbovkwRgZ-8cT4kJSeQ89s';
  var f = document.getElementById('lead'); if (!f) return;
  var msg = document.getElementById('l-msg'), done = document.getElementById('l-done'), btn = f.querySelector('button');
  var CALL = 'Yuborilmadi. Qayta urinib ko\'ring yoki qo\'ng\'iroq qiling: <a href="tel:+998880030330">+998 88 003 03 30</a>';
  function digits(v) { var d = v.replace(/\D/g, ''); return d.length === 9 ? '998' + d : d; }
  function bad(name, text) { var i = f.elements[name]; i.classList.add('bad'); i.setAttribute('aria-invalid', 'true'); msg.textContent = text; i.focus(); }
  f.addEventListener('input', function (e) { e.target.classList.remove('bad'); e.target.removeAttribute('aria-invalid'); msg.textContent = ''; });
  f.addEventListener('submit', async function (e) {
    e.preventDefault(); if (btn.disabled) return;
    var v = {}; ['name', 'phone', 'service', 'city', 'website'].forEach(function (k) { v[k] = f.elements[k].value.trim(); });
    var d = digits(v.phone);
    if (v.name.length < 2) return bad('name', 'Ismingizni yozing');
    if ((d.indexOf('998') === 0 && d.length !== 12) || d.length < 10 || d.length > 15) return bad('phone', 'Telefon raqamini to\'liq yozing, masalan: 90 123 45 67');
    v.phone = '+' + d; btn.disabled = true; btn.textContent = 'Yuborilmoqda…'; msg.textContent = '';
    var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 15000), r = null;
    try {
      var x = await fetch(URL_ + '/rest/v1/rpc/site_lead', { method: 'POST', signal: stop.signal,
        headers: { 'content-type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY }, body: JSON.stringify({ p_site: 'negina', p_form: v }) });
      if (x.ok) r = await x.json();
    } catch (err) { /* pastda xabar chiqadi */ }
    clearTimeout(t);
    if (r && r.ok) { done.querySelector('span').textContent = v.name; f.hidden = true; done.hidden = false; done.focus(); return; }
    btn.disabled = false; btn.textContent = 'Yuborish';
    if (r && r.error === 'name') return bad('name', 'Ismingizni yozing');
    if (r && r.error === 'phone') return bad('phone', 'Telefon raqamini tekshiring');
    msg.innerHTML = CALL;
  });
})();
