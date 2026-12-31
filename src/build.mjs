// node src/build.mjs            -> bản nháp, có ghi chú các mục chờ xác nhận
// node src/build.mjs --release  -> bản công bố trong dist/, ẩn mục chưa xác nhận
import { readFileSync, writeFileSync, rmSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import * as C from './content.mjs';
import { posts } from './posts.mjs';

const { company: co, services } = C;
const release = process.argv.includes('--release');
// Bản công bố ẩn mục chưa xác nhận; ghi vào dist/, không đụng tới bản nháp trong site/
const domain = 'irvietnam.vn';
const out = new URL(release ? '../dist/' : '../site/', import.meta.url);
if (release) {
  rmSync(out, { recursive: true, force: true });
  cpSync(new URL('../site/assets/', import.meta.url), new URL('assets/', out), { recursive: true });
}
const show = key => !release || C.confirmed[key];
const hasForm = !release || !!co.formEndpoint;
const built = [];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const map = (a, f) => a.map(f).join('');
const note = (key, t) => release || C.confirmed[key] ? '' : `<span class="note">Bản nháp: ${t}</span>`;
const tel = 'tel:+84' + co.phone.replace(/\D/g, '').slice(1);

/* ---------- Hình minh họa ---------- */
const O = 'class="o" fill="#F0821E"', D = 'fill="#4B5050"', G = 'fill="#85C342"', W = 'fill="#fff"';
const icons = {
  restructure: `<path ${D} d="M20 96h50v34H20zM75 96h50v34H75z"/><path ${O} d="M47 57h50v34H47z"/><path ${W} d="M130 96h50v34h-50z"/><path ${O} d="M130 18h50v34h-50z"/><path fill="none" stroke="#4B5050" stroke-width="5" d="M155 60v25m-10-10 10 10 10-10"/><circle ${G} cx="72" cy="34" r="11"/>`,
  ipo: `<path ${W} d="M22 98h28v32H22z"/><path ${D} d="M58 78h28v52H58zM130 34h28v96h-28z"/><path ${O} d="M94 56h28v74H94z"/><path ${O} d="M147 -4h34l-9 10 9 10h-34z"/><path stroke="#4B5050" stroke-width="5" d="M145-6v42"/><path fill="none" class="os" stroke="#F0821E" stroke-width="5" d="M24 78 58 56l30-20 32-20"/><circle ${G} cx="122" cy="15" r="9"/>`,
  capital: `${[0, 1, 2, 3].map(i => `<path ${i % 2 ? O : D} d="M24 ${112 - i * 20}v12c0 9 72 9 72 0v-12z"/><ellipse ${i % 2 ? W : G} cx="60" cy="${112 - i * 20}" rx="36" ry="8"/>`).join('')}${[0, 1].map(i => `<path ${i ? O : D} d="M108 ${112 - i * 20}v12c0 9 72 9 72 0v-12z"/><ellipse ${W} cx="144" cy="${112 - i * 20}" rx="36" ry="8"/>`).join('')}<path fill="none" stroke="#4B5050" stroke-width="5" d="M92 28c22-20 48-10 52 34m-11-10 11 12 11-13"/>`,
  ma: `<circle ${D} cx="74" cy="68" r="56"/><circle ${O} cx="128" cy="68" r="56"/><path ${W} d="M101 19a56 56 0 0 1 0 98 56 56 0 0 1 0-98z"/><circle ${G} cx="101" cy="68" r="13"/>`,
  ir: `<g fill="none" stroke-width="12"><path stroke="#4B5050" d="M30 126a72 72 0 0 1 144 0"/><path class="os" stroke="#F0821E" d="M54 126a48 48 0 0 1 96 0"/><path stroke="#fff" d="M77 126a25 25 0 0 1 50 0"/></g><circle ${G} cx="102" cy="122" r="12"/><circle ${O} cx="34" cy="50" r="11"/><circle ${D} cx="102" cy="22" r="11"/><circle ${O} cx="170" cy="50" r="11"/>`,
};
const icon = k => `<svg viewBox="0 -10 200 150" aria-hidden="true">${icons[k]}</svg>`;

// Cầu Thê Húc: kết nối doanh nghiệp với thị trường vốn
function bridge() {
  const y = x => 330 - 150 * (1 - ((x - 800) / 900) ** 2);
  const line = (dy, a = -40, b = 1640) => { let d = ''; for (let x = a; x <= b; x += 40) d += `${d ? 'L' : 'M'}${x} ${(y(x) + dy).toFixed(1)}`; return d; };
  let rail = '', post = '', pier = '', refl = '', sky1 = '', sky2 = '', rip = '';
  for (let x = -40; x <= 1640; x += 20) rail += `M${x} ${(y(x) - 50).toFixed(1)}v50`;
  for (let x = 0; x <= 1600; x += 160) {
    post += `<path fill="#C9600A" d="M${x - 7} ${y(x) - 74}h14v80h-14z"/><path fill="#F9A458" d="M${x - 7} ${y(x) - 74}h5v80h-5z"/><circle fill="#F0821E" cx="${x}" cy="${y(x) - 80}" r="10"/>`;
    for (const o of [-22, 14]) {
      pier += `<path fill="#A94C06" d="M${x + o} ${y(x) + 12}h10V412h-10z"/><path fill="#F0821E" d="M${x + o} ${y(x) + 12}h4V412h-4z"/>`;
      refl += `<path d="M${x + o} 412h10v${(400 - y(x)) * .45}h-10z"/>`;
    }
    pier += `<path fill="#A94C06" d="M${x - 30} ${y(x) + 52}h62v9h-62z"/>`;
  }
  const h = [70, 120, 90, 160, 110, 190, 80, 140, 210, 100, 150, 75, 130, 180, 95, 160, 120, 85, 200, 110];
  h.forEach((v, i) => {
    sky1 += `<path d="M${i * 84 - 20} ${372 - v * 1.15}h62V380h-62z"/>`;
    sky2 += `<path d="M${i * 88 - 50} ${372 - h[(i * 7 + 3) % 20] * .62}h74V380h-74z"/>`;
  });
  for (let i = 0; i < 26; i++) rip += `<path d="M${(i * 397) % 1600} ${424 + (i * 37) % 84}h${50 + (i * 53) % 110}v3h-${50 + (i * 53) % 110}z"/>`;
  return `<svg class="art" viewBox="0 0 1600 520" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Minh họa cầu Thê Húc bắc qua hồ Hoàn Kiếm, phía sau là đường chân trời thành phố">
<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#7C8787"/><stop offset="1" stop-color="#4B5050"/></linearGradient></defs>
<circle cx="1180" cy="170" r="112" fill="#fff" opacity=".85"/>
<g fill="#EBD6C4">${sky1}</g><g fill="#CDC3BA">${sky2}</g>
<path fill="#85C342" d="M-20 380v-40q40-46 90-22 50-40 104 4 60-20 84 30l30 28zM1300 380q20-44 74-34 36-52 98-20 60-34 100 6l60 8v40z"/>
<path fill="#5F9428" d="M-20 380v-14q80-34 150-8 70-20 130 22zM1350 380q60-32 120-12 80-26 160 0v12z"/>
<path fill="url(#w)" d="M-20 378h1640v150H-20z"/>
<ellipse cx="1180" cy="440" rx="120" ry="9" fill="#fff" opacity=".35"/>
<g fill="#F0821E" opacity=".45">${refl}</g><g fill="#fff" opacity=".22">${rip}</g>
${pier}
<path fill="none" stroke="#C9600A" stroke-width="5" d="${rail}"/>
<path fill="none" stroke="#F0821E" stroke-width="9" d="${line(-52)}"/><path fill="none" stroke="#F0821E" stroke-width="5" d="${line(-26)}"/>
<path fill="none" stroke="#A94C06" stroke-width="24" d="${line(10)}"/><path fill="none" stroke="#F0821E" stroke-width="13" d="${line(3)}"/>
${post}</svg>`;
}

/* ---------- Khung trang ---------- */
const menu = [['ve-irv', 'Về IRV'], ['dich-vu', 'Dịch vụ'], ['du-an', 'Dự án'], ['goc-chuyen-gia', 'Góc chuyên gia'], ['tin-tuc', 'Tin tức']];

// Chữ trên khung trang theo ngôn ngữ. Trang tiếng Anh: bài viết và contact.html
const intl = '+84 ' + co.phone.replace(/\D/g, '').slice(1).replace(/(\d{2})(\d{3})(\d{4})/, '$1 $2 $3');
const T = {
  vi: { locale: 'vi_VN', skip: 'Đến nội dung chính', home: 'IRV, trang chủ', nav: 'Menu chính', menu, svc: services.map(s => s.name), svcHead: 'Dịch vụ', contact: ['lien-he', 'Liên hệ'], address: co.address, phone: co.phone, own: 'IR Việt Nam',
    fine: 'Nội dung trên website nhằm giới thiệu dịch vụ và cung cấp thông tin chung, không phải khuyến nghị đầu tư, lời chào bán chứng khoán hay cam kết về kết quả giao dịch.' },
  en: { locale: 'en_US', skip: 'Skip to main content', home: 'IRV, home', nav: 'Main menu', menu: [['ve-irv', 'About IRV'], ['dich-vu', 'Services'], ['du-an', 'Projects'], ['goc-chuyen-gia', 'Insights'], ['tin-tuc', 'News']],
    svc: ['Corporate restructuring', 'IPO & Listing', 'Capital raising', 'Mergers & Acquisitions (M&A)', 'Investor Relations (IR)'], svcHead: 'Services', contact: ['contact', 'Contact'], address: co.addressEn, phone: intl, own: 'IR Vietnam',
    fine: 'This website introduces our services and provides general information. It is not an investment recommendation, an offer of securities or a commitment to any transaction outcome.' },
};

// o: { lang, alt: { vi, en } (hai bản ngôn ngữ), css (thêm article.css), date (trang là bài viết) }
function page(file, title, desc, body, active = file, o = {}) {
  const lang = o.lang || 'vi', t = T[lang], url = `https://${domain}/${file === 'index' ? '' : file + '.html'}`;
  const svcLinks = map(services, (s, i) => `<li><a href="${s.slug}.html">${esc(t.svc[i])}</a></li>`);
  const head = title.replace(/ \| IRV$/, '');
  const ld = o.date ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: head, description: desc, datePublished: o.date, inLanguage: lang, mainEntityOfPage: url, publisher: { '@type': 'Organization', name: 'IR Việt Nam (IRV)', url: `https://${domain}/`, logo: `https://${domain}/assets/irv_logo.png` } }).replace(/</g, '\\u003c')}</script>` : '';
  const cur = k => k === active ? ' aria-current="page"' : '';
  built.push(file);
  writeFileSync(fileURLToPath(new URL(`${file}.html`, out)), `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8">${file === '404' ? '<base href="/">' : release ? `<link rel="canonical" href="${url}">` : ''}<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">${release ? '' : '<meta name="robots" content="noindex">'}
