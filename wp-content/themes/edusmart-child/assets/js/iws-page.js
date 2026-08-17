/* IWS page scripts, migrated out of WPCode snippet 37041 on 28 Jul 2026.
 *
 * These ran as inline <script> blocks in the body on every page view. Each one
 * defers its own DOM work (DOMContentLoaded, a readyState check, or a retry
 * interval), and none reads a global defined by another, so concatenating them in
 * document order and running them from the footer preserves the original timing.
 *
 * NOT here on purpose: the hero-slides script, which stays inline in snippet 37041
 * with data-no-optimize/data-no-defer because WP Rocket's defer broke it before.
 *
 * This file MUST stay under /wp-content/themes/edusmart-child/, which is WP Rocket's
 * exclude_defer_js entry. Move it elsewhere and every block below gets deferred.
 */


/* ---- block 2 ---- */
(function(){
function init(){
if(!/^\/results\/?$/.test(location.pathname))return;
/* 30 Jul 2026: the section is now emitted by the SERVER (mu-plugin
   iws-results-vts.php), so it exists at first paint and shifts nothing.
   Measured before: CLS 0.1914 on /results/ desktop, .elementor-element-5441637
   dropping y 644 -> 1612 as this block inserted the section after paint.
   This used to `return` when #iws-vts existed, which skipped the arrow and
   click-to-play binding below. Now it reuses a server-rendered section, builds
   one only if the server did not emit it, and binds either way. */
var sec=document.getElementById("iws-vts");
if(sec&&sec.getAttribute("data-iws-bound"))return true;
if(!sec){
var hero=document.querySelector(".pg-hero");if(!hero)return false;
var er=hero.closest(".elementor");if(!er)return false;
var heroTop=hero;while(heroTop.parentElement&&heroTop.parentElement!==er){heroTop=heroTop.parentElement;}
if(heroTop.parentElement!==er)return false;
var data=[["wVbuWVheypA","Thato R.","Year 12, Learning Independently"],["dUJjw19z5Ns","Adrian R.","Student Athlete at IWS"],["szP2ZYnqk6w","Ayd\u0131n T.","Graduate, Now in Tech in London"],["DpG0sGIcegc","Emre K.","Maths in London, Monzo Internship"],["IvMcra1ww6Q","Xenia A.","IWS Student"],["jx9sLzmaCCQ","Alexandru R.","From Moldova to Top Law Schools"]];
var cards=data.map(function(v){return '<a class="vts__card" data-id="'+v[0]+'" href="https://www.youtube.com/shorts/'+v[0]+'" target="_blank" rel="noopener"><img class="vts__thumb" loading="lazy" alt="'+v[1]+'" src="https://i.ytimg.com/vi/'+v[0]+'/oar2.jpg"><span class="vts__play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"></path></svg></span><span class="vts__meta"><span class="vts__name">'+v[1]+'</span><span class="vts__role">'+v[2]+'</span></span></a>';}).join("");
sec=document.createElement("section");sec.className="vts";sec.id="iws-vts";
sec.innerHTML='<div class="vts__in"><p class="vts__eye">Real Stories</p><h2 class="vts__title">Hear It Straight From Our Students</h2><p class="vts__sub">Real students and real journeys, from first lessons to top universities and careers.</p><div class="vts__wrap"><button type="button" class="vts__nav vts__prev" aria-label="Previous"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"></path></svg></button><div class="vts__row">'+cards+'</div><button type="button" class="vts__nav vts__next" aria-label="Next"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"></path></svg></button></div></div>';
heroTop.insertAdjacentElement("afterend",sec);
}
var row=sec.querySelector(".vts__row");
sec.querySelector(".vts__prev").addEventListener("click",function(){row.scrollBy({left:-250,behavior:"smooth"});});
sec.querySelector(".vts__next").addEventListener("click",function(){row.scrollBy({left:250,behavior:"smooth"});});
[].forEach.call(sec.querySelectorAll(".vts__card"),function(c){c.addEventListener("click",function(e){e.preventDefault();if(c.querySelector("iframe"))return;var f=document.createElement("iframe");f.src="https://www.youtube.com/embed/"+c.getAttribute("data-id")+"?autoplay=1&rel=0&playsinline=1";f.allow="autoplay; encrypted-media; picture-in-picture";f.setAttribute("allowfullscreen","");c.appendChild(f);});});
sec.setAttribute("data-iws-bound","1");
return true;
}
function boot(){var ok=init();if(ok===false){var n=0,t=setInterval(function(){n++;if(init()!==false||n>25)clearInterval(t);},400);}}
if(document.readyState!=="loading")boot();else document.addEventListener("DOMContentLoaded",boot);
})();


/* ---- block 3 ---- */
(function(){
if(location.pathname.replace(/\/+$/,'')!=='/accreditations')return;
var L=[['/wp-content/uploads/2026/07/cambridge-international-education-iws-online-school.webp','Cambridge Assessment International Education'],['/wp-content/uploads/2026/06/iws-online-school-accredites-cobis.webp','COBIS'],['/wp-content/uploads/2026/06/iws-online-school-accredites-ukrlp.webp','UK Register of Learning Providers'],['/wp-content/uploads/2026/06/iws-online-school-accredites-ocn-london.webp','OCN London']];
function build(){var box=document.querySelector('.pg-hero-img');if(!box||box.querySelector('.iws-acc-grid'))return;box.classList.add('iws-acc-box');var hh=box.closest('.pg-hero');if(hh){hh.style.alignItems='center';hh.style.maxWidth='1140px';hh.style.width='100%';hh.style.margin='0 auto';}var g=document.createElement('div');g.className='iws-acc-grid';for(var i=0;i<L.length;i++){var c=document.createElement('div');c.className='iws-acc-card';var d=document.createElement('div');d.className='iws-acc-logo';d.style.backgroundImage='url("'+L[i][0]+'")';d.setAttribute('role','img');d.setAttribute('aria-label',L[i][1]);c.appendChild(d);g.appendChild(c);}box.innerHTML='';box.appendChild(g);}
if(document.readyState!=='loading')build();else document.addEventListener('DOMContentLoaded',build);
})();


