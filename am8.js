(function(root){
'use strict';

/* جدول المقاسات — بدّله بجدول المحل من هنا */
const SIZE_TABLE = {
  order: ['S','M','L','XL','2XL','3XL'],
  byWeight: [[45,62,'S'],[63,72,'M'],[73,82,'L'],[83,92,'XL'],[93,105,'2XL'],[106,120,'3XL']],
  tallFrom: 185, maxBump: 1
};
/* ============ data ============ */
const PRODUCTS = [{"name": "جاكت جلد", "price": 1500, "slug": "Jacket", "img": "assets/products/p15-new.webp", "cat": "JACKET", "w": 720, "h": 864, "catname": "جواكت", "i": 0, "cut": false, "sizes": null, "gallery": ["assets/products/p15-new.webp", "assets/gallery/p00-2.webp", "assets/gallery/p00-detail.webp"]}, {"name": "جاكت جينز فرو", "price": 1500, "slug": "JACKET", "img": "assets/products/p17-new.webp", "cat": "JACKET", "w": 720, "h": 864, "catname": "جواكت", "i": 1, "cut": false, "sizes": null, "gallery": ["assets/products/p17-new.webp", "assets/gallery/p01-2.webp", "assets/gallery/p01-detail.webp"]}, {"name": "جاكت جينز", "price": 1200, "slug": "JACKETT", "img": "assets/products/p18-new.webp", "cat": "JACKET", "w": 720, "h": 864, "catname": "جواكت", "i": 2, "cut": false, "sizes": null, "gallery": ["assets/products/p18-new.webp", "assets/gallery/p02-2.webp", "assets/gallery/p02-detail.webp"]}, {"name": "جاكت بافر - بامب - منفوخ", "price": 1150, "slug": "JACKETTT", "img": "assets/products/p21-new.webp", "cat": "JACKET", "w": 720, "h": 864, "catname": "جواكت", "i": 3, "cut": true, "sizes": null, "gallery": ["assets/products/p21-new.webp", "assets/gallery/p03-2.webp", "assets/gallery/p03-detail.webp"]}, {"name": "جاكت جلد مستورد", "price": 2400, "slug": "JACKETTTTT", "img": "assets/products/p22-new.webp", "cat": "JACKET", "w": 720, "h": 864, "catname": "جواكت", "i": 4, "cut": true, "sizes": null, "gallery": ["assets/products/p22-new.webp", "assets/gallery/p04-2.webp", "assets/gallery/p04-4.webp", "assets/gallery/p04-detail.webp"]}, {"name": "جاكت جبردين سوفت", "price": 1500, "slug": "JAKETTTT", "img": "assets/products/p24-new.webp", "cat": "JACKET", "w": 720, "h": 864, "catname": "جواكت", "i": 5, "cut": true, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/p24-new.webp", "assets/gallery/p05-2.webp", "assets/gallery/p05-detail.webp"]}, {"name": "شروال رقم 3", "price": 720, "slug": "333", "img": "assets/products/p00-new.webp", "cat": "SWEATPANTS", "w": 720, "h": 864, "catname": "شروالات", "i": 9, "cut": true, "sizes": null, "gallery": ["assets/products/p00-new.webp", "assets/gallery/p09-2.webp", "assets/gallery/p09-detail.webp"]}, {"name": "شروال لاين ريفلكت", "price": 720, "slug": "REF", "img": "assets/products/p02-new.webp", "cat": "SWEATPANTS", "w": 720, "h": 864, "catname": "شروالات", "i": 10, "cut": true, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/p02-new.webp", "assets/gallery/p10-2.webp", "assets/gallery/p10-detail.webp"]}, {"name": "شروال STWD", "price": 720, "slug": "STWD", "img": "assets/products/p03-new.webp", "cat": "SWEATPANTS", "w": 720, "h": 864, "catname": "شروالات", "i": 11, "cut": true, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/p03-new.webp", "assets/gallery/p11-2.webp", "assets/gallery/p11-detail.webp"]}, {"name": "SWEAT PANTS Wide-Leg Cotton — رمادي", "price": 720, "slug": "Sweat-pants", "img": "assets/products/p07-new.webp", "cat": "SWEATPANTS", "w": 720, "h": 864, "catname": "شروالات", "i": 12, "cut": true, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/p07-new.webp", "assets/gallery/p12-2.webp", "assets/gallery/p12-detail.webp"]}, {"name": "بنطلون جبردين جينز", "price": 950, "slug": "p", "img": "assets/products/p04-new.webp", "cat": "PANTS", "w": 720, "h": 864, "catname": "بناطيل", "i": 14, "cut": true, "sizes": ["30", "32", "34", "36", "38", "40"], "gallery": ["assets/products/p04-new.webp", "assets/gallery/p14-2.webp", "assets/gallery/p14-detail.webp"]}, {"name": "OLD MONEY PANTS", "price": 940, "slug": "old-money-pants", "img": "assets/products/p06-new.webp", "cat": "PANTS", "w": 720, "h": 864, "catname": "بناطيل", "i": 15, "cut": false, "sizes": null, "gallery": ["assets/products/p06-new.webp", "assets/gallery/p15-2.webp", "assets/gallery/p15-detail.webp"]}, {"name": "بنطلون جينز وايد ليج شبابي", "price": 940, "slug": "WIDELEG", "img": "assets/products/p08-new.webp", "cat": "PANTS", "w": 720, "h": 864, "catname": "بناطيل", "i": 16, "cut": true, "sizes": null, "gallery": ["assets/products/p08-new.webp", "assets/gallery/p16-2.webp", "assets/gallery/p16-detail.webp"]}, {"name": "WIDE LEG FIT OLD MONEY", "price": 720, "slug": "WID--LEG-FIT-OLD-MONEY", "img": "assets/products/p09-new.webp", "cat": "PANTS", "w": 720, "h": 864, "catname": "بناطيل", "i": 17, "cut": false, "sizes": ["M", "L", "XL", "2XL", "3XL"], "gallery": ["assets/products/p09-new.webp", "assets/gallery/p17-2.webp", "assets/gallery/p17-detail.webp"]}, {"name": "قميص جبردين", "price": 720, "slug": "shirt", "img": "assets/products/p05-new.webp", "cat": "Shirts", "w": 720, "h": 864, "catname": "قمصان", "i": 18, "cut": true, "sizes": ["M", "L", "XL", "2XL", "3XL"], "gallery": ["assets/products/p05-new.webp", "assets/gallery/p18-2.webp", "assets/gallery/p18-detail.webp"]}, {"name": "قميص قطيفه مضلع", "price": 720, "slug": "SHIIRT", "img": "assets/products/p19-new.webp", "cat": "Shirts", "w": 720, "h": 864, "catname": "قمصان", "i": 19, "cut": true, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/p19-new.webp", "assets/gallery/p19-2.webp", "assets/gallery/p19-detail.webp"]}, {"name": "سوت قطيفه جينز", "price": 2250, "slug": "suit-jeans", "img": "assets/products/p16-new.webp", "cat": "SUIT", "w": 720, "h": 864, "catname": "سوت وترنجات", "i": 20, "cut": false, "sizes": null, "gallery": ["assets/products/p16-new.webp", "assets/gallery/p20-2.webp", "assets/gallery/p20-detail.webp"]}, {"name": "سوت قطن", "price": 1500, "slug": "SUIT", "img": "assets/products/p25-new.webp", "cat": "SUIT", "w": 720, "h": 864, "catname": "سوت وترنجات", "i": 21, "cut": true, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/p25-new.webp", "assets/gallery/p21-2.webp", "assets/gallery/p21-detail.webp"]}, {"name": "كوتشي NIKE AIRFORCE اسود", "price": 550, "slug": "Black-NIKE-AIRFORCE-Shoes", "img": "assets/products/p10-new.webp", "cat": "shoes", "w": 720, "h": 864, "catname": "كوتشيات", "i": 22, "cut": false, "sizes": ["41", "42", "43", "44", "45", "46"], "gallery": ["assets/products/p10-new.webp", "assets/gallery/p22-2.webp", "assets/gallery/p22-detail.webp"]}, {"name": "كوتشي ألكسندر  اسود", "price": 550, "slug": "Alexander-Black-Shoes", "img": "assets/products/p11-new.webp", "cat": "shoes", "w": 720, "h": 864, "catname": "كوتشيات", "i": 23, "cut": false, "sizes": ["41", "42", "43", "44", "45", "46"], "gallery": ["assets/products/p11-new.webp", "assets/gallery/p23-2.webp", "assets/gallery/p23-detail.webp"]}, {"name": "كوتشي  NIKE AIRFORCE ابيض", "price": 550, "slug": "White-NIKE-AIRFORCE-Shoes", "img": "assets/products/p12-new.webp", "cat": "shoes", "w": 720, "h": 864, "catname": "كوتشيات", "i": 24, "cut": false, "sizes": ["41", "42", "43", "44", "45", "46"], "gallery": ["assets/products/p12-new.webp", "assets/gallery/p24-2.webp", "assets/gallery/p24-3.webp", "assets/gallery/p24-back.webp"]}, {"name": "TANK TOP", "price": 250, "slug": "Tank-Top", "img": "assets/products/p14.webp", "cat": "HOME", "w": 720, "h": 864, "catname": "داخلي", "i": 25, "cut": false, "sizes": null, "gallery": ["assets/products/p14.webp", "assets/gallery/p25-2.webp", "assets/gallery/p25-detail.webp"]}, {"name": "SWEAT  PANTS  Wide-Leg Cotton", "price": 720, "slug": "SWEAT----PANTS", "img": "assets/products/p13.webp", "cat": "SWEATPANTS", "w": 720, "h": 864, "catname": "شروالات", "i": 25, "cut": false, "sizes": null, "gallery": ["assets/products/p13.webp", "assets/gallery/p13-2.webp", "assets/gallery/p13-detail.webp"]}, {"name": "هودي راوند — نبيتي", "price": 750, "slug": "hoodie-round-burgundy", "img": "assets/products/hoodie-round-burgundy.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 26, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-round-burgundy.webp"]}, {"name": "هودي راوند — كحلي", "price": 750, "slug": "hoodie-round-navy", "img": "assets/products/hoodie-round-navy.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 27, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-round-navy.webp"]}, {"name": "هودي ربع سوستة — بني", "price": 800, "slug": "hoodie-quarter-brown", "img": "assets/products/hoodie-quarter-brown.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 28, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-quarter-brown.webp"]}, {"name": "هودي ربع سوستة — كحلي", "price": 800, "slug": "hoodie-quarter-navy", "img": "assets/products/hoodie-quarter-navy.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 29, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-quarter-navy.webp"]}, {"name": "هودي ربع سوستة — زيتي", "price": 800, "slug": "hoodie-quarter-olive", "img": "assets/products/hoodie-quarter-olive.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 30, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-quarter-olive.webp"]}, {"name": "هودي ربع سوستة — رمادي غامق", "price": 800, "slug": "hoodie-quarter-darkgrey", "img": "assets/products/hoodie-quarter-darkgrey.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 31, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-quarter-darkgrey.webp"]}, {"name": "هودي ربع سوستة — أسود", "price": 800, "slug": "hoodie-quarter-black", "img": "assets/products/hoodie-quarter-black.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 32, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-quarter-black.webp"]}, {"name": "هودي ربع سوستة — لبني", "price": 800, "slug": "hoodie-quarter-lightblue", "img": "assets/products/hoodie-quarter-lightblue.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 33, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-quarter-lightblue.webp"]}, {"name": "هودي سوستة كاملة — رمادي فاتح", "price": 850, "slug": "hoodie-zip-lightgrey", "img": "assets/products/hoodie-zip-lightgrey.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 34, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-lightgrey.webp"]}, {"name": "هودي سوستة كاملة — أسود", "price": 850, "slug": "hoodie-zip-black", "img": "assets/products/hoodie-zip-black.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 35, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-black.webp"]}, {"name": "هودي سوستة كاملة — كحلي", "price": 850, "slug": "hoodie-zip-navy", "img": "assets/products/hoodie-zip-navy.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 36, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-navy.webp"]}, {"name": "هودي سوستة كاملة — بيج", "price": 850, "slug": "hoodie-zip-beige", "img": "assets/products/hoodie-zip-beige.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 37, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-beige.webp"]}, {"name": "هودي سوستة كاملة — زيتي", "price": 850, "slug": "hoodie-zip-olive", "img": "assets/products/hoodie-zip-olive.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 38, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-olive.webp"]}, {"name": "هودي سوستة كاملة — رمادي غامق", "price": 850, "slug": "hoodie-zip-darkgrey", "img": "assets/products/hoodie-zip-darkgrey.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 39, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-darkgrey.webp"]}, {"name": "هودي سوستة كاملة — نبيتي", "price": 850, "slug": "hoodie-zip-burgundy", "img": "assets/products/hoodie-zip-burgundy.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 40, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-zip-burgundy.webp"]}, {"name": "هودي راوند — رمادي فاتح", "price": 750, "slug": "hoodie-round-lightgrey", "img": "assets/products/hoodie-round-lightgrey.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 41, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-round-lightgrey.webp"]}, {"name": "هودي راوند — زيتي", "price": 750, "slug": "hoodie-round-olive", "img": "assets/products/hoodie-round-olive.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 42, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-round-olive.webp"]}, {"name": "هودي راوند — بيج", "price": 750, "slug": "hoodie-round-beige", "img": "assets/products/hoodie-round-beige.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 43, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-round-beige.webp"]}, {"name": "هودي راوند — أسود", "price": 750, "slug": "hoodie-round-black", "img": "assets/products/hoodie-round-black.webp", "cat": "HOODIE", "w": 720, "h": 864, "catname": "هوديز وسويت شيرت", "i": 44, "cut": false, "sizes": ["M", "L", "XL", "2XL"], "gallery": ["assets/products/hoodie-round-black.webp"]}];
const CATS = [{"name": "جاكت - JACKET", "slug": "JACKET", "img": "assets/products/cat-JACKET.webp", "label": "جواكت"}, {"name": "سويت شيرت - هودي HOODIES", "slug": "HOODIE", "img": "assets/products/cat-HOODIE.webp", "label": "هوديز وسويت شيرت"}, {"name": "شروال SWEATPANTS", "slug": "SWEATPANTS", "img": "assets/products/cat-SWEATPANTS.webp", "label": "شروالات"}, {"name": "بنطلون PANTS", "slug": "PANTS", "img": "assets/products/cat-PANTS.webp", "label": "بناطيل"}, {"name": "قميص Shirt", "slug": "Shirts", "img": "assets/products/cat-Shirts.webp", "label": "قمصان"}, {"name": "سوت  -  ترنج    - بدله", "slug": "SUIT", "img": "assets/products/cat-SUIT.webp", "label": "سوت وترنجات"}, {"name": "shoes كوتشي", "slug": "shoes", "img": "assets/products/cat-shoes.webp", "label": "كوتشيات"}, {"name": "داخلي", "slug": "HOME", "img": "assets/products/cat-HOME.webp", "label": "داخلي"}];

