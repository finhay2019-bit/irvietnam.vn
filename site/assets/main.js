{
  const btn = document.getElementById('menu'), nav = document.getElementById('nav');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? (document.documentElement.lang === 'en' ? 'Close' : 'Đóng') : 'Menu';
  };
  btn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); btn.focus(); }
  });

  const form = document.getElementById('lead');
  if (form) {
    // lien-he.html?dv=<slug> chọn sẵn dịch vụ khách vừa xem
    const want = new URLSearchParams(location.search).get('dv');
    const sel = form.elements.dichvu;
    if (want && [...sel.options].some(o => o.value === want)) sel.value = want;

    const status = document.getElementById('status');
    const phone = form.dataset.phone;
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const url = form.dataset.endpoint;
      if (!url) {
        status.textContent = `Yêu cầu chưa được gửi: biểu mẫu chưa kết nối hộp thư tiếp nhận. Vui lòng gọi ${phone}.`;
        return;
      }
      const send = form.querySelector('button');
      send.disabled = true;
      status.textContent = 'Đang gửi…';
      try {
        const r = await fetch(url, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.textContent = 'IRV đã nhận được yêu cầu và sẽ liên hệ lại với bạn.';
      } catch {
        status.textContent = `Chưa gửi được yêu cầu. Vui lòng thử lại hoặc gọi ${phone}.`;
      }
      send.disabled = false;
    });
  }
}