/* ---- block 4 ---- */
(function(){
 function S(n,k,v){n.style.setProperty(k,v,'important');}
 function heroOf(){
  var h=document.querySelectorAll('h1'),h1=null,i;
  for(i=0;i<h.length;i++){var x=h[i];if(x.closest('.site-header')||x.closest('[data-elementor-type="header"]')||x.closest('[data-elementor-type="footer"]'))continue;if(x.closest('.e-con')){h1=x;break;}}
  if(!h1)return null;var el=h1,hero=null;while(el){if(el.classList&&el.classList.contains('e-con'))hero=el;el=el.parentElement;}return hero;
 }
 function apply(){
  var hero=heroOf();if(!hero)return;
  if(hero.classList.contains('elementor-element-e82e0f1'))return;if(hero.querySelector('.bph'))return;if(window.matchMedia('(max-width:1024px)').matches){var ph0=hero.querySelector('.ph');if(ph0){var pbim=ph0.querySelector('.ph-bg img');var psrc=pbim?(pbim.currentSrc||pbim.src||''):'';if(!psrc){var pbg=ph0.querySelector('.ph-bg');if(pbg){var mbg=(pbg.style.backgroundImage||'').match(/url\(["']?([^"')]+)/);if(mbg)psrc=mbg[1];}}if(psrc){var base=psrc.split('/').pop().split('?')[0];var ims=hero.querySelectorAll('img');for(var q=0;q<ims.length;q++){var s2=(ims[q].currentSrc||ims[q].src||'');if(!ph0.contains(ims[q])&&s2&&s2.split('/').pop().split('?')[0]===base){ims[q].style.setProperty('display','none','important');}}}hero.style.removeProperty('min-height');var ov0=hero.querySelector(':scope > .iws-hero-ov');if(ov0){ov0.style.setProperty('display','none','important');}return;}hero.style.removeProperty('min-height');var ov1=hero.querySelector(':scope > .iws-hero-ov');if(ov1){ov1.style.setProperty('display','none','important');}var bn1=hero.firstElementChild;if(bn1&&bn1.tagName==='IMG'&&bn1.style.position==='absolute'){bn1.style.setProperty('display','none','important');}return;}
  hero.classList.add('iws-hero-full');
  if(window.matchMedia('(min-width:1025px)').matches){S(hero,'min-height','100svh');}else{hero.style.removeProperty('min-height');}S(hero,'position','relative');S(hero,'overflow','hidden');
  S(hero,'display','flex');S(hero,'flex-direction','column');S(hero,'justify-content','center');
  var hh=hero.getBoundingClientRect().height,hw=hero.getBoundingClientRect().width;
  var imgs=hero.querySelectorAll('img'),banner=null,ba=0,i;
  for(i=0;i<imgs.length;i++){var im=imgs[i],r=im.getBoundingClientRect();if(r.width>=hw*0.85&&r.height>=180&&r.width*r.height>ba){banner=im;ba=r.width*r.height;}}
  if(banner){
   hero.insertBefore(banner,hero.firstChild);
   S(banner,'position','absolute');S(banner,'top','0');S(banner,'left','0');S(banner,'width','100%');S(banner,'height','100%');S(banner,'object-fit','cover');S(banner,'object-position','center 60%');S(banner,'opacity','1');S(banner,'z-index','0');S(banner,'margin','0');
   var ov=hero.querySelector(':scope > .iws-hero-ov');
   if(ov){ov.style.setProperty('display','none','important');}
   var bphEl=hero.querySelector('.bph');if(bphEl){S(bphEl,'background-color','transparent');}
   var kids=hero.children,j;
   for(j=0;j<kids.length;j++){var k=kids[j];if(k!==banner&&k!==ov){S(k,'position','relative');S(k,'z-index','2');S(k,'background-color','transparent');
    var ds=k.querySelectorAll('*');for(var m=0;m<ds.length;m++){var d=ds[m],dc=getComputedStyle(d),dr=d.getBoundingClientRect();if(dr.height>hh*0.7&&dc.backgroundColor&&dc.backgroundColor!=='rgba(0, 0, 0, 0)'){S(d,'background-color','transparent');}}
   }}
  }
 }
 function init(){apply();setTimeout(apply,500);setTimeout(apply,1400);}
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
 var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(apply,200);});
})();


/* ---- block 5 ---- */
(function(){
 var DATA={
  'Programmes':{label:'BY STAGE',ages:{'Primary School':'Ages 7 to 11','Secondary School':'Ages 11 to 14','IGCSE':'Ages 14 to 16','A Level':'Ages 16 to 18','University Foundation':'Ages 17 to 21'},feature:{title:'Three Pathways',desc:'Academy, Bridge or Foundation. Choose the level of structure your child needs.',cta:'Compare the pathways',match:'View All Pathways',url:'/pathways/'}},
  'About':{label:'THE SCHOOL',feature:{title:'Trusted & Accredited',desc:'Cambridge-accredited teaching with proven results and real parent reviews.',cta:'About IWS',match:'About Us'}},
  'How It Works':{label:'THE IWS METHOD',feature:{title:'Live, Not Recorded',desc:'Qualified teachers, small classes and a structure that fits your child.',cta:'See how we teach',match:'How We Teach'}},
  'Admissions':{label:'JOINING IWS',feature:{title:'Book a Consultation',desc:'A friendly, no-pressure chat about your child, at a time that suits you.',cta:'Book now',match:'Book a Consultation'}}
 };
 function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
 function build(){
  var menus=document.querySelectorAll('.navbar-main-menu > li.menu-item-has-children');
  if(!menus.length)return false;
  Array.prototype.forEach.call(menus,function(li){
   var top=li.querySelector(':scope > a');if(!top)return;
   var cfg=DATA[top.textContent.trim()];if(!cfg)return;
   var ul=li.querySelector(':scope > .thim-ekits-menu__dropdown');if(!ul||ul.getAttribute('data-iws-mm'))return;
   ul.setAttribute('data-iws-mm','1');ul.classList.add('iws-mm');
   var left=document.createElement('div');left.className='iws-mm-left';
   var lab=document.createElement('div');lab.className='iws-mm-label';lab.textContent=cfg.label;left.appendChild(lab);
   Array.prototype.slice.call(ul.querySelectorAll(':scope > li')).forEach(function(it){left.appendChild(it);});
   if(cfg.ages){Array.prototype.slice.call(left.querySelectorAll('li > a')).forEach(function(a){var t=a.textContent.trim();if(cfg.ages[t]){var s=document.createElement('span');s.className='iws-mm-age';s.textContent=cfg.ages[t];a.appendChild(s);}});}
   var f=cfg.feature,href=f.url||'#';
   Array.prototype.slice.call(left.querySelectorAll('li > a')).forEach(function(a){if(a.textContent.trim().replace(/^\u2192\s*/,'')===f.match)href=f.url||a.getAttribute('href')||'#';});
   var feat=document.createElement('div');feat.className='iws-mm-feature';
   feat.innerHTML='<span class="iws-mm-f-title">'+esc(f.title)+'</span><span class="iws-mm-f-desc">'+esc(f.desc)+'</span><a class="iws-mm-f-cta" href="'+href+'">'+esc(f.cta)+' <span>\u2192</span></a>';
   ul.appendChild(left);ul.appendChild(feat);
  });
  return true;
 }
 function init(){if(!build()){setTimeout(build,600);setTimeout(build,1500);}}
 if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();


/* ---- block 6 ---- */
(function(){
var R={
 AT:{s:5,a:'AT',n:'Ayşe T.',r:'Parent · Turkey',q:'To be honest, at first I was scared, online school sounded risky. The team patiently answered my questions, and after a month my son was opening his lessons without me reminding him. The biggest change is his English: before he said “I understand but I cannot speak”, now he speaks. He makes mistakes, but he speaks.'},
 MR:{s:5,a:'MR',n:'Mariana R.',r:'Parent · Brazil',q:'My daughter is a tennis player, so normal school was always difficult, training, travel, tiredness. The way IWS is organised makes sense for our life. She loves that lessons are live with a real teacher, and I love that she can revisit recordings when she misses something.'},
 LP:{s:4,a:'LP',n:'Laura P.',r:'Parent · United Kingdom',q:'My son came to IWS after a very rough time, anxiety, missing more days than he attended. The teachers were kind without letting him hide, and that balance mattered. After a few weeks he started joining lessons without me pushing. He is learning again and not waking up in panic.'},
 NC:{s:5,a:'NC',n:'Natalia C.',r:'Parent · Moldova',q:'We wanted to keep our daughter at home but still give her a real international education, teachers, subjects and routine. At first she was shy because other students spoke faster, but the teachers gave her time. Now she talks about university in the UK, not as a dream, but as something she can prepare for.'},
 CM:{s:4,a:'CM',n:'Cristina M.',r:'Parent · Romania',q:'My son is clever but was bored in normal school, and we wanted a British curriculum for university later. At first I checked on him a lot, but he became more responsible. His favourite is Business Studies; he even talks about it at dinner. He also loves that classmates come from all over the world.'},
 YS:{s:4,a:'YS',n:'Yuki S.',r:'Student · Japan',q:'I wanted a British education but I live in Japan, and at first I was worried about speaking English in class. The teachers were patient; once I gave a very short answer and the teacher helped me say it better, so I tried more. It made me more independent, and I feel connected to other students too.'},
 NV:{s:5,a:'NV',n:'Nicha V.',r:'Student · Thailand',q:'I used to think online school meant watching videos alone, but I wanted real classmates. My first week I was very quiet about my English. Then a teacher asked my opinion and nobody laughed, so I started to speak more. IWS helped my confidence, especially speaking and presentations.'},
 DK:{s:5,a:'DK',n:'Daniel K.',r:'Student · South Africa',q:'I needed more flexibility, but honestly I also needed help getting organised. At IWS the lessons are clear and I always knew what was coming and what to catch up on. The teachers speak to you like you are old enough to take responsibility. Step by step, IWS made me more serious about my future.'},
 KEI:{s:5,a:'K',n:'Kei',r:'Student · Year 10, IGCSE',q:'IWS has really helped me be academically confident while giving me the time to dance. The community is online, but it is still really connected and supportive.'},
 AG:{s:5,a:'AG',n:'Arnav G.',r:'Student · India',q:'I have made good friends and met teachers who take the time to make sure everything is as clear as possible, and who are always ready to help. I have really enjoyed the interactive learning and working as a team with my classmates.'}
};
var MAP={'35010':['AT','LP','NV','NC'],'35009':['CM','AT','NC','YS'],'35013':['KEI','CM','DK','MR'],'35012':['NC','DK','AG','MR'],'35011':['NC','YS','NV','CM']};
function build(){
 var m=document.body.className.match(/page-id-([0-9]+)/);if(!m)return;
 var keys=MAP[m[1]];if(!keys)return;
 /* Scoped to the page body. This used to scan the whole document, so on a page
    with no heading of its own it matched the mega-menu feature card's
    <h3>What families say</h3> in the HEADER, then deleted that card's
    siblings and injected the review carousel into the dropdown. Excluding
    the header, nav and footer explicitly rather than relying on <main>,
    because on this theme the footer sits INSIDE <main>. */
 var label=[].slice.call(document.querySelectorAll('h2,h3,h4,div,p,span')).find(function(e){
   if(e.closest('#masthead')||e.closest('.iws-nv')||e.closest('.thim-ekit__footer')||e.closest('.iws-ft')) return false;
   return e.children.length===0 && /what (parents|students|families) say/i.test((e.textContent||'').trim()) && (e.textContent||'').trim().length<32;
 });
 var container;if(label){container=label.parentElement;if(container.querySelector('.iws-pr'))return;[].slice.call(container.children).forEach(function(c){if(c!==label)c.remove();});}else{if(document.querySelector('.iws-pr-section'))return;var faqH=[].slice.call(document.querySelectorAll('h2,h3')).find(function(e){return /your questions|questions, answered|frequently asked/i.test((e.textContent||'').trim());});var faqSec=faqH?faqH.closest('.e-con.e-parent'):null;if(!faqSec)return;var secEl=document.createElement('div');secEl.className='iws-pr-section';var hd=document.createElement('div');hd.className='iws-pr-head';hd.textContent='What Families Say about IWS';secEl.appendChild(hd);faqSec.parentNode.insertBefore(secEl,faqSec);container=secEl;}
 var pr=document.createElement('div');pr.className='iws-pr';
 var vp=document.createElement('div');vp.className='iws-pr-vp';
 var track=document.createElement('div');track.className='iws-pr-track';
 keys.forEach(function(k){var d=R[k];if(!d)return;var slide=document.createElement('div');slide.className='iws-pr-slide';slide.innerHTML='<div class="iws-pr-card"><div class="iws-pr-stars">'+Array(d.s+1).join('★')+'</div><p class="iws-pr-q">“'+d.q+'”</p><div class="iws-pr-who"><span class="iws-pr-av">'+(d.a||'•')+'</span><div class="iws-pr-nm"><strong>'+d.n+'</strong><small>'+d.r+'</small></div></div></div>';track.appendChild(slide);});
 vp.appendChild(track);pr.appendChild(vp);
 var dots=document.createElement('div');dots.className='iws-pr-dots';
 var n=track.children.length,idx=0,timer;
 function go(i){idx=(i+n)%n;track.style.transform='translateX(-'+(idx*100)+'%)';for(var j=0;j<dots.children.length;j++){var dj=dots.children[j];dj.className='iws-pr-dot'+(j===idx?' on':'');/* className is reassigned wholesale above, so aria-current is re-set here rather than once at build time. */dj.setAttribute('aria-current',j===idx?'true':'false');}}
 function restart(){clearInterval(timer);timer=setInterval(function(){go(idx+1);},5500);}
 for(var i=0;i<n;i++){(function(i){var b=document.createElement('button');b.className='iws-pr-dot'+(i===0?' on':'');/* a dot has no text, so it needs an accessible name. type=button keeps it out of any enclosing form. */b.type='button';b.setAttribute('aria-label','Show review '+(i+1)+' of '+n);b.setAttribute('aria-current',i===0?'true':'false');b.addEventListener('click',function(){go(i);restart();});dots.appendChild(b);})(i);}
 pr.appendChild(dots);container.appendChild(pr);
 if(n>1)timer=setInterval(function(){go(idx+1);},5500);
 var x0=null;vp.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});vp.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40){go(idx+(dx<0?1:-1));restart();}x0=null;},{passive:true});
 pr.addEventListener('mouseenter',function(){clearInterval(timer);});pr.addEventListener('mouseleave',restart);
}
function boot(){build();setTimeout(build,500);setTimeout(build,1300);}
if(document.readyState!=="loading")boot();else document.addEventListener('DOMContentLoaded',boot);
})();


/* ---- block 8 ---- */
(function(){
function init(){
 var tracks=[].slice.call(document.querySelectorAll(".track"));
 var track=tracks.filter(function(t){return t.querySelectorAll(".slide").length>=3;})[0];
 if(!track)return false;
 var vp=track.closest(".vp")||track.parentElement;
 if(!vp||vp.dataset.iwsSwipe)return true;
 var root=track.closest(".e-con")||document;
 var next=root.querySelector(".nav.next"), prev=root.querySelector(".nav.prev");
 if(!next&&!prev)return false;
 vp.dataset.iwsSwipe="1";
 var x0=null,y0=null;
 vp.addEventListener("touchstart",function(e){var t=e.touches[0];x0=t.clientX;y0=t.clientY;},{passive:true});
 vp.addEventListener("touchend",function(e){if(x0==null)return;var t=e.changedTouches[0];var dx=t.clientX-x0,dy=t.clientY-y0;if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){if(dx<0){next&&next.click();}else{prev&&prev.click();}}x0=null;},{passive:true});
 return true;
}
function boot(){if(init())return;var n=0,iv=setInterval(function(){if(init()||++n>20)clearInterval(iv);},500);}
if(document.readyState!=="loading")boot();else document.addEventListener("DOMContentLoaded",boot);
})();


/* ---- block 9 ---- */
(function(){
function slugFor(t){var map={'milos':'milos-l','georgiy':'georgiy-g','maksim':'maksim-b','peter':'peter-g','kei':'kei-y','adrian':'adrian-r','alexandru':'alexandru-r','aydin':'aydin-t','emre':'emre-k'};t=(t||'').toLowerCase();for(var k in map){if(t.indexOf(k)===0)return map[k];}return null;}
function firstName(t){return (t||'').trim().split(/\s+/)[0];}
function add(){
 if(document.querySelector('.iws-ss-gridsec'))return;
 Array.prototype.forEach.call(document.querySelectorAll('.ach-grid .ac'),function(c){
  if(c.querySelector('.iws-ss-btn'))return;
  var h=c.querySelector('h4');if(!h)return;
  var s=slugFor(h.textContent);if(!s)return;
  var a=document.createElement('a');a.className='iws-ss-btn';a.href='/student-stories/'+s+'/';a.textContent="Read "+firstName(h.textContent)+"'s story";a.style.cssText='margin-top:16px;display:inline-flex;align-items:center;gap:9px;color:#fff;font-size:14px;font-weight:700;padding:12px 22px;border-radius:10px;text-decoration:none;background:linear-gradient(180deg,#0067E0,#0a5cce);border:1px solid rgba(255,255,255,.14);box-shadow:0 8px 20px rgba(10,60,160,.3)';a.style.setProperty('background-image','linear-gradient(180deg,#0067E0,#0a5cce)','important');
  c.appendChild(a);
 });
 var grid=document.querySelector('.ach-grid');if(grid&&!document.getElementById('iws-ss-viewall')){var w=document.createElement('div');w.id='iws-ss-viewall';w.style.cssText='text-align:center;margin-top:34px';var va=document.createElement('a');va.href='/student-stories/';va.innerHTML='View all student stories <span>→</span>';va.style.cssText='display:inline-flex;align-items:center;gap:12px;color:#fff;font-size:16px;font-weight:700;padding:17px 40px;border-radius:16px;text-decoration:none;border:1px solid rgba(122,150,255,0.35);border-bottom:3px solid #D97706;box-shadow:rgba(11,26,110,0.3) 0px 12px 28px';va.style.setProperty('background-image','linear-gradient(165deg,rgb(11,26,110) 0%,rgb(12,47,168) 100%)','important');w.appendChild(va);grid.parentElement.appendChild(w);}
 
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',add);}else{add();}
setTimeout(add,800);
})();


/* ==== migrated out of WPCode snippet 36004 on 28 Jul 2026 ====
 * The vendor intlTelInput <link> and <script defer src> stay in the snippet.
 * These blocks run from the footer, before the deferred vendor script, exactly as
 * they did inline; the phone-field init carries its own retry interval for that.
 */


/* ---- 36004 block 2 ---- */
/* utils.js (254KB) deferred to first focus of the phone field (30 Jul 2026), instead
 * of loading at init. utilsScript is deliberately left OUT of the intlTelInput()
 * options below -- passing it there makes the plugin fetch it immediately/on window
 * load, which is the eager behaviour being removed. window.intlTelInputGlobals.loadUtils()
 * is the library's own public lazy-load entry point (same file it would have fetched
 * anyway), gated behind {once:true} so it fires at most once per field.
 * The submit fallback below is UNCHANGED and is exactly what protects the lead if
 * utils has not finished loading yet: iti.getNumber() returns emptyish without utils,
 * so the manual "+dialCode+digits" reconstruction runs instead, using only
 * getSelectedCountryData() (no dependency on utils.js at all). That path is what makes
 * deferring safe even if a family focuses the field and submits within milliseconds. */
(function(){var UTILS_PATH="/wp-content/themes/edusmart-child/assets/vendor/intl-tel-input/js/utils.js";function initITI(){var inp=document.querySelector('input[name="parent-phone"]');if(!inp||inp.getAttribute("data-iti")||!window.intlTelInput)return;inp.setAttribute("data-iti","1");var iti=window.intlTelInput(inp,{initialCountry:"gb",preferredCountries:["gb","us","tr","ae","de","fr"],separateDialCode:true});inp.addEventListener("focus",function(){try{window.intlTelInputGlobals.loadUtils(UTILS_PATH);}catch(e){}},{once:true});var form=inp.closest("form");if(form){form.addEventListener("submit",function(){try{var n=iti.getNumber();if(!n){var d=iti.getSelectedCountryData();if(d&&d.dialCode&&inp.value)n="+"+d.dialCode+inp.value.replace(/[^0-9]/g,"").replace(/^0+/,"");}if(n)inp.value=n;}catch(e){}},true);}}var c=0;var t=setInterval(function(){initITI();c++;var d=document.querySelector('input[name="parent-phone"]');if(c>25||(d&&d.getAttribute("data-iti")))clearInterval(t);},400);})();


/* ---- 36004 block 3 ---- */
(function(){function s(){var t=document.querySelector('.bkt2__tab[data-tab="cal"]');document.body.classList.toggle("iws-calwide",!!(t&&t.classList.contains("is-active")));}document.addEventListener("click",function(e){if(e.target.closest(".bkt2__tab"))setTimeout(s,40);});if(document.readyState!=="loading")s();else document.addEventListener("DOMContentLoaded",s);window.addEventListener("load",s);})();


/* ---- 36004 block 4 ---- */
(function(){
function dark(c){var m=c&&c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);if(!m)return false;var a=m[4]===undefined?1:parseFloat(m[4]);if(a<0.5)return false;var l=0.299*+m[1]+0.587*+m[2]+0.114*+m[3];return l<115;}
function firstBig(){var s=document.querySelector('.hp-hero');if(s)return s;var els=document.querySelectorAll('.elementor-section, .e-con, section');for(var i=0;i<els.length&&i<10;i++){if(els[i].offsetHeight>200)return els[i];}return null;}
function hasHero(){if(document.querySelector('.hp-hero, section.hero, .ph-in'))return true;var el=firstBig();if(!el)return false;var cs=getComputedStyle(el);if(cs.backgroundImage&&cs.backgroundImage!=='none')return true;if(dark(cs.backgroundColor))return true;var k=el.querySelectorAll('*');for(var i=0;i<k.length&&i<8;i++){var s=getComputedStyle(k[i]);if(s.backgroundImage&&s.backgroundImage!=='none')return true;if(dark(s.backgroundColor))return true;}return false;}
function init(){
 if(!document.body)return;
 var iL=/\/(privacy-policy|cookie-policy|terms-conditions|complaints-procedure|safeguarding-policy|contact-us|enquiry-received|iws-lead-block-global-source)\/?$/.test(location.pathname)||/(^|\s)(blog|single-post|archive|search|category|tag)(\s|$)/.test(document.body.className)||!!document.querySelector('.iws-lighthdr');if(iL)document.body.classList.add('iws-legalhdr');var on=!document.body.classList.contains('error404')&&!iL&&hasHero();
 
 if(!on){document.body.classList.add('iws-legalhdr');return;}
 document.body.classList.add('iws-transparent-hero');
 var h=document.querySelector('.site-header');
 if(!h)return;
 function u(){ if(window.pageYOffset>80){h.classList.add('iws-solid');}else{h.classList.remove('iws-solid');} }
 window.addEventListener('scroll',u,{passive:true});
 u();
}
if(document.readyState!=='loading'){init();}else{document.addEventListener('DOMContentLoaded',init);}
})();


/* ---- 36004 block 6 ---- */
(function(){
if(!/\/fees\/?$/.test(location.pathname))return;
function add(){
if(document.getElementById('iws-fee-compare'))return;
var h=[].slice.call(document.querySelectorAll('h2')).filter(function(x){return /Flexible Plans/i.test(x.textContent);})[0];
if(!h)return;
var sec=h;while(sec&&sec.parentElement&&sec.parentElement!==document.body&&sec.parentElement!==document.documentElement&&sec.parentElement.offsetWidth<1290){sec=sec.parentElement;}
if(!sec)return;
var s=document.createElement('section');s.id='iws-fee-compare';
s.innerHTML='<div class="ifc-in"><p class="ifc-eyebrow">Compare at a glance</p><h2 class="ifc-h">Three Plans, One Clear Progression</h2><div class="ifc-tw"><table class="ifc-table"><thead><tr><th></th><th>Foundation</th><th class="ifc-pop">Bridge<span>Most popular</span></th><th>Academy</th></tr></thead><tbody><tr><th>Learning style</th><td>Self-paced, fully recorded</td><td>Live &amp; recorded blend</td><td>Full live timetable</td></tr><tr><th>Materials &amp; platform</th><td>Included</td><td>Included</td><td>Included</td></tr><tr><th>Coaching &amp; reporting</th><td>Coach check-ins &amp; reports</td><td>Regular coaching &amp; pastoral</td><td>Dedicated coaching &amp; reporting</td></tr><tr><th>Admissions guidance</th><td>Standard</td><td>Priority</td><td>Priority</td></tr><tr><th>School community</th><td>-</td><td>-</td><td>House membership</td></tr></tbody></table></div><p class="ifc-note">Every plan includes live qualified teacher support, full platform access and no hidden costs. Your adviser will tailor the right plan to your child.</p></div>';
sec.parentNode.insertBefore(s,sec.nextSibling);
}
if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
setTimeout(add,900);
})();


/* ---- 36004 block 7 ---- */
(function(){
if(!/\/faq\/?$/.test(location.pathname))return;
function add(){
if(document.getElementById('iws-faqnav'))return;
var fa=[].slice.call(document.querySelectorAll('h2')).filter(function(x){return /Find Your Answer/i.test(x.textContent);})[0];
if(!fa)return;
var cats=[].slice.call(document.querySelectorAll('h3')).filter(function(h){return /Recognition|Learning & Lessons|Admissions & Fees|University & Results|Community & Well/i.test(h.textContent);});
if(cats.length<3)return;
var labels=['Recognition','Learning','Admissions & Fees','University','Community'];
cats.forEach(function(c,i){if(!c.id)c.id='iws-faqcat-'+i;});
var nav=document.createElement('div');nav.id='iws-faqnav';
cats.forEach(function(c,i){var a=document.createElement('a');a.textContent=labels[i]||c.textContent.trim();a.setAttribute('data-t',c.id);nav.appendChild(a);});
var fb=fa;while(fb&&fb.parentElement&&fb.parentElement!==document.body&&fb.parentElement!==document.documentElement&&fb.parentElement.offsetWidth<1000){fb=fb.parentElement;}
fb.parentNode.insertBefore(nav,fb.nextSibling);
nav.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var t=document.getElementById(a.getAttribute('data-t'));if(t){var y=t.getBoundingClientRect().top+window.pageYOffset-100;window.scrollTo({top:y,behavior:'smooth'});}});
}
if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
setTimeout(add,900);
})();