${o.alt ? map(['vi', 'en'], l => `<link rel="alternate" hreflang="${l}" href="https://${domain}/${o.alt[l]}.html">`) : ''}${o.date ? `<meta property="og:type" content="article"><meta property="og:url" content="${url}">` : ''}<meta property="og:title" content="${esc(o.date ? head : title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:locale" content="${t.locale}">
<link rel="icon" href="assets/irv_logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600&display=swap">
<link rel="stylesheet" href="assets/style.css">${o.css ? '<link rel="stylesheet" href="assets/article.css">' : ''}${ld}</head><body>
<a class="skip" href="#main">${t.skip}</a>
${release ? '' : '<div class="draftbar">Bản nháp nội bộ: các mục có khung nét đứt cần xác nhận trước khi công bố</div>'}
<header class="top"><div class="bar"><a class="brand" href="index.html"><img src="assets/irv_logo.png" width="60" height="56" alt="${t.home}"></a>
<button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
<nav class="main" id="nav" aria-label="${t.nav}"><ul>${map(t.menu, ([k, n]) => k === 'dich-vu'
    ? `<li class="has"><a href="dich-vu.html"${cur(k)}>${n}</a><ul class="sub">${svcLinks}</ul></li>`
    : `<li><a href="${k}.html"${cur(k)}>${n}</a></li>`)}<li><a class="cta" href="${t.contact[0]}.html"${cur(t.contact[0])}>${t.contact[1]}</a></li></ul></nav></div></header>
