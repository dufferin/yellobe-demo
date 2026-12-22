// ค่าสีมาจากตัวแปรใน Figma "รอบ 2" ลำดับ: bg card border ink sub wash tile tile-ink panel button button-text line track on
const VARS = ['bg','card','border','ink','sub','wash','tile','tile-ink','panel','button','button-text','line','track','on'];
const TONES = [
  ['A','ครีมอ่อน','พื้นครีมอ่อน ปุ่มเหลือง ใกล้ demo ตอนนี้ที่สุด','hero-cream','#f7f6f2 #fff #1a1a1a14 #1a1a1a #5c5a55 #fcefb0 #fef8cc #1a1a1a #fef8cc #fad111 #1a1a1a #1a1a1a1f #e6e3de #1a1a1a'],
  ['B','ครีมเนย','พื้นอุ่นจากสีแบรนด์ ปุ่มสีเข้ม เหลืองอยู่ที่พื้นและไอคอน','hero-butter','#fff6d6 #fff #7a5a0024 #231c0c #655b40 #fce48a #fad111 #231c0c #fdeba3 #231c0c #fff #7a5a0038 #efdfa6 #231c0c'],
  ['C','เทาหมอก','พื้นเย็นและนิ่ง เหลืองเด่นที่ปุ่มจุดเดียว','hero-mist','#eef1f3 #fff #1c222614 #1c2226 #56616a #dfe5e9 #1c2226 #fad111 #e3e8eb #fad111 #1c2226 #1c222621 #d8dee2 #1c2226'],
  ['D','กรมท่า','สีเสื้อทีมงานที่ลูกค้าเจอหน้าบ้าน ให้ความรู้สึกน่าเชื่อถือ','hero-navy','#f3f5fa #fff #14213d1a #14213d #4f5b77 #dde4f3 #fad111 #14213d #e4eaf6 #14213d #fff #14213d26 #d5dceb #14213d'],
  ['E','กราไฟต์','โทนมืด เหลืองเด่นบนพื้นเข้ม','hero-graphite','#171716 #232321 #ffffff1a #f5f4f0 #b4b1a9 #3e3a20 #3a3518 #fad111 #33301f #fad111 #171716 #ffffff29 #3a3936 #171716'],
].map(([id, name, desc, hero, v]) => ({ id, name, desc, hero, v: v.split(' ') }));
const ICONS = [['A','เล็ก','โลโก้กว้าง 62% ของไอคอน เห็นพื้นเหลืองมาก',62],['B','กลาง','โลโก้กว้าง 72% ของไอคอน',72],['C','ใหญ่','โลโก้กว้าง 80% ของไอคอน ขอบเหลืองยังชัด',80],['D','เกือบเต็ม','โลโก้กว้าง 88% ของไอคอน ขอบเหลืองบาง',88]].map(([id,name,desc,p]) => ({id,name,desc,p}));
const LINES = [['y','เส้นตัว y','เส้นโค้งจากตัว y ในโลโก้'],['scan','วงสแกน','วงคลื่นตอนตรวจเครื่อง'],['route','เส้นทางถึงบ้าน','เส้นทางรถไปรับเครื่อง'],['wave','คลื่นจากเว็บ','ลายคลื่นเดียวกับเว็บ yellobe.com']];
const SPLASH = [
  ['ตัว y ยักษ์ เหลือง','ตัว y จากโลโก้ล้นขอบจอ','splash-y'],['ตัว y ยักษ์ ครีม','ตัว y จากโลโก้บนพื้นสว่าง','splash-y-cream'],
  ['สายชาร์จตัว y','ของที่ลูกค้าต้องเตรียม ขดเป็นตัว y','splash-cable-y'],['หน้าบ้าน','เล่าบริการรับเครื่องถึงบ้าน','splash-doorstep'],
].map(([name,desc,img]) => ({name,desc,img,mp4:1}))
  .concat(LINES.map(([k,name,desc]) => ({name:name+' ครีม',desc,img:'line-'+k,k})), LINES.map(([k,name,desc]) => ({name:name+' เหลือง',desc,img:'yellow-'+k,k,yel:1})))
  .map((o,i) => ({id:'ABCDEFGHIJKL'[i],...o}));