/* ---- 36004 block 8 ---- */
(function(){
if(!/\/reviews\/?$/.test(location.pathname))return;
function cls(t){t=t.toLowerCase();
if(/tennis|athlete|training|dance|sport|football|player|swim/.test(t))return 'ath';
if(/university|ucas|degree|a level/.test(t))return 'uni';
if(/japan|abroad|expat|international|live in|speaking english|my english|english in class|relocat/.test(t))return 'intl';
if(/scared|anxiety|anxious|nervous|rough time|missing more days|worried|risky/.test(t))return 'anx';
return 'flex';}
function add(){
if(document.getElementById('iws-revfilter'))return;
var cards=[].slice.call(document.querySelectorAll('.rc'));
if(cards.length<4)return;
var grid=cards[0].parentElement;
cards.forEach(function(c){c.setAttribute('data-seg',cls(c.innerText));});
var segs=[['all','All'],['anx','Anxiety & confidence'],['ath','Athletes & performers'],['intl','International families'],['uni','University-bound'],['flex','Flexible & independent']];
var bar=document.createElement('div');bar.id='iws-revfilter';
segs.forEach(function(s,i){var b=document.createElement('button');b.textContent=s[1];b.setAttribute('data-s',s[0]);if(i===0)b.className='on';bar.appendChild(b);});
grid.parentNode.insertBefore(bar,grid);
bar.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var s=b.getAttribute('data-s');[].slice.call(bar.children).forEach(function(x){x.classList.toggle('on',x===b);});grid.classList.toggle('iws-filtering',s!=='all');cards.forEach(function(c){var sh=(s==='all'||c.getAttribute('data-seg')===s);c.classList.toggle('iws-rc-hide',!sh);});});
}
if(document.readyState!=='loading')add();else document.addEventListener('DOMContentLoaded',add);
setTimeout(add,900);
})();