/* مسارات الصور نسبية وتتحل من مكان تحميل am8.js نفسه — تشتغل على أي دومين/مسار */
const EXCLUDED_SLUGS=new Set(['owlvvl-test2-jacket','owlvvl-test2-hoodie','owlvvl-test2-pants','hoodiee','HOODIE','HOODDIE']);for(let _i=PRODUCTS.length-1;_i>=0;_i--){if(EXCLUDED_SLUGS.has(PRODUCTS[_i].slug))PRODUCTS.splice(_i,1);}PRODUCTS.forEach(p=>{if(p.cat)p.cat=String(p.cat).replace(/-+/g,'');});CATS.forEach(c=>{if(c.slug)c.slug=String(c.slug).replace(/-+/g,'');});   const ASSET_BASE = (() => { try { return new URL('.', document.currentScript.src).href; } catch (e) { return ''; } })();
PRODUCTS.forEach(p=>{const n=(p.name+' '+p.slug).toLowerCase();if(/sweat[- ]*pants|شروال/.test(n)){p.cat='SWEATPANTS';p.catname='شروالات';}});const abs = p => /^https?:|^data:/.test(p) ? p : ASSET_BASE + p;
PRODUCTS.forEach((p,idx) => { p.i=idx; p.img = abs(p.img); p.gallery = (p.gallery || []).map(abs); });
CATS.forEach(c => { c.img = abs(c.img); const p = PRODUCTS.find(x => x.cat === c.slug); if (p && p.img) c.img = p.img; });

/* ============ helpers ============ */
const $ = s => root.querySelector(s); const cc = $('#catCount'); if (cc) cc.textContent = String(new Set(PRODUCTS.map(p => p.cat)).size); const pc = $('#prodCount'); if (pc) pc.textContent = String(PRODUCTS.length).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const fmt = n => n.toLocaleString('en-US');
const pad2 = n => (n < 10 ? '0' : '') + n;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isShoe = p => p.cat === 'shoes';
const sizesFor = p => p.sizes || [];
const sizeLabel = s => s === 'يتأكد عند الطلب' ? 'المقاس: يتأكد عند الطلب' : 'مقاس ' + s;
const colourFor = p => /اسود/.test(p.name) ? 'أسود' : /ابيض/.test(p.name) ? 'أبيض' : 'زي الصورة';
const fitFor = p => 'cut'; /* كل الصور موحدة 5:6 */

/* ============ state ============ */
const strip = $('#strip'), view = $('#railview'), dbar = $('#dbar');
let list = [], sel = 0, off = 0, vel = 0, offMax = 0;
let viewW = 0, cw = 190, step = 214, PAD = 24;
let dragging = false, moved = 0, lastX = 0, downEl = null, downAdd = null, downSize = null, downT = 0;
let hangs = [], sizePick = {}, sizeExplicit = {}, inView = true, raf = null, lastT = 0, prevOff = 0, prevVel = 0;
let tug = null, glide = null, settle = false;

/* ============ build ============ */
function hangerHTML(p, k) {
  const sz = sizesFor(p);
  return '<div class="hanger" data-k="' + k + '" data-i="' + p.i + '">' +
    '<div class="swing">' +
      '<div class="hook"></div><div class="shoulder"></div>' +
      '<span class="tag">' + fmt(p.price) + '</span>' +
      '<div class="card">' +
        '<div class="face front ' + fitFor(p) + '">' +
          '<img src="' + p.img + '" alt="' + esc(p.name) + '" draggable="false" decoding="async" loading="lazy">' +
        '</div>' +
        '<div class="face back">' +
          '<div class="bk-cat">' + esc(p.cat) + '</div>' +
          '<div class="bk-name">' + esc(p.name) + '</div>' +
          '<div class="bk-rule"></div>' +
          '<div class="bk-price">' + fmt(p.price) + '<small>ج.م</small></div>' +
          '<div class="bk-sizes">' + (sz.length ? sz.map(s => '<button type="button" data-bksize="' + s + '" data-i="' + p.i + '" class="' + (sizePick[p.i] === s ? 'pick' : '') + '">' + s + '</button>').join('') : '<span class="bknote">المقاس يتأكد عند الطلب</span>') + '</div>' +
          '<div class="bk-col">اللون: ' + colourFor(p) + '</div>' +
          '<button class="bk-add" data-add="' + p.i + '">ضيف للسلة</button>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';
}

function build() {
  strip.innerHTML = list.map(hangerHTML).join('');
  hangs = [...strip.children].map((el, k) => ({
    el, swing: el.querySelector('.swing'),
    th: 0, om: 0, phase: k * 0.9,
    L: (cw * 1.2) * (0.86 + (k % 5) * 0.06),
    damp: 1.62 + (k % 4) * 0.13,
    x: 0, rot: 0
  }));
  measure();
  sel = 0; off = 0; vel = 0; glide = null;
  layout(true);
  setSel(0, 'plain');
  kick();
}

function measure() {
  viewW = view.clientWidth || 600;
  const first = strip.firstElementChild;
  if (first) cw = first.getBoundingClientRect().width || 190;
  step = cw + Math.max(14, Math.min(28, innerWidth * 0.02));
  offMax = Math.max(0, (list.length - 1) * step + cw + 2 * PAD - viewW);
}

function layout(force) {
  for (let k = 0; k < hangs.length; k++) {
    const x = viewW - PAD - cw - k * step + off;
    const h = hangs[k];
    if (force || h.x !== x) { h.el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)'; h.x = x; }
  }
}

/* ============ physics loop ============ */
const G = 8000;
function loop(t) {
  raf = requestAnimationFrame(loop);
  if (!lastT) lastT = t;
  let dt = (t - lastT) / 1000; lastT = t;
  if (dt > 0.05) dt = 0.05;
  if (dt <= 0) return;

  if (tug) {
    const p = (t - tug.t0) / tug.dur;
    if (p >= 1) { off = 0; tug = null; }
    else off = tug.amp * Math.sin(Math.PI * p);
  } else if (glide) {
    const p = Math.min(1, (t - glide.t0) / glide.dur);
    const e = 1 - Math.pow(1 - p, 3);
    off = glide.from + (glide.to - glide.from) * e;
    if (p >= 1) glide = null;
  } else if (!dragging) {
    off += vel * dt;
    vel *= Math.exp(-2.4 * dt);
    if (off < 0) { off = 0; vel = -vel * 0.2; }
    if (off > offMax) { off = offMax; vel = -vel * 0.2; }
    if (Math.abs(vel) < 1.5) vel = 0;
  }

  if (settle && !dragging && !glide && !tug && Math.abs(vel) < 40) {
    const k = Math.max(0, Math.min(list.length - 1, Math.round(off / step)));
    const tgt = Math.min(offMax, k * step);
    if (Math.abs(tgt - off) > 0.5) glide = { t0: t, dur: 260, from: off, to: tgt };
    setSel(k, 'plain');
    settle = false;
  }

  const v = (off - prevOff) / dt;
  const a = (v - prevVel) / dt;
  prevOff = off; prevVel = v;
  const ac = Math.max(-70000, Math.min(70000, a * 1.7));

  let moving = Math.abs(vel) > 1 || tug || glide;
  for (let k = 0; k < hangs.length; k++) {
    const h = hangs[k];
    const idle = REDUCED ? 0 : Math.sin(t * 0.00085 + h.phase) * 0.0075;
    h.om += (-(G / h.L) * Math.sin(h.th) - (ac / h.L) * Math.cos(h.th) - h.damp * h.om) * dt;
    if (h.om > 7) h.om = 7; if (h.om < -7) h.om = -7;
    h.th += h.om * dt;
    if (h.th > 0.52) { h.th = 0.52; h.om *= -0.42; }
    if (h.th < -0.52) { h.th = -0.52; h.om *= -0.42; }
    if (Math.abs(h.om) < 0.004 && Math.abs(h.th) < 0.004 && Math.abs(ac) < 40) { h.om = 0; h.th = 0; }
    else moving = true;
    const rot = h.th + idle;
    if (Math.abs(rot - h.rot) > 0.0004) { h.swing.style.transform = 'rotate(' + rot.toFixed(4) + 'rad)'; h.rot = rot; }
  }
  layout(false);
  if (!moving && !inView) { cancelAnimationFrame(raf); raf = null; lastT = 0; }
}

function kick() { if (!raf) { lastT = 0; raf = requestAnimationFrame(loop); } }

window.am8 = {
  state: () => ({ off: +off.toFixed(1), offMax: +offMax.toFixed(1), sel, count: list.length,
    angles: hangs.slice(0, 8).map(h => +h.th.toFixed(3)), flipped: hangs.map(h => h.el.classList.contains('flip')) }),
  go: k => go(k), filter: s => setFilter(s)
};

/* ============ interaction ============ */
function setSel(k, mode) {
  if (k < 0 || k >= list.length) return;
  sel = k;
  for (let j = 0; j < hangs.length; j++) {
    const h = hangs[j], on = j === k;
    h.el.classList.toggle('on', on);
    if (!on) h.el.classList.remove('flip');
    else if (mode === 'flip') h.el.classList.add('flip');
    else if (mode === 'unflip') h.el.classList.remove('flip');
  }
  if (mode === 'flip' || mode === 'unflip') {
    hangs[k].om += (mode === 'flip' ? 1 : -0.9) * 1.6;
    kick();
  }
  paint();
}

function paint() {
  const p = list[sel]; if (!p) return;
  const cn = $('#cNow');
  cn.textContent = pad2(sel + 1);
  cn.classList.remove('tick'); void cn.offsetWidth; cn.classList.add('tick');
  $('#cAll').textContent = list.length;
  $('#dCat').textContent = p.catname;
  $('#dName').textContent = p.name;
  $('#dPrice').textContent = fmt(p.price);
  $('#dCol').textContent = 'اللون: ' + colourFor(p);
  $('#dGallery').textContent = 'صور القطعة (' + ((p.gallery && p.gallery.length) || 1) + ')';  const sz = sizesFor(p);
  if (sz.length && sizePick[p.i] == null) sizePick[p.i] = sz[Math.min(1, sz.length - 1)];
  $('#dSizes').innerHTML = (sz.length ? sz.map(s =>
    '<button type="button" class="' + (sizePick[p.i] === s ? 'pick' : '') + '" data-size="' + s + '" aria-pressed="' + (sizePick[p.i] === s) + '">' + s + '</button>').join('')
    : '<span class="sizenote">المقاس يتأكد عند الطلب</span>') + (sz.length && !sizeExplicit[p.i] ? '<span class="sizenote warn">⚠ مقاس افتراضي: ' + sizePick[p.i] + ' — اختار مقاسك بنفسك لو مختلف</span>' : '');
  strip.querySelectorAll('[data-bksize]').forEach(b =>
    b.classList.toggle('pick', sizePick[+b.dataset.i] === b.dataset.bksize));
  dbar.classList.remove('swap'); void dbar.offsetWidth; dbar.classList.add('swap');
}

function nearest() {
  return Math.max(0, Math.min(list.length - 1, Math.round(off / step)));
}