<main id="main">${body}</main>
<footer><div class="in"><div class="g"><div><img src="assets/irv_logo_white.png" alt="IRV" width="99" height="92"><p><b>${co.name}</b></p><p>${t.address}</p>
<p><a href="${tel}">${t.phone}</a> · ${co.web}</p></div>
<div><h2>${t.svcHead}</h2><ul>${svcLinks}</ul></div>
<div><h2>IRV</h2><ul>${map([...t.menu.filter(m => m[0] !== 'dich-vu'), t.contact], ([k, n]) => `<li><a href="${k}.html">${n}</a></li>`)}</ul></div></div>
<div class="fine"><p>${t.fine}</p><p>© ${new Date().getFullYear()} ${t.own}</p></div></div></footer>
<script src="assets/main.js"></script></body></html>`);
}
const phead = (crumb, h1, p, pic = '', en = '') => `<section class="phead"><div class="in"><div class="txt"><nav class="crumb" aria-label="Đường dẫn"><a href="index.html">Trang chủ</a><span>/</span>${crumb}</nav><h1>${h1}</h1>${en ? `<p class="en" lang="en">${en}</p>` : ''}<p class="lead">${p}</p></div>${pic ? `<div class="pic">${pic}</div>` : ''}</div></section>`;
const cta = (dv = '') => `<section class="band dark cta-band"><div class="in"><div class="t"><h2>Doanh nghiệp của bạn đang chuẩn bị cho bước phát triển tiếp theo?</h2><p class="lead">Kết nối với IRV để trao đổi về nhu cầu tư vấn và xây dựng lộ trình phù hợp.</p></div><a class="btn" href="lien-he.html${dv && '?dv=' + dv}">Đặt lịch trao đổi với chuyên gia</a></div></section>`;
const split = (cls, h, body, id = '') => `<section class="band ${cls}"${id && ` id="${id}"`}><div class="in split"><h2>${h}</h2><div class="body">${body}</div></div></section>`;
const cards = `<div class="svc">${map(services, s => `<a href="${s.slug}.html"><div class="pic">${icon(s.icon)}</div><div class="t"><h3>${esc(s.name)}</h3><small lang="en">${esc(s.en)}</small><p>${s.msg}</p></div></a>`)}</div>`;
const journey = `<section class="band dark"><div class="in"><div class="head"><h2>Hành trình phát triển vốn</h2><p class="lead">Mỗi giai đoạn tạo nền cho giai đoạn sau. Doanh nghiệp có thể bắt đầu từ bước phù hợp với tình trạng hiện tại.</p></div>
<ol class="steps">${C.journey.map(([a, b], i) => `<li style="--i:${i}"><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
<p class="ma"><b>M&amp;A</b><span>có thể diễn ra ở nhiều giai đoạn. Hoạt động IR được thiết kế và duy trì theo tình trạng của từng doanh nghiệp.</span></p></div></section>`;
const kpi = !show('soLieu') ? '' : `<section class="band orange"><div class="in"><div class="kpi">${map(C.stats, ([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`)}</div>${note('soLieu', 'số liệu theo hồ sơ năng lực, cần xác nhận và cập nhật.')}</div></section>`;
const rows = a => `<ul class="rows">${map(a, ([h, p]) => `<li><h3>${esc(h)}</h3><p>${p}</p></li>`)}</ul>`;
const fmtDate = (d, lang) => new Date(d).toLocaleDateString(lang === 'en' ? 'en-GB' : 'vi-VN', { timeZone: 'UTC', day: 'numeric', month: lang === 'en' ? 'long' : 'numeric', year: 'numeric' });
const time = (d, lang) => `<time datetime="${d}">${fmtDate(d, lang)}</time>`;
const postList = (a, en = false) => `<ul class="rows posts">${map(a, p => `<li><div class="d"><span>${esc(p.vi.topic)}</span> · ${time(p.date, 'vi')}</div><div class="t"><a href="${p.vi.slug}.html">${esc(p.vi.title)}</a>${en ? `<p><a href="${p.en.slug}.html" hreflang="en" lang="en" style="font-weight:400;font-size:.97rem">English: ${esc(p.en.title)}</a></p>` : ''}</div></li>`)}</ul>`;
const ticks = (a, c = '') => `<ul class="ticks ${c}">${map(a, t => `<li>${esc(t)}</li>`)}</ul>`;

/* ---------- Trang chủ ---------- */
page('index', 'IRV | Tư vấn tài chính doanh nghiệp và thị trường vốn', 'IRV tư vấn tái cấu trúc, huy động vốn, M&A, IPO, niêm yết và quan hệ nhà đầu tư cho doanh nghiệp Việt Nam.', `
<section class="hero"><div class="txt"><div class="in"><p class="tag" lang="en">IR Vietnam | Corporate Finance Advisory</p><h1><span>Kiến tạo giá trị.</span> <span>Kết nối thị trường vốn.</span></h1>
<div><p class="lead">IRV cung cấp các giải pháp tư vấn tài chính doanh nghiệp toàn diện, từ tái cấu trúc, huy động vốn, M&amp;A đến IPO, niêm yết và quan hệ nhà đầu tư.</p><p class="btns" style="margin-top:20px"><a class="btn" href="#dich-vu">Khám phá dịch vụ</a><a class="btn line" href="lien-he.html">Liên hệ tư vấn</a></p></div></div></div>${bridge()}</section>
${split('white', 'Giải pháp chuyên sâu – Đồng hành dài hạn', `<p class="lead">IRV là đơn vị tư vấn tài chính doanh nghiệp với định hướng kết hợp kinh nghiệm thị trường vốn, năng lực triển khai và mạng lưới đối tác để hỗ trợ doanh nghiệp thực hiện các mục tiêu chiến lược.</p><p class="muted">Thành lập năm 2015, IRV hoạt động theo định hướng tư vấn tài chính chuyên biệt (Boutique Investment Banking), với các giải pháp linh hoạt theo từng giai đoạn phát triển.</p><p><a class="more" href="ve-irv.html">Tìm hiểu về IRV</a></p>`)}
<section class="band" id="dich-vu"><div class="in"><div class="head"><h2>Các dịch vụ trọng tâm</h2><p class="lead muted">Năm nhóm dịch vụ, một đội ngũ đồng hành xuyên suốt vòng đời phát triển vốn.</p></div>${cards}</div></section>
${journey}${kpi}
${split('white', 'Năng lực và kinh nghiệm', `<p class="lead">Mỗi dự án được xem xét đồng thời trên bốn mặt: tài chính, pháp lý, quản trị và thị trường vốn.</p>${rows(C.reasons)}`)}
<section class="band"><div class="in"><div class="head"><h2>Giá trị được thể hiện qua từng dự án</h2><p class="lead muted">Kinh nghiệm triển khai của IRV trải rộng trên bốn nhóm công việc.</p></div><div class="cols2">${map(C.projectGroups, ([h, p]) => `<div><h3>${esc(h)}</h3><p class="muted">${p}</p></div>`)}</div><p style="margin-top:20px"><a class="more" href="du-an.html">Xem trang dự án</a></p></div></section>
${split('white', 'Góc nhìn từ thị trường vốn', `${postList(posts.slice(0, 3))}<p><a class="more" href="goc-chuyen-gia.html">Xem tất cả bài viết</a></p>`)}
${cta()}`, 'index', { css: true });

/* ---------- Dịch vụ ---------- */
page('dich-vu', 'Dịch vụ tư vấn | IRV', 'Năm nhóm dịch vụ tư vấn tài chính doanh nghiệp của IRV.', `${phead('<span>Dịch vụ</span>', 'Dịch vụ tư vấn tài chính doanh nghiệp', 'Từ tái cấu trúc, huy động vốn, M&amp;A, IPO đến quan hệ nhà đầu tư.')}<section class="band"><div class="in">${cards}</div></section>${journey}${cta()}`);
for (const s of services) {
  const n = esc(s.name);
  page(s.slug, `Tư vấn ${s.name} | IRV`, s.msg, `${phead(`<a href="dich-vu.html">Dịch vụ</a><span>/</span><span>${n}</span>`, `Tư vấn ${n.replace(/^(Tái|Huy|Mua|Quan)/, m => m.toLowerCase())}`, s.msg, icon(s.icon), esc(s.en))}