/* ---- 36004 block 9 ---- */
(function(){
if(!/\/blog\/?$/.test(location.pathname))return;
function fix(){
var sub=document.querySelector('.top_heading');
if(sub){var w=document.createTreeWalker(sub,NodeFilter.SHOW_TEXT,null);var n;while(n=w.nextNode()){if(/unicorn/i.test(n.nodeValue)){n.nodeValue='Guides and insight for families exploring British online education: admissions, exams, university pathways and life at IWS.';}}}
var pills=[].slice.call(document.querySelectorAll('.content-area a,.content-area li')).filter(function(a){var r=parseFloat(getComputedStyle(a).borderRadius)||0;return r>=20&&a.offsetWidth>90&&a.offsetWidth<480&&a.offsetHeight<90;});
pills.forEach(function(p){p.style.borderRadius='8px';});
}
if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
setTimeout(fix,700);
})();


/* ---- 36004 block 10 ---- */
(function(){
if(!/\/fees\/?$/.test(location.pathname))return;
function fix(){
var ps=[].slice.call(document.querySelectorAll('p')).filter(function(e){return /Exact fees are confirmed on a consultation/i.test(e.textContent);});
var pe=ps[ps.length-1];
if(!pe)return;
pe.style.setProperty('max-width','760px','important');
pe.style.setProperty('margin','36px auto 44px','important');
pe.style.setProperty('text-align','center','important');
}
if(document.readyState!=='loading')fix();else document.addEventListener('DOMContentLoaded',fix);
setTimeout(fix,800);
})();