view.addEventListener('pointerdown', e => {
  if (e.button != null && e.button !== 0) return;
  dragging = true; moved = 0; lastX = e.clientX; downT = performance.now();
  downEl = e.target.closest('.hanger');
  downAdd = e.target.closest ? e.target.closest('[data-add]') : null;
  downSize = e.target.closest ? e.target.closest('[data-bksize]') : null;
  tug = null; glide = null; vel = 0;
  view.classList.add('grabbing');
  try { view.setPointerCapture(e.pointerId); } catch (err) {}
  kick();
});
view.addEventListener('pointermove', e => {
  if (!dragging) return;
  const dx = e.clientX - lastX; lastX = e.clientX;
  moved += Math.abs(dx);
  off += dx;
  if (off < 0) off *= 0.5;
  if (off > offMax) off = offMax + (off - offMax) * 0.5;
  if (moved > 3) kick();
});
function endDrag(e) {
  if (!dragging) return;
  dragging = false;
  view.classList.remove('grabbing');
  const quick = performance.now() - downT < 620;
  if (moved < 9 && quick) {
    if (downAdd) { addToCart(+downAdd.dataset.add); downAdd = null; return; }
    if (downSize) { sizePick[+downSize.dataset.i] = downSize.dataset.bksize; sizeExplicit[+downSize.dataset.i] = true;
      downSize.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('pick', b === downSize));
      paint(); downSize = null; return; }
    if (downEl) {
      const k = +downEl.dataset.k;
      const h = hangs[k];
      const open = h && h.el.classList.contains('on') && h.el.classList.contains('flip');
      setSel(k, open ? 'unflip' : 'flip');
      return;
    }
  }
  if (off < 0) { glide = { t0: performance.now(), dur: 320, from: off, to: 0 }; kick(); }
  if (off > offMax) { glide = { t0: performance.now(), dur: 320, from: off, to: offMax }; kick(); }
  settle = true;
  setSel(nearest(), 'plain');
  kick();
}
view.addEventListener('pointerup', endDrag);
view.addEventListener('pointercancel', endDrag);

view.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); go(sel - 1); }
  else if (e.key === 'ArrowRight') { e.preventDefault(); go(sel + 1); }
  else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const h = hangs[sel]; if (h) setSel(sel, h.el.classList.contains('flip') ? 'unflip' : 'flip');
  }
});

function go(k) {
  k = Math.max(0, Math.min(list.length - 1, k));
  glide = { t0: performance.now(), dur: 420, from: off, to: Math.min(offMax, k * step) };
  setSel(k, 'plain');
  kick();
}
$('#nextBtn').onclick = () => go(sel + 1);
$('#prevBtn').onclick = () => go(sel - 1);

/* ============ filters ============ */
let filter = 'all';
function renderFilters() {
  const all = [{ slug: 'all', label: 'الكل' }].concat(CATS.map(c => ({ slug: c.slug, label: c.label })));
  $('#filters').innerHTML = all.map(c =>
    '<button role="tab" data-f="' + c.slug + '" class="' + (filter === c.slug ? 'on' : '') + '" aria-selected="' +
    (filter === c.slug) + '">' + c.label + '</button>').join('');
  $('#filters').querySelectorAll('button').forEach(b => b.onclick = () => setFilter(b.dataset.f));
}
function applyList() {
  list = PRODUCTS.filter(p => filter === 'all' || p.cat === filter);
  renderFilters();
  build();
}
function setFilter(slug) { filter = slug; applyList(); }

/* ============ categories ============ */
function renderCats() {
  $('#catGrid').innerHTML = CATS.map(c => {
    const k = PRODUCTS.filter(p => p.cat === c.slug).length;
    return '<button class="cat" data-c="' + c.slug + '">' +
      '<img src="' + c.img + '" alt="' + esc(c.label) + '" decoding="async" loading="lazy">' +
      '<span class="arrow" aria-hidden="true">↖</span>' +
      '<span class="catmeta"><b>' + (c.slug === 'HOODIE' ? 'هوديز' : c.label) + '</b><small>' + (k === 1 ? 'قطعة واحدة' : k === 2 ? 'قطعتين' : k <= 10 ? k + ' قطع' : k + ' قطعة') + '</small></span></button>';
  }).join('');
  $('#catGrid').querySelectorAll('.cat').forEach(el => el.onclick = () => {
    setFilter(el.dataset.c);
    root.getElementById('rail').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
  });
}

/* ============ cart ============ */
/* نسخة عرض: مفيش طلب ولا رقم تواصل — أي زر طلب بيوضّح إن ده ديمو. */
const DEMO_MSG = 'ده ديمو — مفيش طلب ولا دفع. الموقع للعرض بس.';
const CART_KEY = 'am8-cart-v1';
let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  if (Array.isArray(savedCart)) savedCart.forEach(c => {
    if (!c || !Number.isInteger(c.i) || !PRODUCTS[c.i]) return;
    const opts = sizesFor(PRODUCTS[c.i]);
    const size = opts.length ? (opts.includes(c.size) ? c.size : null) : 'يتأكد عند الطلب';
    const q = Math.min(99, Math.floor(c.q));
    if (!size || !(q >= 1)) return;
    const hit = cart.find(x => x.i === c.i && x.size === size);
    if (hit) hit.q = Math.min(99, hit.q + q); else cart.push({ i: c.i, size, q });
  });
} catch (err) { cart = []; } cart = cart.filter(c => PRODUCTS[c.i] && !EXCLUDED_SLUGS.has(PRODUCTS[c.i].slug));
function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) {} }
function syncCartCount() {
  const n = cart.reduce((sum, c) => sum + c.q, 0);
  $('#cartN').textContent = n;
  const mb = $('#mbarN'); if (mb) mb.textContent = n;
}
const toastEl = $('#toast');
let toastT;
function toast(msg) {
  toastEl.textContent = msg; toastEl.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2300);
}
/* نسخة عرض: بنوضّح مكان الضغط إن مفيش طلب فعلي */
function demoNote(el) {
  if (!el) return;
  const box = el.parentElement || root;
  const old = box.querySelector(':scope > .demonote'); if (old) old.remove();
  const n = document.createElement('div'); n.className = 'demonote'; n.textContent = DEMO_MSG;
  if (el.nextSibling) box.insertBefore(n, el.nextSibling); else box.appendChild(n);
  setTimeout(() => { n.classList.add('out'); setTimeout(() => n.remove(), 400); }, 4500);
}
root.addEventListener('click', e => {
  const t = e.target && e.target.closest ? e.target.closest('[data-demo]') : null;
  if (!t) return;
  e.preventDefault(); e.stopPropagation(); demoNote(t);
}, true);
function addToCart(i, size) {
  const p = PRODUCTS[i]; if (!p) return;
  const opts = sizesFor(p);
  const sz = size || sizePick[i] || opts[Math.min(1, opts.length - 1)] || 'يتأكد عند الطلب';
  const hit = cart.find(c => c.i === i && c.size === sz);
  if (hit) hit.q = Math.min(99, hit.q + 1); else cart.push({ i, size: sz, q: 1 });
  renderCart(); syncCartCount(); openCart(true);
  $('#cartBtn').classList.add('pop'); setTimeout(() => $('#cartBtn').classList.remove('pop'), 380);
  toast('اتضافت للسلة: ' + p.name + ' · ' + sizeLabel(sz));
}
function renderCart() {
  const box = $('#cartItems');
  if (!cart.length) { box.innerHTML = '<div class="cempty">السلة فاضية · دوس على أي قطعة في الريل</div>'; }
  else {
    box.innerHTML = cart.map((c, n) => {
      const p = PRODUCTS[c.i];
      return '<div class="citem"><img src="' + p.img + '" alt="" loading="lazy" decoding="async"><div class="cn">' + esc(p.name) +
        '<div style="font-size:11px;color:#a39b90;font-weight:500">' + sizeLabel(c.size) + '</div>' +
        '<div class="qty"><button type="button" data-dec="' + n + '" aria-label="قلل الكمية">−</button><b>' + c.q + '</b>' +
        '<button type="button" data-inc="' + n + '" aria-label="زود الكمية">+</button></div></div>' +
        '<div class="cp">' + fmt(p.price * c.q) + ' <small>ج.م</small></div>' +
        '<button class="cx" data-rm="' + n + '" aria-label="شيل">×</button></div>';
    }).join('');
    box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => {
      cart.splice(+b.dataset.rm, 1); renderCart(); syncCartCount();
    });
    box.querySelectorAll('[data-inc]').forEach(b => b.onclick = () => {
      const c = cart[+b.dataset.inc]; if (c && c.q < 99) c.q++; renderCart(); syncCartCount();
    });
    box.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => {
      const n = +b.dataset.dec, c = cart[n]; if (!c) return;
      if (c.q > 1) c.q--; else cart.splice(n, 1);
      renderCart(); syncCartCount();
    });
  }
  $('#cartTotal').textContent = fmt(cart.reduce((s, c) => s + PRODUCTS[c.i].price * c.q, 0));
  saveCart();
}
let prevOverflow = null;
function lockScroll() {
  const any = $('#cartPanel').classList.contains('on') ||
    $('#galleryModal').classList.contains('on') || $('#sizeModal').classList.contains('on');
  if (any) {
    if (prevOverflow === null) prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = prevOverflow || '';
    prevOverflow = null;
  }
}
function openCart(on) {
  $('#cartPanel').classList.toggle('on', on);
  $('#scrim').classList.toggle('on', on);
  lockScroll();
}
function orderText() {
  if (!cart.length) return '';
  const lines = cart.map(c => {
    const p = PRODUCTS[c.i];
    return '• ' + p.name + ' — ' + sizeLabel(c.size) + ' × ' + c.q + ' — ' + fmt(p.price * c.q) + ' ج.م';
  });
  const total = cart.reduce((sum, c) => sum + PRODUCTS[c.i].price * c.q, 0);
  return 'طلب تجريبي من ديمو AM8 على OWLVVL:\n' + lines.join('\n') + '\nإجمالي المنتجات: ' + fmt(total) + ' ج.م\nسعر الشحن: يتأكد حسب العنوان\nالاسم:\nالعنوان:\nرقم الموبايل:';
}
async function copyOrderText() {
  const text = orderText();
  if (!text) { toast('السلة فاضية — ضيف قطعة الأول'); return false; }
  try { await navigator.clipboard.writeText(text); }
  catch (err) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.append(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }
  return true;
}
$('#copyOrder').onclick = async () => { if (await copyOrderText()) toast('اتنسخ الطلب — الصقه في أي مكان'); };
$('#orderBtn').onclick = () => demoNote($('#orderBtn'));
$('#mbarCart').onclick = () => openCart(true);
const mbarLinks = [...root.querySelectorAll('[data-mnav]')];
const mbarIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) mbarLinks.forEach(a => a.classList.toggle('on', a.dataset.mnav === e.target.id));
}), { rootMargin: '-35% 0px -55% 0px' });
['rail','fit','cats'].forEach(id => { const el = root.getElementById(id); if (el) mbarIO.observe(el); });
const mbarEl=$('#mbar'); if(mbarEl&&root.host){new IntersectionObserver(es=>es.forEach(e=>{mbarEl.style.visibility=e.isIntersecting?'':'hidden';mbarEl.style.pointerEvents=e.isIntersecting?'':'none';}),{threshold:0}).observe(root.host);}
$('#cartBtn').onclick = () => openCart(true);
$('#cartClose').onclick = () => openCart(false);
$('#scrim').onclick = () => openCart(false);
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#cartPanel').classList.contains('on')) openCart(false); });


/* ============ product gallery ============ */
let galleryProduct = null, galleryIndex = 0;
function paintGallery() {
  if (!galleryProduct) return;
  const imgs = galleryProduct.gallery && galleryProduct.gallery.length ? galleryProduct.gallery : [galleryProduct.img];
  galleryIndex = (galleryIndex + imgs.length) % imgs.length;
  const img = $('#galleryImg');
  img.parentElement.classList.remove('noimg');
  img.src = imgs[galleryIndex];
  img.alt = galleryProduct.name + ' — صورة ' + (galleryIndex + 1);
  $('#galleryTitle').textContent = galleryProduct.name;
  $('#gallerySub').textContent = galleryProduct.catname + ' · ' + fmt(galleryProduct.price) + ' ج.م · صور القطعة وتفاصيلها';
  $('#galleryCount').textContent = (galleryIndex + 1) + ' / ' + imgs.length;
  $('#galleryThumbs').innerHTML = imgs.map((src, n) =>
    '<button type="button" data-gthumb="' + n + '" class="' + (n === galleryIndex ? 'on' : '') + '" aria-label="اعرض الصورة ' + (n + 1) + '">' +
    '<img src="' + src + '" alt="" loading="lazy" decoding="async"></button>').join('');
  $('#galleryThumbs').querySelectorAll('[data-gthumb]').forEach(b => b.onclick = () => {
    galleryIndex = +b.dataset.gthumb; paintGallery();
  });
  const single = imgs.length < 2;
  $('#galleryPrev').style.display = single ? 'none' : '';
  $('#galleryNext').style.display = single ? 'none' : '';
}
function openGallery(p) {
  galleryProduct = p; galleryIndex = 0; paintGallery();
  $('#galleryModal').classList.add('on');
  lockScroll();
}
function closeGallery() {
  $('#galleryModal').classList.remove('on');
  lockScroll();
}
$('#dGallery').onclick = () => { const p = list[sel]; if (p) openGallery(p); };
$('#galleryClose').onclick = closeGallery;
$('#galleryPrev').onclick = () => { galleryIndex--; paintGallery(); };
$('#galleryNext').onclick = () => { galleryIndex++; paintGallery(); };
$('#galleryModal').addEventListener('click', e => { if (e.target === e.currentTarget) closeGallery(); });
document.addEventListener('keydown', e => {
  if (!$('#galleryModal').classList.contains('on')) return;
  if (e.key === 'Escape') closeGallery();
  if (e.key === 'ArrowLeft') { galleryIndex++; paintGallery(); }
  if (e.key === 'ArrowRight') { galleryIndex--; paintGallery(); }
});
let galleryTouchX = null;
$('#galleryModal').addEventListener('touchstart', e => { galleryTouchX = e.touches[0].clientX; }, { passive: true });
$('#galleryModal').addEventListener('touchend', e => {
  if (galleryTouchX == null) return;
  const dx = e.changedTouches[0].clientX - galleryTouchX;
  if (Math.abs(dx) > 45) { galleryIndex += dx < 0 ? 1 : -1; paintGallery(); }
  galleryTouchX = null;
}, { passive: true });