${split('white', 'Vấn đề doanh nghiệp thường gặp', ticks(s.problems))}
${split('', 'Giải pháp của IRV', `<p class="lead">${s.solution}</p>`)}
${split('white', 'Phạm vi tư vấn', ticks(s.scope))}
<section class="band"><div class="in"><div class="head"><h2>Quy trình làm việc</h2></div><ol class="proc">${map(s.process, ([h, p]) => `<li><h3>${h}</h3><p class="muted">${p}</p></li>`)}</ol></div></section>
${split('white', 'Doanh nghiệp nhận được', `${ticks(s.deliver, 'g')}<p class="muted">Danh mục bàn giao cụ thể được thống nhất trong hợp đồng tư vấn.</p>`)}
${split('', 'Câu hỏi thường gặp', `<div>${map(s.faq, ([q, a]) => `<details><summary>${q}</summary><p class="a">${a}</p></details>`)}</div>${note('phapLy', 'cần rà soát theo quy định pháp luật hiện hành.')}`)}
${cta(s.slug)}`, 'dich-vu');
}

/* ---------- Trang bổ trợ ---------- */
page('ve-irv', 'Về IRV | IR Việt Nam', 'IRV thành lập năm 2015, tư vấn tài chính chuyên biệt theo định hướng Boutique Investment Banking.', `${phead('<span>Về IRV</span>', 'Kết nối nguồn vốn. Kiến tạo giá trị doanh nghiệp.', 'Đối tác tư vấn tài chính doanh nghiệp và thị trường vốn, đồng hành từ tái cấu trúc, huy động vốn, M&amp;A, IPO đến quan hệ nhà đầu tư.', '', 'Connecting Capital. Creating Value.')}
${split('white', 'Lịch sử hình thành', `<p class="lead">IRV được thành lập năm 2015 bởi các chuyên gia gắn bó nhiều năm với nghề tư vấn tài chính.</p><p>Ngay từ đầu, công ty chọn mô hình Boutique Investment Banking: quy mô tinh gọn, chuyên sâu và tham gia trực tiếp vào từng dự án.</p>`)}
${split('', 'Sứ mệnh', `<p class="lead">Đồng hành cùng doanh nghiệp nâng cao năng lực tài chính, tối ưu cấu trúc vốn và tiếp cận thị trường vốn Việt Nam bằng các giải pháp tư vấn tổng thể.</p>`)}
${kpi}
${split('white', 'Giá trị cốt lõi', rows(C.values))}
${split('', 'Tại sao chọn IRV?', rows(C.reasons))}
${split('white', 'Đội ngũ chuyên gia', `${C.team.length ? rows(C.team.map(t => [t.name, `<b>${esc(t.role)}</b><br>${esc(t.bio)}`])) : `<p class="lead">Đội ngũ IRV kết hợp kinh nghiệm về tài chính doanh nghiệp, thị trường vốn, pháp lý và quản trị. Mỗi dự án có đầu mối chuyên gia phụ trách.</p>`}${note('doiNgu', 'bổ sung tên, chức danh và tiểu sử sau khi từng chuyên gia xác nhận.')}`)}
${cta()}`);

const caseFields = [['context', 'Bối cảnh'], ['goal', 'Mục tiêu'], ['scope', 'Phạm vi tư vấn'], ['approach', 'Cách tiếp cận'], ['result', 'Kết quả được phép công bố']];
page('du-an', 'Dự án tiêu biểu | IRV', 'Các nhóm dự án tư vấn của IRV về tái cấu trúc, niêm yết, huy động vốn, M&A và IR.', `${phead('<span>Dự án</span>', 'Giá trị được thể hiện qua từng dự án', 'Các dự án tư vấn của IRV được trình bày theo bốn nhóm công việc.')}
<section class="band"><div class="in">${C.projects.length ? map(C.projectGroups, ([g]) => { const l = C.projects.filter(p => p.group === g); return l.length ? `<div class="head"><h2>${esc(g)}</h2></div>${map(l, p => `<article style="margin-bottom:48px"><h3>${esc(p.title)}</h3><div class="rows" style="margin-top:14px">${map(caseFields, ([k, t]) => p[k] ? `<div><b>${t}</b><p>${esc(p[k])}</p></div>` : '')}</div></article>`)}` : ''; })
    : `<div class="cols2">${map(C.projectGroups, ([h, p]) => `<div><h2 style="font-size:1.5rem">${esc(h)}</h2><p class="muted">${p}</p></div>`)}</div>`}${note('duAn', 'chưa có case study. Chỉ thêm dự án đã được khách hàng chấp thuận công bố.')}</div></section>