const CARDS = [['A','ไอคอนใหญ่','ไอคอนสีจางล้นมุมการ์ด'],['B','ไอคอนเล็ก','ไอคอนในช่องสี แบบเดียวกับ demo ตอนนี้'],['C','ภาพประกอบ','ภาพบอกวิธีเตรียมในตัว'],['D','รายการ','แถวเดียวต่อเรื่อง อ่านครบในการ์ดเดียว']].map(([id,name,desc]) => ({id,name,desc}));
const PICS = [['A','อินโฟกราฟิก','ภาพลายเส้นแบบเดียวกับ demo ตอนนี้ ใช้ภาพเดียวกันทุกโทนสี'],['B','ภาพสมจริง','ภาพแบบใหม่ เห็นเครื่องและมือเหมือนใช้งานจริง ภาพหน้าเตรียมเครื่องเปลี่ยนตามโทนสี']].map(([id,name,desc]) => ({id,name,desc}));
const LOGINS = [['A','ตัว y ยักษ์ เหลือง','หัวเหลือง ฟอร์มอยู่บนแผ่นล่าง'],['B','ตัว y ยักษ์ ครีม','ตัว y เต็มจอ ฟอร์มอยู่ในการ์ด'],['C','หน้าบ้าน','ภาพงานจริง รับเครื่องถึงบ้าน'],['D','สายชาร์จตัว y','โลโก้อยู่ในวงสาย ฟอร์มอยู่บนแผ่นล่าง']].map(([id,name,desc]) => ({id,name,desc}));
// หลังบ้าน: ภาพหน้าจอ img/web-<หน้า>-<ตัวเลือก>.webp จาก Figma ค่าสีอยู่ใน figma-styles/web-tones/tones.py  sw = พื้น เมนู ยอดรับซื้อ ปุ่ม ตัวหนังสือ
const WEBS = [
  ['A','โทนเดิม เมนูดำ','เมนูดำ การ์ดขาว เหลืองสดที่เมนูที่เลือกและยอดรับซื้อ','#f7f6f2 #1a1a1a #fad111 #fad111 #1a1a1a'],
  ['B','กระดาษนวล','พื้นอุ่นเหมือนกระดาษ เหลืองนวลที่เมนูและยอดรับซื้อ เข้ากับแอปโทนครีมอ่อน','#efece4 #f6f3ec #f3e6b2 #fad111 #2b2721'],
  ['C','เทาหมอก','พื้นเทาเย็นเกือบไม่มีสี ป้ายสถานะและปุ่มเหลืองเห็นชัดที่สุด','#e8ecee #f1f4f5 #dbe3e7 #fad111 #20292e'],
  ['D','กรมท่า','เมนูสีเข้มแยกจากพื้นที่ทำงาน ใช้สีเสื้อทีมงานที่ลูกค้าเจอหน้าบ้าน','#e9ecf1 #1f2c49 #263656 #fad111 #1c2740'],
  ['E','กราไฟต์','โทนมืด สำหรับห้องแสงน้อยหรือทำงานช่วงเย็น','#1b1c1d #202223 #2f2e24 #fad111 #e6e4de'],
].map(([id, name, desc, sw]) => ({ id, name, desc, sw: sw.split(' ') }));
const GROUPS = { tone:['โทนสีแอป',TONES], web:['โทนสีหลังบ้าน',WEBS], pic:['รูปภาพ',PICS], icon:['ไอคอนแอป',ICONS], splash:['หน้าเปิดแอป',SPLASH], card:['การ์ดเตรียมเครื่อง',CARDS], login:['หน้าเข้าสู่ระบบ',LOGINS] };
// หน้าจอ: ชื่อ และหมวดที่มีผลกับหน้านั้น
const SCREENS = { phone:['หน้าจอโฮม',['icon']], splash:['หน้าเปิดแอป',['splash']], prep:['เตรียมเครื่อง',['tone','pic','card']], auto:['ตรวจอัตโนมัติ',['tone','pic']], nfc:['แตะบัตร NFC',['tone','pic']], login:['เข้าสู่ระบบ',['tone','login']], home:['หน้าแรกพนักงาน',['tone']],
  bohome:['หลังบ้าน หน้าหลัก',['web'],'home'], boprice:['หลังบ้าน ยืนยันราคา',['web'],'price'], botrack:['หลังบ้าน เส้นทางเครื่อง',['web'],'track'] };