/* ============ misc wiring ============ */
$('#dAdd').onclick = () => { if (list[sel]) addToCart(list[sel].i); };
$('#dSizes').addEventListener('click', e => {
  const t = e.target.closest('[data-size]'); if (!t || !list[sel]) return;
  sizePick[list[sel].i] = t.dataset.size; sizeExplicit[list[sel].i] = true;
  paint();
});

addEventListener('scroll', () => {
  root.querySelector('header').classList.toggle('small', scrollY > 30);
}, { passive: true });

/* reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: 0.12 });
root.querySelectorAll('.rev, #cats, #info').forEach(el => io.observe(el));
setTimeout(() => root.querySelectorAll('.rev, #cats, #info').forEach(el => el.classList.add('in')), 2500);

/* pause physics when the panel is off-screen */
const io2 = new IntersectionObserver(es => {
  inView = es[0].isIntersecting;
  if (inView) kick();
}, { threshold: 0.02 });
io2.observe(view);

/* resize */
let rz;
addEventListener('resize', () => {
  clearTimeout(rz);
  rz = setTimeout(() => {
    const oldMax = offMax;
    measure();
    if (off > offMax) off = offMax;
    layout(true);
  }, 120);
});

document.addEventListener('visibilitychange', () => { if (!document.hidden) { lastT = 0; kick(); } });

/* ============ init ============ */
renderFilters();
renderCats();
list = PRODUCTS.slice();
build();
renderCart(); syncCartCount();

setTimeout(() => {
  if (!REDUCED && !dragging && !moved) {
    tug = { t0: performance.now(), dur: 1500, amp: Math.min(88, offMax || 88) };
    kick();
  }
}, 700);

if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => { measure(); layout(true); });
}

/* broken images */
const miss = im => im.parentElement.classList.add('noimg');
document.addEventListener('error', e => { if (e.target.tagName === 'IMG') miss(e.target); }, true);
root.querySelectorAll('img').forEach(im => { if (im.complete && !im.naturalWidth) miss(im); });
/* ===== try-on outfit builder (all 26 pieces) ===== */
const TRYON = {
  43: { file: abs('assets/tryon/auto-SUIIIT.webp'), worn: abs('assets/tryon/worn-SUIIIT.webp'), type: 'suit', z: 3 },
  44: { file: abs('assets/tryon/auto-hoodie-round-black.webp'), type: 'top', z: 3 },
  43: { file: abs('assets/tryon/auto-hoodie-round-beige.webp'), type: 'top', z: 3 },
  42: { file: abs('assets/tryon/auto-hoodie-round-olive.webp'), type: 'top', z: 3 },
  41: { file: abs('assets/tryon/auto-hoodie-round-lightgrey.webp'), type: 'top', z: 3 },
  40: { file: abs('assets/tryon/auto-hoodie-zip-burgundy.webp'), type: 'top', z: 3 },
  39: { file: abs('assets/tryon/auto-hoodie-zip-darkgrey.webp'), type: 'top', z: 3 },
  38: { file: abs('assets/tryon/auto-hoodie-zip-olive.webp'), type: 'top', z: 3 },
  37: { file: abs('assets/tryon/auto-hoodie-zip-beige.webp'), worn: abs('assets/tryon/worn-hoodie-zip-beige.webp'), hem: 50.7, type: 'top', z: 3 },
  36: { file: abs('assets/tryon/auto-hoodie-zip-navy.webp'), worn: abs('assets/tryon/worn-hoodie-zip-navy.webp'), hem: 50.7, type: 'top', z: 3 },
  35: { file: abs('assets/tryon/auto-hoodie-zip-black.webp'), worn: abs('assets/tryon/worn-hoodie-zip-black.webp'), hem: 50.7, type: 'top', z: 3 },
  34: { file: abs('assets/tryon/auto-hoodie-zip-lightgrey.webp'), worn: abs('assets/tryon/worn-hoodie-zip-lightgrey.webp'), hem: 50.7, type: 'top', z: 3 },
  33: { file: abs('assets/tryon/auto-hoodie-quarter-lightblue.webp'), worn: abs('assets/tryon/worn-hoodie-quarter-lightblue.webp'), hem: 50.7, type: 'top', z: 3 },
  32: { file: abs('assets/tryon/auto-hoodie-quarter-black.webp'), worn: abs('assets/tryon/worn-hoodie-quarter-black.webp'), hem: 50.7, type: 'top', z: 3 },
  31: { file: abs('assets/tryon/auto-hoodie-quarter-darkgrey.webp'), worn: abs('assets/tryon/worn-hoodie-quarter-darkgrey.webp'), hem: 50.7, type: 'top', z: 3 },
  30: { file: abs('assets/tryon/auto-hoodie-quarter-olive.webp'), worn: abs('assets/tryon/worn-hoodie-quarter-olive.webp'), hem: 50.7, type: 'top', z: 3 },
  29: { file: abs('assets/tryon/auto-hoodie-quarter-navy.webp'), worn: abs('assets/tryon/worn-hoodie-quarter-navy.webp'), hem: 50.7, type: 'top', z: 3 },
  28: { file: abs('assets/tryon/auto-hoodie-quarter-brown.webp'), worn: abs('assets/tryon/worn-hoodie-quarter-brown.webp'), hem: 50.7, hemFile: abs('assets/tryon/hem-hoodie-quarter-brown.webp'), type: 'top', z: 3 },
  27: { file: abs('assets/tryon/auto-hoodie-round-navy.webp'), worn: abs('assets/tryon/worn-hoodie-round-navy.webp'), hem: 50.7, hemFile: abs('assets/tryon/hem-hoodie-round-navy.webp'), type: 'top', z: 3 },
  26: { file: abs('assets/tryon/auto-hoodie-round-burgundy.webp'), worn: abs('assets/tryon/worn-hoodie-round-burgundy.webp'), hem: 50.7, hemFile: abs('assets/tryon/hem-hoodie-round-burgundy.webp'), type: 'top', z: 3 },
  25: { file: abs('assets/tryon/auto-SWEAT----PANTS.webp'), worn: abs('assets/tryon/worn-SWEAT----PANTS.webp'), type: 'bottom', z: 2 },
  28: { file: abs('assets/tryon/auto-owlvvl-test2-pants.webp'), worn: abs('assets/tryon/worn-owlvvl-test2-pants.webp'), type: 'bottom', z: 2 },
  28: { file: abs('assets/tryon/auto-owlvvl-test2-pants.webp'), worn: abs('assets/tryon/worn-owlvvl-test2-pants.webp'), type: 'bottom', z: 2 },
  27: { file: abs('assets/tryon/auto-owlvvl-test2-hoodie.webp'), worn: abs('assets/tryon/worn-owlvvl-test2-hoodie.webp'), type: 'top', z: 3 },
  26: { file: abs('assets/tryon/auto-owlvvl-test2-jacket.webp'), worn: abs('assets/tryon/worn-owlvvl-test2-jacket.webp'), type: 'jacket', z: 4 },
  9:  { file: abs('assets/tryon/p00.webp'), type: 'bottom', z: 2 },
  10: { file: abs('assets/tryon/p02.webp'), type: 'bottom', z: 2 },
  11: { file: abs('assets/tryon/p03.webp'), type: 'bottom', z: 2 },
  14: { file: abs('assets/tryon/p04.webp'), type: 'bottom', z: 2 },
  12: { file: abs('assets/tryon/p07.webp'), type: 'bottom', z: 2 },
  16: { file: abs('assets/tryon/p08.webp'), type: 'bottom', z: 2 },
  13: { file: abs('assets/tryon/p13.webp'), type: 'bottom', z: 2 },
  18: { file: abs('assets/tryon/p05.webp'), type: 'top',    z: 3 },
  19: { file: abs('assets/tryon/p19.webp'), type: 'top',    z: 3 },
  6:  { file: abs('assets/tryon/p01.webp'), type: 'top',    z: 3 },
  8:  { file: abs('assets/tryon/p23.webp'), type: 'top',    z: 3 },
  4:  { file: abs('assets/tryon/p22.webp'), type: 'jacket', z: 4 },
  3:  { file: abs('assets/tryon/p21.webp'), type: 'jacket', z: 4 },
  5:  { file: abs('assets/tryon/p24.webp'), type: 'jacket', z: 4 },
  24: { file: abs('assets/tryon/p12.webp'), type: 'shoes',  z: 1 },
  0:  { file: abs('assets/tryon/p15.webp'), type: 'jacket', z: 4 },
  1:  { file: abs('assets/tryon/p17.webp'), type: 'jacket', z: 4 },
  2:  { file: abs('assets/tryon/p18.webp'), type: 'jacket', z: 4 },
  7:  { file: abs('assets/tryon/p20.webp'), type: 'top',    z: 3 },
  25: { file: abs('assets/tryon/p14.webp'), type: 'top',    z: 3 },
  15: { file: abs('assets/tryon/p06.webp'), type: 'bottom', z: 2 },
  17: { file: abs('assets/tryon/p09.webp'), type: 'bottom', z: 2 },
  22: { file: abs('assets/tryon/p10.webp'), type: 'shoes',  z: 1 },
  23: { file: abs('assets/tryon/p11.webp'), type: 'shoes',  z: 1 },
  20: { file: abs('assets/tryon/p16.webp'), type: 'suit',   z: 3 },
  21: { file: abs('assets/tryon/p25.webp'), type: 'suit',   z: 3 }
};
Object.keys(TRYON).forEach(k=>{if(!PRODUCTS[+k]||EXCLUDED_SLUGS.has(PRODUCTS[+k].slug))delete TRYON[k];});PRODUCTS.forEach((p,idx)=>{p.i=idx;const t=p.cat==='shoes'?'shoes':p.cat==='SUIT'?'suit':/JACKET/.test(p.cat)?'jacket':(p.cat==='PANTS'||p.cat==='SWEATPANTS')?'bottom':'top';TRYON[idx]={file:p.img,type:t,z:3};});PRODUCTS.forEach(p=>{const n=(p.name+' '+p.slug).toLowerCase();if(/sweat[- ]*pants|شروال/.test(n)){p.cat='SWEATPANTS';p.catname='شروالات';}});const CAT_TYPE={JACKET:'jacket',JACKETS:'jacket',HOODIE:'top',HOODIES:'top',SWEATPANTS:'bottom',PANTS:'bottom',Shirts:'top',SUIT:'suit',shoes:'shoes',HOME:'top'};Object.keys(TRYON).forEach(k=>{const p=PRODUCTS[+k];if(p&&CAT_TYPE[p.cat])TRYON[k].type=CAT_TYPE[p.cat];}); const TRY_TABS = [
  { type: 'bottom', label: 'بناطيل وشروالات' },
  { type: 'top',    label: 'قمصان وهوديز وتوب' },
  { type: 'jacket', label: 'جواكت' },
  { type: 'shoes',  label: 'كوتشيات' },
  { type: 'suit',   label: 'سوت كامل' }
].filter(t => Object.values(TRYON).some(x => x.type === t.type));
let tryTab = TRY_TABS[0].type;
const worn = { bottom: PRODUCTS.findIndex(p=>p.cat==='SWEATPANTS'), top: PRODUCTS.findIndex(p=>p.cat==='Shirts'), jacket: (j=>j<0?null:j)(PRODUCTS.findIndex(p=>p.cat==='JACKET'&&/مستورد/.test(p.name))), shoes: PRODUCTS.findIndex(p=>p.cat==='shoes'&&/بيض/.test(p.name)), suit: null };
/* إلغاء قطعة أو «اقلع الكل» يفضّي الخانة فعلاً — مفيش قطعة إجبارية على اللوحة */
const PI=(cat,re)=>{const i=PRODUCTS.findIndex(p=>p.cat===cat&&re.test(p.name));return i<0?null:i;}; const READY_OUTFITS = [
  { id: 'outing', name: 'خروجة', note: 'وايد ليج + قطيفة + جلد', pieces: { bottom: PI('PANTS',/وايد ليج/), top: PI('Shirts',/قطيفه/), jacket: PI('JACKET',/جلد مستورد/), shoes: PI('shoes',/بيض/) } },
  { id: 'uni', name: 'جامعة', note: 'شروال + هودي خفيف', pieces: { bottom: PI('SWEATPANTS',/رقم 3/), top: PI('HOODIE',/ربع سوست[ةه]/), jacket: PI('JACKET',/جبردين سوفت/), shoes: PI('shoes',/بيض/) } },
  { id: 'winter', name: 'شتاء تقيل', note: 'هودي + بافر منفوخ', pieces: { bottom: PI('SWEATPANTS',/STWD/), top: PI('HOODIE',/سوست[ةه] كامل[ةه]/), jacket: PI('JACKET',/بافر/), shoes: PI('shoes',/اسود/) } }
];
let activeOutfit = null;
/* لوحة ستايلينج واحدة: قطع مقصوصة الخلفية (assets/tryon) مترتبة ككولاج على خلفية موحدة.
   الجاكت والهودي فوق بتداخل بسيط، البنطلون تحت، الشوز في ركن — والسوت يظهر في مكان الجاكت والبنطلون. */