${split('white', 'Nguyên tắc công bố', `<p class="lead">IRV tôn trọng cam kết bảo mật với khách hàng.</p>${ticks(['Tên khách hàng, số liệu và kết quả chỉ được nêu khi có sự chấp thuận.', 'Dự án bảo mật được mô tả ẩn danh, trong phạm vi cho phép.', 'Mỗi dự án trình bày bối cảnh, mục tiêu, phạm vi tư vấn, cách tiếp cận và kết quả được phép công bố.'])}`)}
${cta()}`);

page('goc-chuyen-gia', 'Góc chuyên gia | IRV', 'Phân tích về IPO, M&A, tái cấu trúc, huy động vốn, quan hệ nhà đầu tư và quản trị công ty.', `${phead('<span>Góc chuyên gia</span>', 'Góc nhìn từ thị trường vốn', 'Kiến thức thực hành cho chủ doanh nghiệp và ban điều hành đang chuẩn bị huy động vốn, IPO hoặc M&amp;A.')}
<section class="band white"><div class="in"><div class="head"><h2>Bài viết mới</h2></div>${postList(posts, true)}</div></section>
<section class="band"><div class="in"><div class="head"><h2>Chuyên đề đang biên soạn</h2><p class="lead muted">Mở từng chủ đề để xem nội dung bài viết sẽ đề cập.</p></div><div>${map(C.articles.filter(a => show('phapLy') || a[0] !== 'Niêm yết'), ([k, t, d]) => `<details><summary><span class="art-sum"><i>${esc(k)}</i><span>${t}</span></span></summary><p class="a">${d}</p></details>`)}</div>${note('phapLy', 'mỗi bài cần rà soát theo quy định hiện hành tại thời điểm xuất bản.')}</div></section>${cta()}`, 'goc-chuyen-gia', { css: true });

for (const p of posts) for (const lang of ['vi', 'en']) {
  const a = p[lang], en = lang === 'en', other = p[en ? 'vi' : 'en'].slug;
  const text = readFileSync(new URL(`posts/${a.slug}.html`, import.meta.url), 'utf8');
  page(a.slug, `${a.title} | IRV`, a.desc, `<section class="phead post"><div class="in"><div class="txt"><nav class="crumb" aria-label="${en ? 'Breadcrumb' : 'Đường dẫn'}"><a href="index.html">${en ? 'Home' : 'Trang chủ'}</a><span>/</span><a href="goc-chuyen-gia.html">${en ? 'Insights' : 'Góc chuyên gia'}</a></nav><h1>${esc(a.title)}</h1><p class="lead">${a.lead}</p><p class="meta"><span>${esc(a.topic)}</span>${time(p.date, lang)}<a href="${other}.html" hreflang="${en ? 'vi' : 'en'}" lang="${en ? 'vi' : 'en'}">${en ? 'Đọc bản tiếng Việt' : 'Read in English'}</a></p></div></div></section>