const TABLE = ['prep','auto','nfc','login','home'];

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const q = new URLSearchParams(location.search), sel = { tone:'A', web:'A', pic:'B', icon:'C', splash:'A', card:'A', login:'A' };
for (const g in sel) if (GROUPS[g][1].some(o => o.id === q.get(g))) sel[g] = q.get(g);
let screen = Object.hasOwn(SCREENS, q.get('screen')) ? q.get('screen') : 'prep';
const opt = (g, id = sel[g]) => GROUPS[g][1].find(o => o.id === id);
const abs = p => `url("${new URL('img/' + p, document.baseURI)}")`;
const cssUrl = p => abs(p).replace(/"/g, "'");
const vars = (t, pic) => VARS.map((k, i) => `--${k}:${t.v[i]}`).join(';') + `;--accent:#fad111;--logo:${cssUrl(t.id === 'E' ? 'logo-white.svg' : 'logo.svg')};` +
  (pic === 'A' ? ['info-prep', 'info-auto', 'info-nfc'] : [t.hero, 'auto-check', 'auto-nfc']).map((f, i) => `--pic-${['prep', 'auto', 'nfc'][i]}:${cssUrl(f + '.webp')}`).join(';');

const I = {
  back:'M15 18l-6-6 6-6', next:'M9 18l6-6-6-6', check:'M5 12.5l4.5 4.5L19 7.5', battery:'M3 7.5h15v9H3zM21 10.5v3M6 10.5v3M9 10.5v3',
  wifi:'M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a5 5 0 0 1 6.4 0M12 19.5h.01', speaker:'M4 9h4l5-4v14l-5-4H4zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11',
  phone:'M7 2.5h10a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 20V4A1.5 1.5 0 0 1 7 2.5zM10.5 18.5h3', home:'M3 11l9-7 9 7M5 10v10h14V10',
  list:'M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01', box:'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9', bell:'M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20a2 2 0 0 0 4 0',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0', scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 12h8',
};
const ico = (n, s = 24, x = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" ${x}><path d="${I[n]}"/></svg>`;
const at = (x, y, w, h) => `left:${x}px;top:${y}px;` + (w ? `width:${w}px;` : '') + (h ? `height:${h}px;` : '');
const bg = p => `background-image:${cssUrl(p)}`;
const status = (c = '') => `<div class="st" style="${c}"><b>9:41</b><svg width="68" height="12" viewBox="0 0 68 12"><path d="M0 8h3v4H0zM5 6h3v6H5zM10 3h3v9h-3zM15 0h3v12h-3zM36 11.6l2.1-2.6a3.3 3.3 0 0 0-4.2 0zM32 6.6l1.3 1.6a4.3 4.3 0 0 1 5.4 0L40 6.6a6.4 6.4 0 0 0-8 0zM30 4l1.2 1.5a7.8 7.8 0 0 1 9.6 0L42 4a9.7 9.7 0 0 0-12 0zM45 2.5h18v7H45zM66 4h1.5v4H66z"/><rect x="43.5" y="1" width="21" height="10" rx="3" fill="none" stroke="currentColor" opacity=".45"/></svg></div>`;
const foot = '<div class="hi"></div>';
// ตัว y จาก assets/logo.svg ไม่ได้วาดใหม่
const Y = 'M167.529,74.788l.029-18.214c-1.392-.668-3.8-1.629-3.8-1.629v2.608c0,5.8.009,11.6-.022,17.4a17.264,17.264,0,0,1-.308,3.165,3.844,3.844,0,0,1-3.318,3.288,13.367,13.367,0,0,1-3.223.17,4.394,4.394,0,0,1-3.267-2.139,1.881,1.881,0,0,0-3.355.261,1.811,1.811,0,0,0,.2,1.863,8.606,8.606,0,0,0,8.118,3.889,11.142,11.142,0,0,0,4.024-.882,7.77,7.77,0,0,0,4.468-5.788,19.437,19.437,0,0,0,.461-4.1M148.469,56.706c0,.4,0,.773,0,1.144.015,2.269-.034,4.541.058,6.809a10.363,10.363,0,0,0,3.829,8.036,7.8,7.8,0,0,0,5.39,1.744,1.889,1.889,0,1,0,.031-3.777,9.079,9.079,0,0,1-1.685-.1,4.2,4.2,0,0,1-2.507-1.936,7.515,7.515,0,0,1-1.2-4.072c-.012-1.4,0-2.8-.007-4.2v-5.31S149.779,56.057,148.469,56.706Zm13.773,1.09a1.935,1.935,0,0,0-1.917-1.929,1.945,1.945,0,0,0-.012,3.891A1.913,1.913,0,0,0,162.242,57.8Z';
const bigY = (x, y, w, c) => `<svg style="${at(x, y)}stroke:none;fill:${c}" width="${w}" height="${w * 1.6}" viewBox="148.469 54.945 19.09 30.55"><path d="${Y}"/></svg>`;
const icon = (o, s, r) => `<span class="ic${r ? ' r' : ''}" style="--s:${s}px;--p:${o.p}%"><img src="img/logo-mark.svg" alt=""></span>`;

const PREP = [['battery','แบตเตอรี่มากกว่า 20% และมีสายชาร์จ'],['wifi','เชื่อมต่อ Wi-Fi'],['speaker','อยู่ในที่เงียบ มีโต๊ะวางเครื่อง'],['phone','ถอดเคสและฟิล์มกันมอง']];
const PIC = ['card-battery','card-wifi','card-quiet','card-case'];
const cards = id => id === 'D'
  ? `<div class="cd f" style="position:absolute;${at(24, 439, 342)}overflow:hidden">${PREP.map(([k, t], i) => `<div style="display:flex;align-items:center;gap:12px;height:52px;padding:0 16px;${i ? 'border-top:1px solid var(--border)' : ''}">${ico(k, 20)}<span>${t}</span></div>`).join('')}</div>`
  : PREP.map(([k, t]) => [k, t.replace(' มีโต๊ะ', '<br>มีโต๊ะ')]).map(([k, t], i) => `<div class="cd pc" style="${at(24 + i % 2 * 177, 439 + (i > 1) * 136)}">` + ({
      A: `<p style="top:14px">${t}</p>` + ico(k, 116, `style="right:-16px;bottom:-24px;color:var(--wash);stroke-width:2"`),
      B: `<span style="${at(14, 14, 40, 40)}border-radius:12px;display:grid;place-items:center;background:var(--tile);color:var(--tile-ink)">${ico(k, 20, 'style="position:static"')}</span><p style="top:66px">${t}</p>`,
      C: `<span style="${at(7, 7, 149, 60)}border-radius:10px;background:center/cover no-repeat;${bg(PIC[i] + '.webp')}"></span><p style="top:74px">${t}</p>`,
    })[id] + '</div>').join('');
const checkTop = (title, skip, part, label) => `${status()}<span style="${at(24, 63)}">${ico('back')}</span><b style="${at(0, 62, 390)}text-align:center;font-size:17px;font-weight:600">${title}</b><span class="un" style="right:24px;top:63px;font-size:15px">${skip}</span>
  ${[[24,76],[104,48],[156,40],[200,30],[234,34]].map(([x, w], i) => `<i style="${at(x, 108, w, 6)}border-radius:3px;overflow:hidden;background:var(--track)"><i style="left:0;top:0;height:6px;width:${part[i] || 0}%;background:var(--accent)"></i></i>`).join('')}<span class="s2" style="right:24px;top:100px;font-size:14px">${label}</span>`;
const LOGIN = { A:[288,24,204,150,16,314], B:[196,110,122,170,16,214], C:[324,24,106,150,16,350], D:[312,110,140,170,52,338] };

const DRAW = {
  phone: o => `<div class="sc" style="background:#D9DDE0;color:#1A1A1A">${status()}${Array.from({ length: 24 }, (_, i) => i === 5 ? '' : `<i style="${at(28 + i % 4 * 91, 78 + (i >> 2) * 98, 60, 60)}border-radius:14px;background:#ffffff8c"></i>`).join('')}
    <span style="${at(119, 176)}">${icon(opt('icon', o.icon), 60).replace('class="ic"', 'class="ic f"')}</span><span style="${at(104, 239, 90)}text-align:center;font-size:13px">YelloBe</span>
    <div style="${at(14, 726, 362, 92)}border-radius:30px;background:#ffffff73"></div>${[0, 1, 2, 3].map(i => `<i style="${at(28 + i * 91, 742, 60, 60)}border-radius:14px;background:#ffffffb0"></i>`).join('')}${foot}</div>`,
  splash: o => { const s = opt('splash', o.splash);
    if (s.mp4) return o.play ? `<video src="img/${s.img}.mp4" poster="img/${s.img}.webp" muted playsinline></video>` : `<img src="img/${s.img}.webp" alt="" loading="lazy">`;
    const c = s.yel ? '#1A1A1A' : '#5C5A55';
    return `<div class="sc" style="background:${s.yel ? '#FAD111' : '#F7F6F2'};color:#1A1A1A"><img src="img/${s.img}.webp" alt="" loading="lazy" style="left:0;top:${{ y:-33, wave:-33, scan:-15, route: s.yel ? -33 : -66 }[s.k]}px;width:390px;height:910px">${status()}
      <div class="lg k" style="${at(94, 370, 202)}"></div><span style="${at(0, 441, 390)}text-align:center;color:${c}">เช็กเครื่อง รับซื้อถึงบ้าน</span>
      <i style="${at(135, 504, 120, 4)}border-radius:2px;background:#1a1a1a2e"></i><i style="${at(135, 504, 40, 4)}border-radius:2px;background:${s.yel ? '#1A1A1A' : '#FAD111'}"></i>${foot}</div>`; },
  prep: o => `<div class="sc">${status()}<div class="lg" style="${at(24, 62, 97)}"></div><span class="un" style="right:24px;top:64px;font-size:15px">สำหรับพนักงาน</span>
    <b class="ti" style="${at(24, 107)}">ตรวจเครื่องก่อนขาย</b><span class="s2" style="${at(24, 144)}white-space:nowrap">ไม่ต้องสมัครสมาชิก พนักงานไปรับเครื่องถึงบ้าน</span>
    <div class="im" style="top:185px;height:200px;background-image:var(--pic-prep)"></div><b class="h2" style="${at(24, 404)}">เตรียมก่อนเริ่ม</b>${cards(o.card)}<div class="bt">เริ่มตรวจเครื่อง</div>${foot}</div>`,
  auto: () => `<div class="sc">${checkTop('ตรวจอัตโนมัติ', 'ข้าม', [38], 'ข้อ 4 จาก 24')}<div class="im" style="top:138px;height:140px;background-image:var(--pic-auto)"></div>
    <b class="ti" style="${at(24, 291)}font-size:24px">วางเครื่องหงายจอไว้บนโต๊ะ</b><span class="s2" style="${at(24, 324)}">ไม่ต้องจับเครื่องระหว่างตรวจ</span>
    <div class="cd f" style="position:absolute;${at(24, 365, 342)}overflow:hidden">${[['รุ่นเครื่อง','iPhone 13 128GB RAM 4GB'],['กล้องทุกเลนส์','เปิดได้ทั้ง 3 เลนส์'],['ไมโครโฟน','ได้ยินเสียงทั้ง 3 ไมค์'],['ลำโพงและลำโพงสนทนา','กำลังตรวจ'],['ระบบสั่น'],['ไฟฉาย'],['เซ็นเซอร์การเคลื่อนไหว'],['การดัดแปลงระบบ']].map(([a, b], i) =>
      `<div style="display:flex;align-items:center;gap:12px;height:45px;padding:0 16px;${i ? 'border-top:1px solid var(--border)' : ''}">${i < 3 ? `<span class="nb ok">${ico('check', 16)}</span>` : i === 3 ? '<span class="nb sp"></span>' : `<span class="nb">${i + 1}</span>`}<span class="${i > 3 ? 's2' : ''}">${a}</span><span class="s2" style="margin-left:auto;font-size:14px">${b || ''}</span></div>`).join('')}</div>
    <div class="bt x">กำลังตรวจ กรุณาวางเครื่องไว้</div>${foot}</div>`,
  nfc: () => `<div class="sc">${checkTop('การเชื่อมต่อ', 'ข้าม', [100, 78], 'ข้อ 13 จาก 24')}<div class="im" style="top:138px;height:210px;background-image:var(--pic-nfc)"></div>
    <b class="ti" style="${at(24, 366)}">แตะบัตรที่ด้านหลังเครื่อง</b><p class="s2" style="${at(24, 404, 342)}line-height:24px">ใช้บัตร BTS, MRT หรือคีย์การ์ด แอปไม่อ่านข้อมูลในบัตร ถ้าไม่มีบัตร พนักงานจะตรวจให้ตอนรับเครื่อง</p>
    <div class="cd f" style="position:absolute;${at(24, 492, 342, 66)}display:flex;align-items:center;gap:12px;padding:0 16px"><span class="nb sp"></span>รอแตะบัตร</div><div class="bt o">ไม่มีบัตร ข้ามข้อนี้</div>${foot}</div>`,
  login: o => { const [sy, lx, ly, lw, bx, ty] = LOGIN[o.login], b = o.login === 'B', x = b ? 36 : 24, w = b ? 318 : 342, dark = b ? '' : 'color:#1A1A1A;';
    return `<div class="sc">${{ A:`<div style="${at(0, 0, 390, 350)}background:#FAD111;overflow:hidden">${bigY(178, -24, 187.4, '#FFDF4A')}</div>`, B: bigY(-24, -48, 437.4, 'var(--wash)'),
        C:`<div style="${at(0, 0, 390, 350)}overflow:hidden"><img src="img/doorstep.webp" alt="" style="${at(0, -478, 390, 910)}"></div>`, D:`<div style="${at(0, 0, 390, 350)}overflow:hidden"><img src="img/cable.webp" alt="" style="${at(-23.5, -20, 437, 1020)}"></div>` }[o.login]}
      <div style="${b ? at(16, sy, 358, 360) + 'border-radius:24px' : at(0, sy, 390, 844 - sy) + 'border-radius:24px 24px 0 0'};background:var(--card)"></div>${status(dark)}
      <span class="f" style="position:absolute;${at(bx, 62)}${dark}display:flex;align-items:center;gap:4px;font-size:15px">${ico('back', 22)}สำหรับลูกค้า</span><div class="lg${b ? '' : ' k'}" style="${at(lx, ly, lw)}"></div>
      <b class="ti" style="${at(x, ty)}">เข้าสู่ระบบพนักงาน</b>${[['รหัสพนักงาน','LP-0142'],['รหัสผ่าน','•••••••••']].map(([l, v], i) => `<span class="s2" style="${at(x, ty + 50 + i * 92)}font-size:15px">${l}</span><div class="fd" style="${at(x, ty + 76 + i * 92, w)}">${v}</div>`).join('')}
      <span class="f" style="position:absolute;${at(x, ty + 242)}display:flex;align-items:center;gap:10px"><span class="yl" style="width:22px;height:22px;border-radius:6px;display:grid;place-items:center">${ico('check', 16, 'style="stroke-width:2.4"')}</span>จดจำการเข้าสู่ระบบ</span>
      <span class="s2" style="${at(x, ty + 282)}font-size:15px">ลืมรหัสผ่าน ติดต่อหัวหน้าทีม</span><div class="bt">เข้าสู่ระบบ</div>${foot}</div>`; },
  home: () => `<div class="sc">${status()}<span style="${at(20, 57, 40, 40)}border-radius:50%;display:grid;place-items:center;background:var(--ink);color:var(--bg);font-size:15px">สช</span><b style="${at(72, 53)}font-weight:500">คุณสมชาย</b><span class="s2" style="${at(72, 76)}font-size:14px">ทีมลาดพร้าว</span><span style="${at(344, 66)}">${ico('bell')}</span>
    <div class="yl" style="${at(20, 111, 350, 180)}border-radius:20px"><span style="${at(20, 16)}font-size:15px">ยอดรับซื้อวันนี้</span><span style="${at(20, 34)}font-size:34px;font-weight:600;white-space:nowrap">42,700 <small style="position:static;font-size:16px;font-weight:400">บาท</small></span><i style="${at(20, 96, 310, 1)}background:currentColor;opacity:.15"></i><i style="${at(175, 109, 1, 54)}background:currentColor;opacity:.15"></i>
      <span style="${at(20, 108)}font-size:15px">รับซื้อแล้ว</span><b style="${at(20, 132)}font-size:18px;font-weight:600">4 เครื่อง</b><span style="${at(192, 108)}font-size:15px">รอส่งคลัง</span><b style="${at(192, 132)}font-size:18px;font-weight:600">7 เครื่อง</b></div>
    <b class="h2" style="${at(20, 309)}">งานที่ต้องทำ</b><div class="cd" style="${at(20, 342, 350, 72)}border:1.5px solid var(--ink)"><b style="${at(16, 11)}font-weight:500">รับซื้อ 3 เครื่อง</b><span class="s2" style="${at(16, 35)}font-size:14px">ยืนยันราคาแล้ว 1 จาก 3 เครื่อง</span><span style="right:16px;top:22px;height:24px;width:24px">${ico('next')}</span></div>
    ${[['list','รับซื้อหลายเครื่อง','ค้างอยู่ 3 เครื่อง'],['box','รับเข้าคลัง','สแกน QR บนเครื่อง']].map(([k, a, b], i) => `<div class="cd" style="${at(20 + i * 179, 434, 171, 100)}"><span class="s2" style="${at(16, 12)}">${ico(k, 22)}</span><b style="${at(16, 42)}font-weight:500;white-space:nowrap">${a}</b><span class="s2" style="${at(16, 66)}font-size:14px">${b}</span></div>`).join('')}
    <b class="h2" style="${at(20, 562)}">รายการวันนี้</b><span class="un" style="right:24px;top:564px;font-size:15px">ดูทั้งหมด</span>
    <div class="cd" style="${at(20, 598, 350, 260)}">${[['iPhone 14 Pro 256GB','22,600 บาท','BUY-2610-6012','IMEI 356623116620589','13:05 น.'],['รับซื้อ 2 เครื่อง','13,300 บาท','BUY-2610-6011','IMEI ลงท้าย 7412, 8846','12:40 น.']].map(([a, p, c, d, t], i) => { const y = 10 + i * 91;
      return `<b style="${at(16, y)}font-weight:500">${a}</b><b style="right:16px;top:${y}px;font-weight:500">${p}</b><span class="s2" style="${at(16, y + 25)}font-size:14px">${c}</span><span class="paid" style="right:16px;top:${y + 25}px;font-size:14px">รับซื้อสำเร็จ</span><span class="s2" style="${at(16, y + 46)}font-size:14px">${d}</span><span class="s2" style="right:16px;top:${y + 46}px;font-size:14px">${t}</span>` + (i ? '' : `<i style="${at(0, 91, 350, 1)}background:var(--border)"></i>`); }).join('')}</div>
    <div style="${at(0, 760, 390, 84)}background:var(--card);border-top:1px solid var(--border)">${[['home','หน้าแรก'],['list','รายการ'],0,['box','รอส่งคลัง'],['user','บัญชี']].map((n, i) => n ? `<span class="${i ? 's2' : ''}" style="${at(i * 78, 12, 78)}text-align:center;font-size:12px"><span class="f" style="position:static;display:grid;place-items:center">${ico(n[0], 22)}</span><span style="position:static">${n[1]}</span></span>` : '').join('')}</div>
    <span class="yl" style="${at(165, 752, 60, 60)}border-radius:50%;display:grid;place-items:center">${ico('scan', 26, 'style="position:static"')}</span>${foot}</div>`,
};
const ph = (html, w, label) => `<div class="ph" role="img" aria-label="${label}" style="--w:${w}">${html}</div>`;
const draw = (s, o, w, label = SCREENS[s][0]) => ph(DRAW[s]({ ...sel, ...o }), w, label);
const old = (s, w) => ph(`<img src="before/${s}.webp" alt="" loading="lazy">`, w, SCREENS[s][0] + ' ใน demo ล่าสุด');
const shot = (s, id) => `<img src="img/web-${SCREENS[s][2]}-${id.toLowerCase()}.webp" width="1440" height="900" loading="lazy" alt="${SCREENS[s][0]} โทน${opt('web', id).name}">`;
const pick = (g, o) => `<button class="pick" data-g="${g}" data-id="${o.id}" aria-label="เลือก${GROUPS[g][0]} ${o.id} ${o.name}"></button>`;
const swatch = t => `<span class="sw">${(t.sw || [t.v[0], t.v[1], t.v[5], '#fad111', t.v[3]]).map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
const W = innerWidth <= 900 ? 150 : Math.max(200, Math.min(240, Math.floor((Math.min(innerWidth, 1560) - 242) / 5))), T = innerWidth <= 1100 ? Math.min(W, 200) : Math.max(160, Math.min(200, Math.floor((innerWidth - 476) / 5)));
const card = (g, o, s, extra = '') => `<div class="opt" data-o="${g}${o.id}"><div class="nm"><span class="lt">${o.id}</span>${o.name}</div><p class="ds">${o.desc}</p>${draw(s, { [g]: o.id }, W, o.name)}<div class="act">${pick(g, o)}${extra}</div></div>`;
const before = s => `<div class="opt"><div class="nm was">ก่อน</div><p class="ds">demo ล่าสุด</p>${old(s, W)}</div>`;
const sec = (n, title, text, body) => `<section class="sec" id="sec-${n}"><h2>${title}</h2><p>${text}</p>${body}</section>`;
const five = (f, list = TABLE) => `<div class="five" tabindex="0" role="group" aria-label="หน้าตัวอย่าง">${list.map(s => `<figure><figcaption>${SCREENS[s][0]}</figcaption>${f(s)}</figure>`).join('')}</div>`;

$('#sections').style.setProperty('--ow', W);
$('#sections').innerHTML =
  sec('tone', 'โทนสีแอป', 'แอปลูกค้าและแอปพนักงาน ทุกโทนใช้ข้อความและตำแหน่งปุ่มเดียวกัน ต่างกันที่สีพื้นและสีปุ่ม แสดงด้วยรูปภาพที่เลือกไว้',
    `<div class="row"><div><div class="nm was">ก่อน</div><p class="ds">demo ล่าสุด 22 ธ.ค. 2569 ใช้ภาพลายเส้น</p></div>${five(s => old(s, T))}</div>` +
    TONES.map(t => `<div class="row" data-o="tone${t.id}"><div><div class="nm"><span class="lt">${t.id}</span>${t.name}</div><p class="ds">${t.desc}</p>${swatch(t)}${pick('tone', t)}</div><div data-v data-tone="${t.id}">${five(s => draw(s, { card: 'A', login: 'B' }, T))}</div></div>`).join('')) +
  sec('web', 'โทนสีหลังบ้าน', 'หน้าเว็บที่ทีมงานเปิดทำงานทั้งวัน แบบ B ถึง E ลดพื้นขาวและเหลืองก้อนใหญ่เพื่อให้สบายตาขึ้น การจัดวางและข้อความเหมือนกันทุกแบบ กดที่ภาพเพื่อดูขนาดเต็ม',
    WEBS.map(o => `<div class="row" data-o="web${o.id}"><div><div class="nm"><span class="lt">${o.id}</span>${o.name}</div><p class="ds">${o.desc}</p>${swatch(o)}${pick('web', o)}</div><div class="three">${['bohome', 'boprice', 'botrack'].map(s =>
      `<figure><figcaption>${SCREENS[s][0].replace('หลังบ้าน ', '')}</figcaption><a class="web" href="img/web-${SCREENS[s][2]}-${o.id.toLowerCase()}.webp" target="_blank">${shot(s, o.id)}</a></figure>`).join('')}</div></div>`).join('')) +
  sec('pic', 'รูปภาพ', 'ภาพประกอบในหน้าที่ลูกค้าใช้ เลือกได้ว่าจะใช้ภาพลายเส้นแบบเดิมหรือภาพแบบใหม่ แสดงในโทนสีที่เลือกไว้',
    PICS.map(o => `<div class="row" data-o="pic${o.id}"><div><div class="nm"><span class="lt">${o.id}</span>${o.name}</div><p class="ds">${o.desc}</p>${pick('pic', o)}</div><div data-v data-pic="${o.id}">${five(s => draw(s, { card: 'A' }, T), ['prep', 'auto', 'nfc'])}</div></div>`).join('')) +
  sec('icon', 'ไอคอนแอป', 'พื้นเหลือง โลโก้จริง ต่างกันที่ขนาดโลโก้ ตัวเล็กคือขนาดในหน้าตั้งค่าและการแจ้งเตือน demo ตอนนี้ยังไม่มีไอคอนแอป',
    `<div class="icons">${ICONS.map(o => `<div data-o="icon${o.id}"><div class="icrow">${icon(o, 104)}${icon(o, 72, 1)}${icon(o, 40)}${icon(o, 24)}</div><div class="nm" style="margin-top:16px"><span class="lt">${o.id}</span>${o.name}</div><p class="ds">${o.desc}</p>${pick('icon', o)}</div>`).join('')}</div>`) +
  sec('splash', 'หน้าเปิดแอป', 'จอแรกที่เห็นตอนเปิดแอป ราว 3 วินาที แบบ A ถึง D มีภาพเคลื่อนไหวให้ดูแล้ว แบบ E ถึง L ยังเป็นภาพนิ่ง',
    `<h3 style="margin-top:0">สื่อถึง YelloBe</h3><div class="opts">${before('splash')}${SPLASH.slice(0, 4).map(o => card('splash', o, 'splash', `<button class="txt" data-play="${o.id}">เล่น</button>`)).join('')}</div>
     <h3>ลายเส้น พื้นครีม</h3><div class="opts">${SPLASH.slice(4, 8).map(o => card('splash', o, 'splash')).join('')}</div><h3>ลายเส้น พื้นเหลือง</h3><div class="opts">${SPLASH.slice(8).map(o => card('splash', o, 'splash')).join('')}</div>`) +
  sec('card', 'การ์ดเตรียมเครื่อง', 'หน้าแรกที่ลูกค้าเห็น บอกของที่ต้องเตรียม 4 อย่างก่อนตรวจ แสดงในโทนสีที่เลือกไว้', `<div class="opts">${before('prep')}${CARDS.map(o => card('card', o, 'prep')).join('')}</div>`) +
  sec('login', 'หน้าเข้าสู่ระบบ', 'หน้าแรกของพนักงาน ช่องกรอกและปุ่มเหมือนกันทุกแบบ แสดงในโทนสีที่เลือกไว้', `<div class="opts">${before('login')}${LOGINS.map(o => card('login', o, 'login')).join('')}</div>`);

const li = (g, o, x = '') => `<button class="li" data-g="${g}" data-id="${o.id}"><span class="lt">${o.id}</span>${o.name}${x}</button>`;
$('#panel').innerHTML = Object.entries(GROUPS).map(([g, [title, list]]) => `<div class="grp" role="group" aria-label="${title}"><h2>${title}</h2>` + (g === 'splash'
  ? `<div class="th">${list.map(o => `<button data-g="splash" data-id="${o.id}" aria-label="${o.id} ${o.name}" title="${o.name}"><img src="img/${o.img}.webp" alt=""><span class="lt">${o.id}</span></button>`).join('')}</div>`
  : `<div class="list">${list.map(o => li(g, o, g === 'tone' || g === 'web' ? swatch(o) : g === 'icon' ? icon(o, 32) : '')).join('')}</div>`) + '</div>').join('') + '<div class="res"><button class="go" id="copy">คัดลอกผลที่เลือก</button></div>';
$('#tabs').innerHTML = Object.entries(SCREENS).map(([k, [n]]) => (k === 'bohome' ? '<i></i>' : '') + `<button data-s="${k}">${n}</button>`).join('');

const words = () => Object.entries(GROUPS).map(([g, [t]]) => [t, sel[g], opt(g).name]);
const play = v => { if (v && !matchMedia('(prefers-reduced-motion: reduce)').matches) { v.currentTime = 0; v.play().catch(() => {}); } };
function size() {
  const st = $('.stage'), cs = getComputedStyle(st), small = innerWidth <= 900;
  const room = (st.clientWidth - parseFloat(cs.paddingLeft) * 2 - (small ? 12 : 72)) / 2;
  const w = Math.floor(small ? Math.min(room, innerHeight * .2) : Math.max(200, Math.min(390, room, (innerHeight - 64 - $('#tabs').offsetHeight - 16 - 40 - 40 - 52) / 2.1641)));
  $$('.pair .slot>:first-child').forEach(e => e.style.setProperty('--w', w));
}
function paint() {
  const on = location.hash === '#preview';
  $('#vboard').hidden = on; $('#vpreview').hidden = !on; $('#bar').hidden = on;
  $$('[data-view]').forEach(b => b.closest('nav') && b.setAttribute('aria-pressed', (b.dataset.view === 'preview') === on));
  $$('[data-g]').forEach(b => { const y = sel[b.dataset.g] === b.dataset.id; b.setAttribute('aria-pressed', y); if (b.classList.contains('pick')) b.textContent = y ? 'เลือกแล้ว' : 'เลือกแบบนี้'; });
  $$('[data-o]').forEach(e => e.classList.toggle('on', Object.keys(sel).some(g => e.dataset.o === g + sel[g])));
  $$('#sec-card .opts,#sec-login .opts,#new .slot,[data-v]').forEach(e => e.style.cssText = vars(opt('tone', e.dataset.tone), e.dataset.pic || sel.pic));
  $('#sum').innerHTML = words().map(([t, id]) => `<span>${t} <b>${id}</b></span>`).join('');
  $$('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === screen));
  if (on) {
    $('#uses').textContent = SCREENS[screen][1].map(g => GROUPS[g][0] + ' ' + sel[g]).join('  ');
    const web = SCREENS[screen][2];
    $('#pair').classList.toggle('w', !!web); $('#old').hidden = !!web && sel.web === 'A';
    $('#old b').textContent = web ? 'เทียบกับ' : 'ก่อน'; $('#was').textContent = web ? 'A โทนเดิม เมนูดำ' : 'demo ล่าสุด 22 ธ.ค. 2569';
    const tab = $(`[data-s="${screen}"]`), tabs = $('#tabs'); if (tab.offsetLeft < tabs.scrollLeft || tab.offsetLeft + tab.offsetWidth > tabs.scrollLeft + tabs.clientWidth) tabs.scrollLeft = tab.offsetLeft - 16;
    if (web) for (const [k, id] of [['#old', 'A'], ['#new', sel.web]]) $(k + ' .slot').innerHTML = `<div class="web">${shot(screen, id)}</div>`;
    else {
    $('#old .slot').innerHTML = screen === 'phone' ? '<div class="none">demo ตอนนี้ยังไม่มีไอคอนแอป</div>' : old(screen, 300);
    $('#new .slot').innerHTML = draw(screen, { play: 1 }, 300) + (screen === 'splash' ? opt('splash').mp4 ? '<button class="txt" id="again">เล่นอีกครั้ง</button>' : '<p class="ds">แบบนี้ยังเป็นภาพนิ่ง</p>' : '');
    }
    size(); play($('#new video'));
  }
  const u = new URL(location.href); for (const g in sel) u.searchParams.set(g, sel[g]); u.searchParams.set('screen', screen);
  history.replaceState(null, '', u);
}
const SHOW = { icon:'phone', splash:'splash', card:'prep', login:'login' };
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset;
  if (d.view) { history.pushState(null, '', d.view === 'preview' ? '#preview' : '#board'); paint(); scrollTo(0, 0); }
  else if (d.g) { sel[d.g] = d.id; screen = SHOW[d.g] || (SCREENS[screen][1].includes(d.g) ? screen : d.g === 'web' ? 'bohome' : 'prep'); paint(); $('#live').textContent = `เลือก${GROUPS[d.g][0]} ${d.id} แล้ว`; }
  else if (d.s) { screen = d.s; paint(); }
  else if (d.play) { const box = b.closest('.opt').querySelector('.ph'); box.innerHTML = DRAW.splash({ splash: d.play, play: 1 }); play(box.firstChild); }
  else if (b.id === 'again') play($('#new video'));
  else if (b.id === 'copy') {
    const t = 'ธีม YelloBe ที่เลือก\n' + words().map(([t, id, n]) => `${t}: ${id} ${n}`).join('\n') + '\n' + location.href;
    try { await navigator.clipboard.writeText(t); b.textContent = 'คัดลอกแล้ว'; setTimeout(() => b.textContent = 'คัดลอกผลที่เลือก', 2000); } catch { prompt('คัดลอกข้อความนี้', t); }
  }
});
addEventListener('popstate', paint); addEventListener('resize', size);
paint();