/* صور القطع خلفيتها كريمي مبنية فيها — بنولّد القص في المتصفح: غمر من الحواف بلون الخلفية
   وتحويلها لشفافة، والنتيجة تتخزن في كاش عشان التبديل يبقى فوري. */
const cutoutCache = new Map();
function loadCutout(src) {
  if (cutoutCache.has(src)) return cutoutCache.get(src);
  const job = new Promise(resolve => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const w = 640, h = Math.round(w * im.height / im.width);
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const cx = cv.getContext('2d'); cx.drawImage(im, 0, 0, w, h);
        const data = cx.getImageData(0, 0, w, h), px = data.data;
        const corner = (x0, y0) => { let r = 0, g = 0, b = 0, n = 0;
          for (let y = y0; y < y0 + 6; y++) for (let x = x0; x < x0 + 6; x++) { const o = (y * w + x) * 4; r += px[o]; g += px[o + 1]; b += px[o + 2]; n++; }
          return [r / n, g / n, b / n]; };
        const cs = [corner(0, 0), corner(w - 6, 0), corner(0, h - 6), corner(w - 6, h - 6)];
        const bg = [0, 1, 2].map(c => cs.reduce((s, v) => s + v[c], 0) / 4);
        const dist = o => Math.hypot(px[o] - bg[0], px[o + 1] - bg[1], px[o + 2] - bg[2]);
        const seen = new Uint8Array(w * h), stack = [];
        for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
        for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
        while (stack.length) {
          const p = stack.pop(); if (seen[p]) continue; seen[p] = 1;
          const o = p * 4, d = dist(o); if (d > 24) continue;
          px[o + 3] = d <= 8 ? 0 : Math.min(255, (d - 8) / 16 * 255);
          const x = p % w, y = (p / w) | 0;
          if (x > 0) stack.push(p - 1); if (x < w - 1) stack.push(p + 1);
          if (y > 0) stack.push(p - w); if (y < h - 1) stack.push(p + w);
        }
        cx.putImageData(data, 0, 0); resolve(cv);
      } catch (e) { resolve(null); }
    };
    im.onerror = () => resolve(null);
    im.src = src;
  });
  cutoutCache.set(src, job); return job;
}
const BOARD_SLOTS = [['top', 'هودي / تيشيرت'], ['jacket', 'جاكت'], ['bottom', 'بنطلون'], ['shoes', 'شوز']];
const SB_SCALE = { jacket: 0.440, suit: 0.440, top: 0.390, bottom: 0.290, shoes: 0.335 };
const SB_CACHE = new Map();

/* القطع عندها ألفا أصلاً؛ بنقصّ بس الحواف الشفافة عشان المقاس يتحسب على القطعة نفسها */
function sbTrim(src) {
  if (SB_CACHE.has(src)) return SB_CACHE.get(src);
  const job = new Promise(res => {
    const im = new Image();
    im.onload = () => {
      try {
        const w = im.naturalWidth, h = im.naturalHeight;
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const cx = cv.getContext('2d', { willReadFrequently: true });
        cx.drawImage(im, 0, 0);
        const d = cx.getImageData(0, 0, w, h), px = d.data; if (px[3] > 12 && px[0] > 235 && px[1] > 235 && px[2] > 235) { const bg = [px[0], px[1], px[2]]; const seen = new Uint8Array(w * h), stack = []; for (let x = 0; x < w; x++) stack.push(x, (h - 1) * w + x); for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1); while (stack.length) { const p = stack.pop(); if (seen[p]) continue; seen[p] = 1; const o = p * 4, dist = Math.hypot(px[o] - bg[0], px[o + 1] - bg[1], px[o + 2] - bg[2]); if (dist > 20) continue; px[o + 3] = dist <= 16 ? 0 : Math.min(255, (dist - 16) / 26 * 255); const x = p % w, y = (p / w) | 0; if (x > 0) stack.push(p - 1); if (x < w - 1) stack.push(p + 1); if (y > 0) stack.push(p - w); if (y < h - 1) stack.push(p + w); } cx.putImageData(d, 0, 0); }
        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) {
          const r = y * w;
          for (let x = 0; x < w; x++) if (px[(r + x) * 4 + 3] > 12) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
        }
        if (x1 < 0) { res(null); return; }
        const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
        const out = document.createElement('canvas'); out.width = bw; out.height = bh;
        out.getContext('2d').drawImage(cv, x0, y0, bw, bh, 0, 0, bw, bh);
        res({ url: out.toDataURL('image/png'), w: bw, h: bh });
      } catch (e) { res(null); }
    };
    im.crossOrigin = 'anonymous'; im.onerror = () => res(null);
    im.src = src;
  });
  SB_CACHE.set(src, job);
  return job;
}
function sbSrc(i) {
  const p = PRODUCTS[i];
  /* one matte per product, written by the shop's own pipeline; the photo is only a fallback */
  /* board image is always the product's own current photo; never an index-bound cutout */
  return abs(p.img);
}
function sbFallback(i) { return abs(PRODUCTS[i].img); }
function sbList() {
  const out = [];
  if (worn.suit != null) out.push({ i: worn.suit, zone: 'suit' });
  ['jacket', 'top', 'bottom', 'shoes'].forEach(z => { if (worn[z] != null) out.push({ i: worn[z], zone: z }); });
  return out.filter(o => PRODUCTS[o.i]);
}
function renderBoard() {
  const board = $('#styleBoard'); if (!board) return;
  const list = sbList();
  const tok = (board.__sbTok = (board.__sbTok || 0) + 1);
  if (!list.length) {
    board.style.height = '';
    board.innerHTML = '<div class="sb-empty">اللوحة فاضية — اختار قطعة تضيفها</div>';
    return;
  }
  Promise.all(list.map(o => sbTrim(sbSrc(o.i)).then(c => c || sbTrim(sbFallback(o.i))))).then(cuts => {
    if (!board.isConnected || board.__sbTok !== tok) return;
    const W = Math.round(board.clientWidth) || 320;
    const ins = Math.round(W * 0.032), contentW = W - 2 * ins;
    const TW = Math.min(112, Math.round(W * 0.32)), TH = 32, TG = 4, footH = 44;
    const RG = Math.round(W * 0.022), HEAD = Math.round(W * 0.105), FOOTG = Math.round(W * 0.030);
    /* a piece is sized by its rendered BODY HEIGHT within its category, and a shoe by its width,
       so differently framed products read as one system on the board */
    const SB_H = { jacket: 0.46, suit: 0.60, top: 0.38, bottom: 0.48 };
    const SB_WMAX = { jacket: 0.58, suit: 0.64, top: 0.54, bottom: 0.46 };
    const items = list.map((o, k) => {
      const c = cuts[k], p = PRODUCTS[o.i];
      const ar = c ? c.w / c.h : 0.8;
      let w, h;
      if (o.zone === 'shoes') {
        w = 0.37 * W; h = w / ar;
        if (h > 0.20 * W) { h = 0.20 * W; w = h * ar; }
      } else {
        h = (SB_H[o.zone] || 0.40) * W; w = h * ar;
        const wmax = (SB_WMAX[o.zone] || 0.47) * W;
        if (w > wmax) { w = wmax; h = w / ar; }
      }
      return { p: p, c: c, url: c ? c.url : sbSrc(o.i), zone: o.zone, w: w, h: h, ar: ar };
    });
    const n = items.length;
    const rows = []; /* collage: jacket/top overlap, bottom centred, shoes underneath, suit centred */ items.forEach(it => { const hasJacket = items.some(x => x.zone === 'jacket'); let cx, top; if (it.zone === 'suit') { cx = W * 0.5; top = HEAD; } else if (it.zone === 'jacket') { cx = W * 0.34; top = HEAD; } else if (it.zone === 'top') { cx = hasJacket ? W * 0.68 : W * 0.5; top = HEAD + W * 0.03; } else if (it.zone === 'bottom') { cx = W * 0.44; top = HEAD + W * 0.32; } else { cx = items.some(x => x.zone === 'suit') ? W * 0.5 : W * 0.64; top = HEAD + (items.some(x => x.zone === 'suit') ? W * 0.60 : W * 0.64); } it.cx = cx; it.x = Math.round(cx - it.w / 2); it.y = Math.round(top); it.tagSide = it.zone === 'top' ? 'right' : it.zone === 'shoes' ? 'center' : 'left'; it.tagY = Math.round(it.zone === 'shoes' ? top + it.h + TG : it.zone === 'bottom' ? top + it.h - TH - 2 : top + 6); });
    
    const colC = [ins + contentW * 0.25, ins + contentW * 0.75];
    let y = HEAD;
    y = Math.max.apply(null, items.map(it => it.tagY + TH)); rows.forEach((row, ri) => {
      const rowH = Math.max.apply(null, row.map(i => items[i].h));
      const cells = row.length === 1 ? [W / 2] : colC;
      row.forEach((idx, ci) => {
        const it = items[idx], c = cells[ci];
        it.x = Math.round(c - it.w / 2);
        it.y = Math.round(y + (rowH - it.h) / 2);
        it.cx = c;
      });
      y += rowH;
      row.forEach(idx => { items[idx].tagY = Math.round(y + TG); });
      y += TG + TH;
      if (ri < rows.length - 1) y += RG;
    });
    if(window.innerWidth<=800){items.forEach(it=>{const pos={jacket:[0.30,0.10],top:[0.70,0.10],bottom:[0.50,0.40],shoes:[0.68,0.72],suit:[0.50,0.10]}[it.zone];if(pos){it.cx=Math.round(W*pos[0]);it.x=Math.round(it.cx-it.w/2);it.y=Math.round(W*pos[1]);}});}items.forEach(it=>{if(it.zone==='shoes'){it.tagSide='right';it.tagY=window.innerWidth<=800?Math.round(W*0.60):Math.max(HEAD+4,Math.round(it.y-TH-6));}if(it.zone==='bottom'){it.tagSide='left';it.tagY=window.innerWidth<=800?Math.round(W*0.64):Math.max(HEAD+4,Math.round(it.tagY-W*0.09));}}); const minX = Math.min.apply(null, items.map(it => it.x));
    const maxX = Math.max.apply(null, items.map(it => it.x + it.w));
    const dx = Math.round(W / 2 - (minX + maxX) / 2);
    const footTop = Math.round(y + FOOTG);
    board.style.height = (window.innerWidth <= 800 ? W : footTop + footH) + 'px';
    const total = items.reduce((s, it) => s + it.p.price, 0);
    board.innerHTML = '<div class="sb-head"><span class="sb-mark">A M 8</span>' +
      '<span class="sb-title" dir="rtl">لوحة الستايلينج<span class="sb-season">شتاء 2027</span></span></div>' +
      items.map(it =>
      '<img class="sb-piece" src="' + it.url + '" alt="' + esc(it.p.name) + '" decoding="async" style="left:' +
      (it.x + dx) + 'px;top:' + it.y + 'px;width:' + it.w.toFixed(1) + 'px;height:auto;aspect-ratio:' + it.ar.toFixed(4) + '">'
    ).join('') + items.map(it =>
      '<span class="sb-tag" dir="rtl" style="width:' + TW + 'px;left:' +
      (it.tagSide === 'left' ? ins : it.tagSide === 'right' ? W - ins - TW : Math.round(Math.max(ins, Math.min(it.cx - TW / 2 + dx, W - ins - TW)))) + 'px;top:' + it.tagY + 'px">' +
      '<span class="nm">' + esc(it.p.name) + '</span>' +
      '<span class="pr" dir="rtl" style="unicode-bidi:isolate">' + fmt(it.p.price) + ' ج.م</span></span>'
    ).join('') +
      '<div class="sb-foot" style="padding:0 ' + ins + 'px ' + Math.round(ins * 0.66) + 'px">' +
      '<div><span class="sb-lbl">الإجمالي</span><span class="sb-tot" dir="rtl" style="unicode-bidi:isolate">' + fmt(total) + ' ج.م</span></div>' +
      '<span class="sb-cnt" dir="rtl" style="unicode-bidi:isolate">' + ['٠', '١', '٢', '٣', '٤'][n] + ' قطع</span></div>';
    board.querySelectorAll('.sb-tag').forEach(tag => {
      const nmEl = tag.querySelector('.nm');
      let nm = nmEl.textContent, guard = 0;
      while (false) {
        if (nm.indexOf(' ') > 0) nm = nm.slice(0, nm.lastIndexOf(' '));
        else if (nm.length > 2) nm = nm.slice(0, -1);
        else break;
        nmEl.textContent = nm;
      }
    });
  });
}
function wornIdx() { return Object.values(worn).filter(i => i != null); }
function renderTryon() {
  $('#readyOutfits').innerHTML = READY_OUTFITS.map(o => {
    const total = Object.values(o.pieces).filter(i => i != null).reduce((sum, i) => sum + PRODUCTS[i].price, 0);
    return '<button type="button" data-outfit="' + o.id + '" class="' + (activeOutfit === o.id ? 'on' : '') +
      '" aria-pressed="' + (activeOutfit === o.id) + '"><b>' + o.name + '</b><small>' + o.note +
      '</small><span class="rprice">' + fmt(total) + ' ج.م</span></button>';
  }).join('');
  $('#readyOutfits').querySelectorAll('[data-outfit]').forEach(b => b.onclick = () => applyOutfit(b.dataset.outfit));
  $('#tryTabs').innerHTML = TRY_TABS.map(t =>
    '<button type="button" role="tab" data-trytab="' + t.type + '" class="' + (tryTab === t.type ? 'on' : '') +
    '" aria-selected="' + (tryTab === t.type) + '">' + t.label + '</button>').join('');
  $('#tryTabs').querySelectorAll('[data-trytab]').forEach(b => b.onclick = () => { tryTab = b.dataset.trytab; renderTryon(); });
  const pieces = Object.keys(TRYON).map(Number).filter(i => TRYON[i].type === tryTab);
  $('#tryPieces').innerHTML = pieces.map(i => {
    const p = PRODUCTS[i], on = worn[TRYON[i].type] === i;
    return '<button type="button" class="trypiece' + (on ? ' on' : '') + '" data-try="' + i + '" aria-pressed="' + on + '">' +
      '<img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"><b>' + esc(p.name) + '</b>' +
      '<small>' + fmt(p.price) + ' ج.م</small><span class="wear">' + (on ? 'على اللوحة · دوس تشيلها' : 'دوس تضيفها للوحة') + '</span></button>';
  }).join('');
  $('#tryPieces').querySelectorAll('[data-try]').forEach(b => b.onclick = () => toggleWear(+b.dataset.try));
  const TYPE_ORDER = {jacket: 0, suit: 0, top: 1, bottom: 2, shoes: 3}; const listW = wornIdx().sort((a, b) => (TYPE_ORDER[TRYON[a].type] ?? 9) - (TYPE_ORDER[TRYON[b].type] ?? 9));
  $('#wornList').innerHTML = listW.length ? listW.map(i => {
    const p = PRODUCTS[i], sz = sizesFor(p);
    if (sz.length && sizePick[p.i] == null) sizePick[p.i] = sz[Math.min(1, sz.length - 1)];
    return '<div class="wornrow"><img class="wornthumb" src="' + p.img + '" alt="" loading="lazy" decoding="async">' +
      '<div class="wornmain"><b title="' + esc(p.name) + '">' + esc(p.name) + '</b>' +
      '<span class="fitsizes">' + (sz.length ? sz.map(x =>
        '<button type="button" data-wornsize="' + x + '" data-i="' + p.i + '" class="' + (sizePick[p.i] === x ? 'pick' : '') +
        '" aria-pressed="' + (sizePick[p.i] === x) + '" aria-label="مقاس ' + x + '">' + x + '</button>').join('')
        : '<span class="sizenote">المقاس يتأكد عند الطلب</span>') + (sz.length && !sizeExplicit[p.i] ? '<span class="sizenote warn">⚠ مقاس افتراضي: ' + sizePick[p.i] + ' — اختار مقاسك بنفسك لو مختلف</span>' : '') + '</span></div>' +
      '<div class="wornside"><span class="wp">' + fmt(p.price) + ' <small>ج.م</small></span>' +
      '<button type="button" class="wornrm" data-wornrm="' + p.i + '" aria-label="شيل ' + esc(p.name) + '">×</button></div></div>';
  }).join('') : '<div class="wornempty">اللوحة فاضية — اختار قطعة تضيفها</div>';
  $('#wornList').querySelectorAll('[data-wornsize]').forEach(b => b.onclick = () => {
    sizePick[+b.dataset.i] = b.dataset.wornsize; sizeExplicit[+b.dataset.i] = true; renderTryon(); paint();
  });
  $('#wornList').querySelectorAll('[data-wornrm]').forEach(b => b.onclick = () => toggleWear(+b.dataset.wornrm));
  $('#fitCount').textContent = listW.length ? listW.length===1?'قطعة واحدة مختارة':listW.length===2?'قطعتين مختارين':listW.length + ' قطع مختارة' : 'لسه ما اخترتش قطع';
  $('#fitSummary').classList.toggle('is-empty', !listW.length); const _fa = $('#fitAdd'); if (_fa) { _fa.disabled = !listW.length; _fa.classList.toggle('is-disabled', !listW.length); _fa.setAttribute('aria-disabled', String(!listW.length)); }
  $('#fitSum').innerHTML = fmt(listW.reduce((sum, i) => sum + PRODUCTS[i].price, 0)) + ' <small>ج.م</small>';
}
function toggleWear(i) {
  const type = TRYON[i].type;
  worn[type] = worn[type] === i ? null : i;
  /* السوت طقم كامل: يظهر لوحده على اللوحة، وأي قطعة علوية/سفلية/جاكيت تقلعه */
  if (type === 'suit' && worn.suit != null) { worn.bottom = null; worn.top = null; worn.jacket = null; }
  if (type !== 'suit' && type !== 'shoes' && worn[type] != null) worn.suit = null;
  activeOutfit = null;
  renderBoard();
  renderTryon();
}
function applyOutfit(id) {
  const o = READY_OUTFITS.find(x => x.id === id); if (!o) return;
  Object.keys(worn).forEach(t => { worn[t] = o.pieces[t] != null ? o.pieces[t] : null; });
  activeOutfit = id; tryTab = 'jacket';
  renderBoard();
  renderTryon();
  const total = wornIdx().reduce((sum, i) => sum + PRODUCTS[i].price, 0);
  toast('طقم «' + o.name + '» جاهز — ' + fmt(total) + ' ج.م');
  if (innerWidth <= 800) $('#styleBoard').scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'center' });
}
renderBoard();
renderTryon();
root.querySelectorAll('.trust > div').forEach(d => { const b = d.querySelector('b'), p = d.querySelector('p'); if (!b || !p) return; const det = document.createElement('details'); det.className = 'trustitem'; const sum = document.createElement('summary'); sum.appendChild(b); det.appendChild(sum); det.appendChild(p); d.replaceWith(det); }); $('#stripAll').onclick = () => {
  Object.keys(worn).forEach(t => { worn[t] = null; });
  activeOutfit = null;
  renderBoard();
  renderTryon();
};
$('#shuffle').onclick = () => {
  TRY_TABS.forEach(t => {
    const opts = Object.keys(TRYON).map(Number).filter(i => TRYON[i].type === t.type);
    worn[t.type] = Math.random() < 0.8 ? opts[Math.floor(Math.random() * opts.length)] : null;
  });
  if (worn.suit != null && Math.random() < 0.5) { worn.bottom = null; worn.top = null; worn.jacket = null; }
  else worn.suit = null;
  activeOutfit = null;
  renderBoard();
  renderTryon();
};
$('#fitAdd').onclick = () => {
  const listW = wornIdx();
  if (!listW.length) { toast('اختار قطعة للوحة الأول'); return; }
  let unknown = false;
  listW.forEach(i => {
    if (!sizesFor(PRODUCTS[i]).length) unknown = true;
    const opts = sizesFor(PRODUCTS[i]);
    const sz = sizePick[i] || opts[Math.min(1, opts.length - 1)] || 'يتأكد عند الطلب';
    const hit = cart.find(c => c.i === i && c.size === sz);
    if (hit) hit.q = Math.min(99, hit.q + 1); else cart.push({ i, size: sz, q: 1 });
  });
  renderCart(); syncCartCount(); openCart(true);
  toast(unknown ? 'الطقم في السلة — مقاس قطعة هيتأكد عند الطلب' : 'الطقم كله في السلة بالمقاسات المختارة');
};


