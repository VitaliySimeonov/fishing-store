/* Locale changes affect rendering only; canonical catalog and order values stay unchanged. */
(()=> {
const langs={bg:'Български',en:'English',ru:'Русский',de:'Deutsch'};
const locale={bg:'bg-BG',en:'en-GB',ru:'ru-RU',de:'de-DE'};
function readLang(){try{const requested=new URL(location.href).searchParams.get('lang');if(requested in langs)return requested;const saved=localStorage.getItem('fs-language');return saved in langs?saved:'bg'}catch{return 'bg'}}
let lang=readLang();
const table=window.FS_TRANSLATIONS, keys=Object.keys(table).sort((a,b)=>b.length-a.length);
const escaped=keys.map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
const rx=new RegExp('(?<![\\p{L}\\p{N}])(?:'+escaped.join('|')+')(?![\\p{L}\\p{N}])','gu');
function tr(value,l=lang){if(value==null||l==='bg')return String(value??'');let i={en:0,ru:1,de:2}[l];return String(value).replace(rx,m=>table[m][i]||m).replace(/(\d{1,2})\.(\d{1,2})\.(\d{4})\s*г\./g,(_,d,m,y)=>new Intl.DateTimeFormat(locale[l]).format(new Date(+y,+m-1,+d))).replace(/(\d{2}:\d{2}(?::\d{2})?)\s*ч\./g,'$1').replace(/(\d(?:[.,]\d+)?\s*)(мм|см|м|г)(?![\p{L}])/gu,(_,n,u)=>n+({мм:'mm',см:'cm',м:'m',г:'g'}[u])).replace(/(\d[\d \u00a0\u202f]*,\d{2})\s*€/g,(_,n)=>new Intl.NumberFormat(locale[l],{style:'currency',currency:'EUR'}).format(Number(n.replace(/\s/g,'').replace(',','.'))))}
function searchText(s,q){let needle=String(q).toLocaleLowerCase(locale[lang]);return [s,tr(s),tr(s,'en'),tr(s,'de'),tr(s,'ru')].some(v=>v.toLocaleLowerCase().includes(needle))}
const originals=new WeakMap(),attrs=new WeakMap();
function translateNode(n){const current=n.nodeValue;let o=originals.get(n);if(!o||current!==o.last){o={src:current,last:current};originals.set(n,o)}const next=tr(o.src);o.last=next;if(next!==current)n.nodeValue=next}
function translateAttr(el,a){if(!el.hasAttribute(a))return;let records=attrs.get(el);if(!records){records={};attrs.set(el,records)}const current=el.getAttribute(a);let o=records[a];if(!o||current!==o.last){o=records[a]={src:current,last:current}}const t=tr(o.src);o.last=t;if(t!==current)el.setAttribute(a,t)}
function selector(){let shell=document.createElement('label');shell.className='fs-lang';shell.dataset.i18nIgnore='true';const s=document.createElement('select');s.className='fs-lang-select';s.setAttribute('aria-label',tr('Език'));s.title=tr('Език');for(const [v,t] of Object.entries(langs)){const o=document.createElement('option');o.value=v;o.textContent=t;s.append(o)}s.value=lang;s.addEventListener('change',()=>setLang(s.value));shell.append(s);return shell}
function ensureSelectors(){let targets=[document.querySelector('.top .wrap'),document.querySelector('.topbar'),document.querySelector('.login-form .card'),document.querySelector('.demo')].filter(Boolean);for(const t of targets){if(!t.querySelector(':scope > .fs-lang')){let s=selector();if(t.matches('.topbar')){const b=t.querySelector('.spacer');if(b)b.after(s);else t.append(s)}else if(t.matches('.top .wrap'))t.append(s);else t.prepend(s)}}document.querySelectorAll('.fs-lang-select').forEach(s=>{s.value=lang;s.setAttribute('aria-label',tr('Език'));s.title=tr('Език')})}
let obs=new MutationObserver(()=>refresh());
function refresh(){obs.disconnect();document.documentElement.lang=lang;ensureSelectors();for(const el of document.querySelectorAll('option:not([value])')){if(!el.closest('[data-i18n-ignore]'))el.setAttribute('value',el.value)}const walker=document.createTreeWalker(document.documentElement,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement?.closest('script,style,textarea,[contenteditable=true],[data-i18n-ignore]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});let n;while(n=walker.nextNode())translateNode(n);for(const el of document.querySelectorAll('[aria-label],[placeholder],[alt],[title],[data-label]'))if(!el.closest('[data-i18n-ignore]'))for(const a of ['aria-label','placeholder','alt','title','data-label'])translateAttr(el,a);obs.observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','placeholder','alt','title','data-label']})}
function setLang(v){if(!(v in langs))return;lang=v;try{localStorage.setItem('fs-language',v);const u=new URL(location.href);if(u.searchParams.has('lang')){u.searchParams.set('lang',v);history.replaceState(null,'',u)}}catch{}refresh();window.dispatchEvent(new Event('fs-language-change'))}
window.FSi18n={tr,searchText,get locale(){return locale[lang]},get lang(){return lang},setLang,refresh};
try{localStorage.setItem('fs-language',lang)}catch{}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh);else refresh();
window.addEventListener('storage',e=>{if(e.key==='fs-language'&&e.newValue in langs){lang=e.newValue;refresh()}});
})();