/* ---- 36004 block 11 ---- */
(function(){
function lighten(s,f){return s.replace(/rgba\(([^)]+)\)/g,function(m,inner){var p=inner.split(',');if(p.length===4){var a=parseFloat(p[3]);if(!isNaN(a)){a=Math.max(0,Math.min(1,a*f));p[3]=' '+a.toFixed(2);}}return 'rgba('+p.join(',')+')';});}
function run(){
[].slice.call(document.querySelectorAll('.ph')).forEach(function(e){if(e.dataset.iwsLit)return;var bi=getComputedStyle(e).backgroundImage;if(/gradient/.test(bi)&&/rgba\(/.test(bi)&&/url\(/.test(bi)){e.style.backgroundImage=lighten(bi,0.62);e.dataset.iwsLit='1';}else if(bi.indexOf('url(')===-1){var bc=getComputedStyle(e).backgroundColor;if(/10, ?23, ?118/.test(bc)||/10, ?23, ?118/.test(bi)){e.style.backgroundImage='linear-gradient(158deg,#0A1776 0%,#0067E0 100%)';e.dataset.iwsLit='1';}}});
}
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
setTimeout(run,500);
})();


/* ---- 36004 block 12 ---- */
(function(){var IWSBOOKCALL=1;var p=location.pathname;if(!/\/(contact-us|book-a-consultation)\/?$/.test(p))return;function go(){var tabs=document.querySelectorAll(".bkt2__tab");if(!tabs.length)return false;var bc=null;[].slice.call(tabs).forEach(function(t){if(/book a call/i.test(t.textContent))bc=t;});if(!bc)return false;if(bc.className.indexOf("is-active")<0)bc.click();return true;}var n=0,iv=setInterval(function(){n++;if(go()||n>40)clearInterval(iv);},150);if(document.readyState!=="loading")go();else document.addEventListener("DOMContentLoaded",go);})();


/* ---- 36004 block 13 ---- */
(function(){
  function init(){
    var form=document.querySelector(".wpcf7-form");
    if(!form)return;
    var s1=form.querySelector(".iwsf-step[data-step=\"1\"]");
    var s2=form.querySelector(".iwsf-step[data-step=\"2\"]");
    var next=form.querySelector(".iwsf-next");
    var back=form.querySelector(".iwsf-back");
    var pi=form.querySelectorAll(".iwsf-pi");
    if(!s1||!s2||!next)return;
    function go(step){
      if(step===2){s1.hidden=true;s2.hidden=false;if(pi[0]){pi[0].classList.remove("is-on");pi[0].classList.add("is-done");}if(pi[1])pi[1].classList.add("is-on");}
      else{s2.hidden=true;s1.hidden=false;if(pi[0]){pi[0].classList.remove("is-done");pi[0].classList.add("is-on");}if(pi[1])pi[1].classList.remove("is-on");}
      try{form.scrollIntoView({behavior:"smooth",block:"start"});}catch(e){}
    }
    function badIn(sec){
      var els=sec.querySelectorAll("input,select,textarea");
      for(var i=0;i<els.length;i++){
        var el=els[i];
        var rq=el.required||el.getAttribute("aria-required")==="true"||/wpcf7-validates-as-required/.test(el.className);
        if(rq){
          var val=(el.value||"").trim();
          if(!val)return el;
          if((el.type==="number"||el.type==="email")&&!el.checkValidity())return el;
        }
      }
      return null;
    }
    next.addEventListener("click",function(){
      var b=badIn(s1);
      if(b){if(b.reportValidity){try{b.reportValidity();}catch(e){}}b.focus();return;}
      go(2);
    });
    if(back)back.addEventListener("click",function(){go(1);});
    document.addEventListener("wpcf7invalid",function(ev){
      if(ev.target!==form)return;
      if(form.querySelector(".iwsf-step[data-step=\"1\"] .wpcf7-not-valid"))go(1);
    },false);
  }
  if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
})();


/* ==========================================================================
   The closed mobile drawer must not be in the tab order. 1 Aug 2026.

   Measured at 375px with the drawer SHUT: 25 focusable elements at
   left:-310px. The drawer is moved off-canvas with a transform, which hides it
   visually but leaves every link focusable, so a keyboard user tabs through 25
   invisible destinations before reaching the page (WCAG 2.4.3, 2.1.1).

   `inert` removes the subtree from focus, from the accessibility tree and from
   pointer events in one attribute, which is exactly the semantic wanted here.
   It is applied ONLY while the drawer is closed and ONLY at the widths where
   it is off-canvas, so the desktop menu is never affected.

   State is re-evaluated on toggle, on resize and on the class mutation the
   theme uses to open the drawer, because the theme owns the open/close and we
   are observing it rather than replacing it.
   ========================================================================== */
( function () {
	'use strict';

	var MOBILE_MAX = 1024;   /* the width at which the theme goes off-canvas */

	function drawer() {
		return document.querySelector( 'ul.navbar-main-menu' );
	}

	/* Open state is whatever the theme says it is: the body/holder carries an
	   "open"/"active" class. Falling back to geometry keeps this correct even
	   if the theme renames that class. */
	function isOpen( el ) {
		if ( document.body.className.match( /(^|\s)(mobile-)?menu-open|nav-open|offcanvas-open/ ) ) {
			return true;
		}
		var r = el.getBoundingClientRect();
		return r.left >= 0 && r.right <= window.innerWidth + 1;
	}

	function apply() {
		var el = drawer();
		if ( ! el ) { return; }

		var offCanvas = window.innerWidth <= MOBILE_MAX;
		var shouldInert = offCanvas && ! isOpen( el );

		if ( shouldInert === el.hasAttribute( 'inert' ) ) { return; }

		if ( shouldInert ) {
			el.setAttribute( 'inert', '' );
			el.setAttribute( 'aria-hidden', 'true' );
		} else {
			el.removeAttribute( 'inert' );
			el.removeAttribute( 'aria-hidden' );
		}

		/* Browsers without inert support: take the links out of the tab order
		   by hand so the defect is fixed there too. */
		if ( ! ( 'inert' in HTMLElement.prototype ) ) {
			var focusable = el.querySelectorAll( 'a[href],button,input,select,textarea,[tabindex]' );
			for ( var i = 0; i < focusable.length; i++ ) {
				if ( shouldInert ) {
					if ( ! focusable[ i ].hasAttribute( 'data-iws-tab' ) ) {
						focusable[ i ].setAttribute( 'data-iws-tab', focusable[ i ].getAttribute( 'tabindex' ) || '' );
					}
					focusable[ i ].setAttribute( 'tabindex', '-1' );
				} else {
					var prev = focusable[ i ].getAttribute( 'data-iws-tab' );
					if ( prev ) { focusable[ i ].setAttribute( 'tabindex', prev ); }
					else { focusable[ i ].removeAttribute( 'tabindex' ); }
				}
			}
		}
	}

	function init() {
		apply();
		window.addEventListener( 'resize', apply, { passive: true } );
		/* The theme toggles a class rather than firing an event, so watch it. */
		if ( 'MutationObserver' in window ) {
			new MutationObserver( apply ).observe( document.body, { attributes: true, attributeFilter: [ 'class' ] } );
			var el = drawer();
			if ( el ) {
				new MutationObserver( apply ).observe( el, { attributes: true, attributeFilter: [ 'class', 'style' ] } );
			}
		}
		/* A click on the burger changes state a frame later. */
		document.addEventListener( 'click', function ( e ) {
			if ( e.target.closest && e.target.closest( '.navbar-toggle, .menu-toggle, [class*="burger"]' ) ) {
				setTimeout( apply, 60 );
				setTimeout( apply, 400 );
			}
		}, true );
	}

	if ( document.readyState !== 'loading' ) { init(); }
	else { document.addEventListener( 'DOMContentLoaded', init ); }
}() );


/* ══════════════════════════════════════════════════════════════════════════
   .iwsld controller — the capture-first lead journey. 2 Aug 2026.
   Progressive enhancement only: with JS off, the form still submits and CF7
   shows its own confirmation; step 2 is an enhancement, not a gate, so no
   content is ever hidden waiting for script (the invisible-content class).

   Step 2 fires on `wpcf7mailsent`, CF7's success event. On staging the guard
   short-circuits wp_mail with TRUE (patched 2 Aug, was FALSE) precisely so
   this event still fires while nothing sends and the Salesforce POST is
   blocked; on live it is the real success signal, so the conversion event
   GTM listens for is unchanged.

   Calendly prefill: name/email are appended to data-url BEFORE consent is
   granted, so when Complianz activates the widget the URL is already
   complete. Snippet 36984 has by then appended utm/gclid the same way.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
	'use strict';

	document.addEventListener( 'wpcf7mailsent', function ( ev ) {
		var box = ev.target && ev.target.closest ? ev.target.closest( '.iwsld' ) : null;
		if ( ! box ) { return; }
		var s1 = box.querySelector( '.iwsld__s1' );
		var s2 = box.querySelector( '.iwsld__s2' );
		if ( ! s1 || ! s2 ) { return; }

		var first = '', email = '';
		( ( ev.detail && ev.detail.inputs ) || [] ).forEach( function ( i ) {
			if ( i.name === 'parent-first-name' ) { first = i.value; }
			if ( i.name === 'your-email' )        { email = i.value; }
		} );

		var who = box.querySelector( '.iwsld__who' );
		if ( who && first ) { who.textContent = ', ' + first; }

		var cal = box.querySelector( '.calendly-inline-widget' );
		if ( cal && ! cal.getAttribute( 'data-iwsname' ) ) {
			cal.setAttribute( 'data-iwsname', '1' );
			var u = cal.getAttribute( 'data-url' ) || '';
			var add = [];
			if ( first ) { add.push( 'name=' + encodeURIComponent( first ) ); }
			if ( email ) { add.push( 'email=' + encodeURIComponent( email ) ); }
			if ( add.length ) {
				cal.setAttribute( 'data-url', u + ( u.indexOf( '?' ) > -1 ? '&' : '?' ) + add.join( '&' ) );
			}
		}

		s1.hidden = true;
		s2.hidden = false;
		box.classList.add( 'is-2' );
		var h = box.querySelector( '.iwsld__thanks' );
		if ( h ) { h.setAttribute( 'tabindex', '-1' ); h.focus(); }

		/* GTM's Wordpress_FormSubmission conversion (trigger 60, read from the
		   live container 7 Aug 2026) is an Element Visibility trigger on
		   .wpcf7-response-output: >=50% of the node on screen, text containing
		   "Thank you for your message.". Hiding s1 above removes CF7's success
		   message from rendering in the same task CF7 writes it, so it never
		   paints and the conversion never fires (zero Google Ads conversions
		   4-7 Aug while Salesforce kept receiving the leads). Re-home the SAME
		   node inside the visible step 2: the trigger's CSS selector and text
		   filter match unchanged. Deferred and retried because CF7 sets the
		   message text in the same promise chain that dispatches this event,
		   and the middleware order differs between CF7 builds. Outside the
		   .wpcf7 wrapper none of CF7's scoped styles apply, so the node
		   renders as a plain visible line; the inline margin is the only
		   styling it needs. */
		var roTries = 0;
		( function iwsldRehome() {
			var ro = box.querySelector( '.wpcf7-response-output' );
			if ( ro && ro.textContent.replace( /\s/g, '' ) !== '' && ! s2.contains( ro ) ) {
				ro.style.margin = '10px 0 0';
				ro.style.fontSize = '14px';
				if ( h && h.parentNode ) { h.parentNode.insertBefore( ro, h.nextSibling ); }
				else { s2.insertBefore( ro, s2.firstChild ); }
				return;
			}
			if ( ro && s2.contains( ro ) ) { return; }
			if ( ++roTries < 10 ) { setTimeout( iwsldRehome, 60 ); }
		} )();
	}, false );

	/* One action, not two. Until 7 Aug 2026 "Pick a time now" only unhid the
	   calendar WRAPPER, while the Complianz consent grant and the widget.js
	   injection lived on the separate ghost button below it. A parent who
	   clicked the primary button first got an empty box:
	   Calendly_CalendarViewed fell from ~108/day to ~2/day the week the
	   journey shipped. Either control now performs the whole sequence.
	   Every step is idempotent, so repeat clicks and mixed orders are safe.
	   Consent notes: cmplz_set_service_consent is the service-specific grant
	   (the button's own .cmplz-accept-service class does the same when
	   Complianz's handler wins the race); injecting widget.js after that
	   grant is consent-clean, and widget.js auto-initialises every
	   .calendly-inline-widget[data-url] it finds. */
	function iwsldActivateCalendly( box ) {
		try { if ( window.cmplz_set_service_consent ) { window.cmplz_set_service_consent( 'calendly', true ); } } catch ( err ) {}
		try { if ( window.cmplz_enable_category ) { window.cmplz_enable_category( '', 'calendly' ); } } catch ( err ) {}
		if ( ! document.querySelector( 'script[src*="assets.calendly.com"]' ) ) {
			var cs = document.createElement( 'script' );
			cs.src = 'https://assets.calendly.com/assets/external/widget.js';
			cs.async = true;
			document.head.appendChild( cs );
		}
		var c = box.querySelector( '.iwsld__consent' );
		if ( c ) { c.hidden = true; }
		var w = box.querySelector( '.iwsld__calwrap' );
		if ( w ) { w.hidden = false; }
	}

	document.addEventListener( 'click', function ( e ) {
		if ( ! e.target || ! e.target.closest ) { return; }
		/* Complianz's own notice button ("Accept cookies to load this
		   content") unblocks the script but knows nothing about our hidden
		   wrapper, so it must run the same sequence or it strands the user
		   on a blank card. */
		var t = e.target.closest( '[data-iwsld], .iwsld .cmplz-accept-service, .iwsld .cmplz-blocked-content-notice' );
		if ( ! t ) { return; }
		var box = t.closest( '.iwsld' );
		if ( ! box ) { return; }
		var role = t.getAttribute( 'data-iwsld' );
		if ( role === 'cal' || role === 'consent' || ! role ) {
			iwsldActivateCalendly( box );
		}
	} );
})();