<section class="band white"><div class="in"><article class="article">
${text}</article></div></section>
<section class="band dark cta-band"><div class="in"><div class="t"><h2>${esc(a.ctaTitle)}</h2><p class="lead">${esc(a.ctaText)}</p></div><a class="btn" href="${T[lang].contact[0]}.html">${en ? 'Talk to an IRV adviser' : 'Đặt lịch trao đổi với chuyên gia'}</a></div></section>`, 'goc-chuyen-gia', { lang, alt: { vi: p.vi.slug, en: p.en.slug }, css: true, date: p.date });
}

page('tin-tuc', 'Tin tức & Hoạt động | IRV', 'Hoạt động công ty, hội thảo và tin tức doanh nghiệp của IRV.', `${phead('<span>Tin tức</span>', 'Tin tức &amp; Hoạt động', 'Hoạt động công ty, hội thảo và tin tức doanh nghiệp.')}
<section class="band"><div class="in">${C.news.length ? `<ul class="rows">${map(C.news, n => `<li><p>${esc(n.date)} · ${esc(n.type)}</p><div><h2 style="font-size:1.35rem">${esc(n.title)}</h2><p>${esc(n.text)}</p></div></li>`)}</ul>`
    : `<div class="head" style="margin:0"><h2>Chưa có tin mới</h2><p class="lead">Thông tin về hoạt động công ty và hội thảo sẽ được đăng tại đây. Trong lúc chờ, bạn có thể xem các chuyên đề của IRV.</p><p><a class="more" href="goc-chuyen-gia.html">Đến Góc chuyên gia</a></p></div>`}</div></section>${cta()}`);

page('lien-he', 'Liên hệ | IRV', 'Liên hệ văn phòng IRV tại Hà Nội để trao đổi về nhu cầu tư vấn.', `${phead('<span>Liên hệ</span>', 'Trao đổi với chuyên gia IRV', `Cho chúng tôi biết doanh nghiệp đang ở đâu và muốn đạt điều gì. ${hasForm ? 'IRV sẽ liên hệ để sắp xếp buổi trao đổi.' : co.email ? 'Gọi điện hoặc gửi email cho IRV để sắp xếp buổi trao đổi.' : 'Gọi cho IRV để sắp xếp buổi trao đổi.'} <a href="contact.html" hreflang="en" lang="en">Read in English</a>`)}
<section class="band"><div class="in split"><div class="body"><h2>Văn phòng</h2><dl class="info"><div><dt>Công ty</dt><dd>${co.name}</dd></div><div><dt>Địa chỉ</dt><dd>${co.address}</dd></div><div><dt>Điện thoại</dt><dd><a href="${tel}">${co.phone}</a></dd></div>${co.email ? `<div><dt>Email</dt><dd><a href="mailto:${co.email}">${co.email}</a></dd></div>` : ''}<div><dt>Website</dt><dd>${co.web}</dd></div></dl>${note('lienHe', 'xác nhận địa chỉ, điện thoại và đầu mối.')}</div>
${hasForm ? `<form id="lead" data-phone="${co.phone}" data-endpoint="${esc(co.formEndpoint)}"><h2 class="full">Yêu cầu tư vấn</h2>
<label>Họ và tên<input id="f-ten" name="ten" autocomplete="name" required></label><label>Doanh nghiệp<input id="f-dn" name="doanhnghiep" autocomplete="organization" required></label>
<label>Điện thoại<input id="f-dt" name="dienthoai" type="tel" autocomplete="tel" required></label><label>Email<input id="f-em" name="email" type="email" autocomplete="email" required></label>
<label class="full">Dịch vụ quan tâm<select id="f-dv" name="dichvu"><option value="">Chưa xác định, cần tư vấn thêm</option>${map(services, s => `<option value="${s.slug}">${esc(s.name)}</option>`)}</select></label>
<label class="full">Nhu cầu của doanh nghiệp<textarea id="f-nc" name="nhucau" placeholder="Mục tiêu, thời gian dự kiến. Vui lòng không gửi thông tin mật tại đây."></textarea></label>
<label class="full check"><input id="f-ok" type="checkbox" name="dongy" value="co" required><span>Tôi đồng ý để IRV sử dụng thông tin trên nhằm liên hệ về yêu cầu tư vấn này.</span></label>
<div class="full"><button class="btn">Gửi yêu cầu</button></div><p id="status" class="full" role="status"></p></form>` : `<div class="body"><h2>Nên chuẩn bị gì cho buổi trao đổi?</h2>${ticks(['Mục tiêu và thời gian dự kiến của doanh nghiệp.', 'Tình hình tài chính và cơ cấu sở hữu ở mức tổng quan.', 'Những vấn đề đang vướng mắc hoặc cần ưu tiên.'])}<p class="btns"><a class="btn" href="${tel}">Gọi ${co.phone}</a>${co.email ? `<a class="btn line" href="mailto:${co.email}">Gửi email cho IRV</a>` : ''}</p></div>`}</div></section>`, 'lien-he', { alt: { vi: 'lien-he', en: 'contact' } });
page('contact', 'Contact | IRV', 'Contact IRV in Hanoi about IPO and listing, restructuring, capital raising, M&A or investor relations in Vietnam.', `<section class="phead"><div class="in"><div class="txt"><nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><span>Contact</span></nav><h1>Talk to an IRV adviser</h1><p class="lead">Tell us where your company stands and what you want to achieve. Call or email IRV to arrange a meeting. <a href="lien-he.html" hreflang="vi" lang="vi">Đọc bản tiếng Việt</a></p></div></div></section>
<section class="band"><div class="in split"><div class="body"><h2>Office</h2><dl class="info"><div><dt>Company</dt><dd lang="vi">${co.name}</dd></div><div><dt>Address</dt><dd>${co.addressEn}</dd></div><div><dt>Phone</dt><dd><a href="${tel}">${intl}</a></dd></div>${co.email ? `<div><dt>Email</dt><dd><a href="mailto:${co.email}">${co.email}</a></dd></div>` : ''}<div><dt>Website</dt><dd>${co.web}</dd></div></dl></div>
<div class="body"><h2>What to prepare for the meeting</h2>${ticks(['Your company’s goals and expected timing.', 'An overview of your finances and ownership structure.', 'Issues you are facing or want to prioritise.'])}<p class="btns"><a class="btn" href="${tel}">Call ${intl}</a>${co.email ? `<a class="btn line" href="mailto:${co.email}">Email IRV</a>` : ''}</p></div></div></section>`, 'contact', { lang: 'en', alt: { vi: 'lien-he', en: 'contact' } });
if (release) {
  page('404', 'Không tìm thấy trang | IRV', 'Trang không tồn tại.', `${phead('<span>404</span>', 'Không tìm thấy trang', 'Địa chỉ này không tồn tại hoặc đã được thay đổi.')}<section class="band"><div class="in"><a class="btn" href="index.html">Về trang chủ</a></div></section>`);
  const put = (n, t) => writeFileSync(new URL(n, out), t);
  put('CNAME', domain + '\n');
  put('.nojekyll', '');
  put('robots.txt', `User-agent: *\nAllow: /\nSitemap: https://${domain}/sitemap.xml\n`);
  put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${map(built.filter(b => b !== '404'), b => `<url><loc>https://${domain}/${b === 'index' ? '' : b + '.html'}</loc></url>`)}</urlset>\n`);
  const hidden = Object.keys(C.confirmed).filter(k => !C.confirmed[k]);
  if (hidden.length) console.log('Mục chưa xác nhận: ' + hidden.join(', '));
}
console.log(release ? 'Đã dựng bản công bố vào dist/' : 'Đã dựng bản nháp vào site/');