/* ===== شارك طقمك: صورة لوحة الستايلينج بالطقم المختار ===== */
function loadImg(src) {
  return new Promise((res, rej) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => res(im); im.onerror = rej; im.src = src; });
}
async function outfitImageBlob() {
  const W = 1080, H = 1350;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#0c0b0a'; ctx.fillRect(0, 0, W, H);
  const slots = BOARD_SLOTS.map(([k]) => (k === 'jacket' && worn.suit != null) ? worn.suit : worn[k]);
  const layers = slots.filter(i => i != null);
  /* نفس كولاج اللوحة: قطع مقصوصة على خلفية غامقة واحدة في الجزء العلوي */
  const boxH = 1020;
  const LAYOUT = {
    top:    { x: .02, y: .06, w: .52, cx: .28, cy: .16, cw: .44 },
    jacket: { x: .42, y: .03, w: .56, cx: .26, cy: .16, cw: .48 },
    suit:   { x: .26, y: .02, w: .48, cx: .26, cy: .15, cw: .48 },
    bottom: { x: .30, y: .42, w: .34, cx: .32, cy: .44, cw: .34 },
    shoes:  { x: .03, y: .82, w: .36, cx: .30, cy: .87, cw: .40 }
  };
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, boxH); ctx.clip();
  ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 28; ctx.shadowOffsetY = 18;
  for (let n = 0; n < BOARD_SLOTS.length; n++) {
    const k = BOARD_SLOTS[n][0], i = slots[n]; if (i == null) continue;
    const L = LAYOUT[(k === 'jacket' && worn.suit != null) ? 'suit' : k];
    const src = TRYON[i] && TRYON[i].file ? abs(TRYON[i].file.includes('/') ? TRYON[i].file : 'assets/tryon/' + TRYON[i].file) : PRODUCTS[i].img;
    try {
      const im = await loadCutout(src) || await loadImg(src);
      const imgW = (L.w * W) / L.cw, imgH = imgW * (im.height / im.width);
      ctx.drawImage(im, L.x * W - L.cx * imgW, L.y * boxH - L.cy * imgH, imgW, imgH);
    } catch (e) { /* صورة قطعة ما اتحملتش: مكانها يفضل فاضي على اللوحة */ }
  }
  ctx.restore();
  try { const logo = await loadImg(abs('assets/logo.png')); ctx.drawImage(logo, W - 210, 28, 180, 180 * logo.height / logo.width); } catch (err) {}
  ctx.fillStyle = '#FF5800'; ctx.fillRect(0, boxH, W, 6);
  ctx.direction = 'rtl'; ctx.textAlign = 'right';
  ctx.fillStyle = '#f6f2ea'; ctx.font = '900 54px Alexandria, sans-serif';
  const title = activeOutfit ? 'طقم «' + READY_OUTFITS.find(o => o.id === activeOutfit).name + '» من AM8' : 'طقمي من AM8';
  ctx.fillText(title, W - 48, boxH + 78);
  ctx.font = '500 31px "IBM Plex Sans Arabic", sans-serif'; ctx.fillStyle = '#cfc3b0';
  const names = layers.map(i => PRODUCTS[i].name).join(' + ');
  const words = names.split(' '); const lines = [''];
  for (const wd of words) {
    const trial = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + wd : wd;
    if (ctx.measureText(trial).width > W - 96 && lines.length < 2) lines.push(wd);
    else lines[lines.length - 1] = trial;
  }
  lines.forEach((ln, n) => ctx.fillText(ln, W - 48, boxH + 138 + n * 42));
  const total = layers.reduce((sum, i) => sum + PRODUCTS[i].price, 0);
  ctx.fillStyle = '#FF5800'; ctx.font = '900 48px Alexandria, sans-serif';
  ctx.fillText(fmt(total) + ' ج.م', W - 48, boxH + 138 + lines.length * 42 + 58);
  ctx.fillStyle = '#a39b90'; ctx.font = '500 27px "IBM Plex Sans Arabic", sans-serif';
  ctx.textAlign = 'left'; ctx.fillText('owlvvl.github.io/am8-demo', 48, H - 26);
  return new Promise(res => cv.toBlob(res, 'image/jpeg', 0.88));
}
$('#shareFit').onclick = async () => {
  if (!wornIdx().length) { toast('اختار قطعة للوحة الأول'); return; }
  toast('بنجهز صورة طقمك…');
  try {
    const blob = await outfitImageBlob();
    if (!blob) throw new Error('no image blob');
    const file = new File([blob], 'am8-outfit.jpg', { type: 'image/jpeg' });
    let shared = false;
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'طقمي من AM8', text: 'إيه رأيك في الطقم ده من AM8؟' });
        shared = true;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
        /* الشير اترفض (مثلاً انتهت صلاحية الدوسة): نزّل الصورة بدل ما تضيع */
      }
    }
    if (!shared) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = 'am8-outfit.jpg'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('اتنزلت صورة طقمك — ابعتها لصاحبك');
    }
  } catch (err) {
    if (err && err.name === 'AbortError') return;
    toast('معرفناش نعمل الصورة، جرب تاني');
  }
};