/* /term-dates/: where are we in the year. The dates are server-rendered; this
   only adds the "you are here" line, so nothing is lost without JavaScript. */
(function(){
  var wrap = document.querySelector('.iws-ip .ipy'); if(!wrap) return;
  var cards = wrap.querySelectorAll('.ipy__card');
  var live  = document.querySelector('.ipy__live');
  var today = new Date(); today.setHours(0,0,0,0);
  var DAYMS = 86400000, done = false;

  function d(s){ var p = s.split('-'); return new Date(+p[0], +p[1]-1, +p[2]); }

  for (var i = 0; i < cards.length; i++){
    var c = cards[i], a = d(c.dataset.start), b = d(c.dataset.end);
    if (today >= a && today <= b){
      var wk = Math.floor((today - a) / (DAYMS * 7)) + 1;
      var n  = c.querySelector('.ipy__now');
      n.textContent = 'We are in week ' + wk + ' of ' + c.dataset.weeks + '.';
      n.hidden = false;
      if (live){ live.textContent = 'Week ' + wk + ' of ' + c.dataset.weeks +
                                    ', ' + c.querySelector('.ipy__name').textContent;
                 live.hidden = false; }
      done = true; break;
    }
  }
  /* Not inside a term: count down to the NEXT one that starts. Looking only at
     Term 1 would leave the badge blank all through the Christmas and Easter
     breaks, which is exactly when a parent checks this page. */
  if (!done && live){
    for (var k = 0; k < cards.length; k++){
      var s = d(cards[k].dataset.start);
      if (s > today){
        var days = Math.round((s - today) / DAYMS);
        var nm   = cards[k].querySelector('.ipy__name').textContent;
        live.textContent = days === 1 ? nm + ' begins tomorrow'
                                      : nm + ' begins in ' + days + ' days';
        live.hidden = false;
        break;
      }
    }
  }
})();


