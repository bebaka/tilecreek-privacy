function match(value) {
  const tag=String(value||'').trim().replace(/_/g,'-').toLowerCase();
  const exact=Object.keys(names).find(code=>code.toLowerCase()===tag);
  if(exact) return exact;
  const base=tag.split('-')[0];
  if(base==='zh') return /-hant|-(tw|hk|mo)(-|$)/.test(tag)&&!tag.includes('-hans')?'zh-Hant':'zh-Hans';
  if(base==='es') return ['es','es-es','es-gq'].includes(tag)?'es-ES':'es-MX';
  if(base==='pt') return ['pt','pt-br'].includes(tag)?'pt-BR':'pt-PT';
  if(base==='nb'||base==='nn') return 'no';
  if(base==='iw') return 'he';
  if(base==='in') return 'id';
  return Object.keys(names).find(code=>code.split('-')[0]===base);
}
function pick(url,stored,languages){
  return [url.searchParams.get('lang'),url.hash.slice(1),stored,...languages].map(match).find(Boolean)||'en-US';
}
function content(code,support,explicit){
  const [help,privacy,intro,game,analysis,ads,ios,contact,rights]=copy[code];
  const email='volgotap@gmail.com';
  const mail='<a class="mail" dir="ltr" href="mailto:'+email+'?subject=TileCreek"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 7 9-7"/></svg>'+email+'</a>';
  const links=items=>'<div class="links" dir="ltr">'+items.map(([name,url])=>'<a rel="noreferrer" href="'+url+'">'+name+'</a>').join('')+'</div>';
  const section=(title,body,more='')=>'<section>'+(title?'<h2>'+title+'</h2>':'')+'<p>'+body+'</p>'+more+'</section>';
  const info=section('TileCreek · VolgoTap',game)
   +section('Unity Analytics · AppMetrica',analysis,links([['Unity','https://unity.com/legal/game-player-and-app-user-privacy-policy'],['Unity Analytics','https://docs.unity.com/en-us/analytics/FAQ'],['AppMetrica · Yandex Direct','https://yandex.com/legal/confidential/en/']]))
   +section('Appodeal',ads,links([['Appodeal','https://appodeal.com/privacy-policy/'],['AppLovin','https://legal.applovin.com/privacy/'],['BidMachine','https://www.bidmachine.com/privacy-policy'],['Unity Ads · ironSource','https://unity.com/legal/game-player-and-app-user-privacy-policy'],['Liftoff · Vungle','https://liftoff.ai/privacy-policy/'],['Yandex','https://yandex.com/legal/confidential/en/']])+'<p dir="ltr"><small>BIGO Ads · DT Exchange · myTarget · IAB Open Measurement</small></p>')
   +section('iOS · iPadOS · IDFA',ios)
   +section(help,contact,'<p>'+rights+'</p>'+mail);
  const old=({'zh-Hans':'zh-Hans','es':'es-419','pt':'pt-BR'}[code]||({'es':'es-419','pt':'pt-BR'}[code.split('-')[0]])||code.split('-')[0]);
  const lang=Object.prototype.hasOwnProperty.call(archive,old)?old:'en';
  const appendix='<details><summary>Android · Google Play · '+names[match(lang)]+' · 2026-12-05</summary><div dir="'+(lang==='ar'||lang==='ur'?'rtl':'ltr')+'" lang="'+lang+'">'+archive[lang]+'</div></details>';
  const note='<details><summary>iOS &amp; Android · SDKs · English</summary><div lang="en" dir="ltr"><p>VolgoTap publishes TileCreek (com.volgotap.tilecreek) for iPhone, iPad and Android. We do not operate cloud saves. Local data includes unlocked items and daily progress. Deleting the app removes its local data. Offloading it can keep that data. Device backups may restore it.</p><p>Unity Analytics receives installation and session identifiers, IP address, model, OS, app version and game activity such as level starts and wins. Player profiles and metrics may remain until deletion. Separate Unity engine diagnostics, if enabled, can include installation IDs and crash reports. Unity normally keeps personal diagnostic data for 90 days. AppMetrica uses installation, session, device, advertising and network data and the campaign level 3 completion event to measure acquisition. Yandex Direct may receive attributed installs and conversions.</p><p>Appodeal, its networks and measurement partners may process ad interactions and crash or performance reports for rewarded and interstitial ads. Networks vary by platform. Liftoff and its partners may use identifiers to measure and, where permitted, target ads. IAB Open Measurement supports independent measurement. Where applicable in the EU, VolgoTap, BidMachine and Liftoff are independent controllers for their own processing. You can manage the advertising ID in Android settings. On iOS, denying tracking prevents access to the IDFA.</p><p>We use encrypted connections to service providers and restrict dashboard and support access. Partners must protect shared information to an equivalent standard. Withdrawing analytics consent stops new optional analytics collection. To request deletion of previously collected information, email us. We may need details to locate your data.</p><p>This website saves your language choice in this browser. Clear site data to reset it. GitHub Pages hosts the site and may log IP addresses for security.</p>'+links([['GitHub Pages','https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection'],['Liftoff opt-out','https://vungle.com/opt-out/'],['Unity Diagnostics','https://docs.unity.com/en-us/cloud/developer-data/privacy-overview']])+'</div></details>';
  const query=explicit?'?lang='+code:'';
  const nav=[help,privacy].map((label,i)=>i===Number(!support)?'<span aria-current="page" class="current">'+label+'</span>':'<a href="'+(i?'./':'support.html')+query+'">'+label+'</a>').join('');
  const date=new Intl.DateTimeFormat(code,{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(Date.UTC(2026,11,8));
  return {title:support?help:privacy,nav,sub:support?'iPhone · iPad · Android':date,body:support?section('',intro,mail)+section('TileCreek',game)+section(privacy,rights):info+note+appendix};
}
const el=id=>document.getElementById(id);
const select=el('languages'),key='tilecreek.lang';
const support=document.body.dataset.page==='support';
let saved;
try{saved=localStorage.getItem(key)}catch{}
const url=new URL(location.href);
const initial=pick(url,saved,[...(navigator.languages||[]),navigator.language]);
Object.entries(names).sort((a,b)=>a[1].localeCompare(b[1],'en')).forEach(([code,label])=>{
  const option=new Option(label,code);
  option.lang=code;
  option.dir='auto';
  select.add(option);
});
function draw(code,explicit){
  const view=content(code,support,explicit);
  document.documentElement.lang=code;
  document.documentElement.dir=['ar-SA','he','ur-PK'].includes(code)?'rtl':'ltr';
  document.title='TileCreek · '+view.title;
  el('title').textContent=view.title;
  el('sub').textContent=view.sub;
  el('nav').innerHTML=view.nav;
  el('body').innerHTML=view.body;
  select.value=code;
  el('picker').hidden=false;
}
select.addEventListener('change',()=>{
  const code=select.value;
  try{localStorage.setItem(key,code)}catch{}
  try{history.replaceState(null,'',location.pathname+'?lang='+code)}catch{}
  draw(code,true);
});
window.addEventListener('hashchange',()=>{const code=match(location.hash.slice(1));if(code) draw(code,true)});
draw(initial,Boolean(saved||url.searchParams.get('lang')||url.hash));