/* ===== اعرف مقاسك ===== */
let sizePref = 'fit';
function recommendSize(height, weight, pref) {
  const row = SIZE_TABLE.byWeight.find(r => weight <= r[1]); /* أوزان عشرية زي 62.5 ما تقعش بين الصفوف */
  if (!row) return null;
  let idx = SIZE_TABLE.order.indexOf(row[2]);
  const bump = (height >= SIZE_TABLE.tallFrom || pref === 'loose') ? SIZE_TABLE.maxBump : 0;
  idx = Math.min(SIZE_TABLE.order.length - 1, idx + bump);
  return SIZE_TABLE.order[idx];
}
function recommendWaist(waist) {
  if (waist == null || isNaN(waist)) return null;
  const wcm=waist>50?waist/2.54:waist;return String(Math.ceil(wcm / 2) * 2);
}
function applyRecommendation(rec, waistRec) {
  PRODUCTS.forEach(p => {
    const sz = sizesFor(p);
    if (!sz.length || isShoe(p)) return;
    const numeric = sz.every(x => /^\d+$/.test(x));
    const want = numeric ? waistRec : rec;
    if (want && sz.includes(want)) sizePick[p.i] = want;
  });
  paint(); renderTryon();
}
let sizeContext = 'rail';
function openSizeFinder(on) {
  if (on) { // clear any stale result from a previous product/context
    $('#sizeResult').classList.remove('on'); $('#sizeResult').innerHTML = '';
    ['#errHeight','#errWeight','#errWaist'].forEach(id => $(id).textContent = '');
  }
  $('#sizeModal').classList.toggle('on', on);
  lockScroll();
}
root.querySelectorAll('[data-sizefinder]').forEach(b => b.onclick = () => { sizeContext = b.dataset.sizefinder || 'rail'; openSizeFinder(true); });
$('#sizeClose').onclick = () => openSizeFinder(false);
$('#sizeModal').addEventListener('click', e => { if (e.target === $('#sizeModal')) openSizeFinder(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#sizeModal').classList.contains('on')) openSizeFinder(false); });
$('#fitPref').querySelectorAll('[data-pref]').forEach(b => b.onclick = () => {
  sizePref = b.dataset.pref;
  $('#fitPref').querySelectorAll('[data-pref]').forEach(x => {
    x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b);
  });
});
try {
  const saved = JSON.parse(localStorage.getItem('am8-size') || 'null');
  if (saved) {
    if (saved.height) $('#szHeight').value = saved.height;
    if (saved.weight) $('#szWeight').value = saved.weight;
    if (saved.waist) $('#szWaist').value = saved.waist;
    if (saved.pref) root.querySelector('[data-pref="' + saved.pref + '"]').click();
  }
} catch (err) {}
$('#sizeClear').onclick = () => {
  try { localStorage.removeItem('am8-size'); } catch (err) {}
  $('#szHeight').value = ''; $('#szWeight').value = ''; $('#szWaist').value = '';
  $('#sizeResult').classList.remove('on'); $('#sizeResult').innerHTML = '';
  toast('اتمسحت بياناتك من الجهاز');
};
$('#sizeGo').onclick = () => {
  const h = parseFloat($('#szHeight').value), w = parseFloat($('#szWeight').value);
  const waistRaw = $('#szWaist').value.trim(), waist = waistRaw === '' ? null : parseFloat(waistRaw);
  let ok = true;
  $('#errHeight').textContent = (isNaN(h) || h < 150 || h > 205) ? (ok = false, 'اكتب طول من 150 لـ205 سم') : '';
  $('#errWeight').textContent = (isNaN(w) || w < 45 || w > 120) ? (ok = false, 'اكتب وزن من 45 لـ120 كجم') : '';
  $('#errWaist').textContent = (waist != null && (isNaN(waist) || waist < 20 || waist > 120)) ? (ok = false, 'اكتب مقاس وسط صحيح أو سيبه فاضي') : '';
  if (!ok) return;
  const rec = recommendSize(h, w, sizePref);
  const waistRec = recommendWaist(waist);
  applyRecommendation(rec, waistRec);
  try { localStorage.setItem('am8-size', JSON.stringify({ height: h, weight: w, waist: waistRaw, pref: sizePref })); } catch (err) {}
  const cur = sizeContext === 'rail' ? list[sel] : null;
  let extra = '';
  if (cur) {
    const sz = sizesFor(cur);
    if (!sz.length) extra = 'قطعة «' + cur.name + '»: المقاس يتأكد عند الطلب.';
    else if (isShoe(cur)) extra = 'الكوتشيات مالهاش ترشيح بالطول والوزن.';
    else if (sz.every(x => /^\d+$/.test(x))) extra = waistRec
      ? (sz.includes(waistRec) ? 'مقاس البنطلون المقترح: ' + waistRec + ' واتحدد لك في قطعة «' + cur.name + '».' : 'مقاسك المقترح مش متاح في قطعة «' + cur.name + '».')
      : 'للبنطلون ده اكتب مقاس وسطك عشان نرشّحلك.';
    else extra = sz.includes(rec) ? 'واتحدد لك في قطعة «' + cur.name + '».' : 'مقاسك المقترح مش متاح في قطعة «' + cur.name + '».';
  }
  const box = $('#sizeResult');
  box.innerHTML = 'مقاسك المقترح: <b>' + rec + '</b>' +
    (waistRec ? '<br>مقاس البنطلون المقترح: <b>' + waistRec + '</b>' : '') +
    (extra ? '<br>' + extra : '') +
    '<br><small>ترشيح تقريبي، راجع جدول المقاسات قبل الطلب</small>';
  box.classList.add('on');
};
/* parallax + scroll tapes */
if (!REDUCED) {
  addEventListener('pointermove', e => {
    $('#pile').style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3));
    $('#pile').style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3));
  }, { passive: true });
}
const tapes = root.querySelectorAll('.tape span');
tapes.forEach((t, n) => t.textContent = (n ? 'شتاء ٢٠٢٧ ✦ خامات تقيلة ✦ وايد ليج ✦ ' : 'AM8 ✦ دروب جديد ✦ جواكت ✦ هوديز ✦ ').repeat(6));
const slide = () => tapes.forEach((t, n) => t.style.transform = 'translateX(' + (n ? -900 + scrollY * .35 : -200 - scrollY * .35) + 'px)');
if (!REDUCED) addEventListener('scroll', slide, { passive: true });
slide();
/* fly to cart */
const baseAdd = addToCart;
addToCart = function (i, size) {
  baseAdd(i, size);
  if (REDUCED) return;
  const im = new Image(); im.src = PRODUCTS[i].img; im.className = 'fly'; im.alt = '';
  im.onerror = () => im.remove();
  root.append(im);
  const to = $('#cartBtn').getBoundingClientRect();
  im.animate([{ left: innerWidth / 2 - 40 + 'px', top: innerHeight / 2 + 'px' },
    { left: to.left + 'px', top: to.top + 'px', transform: 'scale(.15) rotate(20deg)' }],
    { duration: 700, easing: 'cubic-bezier(.5,-.2,.3,1)', fill: 'forwards' }).onfinish = () => im.remove();
};


// in-page anchors inside shadow DOM
root.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href');if(id.startsWith('#/'))return;if(typeof pg!=='undefined'&&pg&&!pg.hidden){e.preventDefault();location.hash=id;setTimeout(()=>{const tt=root.querySelector(id);if(tt)tt.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});},80);return;}const t=root.querySelector(id);if(t){e.preventDefault();t.scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});}});