/* ==========================================================================
   IWS accessibility repairs, 3 Aug 2026.
   Fixes the WCAG 2.1 AA violations found by the audit that cannot be reached
   from a stylesheet. Deliberately NO database writes: the Elementor documents
   were damaged by a write earlier today, so nothing here touches _elementor_data.
   Each repair is idempotent and no-ops when the markup is already correct.
   ========================================================================== */
(function () {
  'use strict';

  function labelDots() {
    /* 4.1.2 Name, Role, Value. Carousel dots are empty <button>s, so a screen
       reader announces "button" with nothing to tell them apart. .iws-pr-dot is
       labelled at source above; this catches the OTHER dot component (.dot) used
       on the country pages, whose markup lives in Elementor. */
    var groups = document.querySelectorAll('.iws-pr-dots, .dots, [class$="-dots"]');
    Array.prototype.forEach.call(groups, function (g) {
      var dots = g.querySelectorAll('button');
      Array.prototype.forEach.call(dots, function (b, i) {
        if (b.getAttribute('aria-label') || (b.textContent || '').trim()) { return; }
        b.type = 'button';
        b.setAttribute('aria-label', 'Show slide ' + (i + 1) + ' of ' + dots.length);
        if (!b.hasAttribute('aria-current')) {
          b.setAttribute('aria-current', b.classList.contains('on') ? 'true' : 'false');
        }
      });
    });
  }

  function focusableScrollRegions() {
    /* 2.1.1 Keyboard. A div that scrolls horizontally but contains nothing
       focusable cannot be scrolled by keyboard at all. Giving it tabindex=0 and
       a name makes it a reachable, announced region. Only applied when the
       element genuinely overflows and holds no focusable child, so a table that
       fits is left alone. */
    var wraps = document.querySelectorAll('.pw-tablewrap, .ip-scroll, .iws-scroll');
    Array.prototype.forEach.call(wraps, function (w) {
      if (w.hasAttribute('tabindex')) { return; }
      if (w.scrollWidth <= w.clientWidth + 1) { return; }
      if (w.querySelector('a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])')) { return; }
      w.setAttribute('tabindex', '0');
      w.setAttribute('role', 'region');
      if (!w.getAttribute('aria-label')) {
        var cap = w.querySelector('caption, th');
        w.setAttribute('aria-label', (cap && cap.textContent.trim()) || 'Scrollable table');
      }
    });
  }

  function repairLists() {
    /* 1.3.1 Info and Relationships. <ul> may only contain <li>, and this one
       carries an intro <p> (the stylesheet even targets .crx__self > p). Moving
       the paragraph out ahead of the list keeps the design and fixes the
       structure. */
    var lists = document.querySelectorAll('ul.crx__self, ol.crx__self');
    Array.prototype.forEach.call(lists, function (ul) {
      var kids = Array.prototype.slice.call(ul.children);
      kids.forEach(function (k) {
        var t = k.tagName;
        if (t === 'LI' || t === 'SCRIPT' || t === 'TEMPLATE') { return; }
        ul.parentNode.insertBefore(k, ul);
      });
    });
  }

  function liftFaintText() {
    /* 1.4.3 Contrast. These greys are set INLINE by Elementor widgets, so no
       stylesheet rule can reach them and we are not writing to the database
       today. Measured against white they run 3.03:1 to 3.96:1 where 4.5:1 is
       required; --iws-slate #475569 is 7.26:1 on white and 6.33:1 on the pale
       panel tint. Matching is on exact computed colour, so nothing else moves. */
    var FAINT = {
      'rgb(138, 147, 181)': 1, 'rgb(135, 146, 173)': 1, 'rgb(122, 134, 166)': 1,
      'rgb(115, 128, 155)': 1, 'rgb(138, 144, 168)': 1, 'rgb(122, 134, 163)': 1,
      'rgb(122, 129, 148)': 1
    };
    var all = document.querySelectorAll('p,span,small,div,li,td,th');
    Array.prototype.forEach.call(all, function (el) {
      var hasText = false, c;
      for (c = el.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3 && c.textContent.trim()) { hasText = true; break; }
      }
      if (!hasText) { return; }
      if (FAINT[getComputedStyle(el).color]) {
        el.style.setProperty('color', '#475569', 'important');
      }
    });
  }

  function run() {
    try { labelDots(); } catch (e) {}
    try { focusableScrollRegions(); } catch (e) {}
    try { repairLists(); } catch (e) {}
    try { liftFaintText(); } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else { run(); }
  /* carousels and Elementor widgets build after load, so sweep once more */
  window.addEventListener('load', function () { setTimeout(run, 400); });
})();