/* collection + product pages: hash routes generated from PRODUCTS/CATS, so synced products appear and removed products disappear automatically */ const pg=document.createElement('section');pg.id='am8Page';pg.hidden=true;const pgHdr=root.querySelector('header');if(pgHdr&&pgHdr.after)pgHdr.after(pg);else root.appendChild(pg); const pgHome=['main#top','.stage','#fit','#cats','#info'].map(s=>root.querySelector(s)).filter(Boolean); const pgCatOf=p=>CATS.find(c=>c.slug===p.cat)||CATS.find(c=>c.label===p.catname)||{slug:p.cat,label:p.catname||p.cat}; const pgList=c=>PRODUCTS.filter(p=>p.cat===c.slug||p.catname===c.label); const pgCard=p=>'<a class="pg-card" href="#/product/'+encodeURIComponent(p.slug)+'">'+'<img src="'+p.img+'" alt="'+esc(p.name)+'" loading="lazy" decoding="async">'+'<div class="pg-info"><b>'+esc(p.name)+'</b>'+'<div class="pg-price">'+fmt(p.price)+' ج.م</div>'+'<div class="pg-sizes">'+(sizesFor(p).length?esc(sizesFor(p).join(' · ')):'المقاس يتأكد عند الطلب')+'</div></div></a>'; function pgShow(html){pgHome.forEach(el=>el.style.display='none');pg.hidden=false;pg.innerHTML=html;window.scrollTo(0,0);} function pgHide(){pg.hidden=true;pg.innerHTML='';pgHome.forEach(el=>el.style.display='');} function pgCollection(slug){const c=CATS.find(x=>x.slug===slug);if(!c){pgShow('<a class="pg-back" href="#cats">→ كل الأقسام</a><div class="pg-empty">القسم ده مش موجود.</div>');return;}const list=pgList(c);pgShow('<a class="pg-back" href="#cats">→ كل الأقسام</a>'+'<h1 class="pg-title">'+esc(c.label)+'</h1>'+'<p class="pg-sub">'+list.length+' قطعة — دوس على أي قطعة تفتح صفحتها</p>'+(list.length?'<div class="pg-grid">'+list.map(pgCard).join('')+'</div>':'<div class="pg-empty">لسه مفيش قطع في القسم ده.</div>'));} function pgProduct(slug){const p=PRODUCTS.find(x=>x.slug===slug);if(!p){pgShow('<a class="pg-back" href="#top">→ الرئيسية</a><div class="pg-empty">المنتج ده مش موجود أو اتشال من المتجر.</div>');return;}const c=pgCatOf(p);const sz=sizesFor(p);let chosen=sizeExplicit[p.i]?sizePick[p.i]:null;const type=(typeof TRYON!=='undefined'&&TRYON[p.i]&&TRYON[p.i].type)||'top';const others=(type==='suit'?['shoes']:['jacket','top','bottom','shoes'].filter(t=>t!==type)).map(t=>PRODUCTS.find(x=>x!==p&&TRYON[x.i]&&TRYON[x.i].type===t)).filter(Boolean); pgShow('<a class="pg-back" href="#/collection/'+encodeURIComponent(c.slug)+'">→ '+esc(c.label)+'</a>'+'<div class="pg-product"><div class="pg-photo"><img src="'+p.img+'" alt="'+esc(p.name)+'"></div><div>'+'<a class="pg-cat" href="#/collection/'+encodeURIComponent(c.slug)+'">'+esc(c.label)+'</a>'+'<h1 class="pg-name">'+esc(p.name)+'</h1>'+'<div class="pg-bigprice">'+fmt(p.price)+' ج.م</div>'+(sz.length?'<div class="pg-label">اختار المقاس</div><div class="pg-sizebtns">'+sz.map(s=>'<button type="button" data-pgsize="'+esc(s)+'" class="'+(chosen===s?'on':'')+'">'+esc(s)+'</button>').join('')+'</div>':'<div class="pg-sizes">المقاس يتأكد عند الطلب</div>')+'<div class="pg-actions"><button type="button" class="pg-btn pg-add" id="pgAdd">ضيف للسلة</button>'+'<a class="pg-btn pg-order" id="pgWa" href="#" data-demo="1">اطلب</a>'+'<button type="button" class="pg-btn pg-boardbtn" id="pgBoard">كمّل طقمك على اللوحة</button></div>'+'</div></div>'+(others.length?'<div class="pg-complete"><h2>كمّل طقمك</h2><p class="pg-sub">قطع تكمل القطعة دي في طقم واحد</p><div class="pg-grid">'+others.map(pgCard).join('')+'</div></div>':'')); const wa=pg.querySelector('#pgWa');if(wa){wa.href='#';wa.setAttribute('data-demo','1');} pg.querySelectorAll('[data-pgsize]').forEach(b=>b.addEventListener('click',()=>{chosen=b.getAttribute('data-pgsize');sizePick[p.i]=chosen;sizeExplicit[p.i]=true;pg.querySelectorAll('[data-pgsize]').forEach(x=>x.classList.toggle('on',x===b));})); pg.querySelector('#pgAdd').addEventListener('click',()=>{if(sz.length&&!chosen){toast('اختار المقاس الأول');return;}addToCart(p.i,chosen);toast('اتضاف للسلة');const panel=root.querySelector('#cartPanel');if(panel)panel.classList.add('on');const sc=root.querySelector('#scrim');if(sc)sc.classList.add('on');}); pg.querySelector('#pgBoard').addEventListener('click',()=>{if(sz.length&&chosen){sizePick[p.i]=chosen;sizeExplicit[p.i]=true;}worn[type]=p.i;if(type==='suit'){worn.jacket=null;worn.top=null;worn.bottom=null;}renderBoard();renderTryon();location.hash='#fit';setTimeout(()=>{const f=root.querySelector('#fit');if(f)f.scrollIntoView({behavior:'smooth'});},60);});} function pgRoute(){const h=location.hash||'';let m=h.match(/^#\/collection\/(.+)$/);if(m){pgCollection(decodeURIComponent(m[1]));return;}m=h.match(/^#\/product\/(.+)$/);if(m){pgProduct(decodeURIComponent(m[1]));return;}pgHide();} root.addEventListener('click',e=>{const card=e.target.closest?e.target.closest('.cat'):null;if(card&&card.getAttribute('data-c')){e.preventDefault();e.stopPropagation();location.hash='#/collection/'+encodeURIComponent(card.getAttribute('data-c'));}},true); window.addEventListener('hashchange',pgRoute);pgRoute(); /* final polish: advertising images + size chart */ const AD='assets/'; const COLIMG={JACKET:AD+'media-generation-luxury-menswear-advertising-ph-0-c8582c1d-0d3f-4038-b0b7-cec64b771ffc.webp',HOODIE:AD+'media-generation-luxury-menswear-advertising-ph-0-8b30db71-ce14-4065-ac96-060ca504d843.webp',SWEATPANTS:AD+'media-generation-luxury-menswear-advertising-ph-0-58815eef-c5cb-478c-8c0b-e3f883bc2a3f.webp',PANTS:AD+'media-generation-luxury-menswear-advertising-ph-0-58815eef-c5cb-478c-8c0b-e3f883bc2a3f.webp',Shirts:AD+'media-generation-luxury-menswear-advertising-ph-0-5c9d487d-9023-4417-84fa-3e061381a08c.webp',SUIT:AD+'media-generation-luxury-menswear-advertising-ph-0-283d3e99-2f59-425b-aa9a-4185bdb627c4.webp',shoes:AD+'media-generation-luxury-sneaker-advertising-pho-0-de55137b-ea80-4ccc-8d45-c9b816bb6bb6.webp',HOME:AD+'media-generation-luxury-menswear-advertising-ph-0-ecb73537-fb6a-4805-8303-d1e77cef7530.webp'}; const pile=root.querySelector('.pile');if(pile){COLIMG.PANTS=AD+'media-generation-luxury-menswear-advertising-ph-0-e7b45151-a7ab-4ae6-aafe-c917415d034f.webp';const heroImgs=[AD+'media-generation-luxury-menswear-advertising-ph-0-23dee28b-e81a-4664-be25-357671f9ed16.webp',AD+'media-generation-luxury-menswear-advertising-ph-0-1c256416-9fd3-4935-a962-b39c7b0ec670.webp',AD+'media-generation-luxury-menswear-advertising-ph-0-870640c7-e6af-4557-a34b-69547ce913dc.webp'];pile.querySelectorAll('figure img').forEach((img,i)=>{if(heroImgs[i]){img.src=heroImgs[i];img.style.objectFit='cover';img.loading=i===0?'eager':'lazy';}});} root.querySelectorAll('.cat').forEach(card=>{const img=card.querySelector('img');const src=COLIMG[card.getAttribute('data-c')];if(img&&src){img.src=src;img.loading='lazy';}}); const SIZECHART='<div class="sizechart"><h3>جدول المقاسات</h3><table><thead><tr><th>المقاس</th><th>الصدر سم</th><th>الوسط سم</th><th>الوزن التقريبي</th></tr></thead><tbody>'+[['S','86–91','71–76','45–62 كجم'],['M','92–97','77–82','63–72 كجم'],['L','98–103','83–88','73–82 كجم'],['XL','104–110','89–95','83–92 كجم'],['2XL','111–118','96–103','93–105 كجم'],['3XL','119–126','104–112','106–120 كجم']].map(r=>'<tr><td>'+r[0]+'</td><td>'+r[1]+'</td><td>'+r[2]+'</td><td>'+r[3]+'</td></tr>').join('')+'</tbody></table><p class="shoesize">الكوتشي: 41 ≈ 25.7 سم · 42 ≈ 26.4 · 43 ≈ 27.1 · 44 ≈ 27.8 · 45 ≈ 28.5 · 46 ≈ 29.2 سم لطول القدم تقريباً.</p></div>'; const infoSec=root.querySelector('#info');if(infoSec&&!infoSec.querySelector('.sizechart'))void 0; function decoratePage(){const m=(location.hash||'').match(/^#\/collection\/(.+)$/);if(m&&pg&&!pg.hidden&&!pg.querySelector('.pg-banner')){const src=COLIMG[decodeURIComponent(m[1])];if(src){const title=pg.querySelector('.pg-title');if(title)title.insertAdjacentHTML('beforebegin','<div class="pg-banner"><img src="'+src+'" alt="" decoding="async"></div>');}}if(/^#\/product\//.test(location.hash||'')&&pg&&!pg.hidden&&!pg.querySelector('.sizechart')){const comp=pg.querySelector('.pg-complete');if(comp)void 0;}} if(typeof pg!=='undefined'&&pg)new MutationObserver(decoratePage).observe(pg,{childList:true}); window.addEventListener('hashchange',()=>setTimeout(decoratePage,30));decoratePage(); /* size finder on owner list; displayed chart removed */ const SF=[['S',86,91,71,76,45,62],['M',92,97,77,82,63,72],['L',98,103,83,88,73,82],['XL',104,110,89,95,83,92],['2XL',111,118,96,103,93,105],['3XL',119,126,104,112,106,120]]; const SHOESF=[[41,25.7],[42,26.4],[43,27.1],[44,27.8],[45,28.5],[46,29.2]]; function killCharts(){root.querySelectorAll('.sizechart').forEach(el=>el.remove());const dlg=root.querySelector('dialog');if(dlg){dlg.querySelectorAll('table').forEach(el=>el.remove());dlg.querySelectorAll('h4').forEach(el=>{if(/جدول/.test(el.textContent))el.remove();});}} outfitImageBlob=async()=>{const W=1080,H=1350,boxH=1010,cv=document.createElement('canvas');cv.width=W;cv.height=H;const ctx=cv.getContext('2d');ctx.fillStyle='#0c0b0a';ctx.fillRect(0,0,W,H);const grad=ctx.createRadialGradient(W/2,430,80,W/2,430,760);grad.addColorStop(0,'rgba(255,88,0,.16)');grad.addColorStop(1,'rgba(255,88,0,0)');ctx.fillStyle=grad;ctx.fillRect(0,0,W,boxH);const hasJ=worn.jacket!=null||worn.suit!=null,hasT=worn.top!=null;const L={jacket:{cx:hasT?.27:.5,y:.05,mw:.44,mh:.40},top:{cx:hasJ?.73:.5,y:.05,mw:.42,mh:.36},suit:{cx:.5,y:.04,mw:.52,mh:.60},bottom:{cx:.40,y:.47,mw:.38,mh:.48},shoes:{cx:.78,y:.74,mw:.38,mh:.19}};const order=['bottom','top','jacket','suit','shoes'];const layers=[];for(const z of order){const i=worn[z];if(i==null)continue;layers.push(i);const c=await sbTrim(abs(PRODUCTS[i].img));if(!c)continue;const im=await loadImg(c.url);const s=Math.min(L[z].mw*W/c.w,L[z].mh*boxH/c.h),w=c.w*s,h=c.h*s,x=L[z].cx*W-w/2,y=L[z].y*boxH;ctx.save();ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=30;ctx.shadowOffsetY=14;ctx.fillStyle='rgba(246,242,234,.97)';ctx.beginPath();ctx.roundRect(x-16,y-16,w+32,h+32,30);ctx.fill();ctx.restore();ctx.drawImage(im,x,y,w,h)}try{const logo=await loadImg(abs('assets/logo.png'));ctx.drawImage(logo,W-190,26,150,150)}catch(e){ctx.fillStyle='#f6f2ea';ctx.font='900 64px Alexandria,sans-serif';ctx.textAlign='right';ctx.fillText('AM8',W-48,110)}ctx.fillStyle='#FF5800';ctx.fillRect(0,boxH,W,6);ctx.direction='rtl';ctx.textAlign='right';ctx.fillStyle='#f6f2ea';ctx.font='900 52px Alexandria,sans-serif';ctx.fillText(activeOutfit?'طقم «'+READY_OUTFITS.find(o=>o.id===activeOutfit).name+'» من AM8':'طقمي من AM8',W-48,boxH+76);ctx.font='500 30px "IBM Plex Sans Arabic",sans-serif';ctx.fillStyle='#cfc3b0';const names=layers.map(i=>PRODUCTS[i].name).join(' + '),words=names.split(' '),lines=[''];for(const wd of words){const t=lines[lines.length-1]?lines[lines.length-1]+' '+wd:wd;if(ctx.measureText(t).width>W-96&&lines.length<2)lines.push(wd);else lines[lines.length-1]=t}lines.forEach((ln,n)=>ctx.fillText(ln,W-48,boxH+132+n*40));const total=layers.reduce((s,i)=>s+PRODUCTS[i].price,0);ctx.fillStyle='#FF5800';ctx.font='900 48px Alexandria,sans-serif';ctx.fillText(fmt(total)+' ج.م',W-48,boxH+132+lines.length*40+54);ctx.fillStyle='#a39b90';ctx.font='500 27px "IBM Plex Sans Arabic",sans-serif';ctx.textAlign='left';ctx.direction='ltr';ctx.fillText('owlvvl.github.io/am8-demo',48,H-26);const pv=document.createElement('div');pv.id='sharePreview';pv.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:16px;cursor:pointer';pv.innerHTML='<img alt="صورة الطقم" style="max-height:94vh;max-width:94vw;border-radius:14px" src="'+cv.toDataURL('image/jpeg',.9)+'">';pv.onclick=()=>pv.remove();root.appendChild(pv);return new Promise(res=>cv.toBlob(res,'image/jpeg',.9))};killCharts();setInterval(()=>{killCharts();const d=root.querySelector('#sizeModal');if(!d)return;d.querySelectorAll('table,h4').forEach(e=>e.remove());[...d.querySelectorAll('*')].forEach(e=>{if(e.children.length===0&&/الكوتشي:\s*41/.test(e.textContent))e.remove()});if(d.querySelector('#sfChest'))return;const b=[...d.querySelectorAll('button')].find(x=>x.textContent.includes('رشّحلي'));if(!b)return;b.insertAdjacentHTML('beforebegin','<label>الصدر (سم) اختياري<input id="sfChest" type="number" min="70" max="140" placeholder="مثال 95"></label><label>طول القدم (سم) للكوتشي اختياري<input id="sfFoot" type="number" step="0.1" min="22" max="32" placeholder="مثال 27.1"></label><div id="sfOut" style="color:#FF5800;font-weight:800;margin:8px 0"></div>');b.addEventListener('click',()=>setTimeout(()=>{const v=id=>parseFloat((root.querySelector(id)||{}).value)||0;const nums=[...d.querySelectorAll('input[type=number]')].map(x=>parseFloat(x.value)||0);const h=nums[0],w=nums[1];let waist=nums[2];if(waist&&waist<=50)waist*=2.54;const R=[[86,91,71,76,45,62],[92,97,77,82,63,72],[98,103,83,88,73,82],[104,110,89,95,83,92],[111,118,96,103,93,105],[119,126,104,112,106,120]];const idx=(val,hi)=>{if(!val)return -1;for(let i=0;i<6;i++)if(val<=R[i][hi])return i;return 5};let i=Math.max(idx(w,5),idx(waist,3),idx(v('#sfChest'),1));if(i<0)i=1;if(h>=190&&i<2)i++;let out='مقاسك التقريبي: '+['S','M','L','XL','2XL','3XL'][i];const f=v('#sfFoot');if(f){const sh=[[41,25.7],[42,26.4],[43,27.1],[44,27.8],[45,28.5],[46,29.2]];out+=' · الكوتشي: '+sh.reduce((a,c)=>Math.abs(c[1]-f)<Math.abs(a[1]-f)?c:a)[0]}const o=root.querySelector('#sfOut');if(o)o.textContent=out},40))},600); (function(){const dlg=root.querySelector('dialog');if(!dlg)return;const btn=[...dlg.querySelectorAll('button')].find(b=>/رشّحلي|رشحلي/.test(b.textContent));if(!btn||dlg.querySelector('#sfChest'))return;btn.insertAdjacentHTML('beforebegin','<label>الصدر (سم) اختياري<input id="sfChest" type="number" inputmode="decimal" min="70" max="140" placeholder="مثال: 95"></label><label>طول القدم (سم) للكوتشي اختياري<input id="sfFoot" type="number" inputmode="decimal" step="0.1" min="20" max="35" placeholder="مثال: 27.1"></label><div id="sfOut" style="font-weight:900;color:#ff7a2f;margin:12px 0"></div>'); const idxFor=(v,lo,hi)=>{if(!isFinite(v))return -1;for(let i=0;i<SF.length;i++)if(v>=SF[i][lo]&&v<=SF[i][hi])return i;return v<SF[0][lo]?0:SF.length-1;}; btn.addEventListener('click',()=>{setTimeout(()=>{const inputs=dlg.querySelectorAll('input[type="number"]');const vals=[...inputs].map(i=>parseFloat(i.value));const height=vals[0],weight=vals[1],waistRaw=vals[2];const chest=parseFloat((dlg.querySelector('#sfChest')||{}).value);const foot=parseFloat((dlg.querySelector('#sfFoot')||{}).value);const waist=isFinite(waistRaw)?(waistRaw>50?waistRaw:waistRaw*2.54):NaN;const cand=[idxFor(weight,5,6),idxFor(waist,3,4),idxFor(chest,1,2)].filter(i=>i>=0);let out='';if(cand.length){let idx=Math.max(...cand);if(isFinite(height)&&height>=190&&idx<2)idx++;out='مقاسك التقريبي: '+SF[idx][0];}if(isFinite(foot)){const shoe=SHOESF.reduce((a,b)=>Math.abs(b[1]-foot)<Math.abs(a[1]-foot)?b:a)[0];out+=(out?' · ':'')+'مقاس الكوتشي التقريبي: '+shoe;}const o=dlg.querySelector('#sfOut');if(o)o.textContent=out||'اكتب وزنك أو وسطك أو صدرك، وطول قدمك للكوتشي.';},30);});})(); })(window.__am8Root);