/* ══════════════════════════════════════════════════════════════════════════
   /eu-online-school/ hero + accreditation band. 7 Aug 2026.

   Lives here rather than inline on the page for two reasons: the page is
   deliberately script-free (deploy.php writes _elementor_data, and
   wp_update_post strips <script>), and this file is already loaded site-wide
   and is inside WP Rocket's only defer exclusion. Both blocks below no-op on
   every other page because their root elements do not exist there.
   ══════════════════════════════════════════════════════════════════════════ */
( function () {
	'use strict';

	/* ---- 1. "See how it works" -> settle on the next section ------------
	   The href is a real #how-it-works anchor, so with JS off the browser
	   still jumps there. This only upgrades the jump to a glide, and only
	   for people who have not asked for less motion. */
	document.addEventListener( 'click', function ( e ) {
		var a = e.target && e.target.closest ? e.target.closest( '.lpeu .lp-btn--down[href^="#"]' ) : null;
		if ( ! a ) { return; }
		var target = document.getElementById( a.getAttribute( 'href' ).slice( 1 ) );
		if ( ! target ) { return; }   /* let the browser do whatever it would */
		var reduce = window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
		e.preventDefault();
		/* The header is fixed; scrolling to the raw offsetTop hides the first
		   line under it. Measured, not assumed, and re-measured per click
		   because the announcement bar can be dismissed. */
		var header = document.querySelector( 'header' );
		var clear  = header ? Math.round( header.getBoundingClientRect().bottom ) : 0;
		var top    = target.getBoundingClientRect().top + window.pageYOffset - clear - 8;
		window.scrollTo( { top: top, behavior: reduce ? 'auto' : 'smooth' } );
		/* Keyboard users must land where the eye lands. */
		target.setAttribute( 'tabindex', '-1' );
		target.focus( { preventScroll: true } );
	} );

	/* ---- 2. accreditation marquee --------------------------------------
	   Same technique as the homepage's .iwsacc band: one set in the markup,
	   cloned to fill the viewport, and the track driven by rAF so hover eases
	   out instead of snapping. Everything here is transform-only (R6).
	   Stops when off-screen and when the tab is hidden, because this sits on a
	   paid landing page whose audience is 90.8% mobile and an rAF loop that
	   never sleeps is a real battery cost. */
	var SPEED = 34, HOVER_SPEED = 10, SMOOTH_TAU = 0.28, MIN_COPIES = 2, HEADROOM = 1;

	function initMarquee( root ) {
		var viewport = root.querySelector( '.lp-accred__viewport' );
		var track    = root.querySelector( '.lp-accred__track' );
		var seq      = root.querySelector( '.lp-accred__set' );
		if ( ! viewport || ! track || ! seq ) { return; }

		if ( window.matchMedia && window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches ) {
			return;   /* the single set stays put and stays readable */
		}

		var seqW = 0, offset = 0, velocity = 0, last = null, raf = null, hovered = false;

		function buildCopies() {
			while ( track.children.length > 1 ) { track.removeChild( track.lastChild ); }
			var vpW = viewport.clientWidth;
			var w   = seq.getBoundingClientRect().width;
			if ( ! w || ! vpW ) { return false; }
			seqW = Math.ceil( w );
			var copies = Math.max( MIN_COPIES, Math.ceil( vpW / seqW ) + HEADROOM );
			for ( var i = 1; i < copies; i++ ) {
				var clone = seq.cloneNode( true );
				clone.setAttribute( 'aria-hidden', 'true' );
				Array.prototype.forEach.call( clone.querySelectorAll( 'img' ), function ( im ) {
					im.setAttribute( 'alt', '' );
				} );
				track.appendChild( clone );
			}
			return true;
		}

		function frame( now ) {
			if ( last === null ) { last = now; }
			var dt = Math.max( 0, now - last ) / 1000;
			last = now;
			var target = hovered ? HOVER_SPEED : SPEED;
			velocity += ( target - velocity ) * ( 1 - Math.exp( -dt / SMOOTH_TAU ) );
			if ( seqW > 0 ) {
				offset = ( ( offset + velocity * dt ) % seqW + seqW ) % seqW;
				track.style.transform = 'translate3d(' + -offset + 'px,0,0)';
			}
			raf = window.requestAnimationFrame( frame );
		}
		function start() { if ( raf === null ) { last = null; raf = window.requestAnimationFrame( frame ); } }
		function stop()  { if ( raf !== null ) { window.cancelAnimationFrame( raf ); raf = null; } }

		/* Marks are decoded after first paint, so the set width is measured
		   again once they are all in; a width read from a half-decoded row
		   produces a visible seam. */
		function measureThenRun() {
			if ( ! buildCopies() ) { window.requestAnimationFrame( measureThenRun ); return; }
			start();
		}
		var imgs = Array.prototype.slice.call( seq.querySelectorAll( 'img' ) );
		var left = imgs.length;
		if ( ! left ) { return; }
		imgs.forEach( function ( im ) {
			if ( im.complete ) { if ( ! --left ) { measureThenRun(); } return; }
			im.addEventListener( 'load',  function () { if ( ! --left ) { measureThenRun(); } }, { once: true } );
			im.addEventListener( 'error', function () { if ( ! --left ) { measureThenRun(); } }, { once: true } );
		} );

		viewport.addEventListener( 'mouseenter', function () { hovered = true; } );
		viewport.addEventListener( 'mouseleave', function () { hovered = false; } );

		if ( 'IntersectionObserver' in window ) {
			new IntersectionObserver( function ( entries ) {
				if ( entries[ 0 ].isIntersecting ) { start(); } else { stop(); }
			}, { threshold: 0 } ).observe( root );
		}
		document.addEventListener( 'visibilitychange', function () {
			if ( document.hidden ) { stop(); } else { start(); }
		} );

		var rt;
		window.addEventListener( 'resize', function () {
			clearTimeout( rt );
			rt = setTimeout( function () { offset = 0; buildCopies(); }, 180 );
		}, { passive: true } );
	}

	function boot() {
		var root = document.querySelector( '.lpeu .lp-accred' );
		if ( root ) { initMarquee( root ); }
	}
	if ( document.readyState !== 'loading' ) { boot(); }
	else { document.addEventListener( 'DOMContentLoaded', boot ); }
}() );


/* ══════════════════════════════════════════════════════════════════════════
   Enhanced conversions feed — 16 Aug 2026.
   Publishes CF7 success plus the submitted contact details to the dataLayer.

   Why the event payload and not the DOM: CF7 6.1.6 calls form.reset() BEFORE
   it renders the success message (verified in its own source), so anything
   reading the fields when the conversion tag fires reads blanks. The
   ev.detail.inputs array is a snapshot taken at submit time and survives it.

   Read-only by design: this listener never touches the DOM. One line that
   hid CF7's response output once killed Google Ads conversions for 3 days.

   Deliberately independent of the .iwsld handler above, which returns early
   when the form is not part of the capture-first journey. This must fire for
   every CF7 form on the site.

   Nothing consumes iws_form_success yet. The GTM side is wired separately.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
	'use strict';

	window.dataLayer = window.dataLayer || [];

	document.addEventListener( 'wpcf7mailsent', function ( ev ) {
		var f = {};
		( ( ev.detail && ev.detail.inputs ) || [] ).forEach( function ( i ) {
			if ( i && i.name ) { f[ i.name ] = String( i.value == null ? '' : i.value ).trim(); }
		} );

		var email = f['your-email'] || f['email'] || '';
		var phone = f['parent-phone'] || f['phone'] || '';

		if ( ! email && ! phone ) { return; }

		window.dataLayer.push( {
			event          : 'iws_form_success',
			iws_form_id    : ( ev.detail && ev.detail.contactFormId ) || '',
			iws_email      : email,
			iws_phone      : phone,
			iws_first_name : f['parent-first-name'] || '',
			iws_last_name  : f['parent-last-name'] || ''
		} );
	}, false );
}() );
