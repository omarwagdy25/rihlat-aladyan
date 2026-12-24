// إضافات تطبيق «رحلة الأديان» داخل الموقع الأساسي: الجولة 3D، المحطات، ماسح QR، رأي الزائر، الرعاة، والعد والمحاكاة
window.EXTRA=(()=>{
const R=new Proxy({},{get:(_,k)=>window.RIHLA[k]});
const $=(q,r=document)=>r.querySelector(q);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('rihla-x.'+k));localStorage.setItem('rihla-x.'+k,JSON.stringify(v))}catch{return null}};
const ST=[
[1,'بوابة المترو والاستقبال','Metro gate and welcome','نقطة البداية أمام محطة مارجرجس. منها تتوزع كل المسارات.','The start, opposite Mar Girgis metro. All routes leave from here.',10,150,205,.95],
[2,'المتحف القبطي','Coptic Museum','تأسس عام 1908 على يد مرقس سميكة باشا، ويضم مجموعة كبرى من الفن القبطي.','Founded in 1908 by Marcus Simaika Pasha, home to a major collection of Coptic art.',45,205,150,.6],
[3,'الكنيسة المعلقة','Hanging Church','سُميت المعلقة لأنها بُنيت فوق بوابة من بوابات حصن بابليون الروماني.','Called "hanging" because it was built over a gate of the Roman fortress of Babylon.',25,200,212,1],
[4,'مارجرجس','St George','كنيسة دائرية قائمة على برج مستدير من أبراج الحصن.','A round church standing on one of the round towers of the fortress.',20,262,148,.55],
[5,'كنيسة أبي سرجة','St Sergius (Abu Serga)','بها مغارة يربطها التقليد القبطي بإقامة العائلة المقدسة.','Its crypt is linked by Coptic tradition to the stay of the Holy Family.',20,268,205,.85],
[6,'كنيسة القديسة بربارة','St Barbara','من كنائس الحصن القديمة، على بعد خطوات من كنيس بن عزرا.','One of the old fortress churches, steps away from Ben Ezra.',15,272,268,.4],
[7,'كنيس بن عزرا','Ben Ezra Synagogue','هنا حُفظت أوراق الجنيزا، من أهم مصادر الحياة اليومية في العصور الوسطى.','Home of the Cairo Geniza, a key record of everyday medieval life.',20,208,272,.55],
[8,'كنائس أبي سيفين','Abu Sefein churches','مجمع كنائس خارج أسوار الحصن، وغالبًا أهدأ من داخله.','A group of churches outside the fortress walls, often quieter than inside.',30,190,68,.3],
[9,'جامع عمرو بن العاص','Mosque of Amr ibn al-As','أول جامع بُني في مصر، نحو عام 642م، وأُعيد بناؤه وتوسيعه مرات كثيرة.','The first mosque built in Egypt, about 642 CE, rebuilt and enlarged many times.',30,300,60,.7],
[10,'سوق الفسطاط للحرف','Souq al-Fustat crafts','ورش ومحال للحرف التقليدية. هنا يصل إنفاق الزائر إلى الحرفي مباشرة.','Workshops and shops for traditional crafts, where spending reaches the maker.',40,370,165,.35],
[11,'تلال الفسطاط ومتحف الحضارة','Fustat Hills and NMEC','نهاية الرحلة بين الحديقة والمتحف القومي للحضارة المصرية.','The journey ends between the park and the National Museum of Egyptian Civilization.',60,490,330,.5]];
const PH=window.PHOTOS, INFO=window.INFO;
const URL0='https://omarwagdy25.github.io/rihlat-aladyan/app/';
const L=(a,e)=>R.lang()==='en'?e:a, nm=s=>L(s[1],s[2]), P=n=>Math.round(n).toLocaleString('en-US');
const cred=p=>`${L(p[0],p[1])}. ${L('تصوير','Photo')}: <a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p[4].replace(/ /g,'_'))}">${p[2]==='unknown'?L('غير معروف','unknown'):esc(p[2])}</a>، ${p[3]==='Public domain'?L('ملكية عامة','public domain'):p[3]}${L('، بحجم أصغر',', resized')}`;

const S={get lang(){return R.lang()==='en'?'en':'ar'},tab:'home',cp:1,cw:3,co:.5,a:0,b:0,run:0,el:0,pi:0,st:3,arm:3,arv:'top',np:{tier:0,name:'',url:'',logo:''},full:false,qrs:false,fb:{},rep:{type:0,st:1,note:''},hour:Math.min(17,Math.max(9,new Date().getHours())),budget:120,calm:true,sel:0,bus:'10:00',gate:'',sim:{w:1.5,t:0,sp:false,tr:300,en:35,hd:4,bs:8}};
const toast=m=>R.toast(m);

/* ---------- تخزين مشترك مع بديل محلي ---------- */
const COL=['counts','reports','feedback','sponsors','slots','buses','checkins'];
const loc=ls('data')||{}, rem={}; COL.forEach(c=>{loc[c]=loc[c]||{};rem[c]={}});
let db=null, shared=false;
const all=c=>Object.values({...loc[c],...rem[c]}).filter(x=>x&&!x.del).sort((a,b)=>(+b.at||0)-(+a.at||0));
async function put(c,o){loc[c][o.id]=o;ls('data',loc);
 if(db)try{await db.doc(c+'/'+o.id).set(o);rem[c][o.id]=o;return true}catch{toast(L('اتحفظ على جهازك فقط. الحفظ المشترك يحتاج صلاحية تعديل من صاحب التطبيق.','Saved on this device only. Shared saving needs edit access.'));return false}
 return false}
(async()=>{try{db=await window.claude?.use?.('db')}catch{}
 if(!db)return;COL.forEach(c=>{try{db.collection(c).onSnapshot(s=>{shared=true;rem[c]={};s.docs.forEach(d=>{rem[c][d.id]={...d.data(),id:d.id}});if(MINE.includes(S.tab)||['ops','book','tickets'].includes(S.tab))soft()},()=>{})}catch{}})})();
const MINE=['ar','route','share','sponsors','count','sim','data','spedit'];
const typing=()=>{const a=document.activeElement;return !!a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)};
const busy=()=>S.run||S.tab==='ar'||$('#dlg').open||typing();
let late=false;const soft=()=>{if(busy()){late=true;return}draw()};
addEventListener('focusout',()=>setTimeout(()=>{if(late){late=false;soft()}},60));
const uid=()=>{const A='ABCDEFGHJKMNPQRSTUVWXYZ23456789';return Array.from(crypto.getRandomValues(new Uint8Array(6)),b=>A[b%A.length]).join('')};

/* ---------- منطق ---------- */
const LOS=[[23,'A'],[33,'B'],[49,'C'],[66,'D'],[82,'E'],[1e9,'F']];
const los=f=>LOS.find(x=>f<=x[0])[1];
// نفس مصدر الازدحام ونفس الدرجات في «الخريطة والازدحام»
const ZF={1:1.15,2:.9,3:1.3,5:.75,7:.5,9:.85,10:1};
function crowd(s){const now=Date.now(),c=all('counts').find(c=>+c.st===s[0]&&now-c.at<36e5);
 if(c)return{t:L('مستوى الخدمة ','Level of service ')+esc(c.los),real:Math.round((now-c.at)/6e4)};
 const b=R.crowdNow().v,v=b*(ZF[s[0]]??s[8]);return{t:!b?L('مغلق الآن','Closed now'):v>.85?L('حرج','Critical'):v>.65?L('مزدحم','Busy'):v>.4?L('متوسط','Moderate'):L('هادئ','Quiet'),real:null}}
function simulate(p){const n=3600,a=new Float64Array(n);for(let t=0;t<n;t+=p.hd*60)a[t]+=p.tr*p.en/100;
 if(p.sp)for(let b=0;b<p.bs;b++)a[Math.floor((b+.5)*n/p.bs)]+=45;else a[0]+=p.bs*45;
 const tot=a.reduce((x,y)=>x+y,0),c=p.w*80/60;let q=0,mx=0,w=0,ser=[];
 for(let t=0;t<n;t++){q+=a[t]*(1-p.t/100)+tot/n*p.t/100;mx=Math.max(mx,q);w=Math.max(w,q/c);if(t%20===0)ser.push(q);q=Math.max(0,q-c)}
 return{mx,w,ser,tot}}


/* ---------- الشاشات ---------- */
const btn=(a,v,t,on,x='')=>`<button data-a="${a}" data-v="${esc(v)}" ${on===undefined?'':`aria-pressed="${!!on}"`} ${x}>${t}</button>`;
const opt=(id,v)=>`<select id="${id}">${ST.map(s=>`<option value="${s[0]}" ${+v===s[0]?'selected':''}>${s[0]}. ${nm(s)}</option>`).join('')}</select>`;
/* ---------- إدارة المواعيد والبوابة والحافلات ومخطط المسار ---------- */
const sid=(d,s)=>d+'_'+s.slice(0,2), slotDoc=(d,s)=>all('slots').find(x=>x.id===sid(d,s));
const cap=(d,s)=>{const o=slotDoc(d,s);return o?.shut?0:Math.max(0,Math.min(5000,+o?.cap||R.CAP))};
const buses=(d,s)=>all('buses').filter(b=>b.date===d&&(!s||b.slot===s));
const bused=(d,s)=>buses(d,s).reduce((t,b)=>t+(+b.n||0),0);
const taken=(d,s)=>(R.counts()[d+'|'+s]||0)+bused(d,s);
const inAt=id=>+all('checkins').find(x=>x.id===id)?.at||0;
const entered=d=>all('checkins').filter(x=>x.date===d).reduce((t,x)=>t+(+x.n||0),0);
const capText=d=>{const A=R.SLOTS.filter(s=>!slotDoc(d,s)?.shut).map(s=>cap(d,s));return A.length&&A.every(x=>x===A[0])?null:L('السعة تختلف حسب الموعد','Capacity varies by time')};
// حفظ إداري: لو الحفظ المشترك اترفض، التعديل بيرجع زي ما كان
async function adm(c,o){const old=loc[c][o.id],ok=await put(c,o);if(ok||!db)return true;if(old)loc[c][o.id]=old;else delete loc[c][o.id];ls('data',loc);draw();toast(L('لم يُحفظ. هذا التعديل متاح لإدارة التطبيق فقط ويحتاج اتصالًا.','Not saved. Only the app staff can change this, and it needs a connection.'));return false}
const admin=()=>{const d=R.od(),s=S.bus,o=slotDoc(d,s),w=worship(d,s),B=buses(d);
 return`<section class="card"><b>${L('أعداد اليوم','Numbers for the day')}</b><div class="grid3" style="margin-top:8px">${[[R.SLOTS.reduce((t,x)=>t+taken(d,x),0),L('محجوز','booked')],[entered(d),L('دخل فعلًا','checked in')],[B.length,L('حافلات','buses')]].map(x=>`<div><span class="price" style="font-size:24px">${P(x[0])}</span><div class="mut">${x[1]}</div></div>`).join('')}</div></section>
 <section class="card"><b>${L('عدّل موعدًا','Edit a time slot')}</b><div class="x" style="margin-top:10px"><div class="grid3">${R.SLOTS.map(x=>btn('bus',x,R.t12(x)+(slotDoc(d,x)?.shut?`<br><small style="color:inherit">${L('مغلق','Closed')}</small>`:''),s===x)).join('')}</div>
 <p style="margin:0">${w?w+L('، محجوز للمصلين.',', kept for worshippers.'):o?.shut?L('الموعد مغلق أمام الحجز.','This time is closed for booking.'):`${L('السعة','Capacity')} ${P(cap(d,s))} · ${L('محجوز','booked')} ${P(taken(d,s))}`}</p>
 <div class="row">${btn('capd',-200,L('قلّل 200','Lower by 200'),undefined,o?.shut?'disabled':'')}${btn('capd',200,L('زوّد 200','Raise by 200'),undefined,o?.shut?'disabled':'')}${btn('shut','',o?.shut?L('افتح الموعد','Open this time'):L('أغلق الموعد','Close this time'))}${btn('addbus','',L('أضف حافلة 45 زائرًا','Add a 45-visitor bus'),undefined,'class="go"')}</div>
 ${B.length?`<ul class="list">${B.map(b=>`<li><div><b>${R.t12(String(b.slot))}</b> · ${+b.n||0} ${L('زائر','visitors')}<br><small><bdi translate="no">${esc(b.id)}</bdi>${inAt(b.id)?' · '+L('دخلت','checked in'):''}</small></div>${inAt(b.id)?'':btn('delbus',b.id,L('احذف','Remove'))}</li>`).join('')}</ul>`:''}</div></section>
 <section class="card"><label for="gate"><b>${L('بوابة الدخول','Entry gate')}</b></label><div class="x" style="margin-top:8px"><input id="gate" dir="ltr" placeholder="MA-" value="${esc(S.gate)}" autocomplete="off" autocapitalize="characters"><div class="row">${btn('check','',L('سجّل دخول الزائر','Check the visitor in'),undefined,'class="go"')}</div><p class="s" style="margin:0">${L('اكتب رقم التذكرة، أو رقم الحافلة. كل رقم يدخل مرة واحدة وفي يومه فقط.','Type the ticket number or the bus number. Each works once, on its own day.')}</p></div></section>`};
const LV=[['هادئ','Quiet','#7d9455'],['متوسط','Moderate','#d6a340'],['مزدحم','Busy','#cf6a3c'],['حرج','Critical','#8c2f17']];
const lvl=(s,h)=>{const now=Date.now(),c=h===new Date().getHours()&&all('counts').find(c=>+c.st===s[0]&&now-c.at<36e5);if(c){const i='ABCDEF'.indexOf(c.los);return i<2?0:i<3?1:i<4?2:3}
 const v=R.crowdNow(h).v*(ZF[s[0]]??s[8]);return v>.85?3:v>.65?2:v>.4?1:0};
const hourChips=()=>`<div class="slots">${R.SLOTS.map(x=>btn('hour',+x.slice(0,2),R.t12(x),S.hour===+x.slice(0,2))).join('')}</div>`;
function plan(){const pr=[3,7,9,5,2,10,4,6,8,11];let t=ST[0][5],pick=[ST[0]];
 for(const i of pr){const s=ST[i-1];if(S.calm&&lvl(s,S.hour)>=3)continue;if(t+s[5]+5<=S.budget){pick.push(s);t+=s[5]+5}}
 pick.sort((a,b)=>a[0]-b[0]);return{pick,t}}
function map(){const pts=ST.map(s=>[s[6],s[7]]);let d='M'+pts[0];for(let i=1;i<pts.length;i++)d+=i===7?' C183 235 183 130 '+pts[i]:' L'+pts[i];
 return`<svg class="map" viewBox="0 0 555 400" role="group" aria-label="${L('خريطة المحطات','Station map')}">
 <rect width="60" height="400" fill="#bcd3da"/><text x="30" y="200" transform="rotate(-90 30 200)" text-anchor="middle" font-size="14" fill="#33535c">${L('النيل','Nile')}</text>
 <path d="M92 0V400M108 0V400" stroke="#b9a68c" stroke-width="3" stroke-dasharray="8 5"/><path d="M125 108H555" stroke="#dccbb0" stroke-width="18"/>
 <path d="M172 122H312V312H172Z" fill="#ead9bf" stroke="#a78a63" stroke-width="3"/><text x="242" y="303" text-anchor="middle" font-size="13" fill="#6a5334">${L('حصن بابليون','Babylon Fortress')}</text>
 <path d="M385 215L555 195V400H395Q420 300 385 215Z" fill="#ccd6b3"/><text x="478" y="262" text-anchor="middle" font-size="13" fill="#4a5a30">${L('تلال الفسطاط','Fustat Hills')}</text>
 <rect x="250" y="24" width="112" height="66" fill="#e9c9b3"/>
 <path d="${d}" fill="none" stroke="#a9481f" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>
 ${ST.map(s=>{const c=LV[lvl(s,S.hour)][2];return`<g data-a="pin" data-v="${s[0]}" tabindex="0" role="button" aria-label="${esc(nm(s))}"><circle cx="${s[6]}" cy="${s[7]}" r="${S.sel===s[0]?21:16}" fill="${c}" stroke="${S.sel===s[0]?'#2b211c':'#fff'}" stroke-width="3"/><text x="${s[6]}" y="${s[7]+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${lvl(s,S.hour)===1?'#2b211c':'#fff'}">${s[0]}</text></g>`}).join('')}</svg>`}
const card=()=>{const s=ST[S.sel-1];if(!s)return'';const c={l:lvl(s,S.hour)};return btn('st',s[0],`<img src="img/${s[0]}_1.jpg" alt="${esc(L(...PH[s[0]][0]))}"><span class="tx"><b>${s[0]}. ${nm(s)}</b><span>${L(s[3],s[4])}</span><small>${L('الزحام','Crowding')}: ${L(LV[c.l][0],LV[c.l][1]).toLowerCase()} · ${s[5]} ${L('دقيقة','min')}</small><em>${L('الشرح الكامل و','Full story and ')}${PH[s[0]].length} ${L('صور','photos')}</em></span>`,undefined,'class="picked"')};
/* ---------- الرعاة ---------- */
const TIER=[[1,'الراعي الرئيسي','Main sponsor'],[3,'راعٍ ذهبي','Gold sponsor'],[4,'داعم','Supporter']];
const spons=t=>all('sponsors').filter(x=>x.id!=='contact'&&(t===undefined||+x.tier===t)).sort((a,b)=>a.tier-b.tier||a.at-b.at);
const logoOk=x=>/^data:image\/(png|webp|jpeg);base64,[A-Za-z0-9+\/=]+$/.test(x||''), linkOk=u=>/^https:\/\/[^\s"'<>]+$/.test(u||'');
const plate=(x,c='')=>{const i=logoOk(x.logo)?`<img src="${x.logo}" alt="${esc(x.name)}">`:`<b translate="no">${esc(x.name)}</b>`;return linkOk(x.url)?`<a class="plate ${c}" href="${esc(x.url)}" target="_blank" rel="noopener sponsored">${i}</a>`:`<div class="plate ${c}">${i}</div>`};
const RT=[['إشغال رصيف','Blocked pavement'],['انتظار عشوائي','Illegal parking'],['رطوبة أو أملاح','Damp or salts'],['ممر غير مهيأ','Path not accessible'],['إرشاد ناقص','Missing signs']];
const back=(h,t)=>`<a class="bk" href="#${h}">${t}</a>`;
const V={
sponsors(){const ct=all('sponsors').find(x=>x.id==='contact')?.text;
 return`<section><h2>${L('رعاة الرحلة','Sponsors of the journey')}</h2><p>${L('مساحة للجهات التي تدعم إحياء منطقة مجمع الأديان.','A place for organizations that support the revival of the Religions Complex area.')}</p>
 ${TIER.map((t,i)=>{const X=spons(i);return`<h3 style="margin-top:18px">${L(t[1],t[2])}</h3><div class="plates t${i}">${X.map(x=>plate(x)).join('')}${Array.from({length:Math.max(0,t[0]-X.length)},()=>`<div class="plate free">${L('مساحة متاحة لشعار','Logo space available')}</div>`).join('')}</div>`}).join('')}</section>
 <div class="two"><div><section><h2>${L('ماذا يحصل عليه الراعي؟','What sponsors get')}</h2><div class="scroll"><table class="sp"><thead><tr><th>${L('مكان الظهور','Where the logo appears')}</th><th>${L('رئيسي','Main')}</th><th>${L('ذهبي','Gold')}</th><th>${L('داعم','Supporter')}</th></tr></thead><tbody>${[[L('صفحة الرعاة','Sponsors page'),1,1,1],[L('شاشة الواقع المعزز','AR screen'),1,1,0],[L('تذكرة الزائر','Visitor ticket'),1,0,0],[L('شاشات الإرشاد في الموقع، مقترح','On-site guide screens, proposed'),1,1,0]].map(x=>`<tr><td>${x[0]}</td>${x.slice(1).map(v=>`<td>${v?L('نعم','Yes'):'–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section></div>
 <div><section><h2>${L('كن راعيًا','Become a sponsor')}</h2><p>${ct?`<span translate="no">${esc(ct)}</span>`:L('بيانات التواصل تُضاف قريبًا.','Contact details will be added soon.')}</p></section>
 <section><h2>${L('قواعد الرعاية','Sponsorship rules')}</h2><ul style="margin:0;padding-inline-start:20px"><li>${L('لا إعلانات داخل دور العبادة ولا على المباني الأثرية.','No advertising inside places of worship or on historic buildings.')}</li><li>${L('لا يغيّر الراعي محتوى الشرح ولا ترتيب المحطات.','Sponsors do not change the story or the order of stops.')}</li><li>${L('عائد الرعاية يُصرف داخل المنطقة من حساب مخصص، حسب مقترح الدراسة.','Sponsorship income is spent inside the area from a dedicated account, as the study proposes.')}</li></ul></section></div></div>`},
spedit(){const n=S.np,X=spons(),ct=all('sponsors').find(x=>x.id==='contact')?.text||'';
 return`<div class="two"><div><section><h2>أضف راعيًا</h2><label>اسم الجهة<input id="np-name" maxlength="60" value="${esc(n.name)}"></label><h3>الفئة</h3><div class="row" style="margin-bottom:12px">${TIER.map((t,i)=>btn('sptier',i,`${t[1]} (${spons(i).length}/${t[0]})`,n.tier===i)).join('')}</div><label>رابط الموقع، اختياري<input id="np-url" dir="ltr" placeholder="https://" maxlength="200" value="${esc(n.url)}"></label>
 <div class="row" style="margin-bottom:14px"><label class="file">${n.logo?'غيّر الشعار':'ارفع الشعار'}<input type="file" id="spf" accept="image/*"></label>${n.logo?plate({name:n.name,logo:n.logo}):'<small>PNG أو JPG. من غير شعار يظهر الاسم مكتوبًا.</small>'}</div>${btn('spadd','','أضف الراعي',undefined,'class="go"')}<p class="s" style="margin-top:12px">أضف الجهة بعد موافقتها على ظهور اسمها وشعارها.</p></section></div>
 <div><section><h2>الرعاة الحاليون (${X.length})</h2>${X.length?`<ul class="list">${X.map(x=>`<li>${plate(x,'sm')}<div><h3>${esc(x.name)}</h3><small>${TIER[+x.tier]?.[1]||''}</small></div>${btn('spdel',x.id,'احذف')}</li>`).join('')}</ul>`:'<p class="s">لا يوجد رعاة بعد. الزائر يرى مساحات فارغة في صفحة الرعاة.</p>'}</section>
 <section><h2>بيانات تواصل الرعاة</h2><label>تظهر لكل الزوار<input id="spc" maxlength="160" placeholder="بريد أو رقم المشروع" value="${esc(S.spc??ct)}"></label>${btn('spcs','','احفظ',undefined,'class="go"')}</section></div></div>`},
ar(){const T=[[L('نحو 300م','About 300 CE'),L('الحصن على النيل','Fortress on the Nile')],[L('العصور الوسطى','Middle Ages'),L('الكنائس والجامع','Churches and mosque')],[L('1909','1909'),L('المتحف ومارجرجس','Museum and St George')],[L('اليوم','Today'),L('المنطقة كاملة','The whole area')]],m=S.arv,big=(v,t,d)=>btn('arv',v,`<b>${t}</b><br>${d}`,m===v);
 const jump=`<div class="chips" role="group" aria-label="${L('انتقل إلى','Go to')}">${ST.map(x=>btn('jump',x[0],x[0]+'. '+nm(x))).join('')}</div>`,tl=`<div class="tl">${T.map((t,i)=>btn('arm',i,`<b>${t[0]}</b><br>${t[1]}`,S.arm===i)).join('')}</div>`;
 const wide=btn('full','',L('ملء الشاشة','Full screen')),say=btn('say','',S.talk?L('أوقف الراوي','Stop narrator'):L('اسمع الراوي','Hear the narrator'));
 const ctl={top:()=>`${tl}${jump}<div class="row">${btn('arz',1,L('قرّب','Closer'))}${btn('arz',-1,L('أبعد','Farther'))}${btn('arr',1,L('لف يمين','Turn right'))}${btn('arr',-1,L('لف يسار','Turn left'))}${say}${wide}${btn('cam','',ARV.on()?L('أغلق الكاميرا','Close camera'):L('ضعه في مكانك بالكاميرا','Place it with your camera'))}</div><p>${tale()}</p>`,
  walk:()=>`${tl}${jump}<div class="row">${say}${wide}</div><p>${L('حرّك العصا للمشي، واسحب المشهد لتنظر حولك. على الكمبيوتر: اضغط على المشهد ثم الأسهم أو WASD، ومع Shift تجري.','Use the stick to walk and drag the view to look around. On a computer: click the view, then arrows or WASD, with Shift to run.')}</p><p>${tale()}</p>`,
  qr:()=>`<div class="row">${btn('cam','',ARV.on()?L('أغلق الكاميرا','Close camera'):L('افتح الكاميرا','Open camera'),undefined,'class="go"')}<label class="file">${L('أو صوّر الرمز','Or take a photo of the code')}<input type="file" id="qrf" accept="image/*"></label>${btn('qrs','',L('رموز المحطات','Station codes'),S.qrs)}</div>
   ${S.qrs?`<p>${L('رمز لكل محطة. للتجربة: افتح هذه الصفحة على شاشة، ثم امسح الرمز من التطبيق على موبايلك.','One code per station. To try it, open this page on a screen and scan a code with the app on your phone.')}</p><div class="codes">${ST.map(x=>`<figure>${qrsvg(URL0+'#st-'+x[0])}<figcaption>${x[0]}. ${nm(x)}</figcaption></figure>`).join('')}</div>`:''}
   <h3 style="margin-top:16px">${L('أو اختر المكان الذي أنت فيه','Or choose where you are')}</h3><div class="pic">${ST.map(x=>btn('vid',x[0],`<img src="img/t/v${x[0]}.jpg" alt="" loading="lazy" class="v"><span>${x[0]}. ${nm(x)}</span>`)).join('')}</div>`,
  old:()=>`<div class="row">${btn('cam','',ARV.on()?L('أغلق الكاميرا','Close camera'):L('طابقه بالكاميرا','Match it with your camera'),undefined,'class="go"')}</div>${ARV.on()?`<label>${L('شفافية الرسم','Drawing opacity')}<input type="range" id="arop" min="10" max="100" value="60"></label>`:''}<p>${L('رسم للرحالة أوين براون كارتر نحو 1830. قف أمام البرج، افتح الكاميرا، وطابق الرسم على الحائط لترى ما تغيّر.','Drawn by Owen Browne Carter about 1830. Stand by the tower, open the camera and line the drawing up with the wall to see what changed.')}</p><p class="s">${L('رسم: Owen Browne Carter، أرشيف TIMEA، ','Drawing: Owen Browne Carter, TIMEA, ')}<a style="color:inherit" href="https://commons.wikimedia.org/wiki/File:Gate_of_Kasr-esh-Shema%27_(Babylon)_(c.1830)_-_TIMEA_(cropped).jpg">CC BY-SA 2.5</a></p>`};
 return`<section><div class="tl" style="margin-bottom:12px">${big('top',L('شاهد من فوق','From above'),L('المنطقة كلها','The whole area'))}${big('walk',L('امشِ على الأرض','Walk the ground'),L('تنقّل بين المباني','Move between buildings'))}${big('qr',L('امسح QR','Scan a QR'),L('فيديو المكان','Video of the place'))}${big('old',L('رسم 1830','1830 drawing'),L('قبل وبعد','Then and now'))}</div>
 <div class="view ${S.full&&(m==='top'||m==='walk')?'full':''}"><div class="stage" id="stage"></div>${S.full?btn('full','',L('خروج','Exit'),undefined,'class="out"'):''}</div><div class="ctl">${ctl[m]()}</div>${m==='top'||m==='walk'?`<p class="s">${L('مجسم تصوري للشرح مبني على الصور والمراجع. الأبعاد والمسافات تقريبية، والبيوت المحيطة تخيلية، وليس رفعًا مساحيًا.','A concept model for explanation, built from photos and references. Dimensions and distances are approximate, surrounding houses are imagined. It is not a survey.')}</p>`:''}</section>
 <section><figure><video src="ar.mp4" poster="img/poster.jpg" controls playsinline preload="metadata" style="max-width:640px"></video><figcaption>${L('فيديو الفكرة من عرض المشروع. مشاهد مولدة بالذكاء الاصطناعي وليست لقطات من الموقع.','Concept video from the project deck. AI-generated scenes, not site footage.')}</figcaption></figure></section>${(X=>X.length?`<section><h2>${L('الواقع المعزز بدعم من','AR supported by')}</h2><div class="plates">${X.map(x=>plate(x)).join('')}</div></section>`:'')(spons().filter(x=>+x.tier<2))}`},
route(){const {pick,t}=plan();let m=0;
 return`<div class="two"><div><section><h2>${L('الزحام الساعة','Crowding at')} ${R.t12(String(S.hour).padStart(2,'0')+':00')}</h2>${map()}<p class="row s" style="margin:10px 0">${LV.map(l=>`<span><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${l[2]}"></span> ${L(l[0],l[1])}</span>`).join('')}</p>${hourChips()}<p class="s" style="margin-top:10px">${L('اضغط رقم أي محطة لتظهر بطاقتها. مخطط توضيحي ليس بمقياس رسم، والزحام محاكاة حسب الساعة إلى أن يبدأ العد.','Tap a stop to bring up its card. Schematic, not to scale. Crowding is simulated by hour until counts begin.')}</p></section></div>
 <div><div id="picked" aria-live="polite">${card()}</div><section><h2>${L('مسارك','Your route')}</h2><div class="row">${[[60,L('ساعة','1 hour')],[120,L('ساعتان','2 hours')],[240,L('نصف يوم','Half day')]].map(x=>btn('budget',x[0],x[1],S.budget===x[0])).join('')}${btn('calm','',L('تجنب الزحام','Avoid crowds'),S.calm)}</div>
 <ol class="list" style="margin-top:12px">${pick.map(x=>{const at=m;m+=x[5]+5;return`<li><img class="th" src="img/t/${x[0]}_1.jpg" alt=""><div>${btn('st',x[0],x[0]+'. '+nm(x),undefined,'class="nm"')}<br><small>${L('بعد','After')} ${at} ${L('د','min')} · ${L('تبقى','stay')} ${x[5]} ${L('د','min')}</small></div></li>`}).join('')}</ol><p class="s">${L('الإجمالي نحو','About')} ${t} ${L('دقيقة، بافتراض 5 دقائق مشي بين المحطات.','minutes, assuming 5 minutes of walking between stops.')}</p></section></div></div>`},
share(){const f=S.fb,Q=[['c',L('الزحام كان مزعجًا','The crowding bothered me')],['w',L('عرفت طريقي بسهولة','I found my way easily')],['r',L('أشعر أن المكان ما زال محتفظًا بروحه','The place has kept its spirit')]];
 const R=[L('إشغال رصيف','Blocked pavement'),L('انتظار عشوائي','Illegal parking'),L('رطوبة أو أملاح على حائط أثري','Damp or salts on a historic wall'),L('ممر غير مهيأ','Inaccessible path'),L('إرشاد ناقص','Missing signs')];
 return`<div class="two"><div><section><h2>${L('رأيك في دقيقة','One-minute survey')}</h2><h3>${L('أنت هنا بصفتك','You are here as')}</h3><div class="row" style="margin-bottom:14px">${[L('زائر مصري','Egyptian visitor'),L('زائر أجنبي','International visitor'),L('ساكن','Resident'),L('عامل أو بائع','Worker or vendor'),L('مصلٍّ','Worshipper')].slice(0,4).map((x,i)=>btn('who',i,x,f.who===i)).join('')}</div>${Q.map(q=>`<h3>${q[1]}</h3><div class="row" style="margin-bottom:14px">${[1,2,3,4,5].map(i=>btn('lik',q[0]+i,i,f[q[0]]===i)).join('')}</div>`).join('')}<p class="s">${L('1 لا أوافق إطلاقًا، 5 أوافق تمامًا. الإجابات بلا أسماء.','1 strongly disagree, 5 strongly agree. No names are collected.')}</p>${btn('sendfb','',L('أرسل رأيك','Send'),undefined,'class="go" '+(f.who!==undefined&&f.c&&f.w&&f.r?'':'disabled'))}</section></div>
 <div><section><h2>${L('بلّغ عن مشكلة','Report a problem')}</h2><div class="row" style="margin-bottom:14px">${R.map((x,i)=>btn('rtype',i,x,S.rep.type===i)).join('')}</div><label>${L('أقرب محطة','Nearest stop')}${opt('rst',S.rep.st)}</label><label>${L('تفاصيل، بلا أسماء أشخاص','Details, no personal names')}<textarea id="rnote" rows="3" maxlength="300">${esc(S.rep.note)}</textarea></label>${btn('sendrep','',L('أرسل البلاغ','Send report'),undefined,'class="go"')}</section></div></div>`},
count(){const w=Math.max(.3,S.cw-S.co),n=S.a+S.b,m=S.el/60,f=m>0?n/m/w:0;
 return`<div class="two"><div><section><h2>عد المشاة عند بوابة أو ممر</h2><label>الموقع${opt('cp',S.cp)}</label><div class="row" style="align-items:flex-start"><label style="flex:1">العرض الكلي، متر<input id="cw" type="number" min="0.5" max="40" step="0.1" value="${S.cw}"></label><label style="flex:1">المشغول بباعة وعوائق، متر<input id="co" type="number" min="0" max="39" step="0.1" value="${S.co}"></label></div>
 <div class="row"><button class="tap" data-a="tap" data-v="a" ${S.run?'':'disabled'}><span class="big" id="ca">${S.a}</span>داخل</button><button class="tap" data-a="tap" data-v="b" ${S.run?'':'disabled'}><span class="big" id="cb">${S.b}</span>خارج</button></div>
 <p style="margin-top:14px"><span class="big" id="clk" dir="ltr" style="text-align:start">${clock()}</span></p><div class="row">${btn('run','',S.run?'أوقف':S.el?'أكمل':'ابدأ العد',undefined,'class="go"')}${btn('undo','','تراجع',undefined,S.last?'':'disabled')}${btn('reset','','صفّر')}</div></section></div>
 <div><section><h2>النتيجة الآن</h2><div class="kp"><div><span class="big" id="cf">${f.toFixed(1)}</span>شخص / دقيقة / متر</div><div><span class="big" id="cl">${n?los(f):'–'}</span>مستوى الخدمة</div></div><p class="s" style="margin-top:12px">حدود الممرات عند Fruin (1971): ‏A حتى 23، ‏B حتى 33، ‏C حتى 49، ‏D حتى 66، ‏E حتى 82، وما فوقها F. العرض الفعال هو العرض الكلي ناقص المشغول.</p><p class="s">عد 15 دقيقة على الأقل في كل قراءة، وكرر في يوم عادي والجمعة والأحد.</p>${btn('savec','','احفظ القراءة',undefined,'class="go" '+(!S.run&&S.el>=10&&n?'':'disabled'))}</section></div></div>`},
sim(){const p=S.sim,base=simulate({...p,w:1.5,t:0,sp:false}),r=simulate(p),mx=Math.max(base.mx,r.mx,10),X=i=>40+i*540/180,Y=q=>200-q/mx*170,path=s=>s.map((q,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(q).toFixed(1)).join('');
 const R=(k,t,a,b,st,u)=>`<label>${t}: <b id="o-${k}">${p[k]}</b> ${u}<input type="range" id="s-${k}" min="${a}" max="${b}" step="${st}" value="${p[k]}"></label>`;
 return`<div class="two"><div><section><h2>جرّب حلول الطابور</h2>${R('w','عرض المدخل الفعال',.5,6,.5,'متر')}${R('t','زوار على مواعيد موزعة',0,90,10,'%')}<div class="row" style="margin-bottom:14px">${btn('sp','0','الحافلات تصل معًا',!p.sp)}${btn('sp','1','الحافلات موزعة',p.sp)}</div>${R('tr','ركاب كل قطار',100,900,50,'راكب')}${R('en','نسبة من يدخل المجمع',5,60,5,'%')}${R('hd','زمن التقاطر',2,10,1,'دقائق')}${R('bs','الحافلات في الساعة',0,20,1,'حافلة')}</section></div>
 <div><section id="simout">${simOut(base,r,path,Y,mx)}</section></div></div>`},
data(){const C=all('counts'),F=all('feedback'),av=k=>F.length?(F.reduce((t,f)=>t+(+f[k]||0),0)/F.length).toFixed(1):'–',W=['مصري','أجنبي','ساكن','عامل أو بائع'];
 return`<section><h2>قراءات العد (${C.length})</h2>${C.length?`<div class="scroll"><table><thead><tr><th>الموقع</th><th>الوقت</th><th>مدة</th><th>داخل</th><th>خارج</th><th>عرض فعال</th><th>ش/د/م</th><th>LOS</th><th></th></tr></thead><tbody>${C.map(c=>`<tr><td>${esc(ST[+c.st-1]?.[1])}</td><td>${new Date(+c.at).toLocaleString('ar-EG-u-nu-latn',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})}</td><td>${(+c.sec/60).toFixed(1)} د</td><td>${P(+c.a)}</td><td>${P(+c.b)}</td><td>${(+c.w).toFixed(1)} م</td><td>${(+c.flow).toFixed(1)}</td><td><b>${esc(c.los)}</b></td><td>${btn('delc',c.id,'احذف')}</td></tr>`).join('')}</tbody></table></div>`:'<p class="s">لا توجد قراءات بعد. ابدأ من شاشة «العد».</p>'}</section>
 <div class="two"><div><section><h2>الاستبيان (${F.length})</h2><div class="kp"><div><span class="big">${av('c')}</span>انزعاج من الزحام</div><div><span class="big">${av('w')}</span>سهولة الاهتداء</div><div><span class="big">${av('r')}</span>روح المكان</div></div><p class="s" style="margin-top:12px">متوسط من 5. ${W.map((w,i)=>w+' '+F.filter(f=>+f.who===i).length).join('، ')}.</p></section></div>
 <div><section><h2>انقل البيانات إلى Excel</h2><p>انسخ ثم الصق في خلية A1.</p><div class="row">${btn('copy','counts','انسخ العد',undefined,C.length?'':'disabled')}${btn('copy','feedback','انسخ الاستبيان',undefined,F.length?'':'disabled')}${btn('copy','reports','انسخ البلاغات',undefined,all('reports').length?'':'disabled')}</div><p class="s" style="margin-top:12px">${shared?'البيانات مشتركة بين كل من يفتح التطبيق بحساب وله صلاحية.':'البيانات محفوظة على هذا الجهاز فقط الآن.'}</p></section></div></div>`}
};
const tale=()=>[L('أنت أمام حصن بابليون نحو سنة 300 ميلادية. النيل يصل إلى الأسوار، وبرجان مستديران يحرسان البوابة الغربية والمرفأ.','You are at the fortress of Babylon, about 300 CE. The Nile reaches the walls, and two round towers guard the west gate and the harbour.'),L('في العصور الوسطى امتلأ الحصن بالكنائس والبيوت وكنيس بن عزرا، والكنيسة المعلقة فوق بوابته الجنوبية. وإلى الشمال جامع عمرو بن العاص.','In the Middle Ages the fortress filled with churches, houses and the Ben Ezra synagogue, with the Hanging Church over its south gate. To the north stands the mosque of Amr.'),L('نحو سنة 1909: المتحف القبطي افتُتح حديثًا، وكنيسة مارجرجس اكتملت بشكلها الدائري فوق البرج الشمالي.','About 1909: the Coptic Museum has just opened, and the round church of St George is complete on the north tower.'),L('اليوم ابتعد مجرى النيل غربًا وارتفع مستوى الأرض. ومن محطة المترو تمشي بين الأديان الثلاثة في دقائق.','Today the Nile has moved west and the ground has risen. From the metro you can walk between the three faiths in minutes.')][S.arm];
const qrsvg=t=>{try{const r=qrcode(0,'M');r.addData(t);r.make();return r.createSvgTag({cellSize:4,margin:4,scalable:true})}catch{return''}};
function sheet(v,pi=0){const s=ST[v-1],P0=PH[s[0]],p=P0[pi]||P0[0],c=crowd(s),D=$('#dlg');quiet();S.st=s[0];S.pi=pi;
 D.innerHTML=`<div class="stsheet"><div class="ph ${p[5]?'tall':''}"><img src="img/${s[0]}_${pi+1}.jpg" alt="${esc(L(p[0],p[1]))}"><p class="cr">${cred(p)}</p><div class="gal">${P0.map((q,i)=>btn('pi',i,`<img src="img/t/${s[0]}_${i+1}.jpg" alt="${esc(L(q[0],q[1]))}">`,i===pi)).join('')}</div></div><div class="bd"><h2>${s[0]}. ${nm(s)}</h2><p>${INFO[s[0]].map(q=>L(q[0],q[1])).join(' ')}</p><p><b>${c.t}</b> <small>${c.real!==null?L('من عد فعلي منذ '+c.real+' دقيقة','counted '+c.real+' min ago'):L('الزحام الآن، محاكاة مثل خريطة الازدحام','crowding now, simulated like the crowd map')}</small></p><p class="s">${s[0]===3?L('يُصعد إليها بدرج. اسأل عن مدخل بديل قبل الزيارة.','Reached by a staircase. Ask about another entrance first.'):L('إتاحة الكراسي المتحركة لم تُرصد بعد.','Wheelchair access not surveyed yet.')}</p>
 <div class="row">${btn('vid',s[0],L('فيديو الشرح','Watch the video'),undefined,'class="go"')}${btn('arg',s[0],L('امشِ عندها في المجسم','Walk there in 3D'))}${s[0]>1?btn('pv',s[0]-1,L('السابقة','Previous')):''}${s[0]<11?btn('pv',s[0]+1,L('التالية','Next')):''}${btn('close','',L('إغلاق','Close'))}</div></div></div>`;
 R.i18n(D);if(!D.open)D.showModal();D.scrollTop=0}


/* ---------- فيديو المحطة ---------- */
const CUE=5;let N=null;
const quiet=()=>{if(N){const v=N.v;N=null;v.pause()}S.talk=false;VOICE.hush()};
function play(n){quiet();const s=ST[n-1];if(!s)return;const D=$('#dlg'),I=INFO[n];S.st=n;
 D.innerHTML=`<div class="film"><video src="v/${n}.mp4" poster="img/t/v${n}.jpg" controls playsinline preload="auto"></video><div class="bd"><h2>${n}. ${nm(s)}</h2><ol class="say">${I.map(q=>`<li>${L(q[0],q[1])}</li>`).join('')}</ol><p class="s" id="vs"></p><div class="row">${btn('voice','',L('صوت الراوي','Narrator'),S.voice!==false)}${btn('see',n,L('الصور والشرح','Photos and story'))}${btn('arg',n,L('امشِ عندها في المجسم','Walk there in 3D'))}${btn('close','',L('إغلاق','Close'))}</div></div></div>`;
 R.i18n(D);if(!D.open)D.showModal();D.scrollTop=0;const v=$('video',D),me=N={v,i:-1,busy:false,hold:false,li:[...D.querySelectorAll('.say li')],I};
 try{const t=v.addTextTrack('captions',L('العربية','English'),S.lang);I.forEach((q,i)=>t.addCue(new VTTCue(i*CUE+.1,(i+1)*CUE-.05,L(q[0],q[1]))));t.mode='showing'}catch{}
 const step=()=>{if(N!==me)return;const k=Math.min(I.length-1,Math.floor(v.currentTime/CUE));if(k===me.i)return;
  if(me.busy&&k===me.i+1&&!v.seeking){me.hold=true;v.pause();return}
  me.i=k;me.li.forEach((e,i)=>e.classList.toggle('on',i===k));if(S.voice!==false&&!v.paused)speak(me,k)};
 v.addEventListener('timeupdate',step);v.addEventListener('play',()=>{if(me.i===I.length-1&&v.currentTime<1)me.i=-1;step()});
 v.addEventListener('pause',()=>{if(N===me&&!me.hold&&!v.ended){VOICE.hush();me.busy=false;me.i=-1}});v.addEventListener('seeking',()=>{if(N===me&&!me.hold){VOICE.hush();me.busy=false}});
 v.play().catch(()=>{v.muted=true;v.play().catch(()=>{})})}
async function speak(me,k){me.busy=true;const tk=me.tk=(me.tk||0)+1,ok=await VOICE.say(L(...me.I[k]),S.lang);if(N!==me||tk!==me.tk)return;me.busy=false;if(!ok){S.voice=false;$('#vs').textContent=L('لا يوجد صوت عربي على هذا الجهاز. الشرح مكتوب على الفيديو.','No voice is available on this device. The story is written on the video.');$('[data-a=voice]')?.setAttribute('aria-pressed','false')}if(me.hold){me.hold=false;me.v.play().catch(()=>{})}}


/* ---------- قراءة رمز QR ---------- */
let jq;const needQR=()=>jq||(jq=new Promise((a,b)=>{const s=document.createElement('script');s.src='jsqr.js';s.onload=a;s.onerror=b;document.head.append(s)}));
const station=t=>{const m=/#?\bst-(\d{1,2})\b/i.exec(t||''),n=m?+m[1]:0;return n>=1&&n<=11?n:0};
const cv=document.createElement('canvas');
function decode(src,w,h,mx){const k=Math.min(1,mx/Math.max(w,h));cv.width=Math.round(w*k);cv.height=Math.round(h*k);const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(src,0,0,cv.width,cv.height);const d=g.getImageData(0,0,cv.width,cv.height);return window.jsQR(d.data,d.width,d.height)?.data||''}
let sc=0;async function scan(){try{await needQR()}catch{return}const me=++sc;let bad=0;const f=()=>{if(me!==sc||S.tab!=='ar'||S.arv!=='qr'||!ARV.on())return;const v=ARV.video();if(v?.videoWidth){const t=decode(v,v.videoWidth,v.videoHeight,720);if(t){const n=station(t);if(n){ARV.leave();draw();navigator.vibrate?.(60);play(n);return}if(!bad++)toast(L('هذا الرمز ليس من رموز المحطات.','This is not a station code.'))}}setTimeout(f,170)};f()}
async function photo(file){try{await needQR();const b=await createImageBitmap(file);let t='';for(const m of[900,1600,500]){t=decode(b,b.width,b.height,m);if(t)break}const n=station(t);n?play(n):toast(t?L('هذا الرمز ليس من رموز المحطات.','This is not a station code.'):L('لم أجد رمزًا في الصورة. قرّب وصوّر الرمز كاملًا.','No code found. Move closer and capture the whole code.'))}catch{toast(L('تعذر فتح الصورة. جرّب صورة أخرى.','Could not open that photo. Try another.'))}}
$('#dlg').addEventListener('close',()=>{quiet();$('#dlg').innerHTML=''});
$('#dlg').addEventListener('click',e=>{if(e.target.id==='dlg')e.target.close()});
function simOut(base,r,path,Y,mx){return`<h2>${r.mx<base.mx*.98?`أطول طابور ينزل ${Math.round((1-r.mx/base.mx)*100)}%`:'غيّر الإعدادات وقارن'}</h2><div class="kp"><div><span class="big">${P(r.mx)}</span>أكبر طابور، شخص<br><small>الأساس ${P(base.mx)}</small></div><div><span class="big">${P(r.w)}</span>أطول انتظار، ثانية<br><small>الأساس ${P(base.w)}</small></div></div>
 <svg viewBox="0 0 600 235" style="width:100%;height:auto;margin-top:14px" role="img" aria-label="حجم الطابور خلال الساعة"><path d="M40 200H580M40 30H580" stroke="var(--line)"/><text x="34" y="204" text-anchor="end" font-size="14" fill="var(--soft)">0</text><text x="36" y="35" text-anchor="end" font-size="14" fill="var(--soft)">${P(mx)}</text><text x="40" y="224" font-size="14" fill="var(--soft)" text-anchor="middle">0</text><text x="580" y="224" font-size="14" fill="var(--soft)" text-anchor="middle">60 د</text><path d="${path(base.ser)}" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="5 4"/><path d="${path(r.ser)}" fill="none" stroke="var(--brick)" stroke-width="3"/></svg>
 <p class="s">المتقطع: مدخل 1.5 م بلا مواعيد وكل الحافلات معًا. المتصل: إعداداتك. إجمالي الوصول ${P(r.tot)} شخص في الساعة.</p><p class="s">نموذج طابور مبسط: 80 شخص/متر/دقيقة و45 راكبًا لكل حافلة، ولا يحسب تفتيش الحقائب أو التذاكر. قيم الوصول افتراضات تُستبدل بالعد الميداني.</p>`}
const clock=()=>String(Math.floor(S.el/60)).padStart(2,'0')+':'+String(Math.floor(S.el%60)).padStart(2,'0');


/* ---------- الربط بالموقع الأساسي ---------- */
const TITLE={route:()=>L('خطط مسارك','Plan your route'),ar:()=>L('الجولة ثلاثية الأبعاد والواقع المعزز','3D tour and augmented reality'),share:()=>L('رأيك والبلاغات','Feedback and reports'),sponsors:()=>L('رعاة الرحلة','Sponsors'),count:()=>'عد المشاة',sim:()=>'محاكاة الطابور',data:()=>'نتائج العد والاستبيان',spedit:()=>'إدارة الرعاة'};
const PARENT={route:'map',ar:'map',share:'services',sponsors:'services',count:'ops',sim:'ops',data:'ops',spedit:'ops'};
const RTAB=[['count','العد'],['sim','المحاكاة'],['data','النتائج']];
const view=t=>{S.tab=t;const p=PARENT[t],r=p==='ops';return`${back(p,p==='map'?L('الخريطة','Map'):p==='services'?L('الخدمات','Services'):'لوحة الحجوزات')}<h1 style="font-size:24px">${TITLE[t]()}</h1>${r&&t!=='spedit'?`<div class="grid3">${RTAB.map(x=>`<a class="chip tabl" href="#${x[0]}" ${x[0]===t?'aria-current="page"':''}>${x[1]}</a>`).join('')}</div>`:''}<div class="x">${V[t]()}</div>`};
const draw=()=>R.render();
function go(t){const q=station(t);if(q){openStation(q);return}if($('#dlg').open)$('#dlg').close();if(location.hash.slice(1)!==t)location.hash=t;draw();scrollTo(0,0)}
function openStation(n){S.arv='qr';S.tab='ar';history.replaceState(null,'','#ar');R.render();play(n)}
function after(cur,prev){S.tab=cur;
 if(prev==='ar'&&cur!=='ar'){ARV.leave();S.full=false;S.talk=false;if($('#dlg').open)$('#dlg').close()}
 if(S.run&&cur!=='count')stop();
 if(cur==='ar'){ARV.mount($('#stage'),S,L,{near(n,el){el.innerHTML=n?`<b>${nm(ST[n-1])}</b>${btn('vid',n,L('فيديو','Video'))}${btn('see',n,L('صور وشرح','Photos'))}`:'';R.i18n(el)}});
  if(S.arv==='qr'&&!ARV.on())$('#stage').innerHTML=`<div class="aim off"><p>${L('افتح الكاميرا ووجّهها إلى رمز QR عند المكان، ويبدأ فيديو الشرح وحده.','Open the camera and point it at the QR code by the place. The video starts by itself.')}</p></div>`;else if(S.arv==='qr')$('#stage').insertAdjacentHTML('beforeend','<div class="aim"></div>');R.i18n($('#stage'))}
 document.body.style.overflow=S.full&&cur==='ar'?'hidden':''}
// أجزاء تُضاف داخل صفحات الموقع الأساسي
const lk=(h,t,d)=>`<a class="card" href="#${h}" style="text-decoration:none;color:inherit;display:block"><div class="row"><b>${t}</b><span style="color:var(--acc);font-weight:700">${L('افتح','Open')}</span></div><div class="mut">${d}</div></a>`;
const tour=()=>`<button class="card tourc" data-a="tour" data-v="top"><img src="img/poster.jpg" alt=""><span><b>${L('الجولة ثلاثية الأبعاد والواقع المعزز','3D tour and augmented reality')}</b><small>${L('شاهد المنطقة من فوق، امشِ بين المباني، وارجع إلى سنة 300م','See the area from above, walk between buildings, go back to 300 CE')}</small></span></button>`;
const inMap=()=>`${lk('route',L('خطط مسارك','Plan your route'),L('اختر وقتك والساعة، ونرتب لك المحطات الأهدأ','Choose your time and hour, and get the quieter stops in order'))}${tour()}<section class="card"><div class="row"><b>${L('محطات الرحلة','Stops of the journey')}</b><span class="mut">${ST.length} ${L('محطة','stops')}</span></div><p class="mut" style="margin:4px 0 10px">${L('اضغط أي محطة للصور والشرح والفيديو.','Tap a stop for photos, story and video.')}</p><div class="x"><div class="pic">${ST.map(x=>btn('st',x[0],`<img src="img/t/${x[0]}_1.jpg" alt="" loading="lazy"><span>${x[0]}. ${nm(x)}</span>`)).join('')}</div></div><button class="btn out" data-a="tour" data-v="qr" style="margin-top:12px">${L('امسح رمز QR عند المحطة','Scan the QR code at a stop')}</button></section>`;
const inServices=()=>lk('share',L('رأيك والبلاغات','Feedback and reports'),L('استبيان في دقيقة، أو بلّغ عن مشكلة','One-minute survey, or report a problem'))+lk('sponsors',L('رعاة الرحلة','Sponsors'),L('الجهات الداعمة وقواعد الرعاية','Supporting organizations and sponsorship rules'));
const inTicket=t=>`<button class="btn" data-a="tour" data-v="walk" style="margin-top:12px">${L('ابدأ جولة الواقع المعزز','Start the AR tour')}</button>`;
const ticketSponsor=()=>spons(0).map(x=>`<div class="x" style="margin-top:12px"><small style="color:var(--gold)">${L('برعاية','Sponsored by')}</small>${plate(x)}</div>`).join('');
const inOps=()=>{const O=all('reports').filter(r=>!r.done);return`${admin()}<section class="card"><div class="row"><b>${L('البلاغات المفتوحة','Open reports')}</b><span class="tag ${O.length?'warn':'ok'}">${O.length}</span></div><div class="x">${O.length?`<ul class="list">${O.map(r=>`<li><div><h3>${L(...(RT[+r.type]||['بلاغ','Report']))}</h3><small>${ST[+r.st-1]?nm(ST[+r.st-1]):''}${r.note?' · <span translate="no">'+esc(r.note)+'</span>':''}</small></div>${btn('done',r.id,L('تم الحل','Resolved'))}</li>`).join('')}</ul>`:`<p class="s" style="margin:6px 0 0">${L('لا توجد بلاغات مفتوحة.','No open reports.')}</p>`}</div></section>${lk('count',L('أدوات البحث','Research tools'),L('عد المشاة، محاكاة الطابور، ونتائج الاستبيان','Pedestrian count, queue simulation and survey results'))}${lk('spedit',L('إدارة الرعاة','Manage sponsors'),L('أضف راعيًا وشعاره، وبيانات التواصل','Add a sponsor, a logo and contact details'))}`};
// مواعيد محجوزة للمصلين (تقريبية): الجمعة 11 إلى 2، والأحد 9 إلى 11
const worship=(date,slot)=>{const w=new Date(date+'T12:00').getDay(),h=+slot.slice(0,2);return w===5&&h>=11&&h<=13?L('صلاة الجمعة','Friday prayer'):w===0&&(h===9||h===10)?L('قداس الأحد','Sunday mass'):''};
let tk;const tick=()=>{S.el=(Date.now()-S.run)/1000;if($('#clk')){$('#clk').textContent=clock();live()}};
function live(){const w=Math.max(.3,S.cw-S.co),n=S.a+S.b,f=S.el?n/(S.el/60)/w:0;if(!$('#cf'))return;$('#ca').textContent=S.a;$('#cb').textContent=S.b;$('#cf').textContent=f.toFixed(1);$('#cl').textContent=n&&S.el>=10?los(f):'–'}
const stop=()=>{if(S.run){S.el=(Date.now()-S.run)/1000;S.run=0;clearInterval(tk)}};

const A={tab:go,
pi(v){sheet(S.st,+v)},pv(v){sheet(+v)},close(){$('#dlg').close()},
arv(v){if(ARV.on())ARV.leave();S.talk=false;VOICE.hush();if(v==='old'||v==='qr')S.full=false;S.arv=v;draw()},arm(v){S.arm=+v;S.talk=false;VOICE.hush();draw()},jump(v){S.arm=Math.max(S.arm,ARV.goto(+v));draw();$('#stage').scrollIntoView({block:'nearest'})},arg(v){$('#dlg').close();if(S.tab!=='ar')go('ar');if(ARV.on())ARV.leave();S.arv='walk';A.jump(v)},arz(v){ARV.zoom(+v)},arr(v){ARV.turn(+v)},full(){S.full=!S.full;draw()},qrs(){S.qrs=!S.qrs;draw()},vid(v){play(+v)},
voice(){S.voice=S.voice===false;$('[data-a=voice]').setAttribute('aria-pressed',S.voice);if(!N)return;if(!S.voice){const h=N.hold;N.tk=(N.tk||0)+1;VOICE.hush();N.busy=N.hold=false;if(h)N.v.play()}else N.i=-1},
async cam(){if(ARV.on()){ARV.leave();draw();return}const r=await ARV.open();if(r)toast(r==='none'?L('لا توجد كاميرا على هذا الجهاز.','No camera on this device.'):L('الكاميرا غير متاحة هنا. افتح الرابط في متصفح الموبايل واسمح بالكاميرا.','The camera is not available here. Open the link in your phone browser and allow it.'));draw();if(!r&&S.arv==='qr')scan()},
async say(){if(S.talk){S.talk=false;VOICE.hush();draw();return}S.talk=true;draw();const ok=await VOICE.say(tale(),S.lang);if(!ok)toast(L('الصوت غير متاح هنا. النص مكتوب أسفل المجسم.','Audio is not available here. The text is below the model.'));if(S.talk){S.talk=false;if(S.tab==='ar')draw()}},
st(v){sheet(+v)},see(v){sheet(+v)},who(v){S.fb.who=+v;draw()},lik(v){S.fb[v[0]]=+v[1];draw()},sendfb(){put('feedback',{id:uid(),...S.fb,at:Date.now()});S.fb={};draw();toast(db?L('وصل رأيك، شكرًا.','Received, thank you.'):L('شكرًا. رأيك محفوظ على هذا الجهاز فقط.','Thank you. Your answers are saved on this device only.'))},
rtype(v){S.rep.type=+v;draw()},sendrep(){put('reports',{id:uid(),...S.rep,at:Date.now()});S.rep={type:0,st:S.rep.st,note:''};draw();toast(db?L('وصل البلاغ لشاشة الإدارة.','Report sent to staff.'):L('البلاغ محفوظ على هذا الجهاز فقط ولم يُرسل.','The report is saved on this device only and was not sent.'))},
sptier(v){S.np.tier=+v;draw()},
async spadd(){const n=S.np,name=n.name.trim(),url=n.url.trim();if(!name)return toast('اكتب اسم الجهة.');if(url&&!linkOk(url))return toast('الرابط لازم يبدأ بـ https://');if(spons(n.tier).length>=TIER[n.tier][0])return toast('الفئة مكتملة. اختر فئة أخرى أو احذف راعيًا.');const p=put('sponsors',{id:uid(),name,url,tier:n.tier,logo:n.logo,at:Date.now()});S.np={tier:n.tier,name:'',url:'',logo:''};draw();toast('أُضيف الراعي، ويظهر الآن للزائر.');await p},
spdel(v){const x=all('sponsors').find(q=>q.id===v);put('sponsors',{id:x.id,del:true,at:Date.now()});draw();toast('حُذف الراعي.')},
spcs(){put('sponsors',{id:'contact',text:(S.spc??'').trim(),at:Date.now()});S.spc=undefined;draw();toast('حُفظت بيانات التواصل.')},
done(v){const r=all('reports').find(x=>x.id===v);put('reports',{...r,done:true});draw()},
run(){if(S.run)stop();else{S.run=Date.now()-S.el*1000;tk=setInterval(tick,500)}draw()},
tap(v){S[v]++;S.last=v;$('[data-a=undo]').disabled=false;live()},undo(){if(S.last&&S[S.last]>0){S[S.last]--;S.last=null}live();$('[data-a=undo]').disabled=true},
reset(){stop();S.a=S.b=S.el=0;S.last=null;draw()},
savec(){const w=Math.max(.3,S.cw-S.co),f=(S.a+S.b)/(S.el/60)/w;put('counts',{id:uid(),st:S.cp,sec:Math.round(S.el),a:S.a,b:S.b,w,flow:+f.toFixed(2),los:los(f),at:Date.now()});S.a=S.b=S.el=0;S.last=null;go('data');toast('حُفظت القراءة، وبطاقة المحطة تعرضها لمدة ساعة.')},
delc(v){const c=all('counts').find(x=>x.id===v);put('counts',{...c,del:true});draw();toast('حُذفت القراءة.')},
sp(v){S.sim.sp=v==='1';draw()},
async copy(c){const K={counts:['at','st','sec','a','b','w','flow','los'],feedback:['at','who','c','w','r'],reports:['at','type','st','note','done']}[c];const T=[K.join('\t'),...all(c).map(r=>K.map(k=>k==='at'?new Date(+r.at).toLocaleString('sv'):String(r[k]??'').replace(/[\t\n]/g,' ').replace(/^[=+@-]/,"'$&")).join('\t'))].join('\n');try{await navigator.clipboard.writeText(T);toast('تم النسخ.')}catch{toast('المتصفح منع النسخ. جرّب من متصفح آخر.')}}};

Object.assign(A,{bus(v){S.bus=v;draw()},
hour(v){S.hour=+v;draw()},budget(v){S.budget=+v;draw()},calm(){S.calm=!S.calm;draw()},
pin(v){S.sel=+v;draw();const c=$('#picked'),b=c.getBoundingClientRect();if(b.top<60||b.bottom>innerHeight-80)c.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})},
async capd(v){const d=R.od(),o=slotDoc(d,S.bus)||{},n=Math.min(5000,Math.max(200,(+o.cap||R.CAP)+ +v));if(await adm('slots',{id:sid(d,S.bus),cap:n,shut:!!o.shut,at:Date.now()}))draw()},
async shut(){const d=R.od(),o=slotDoc(d,S.bus)||{},n=taken(d,S.bus);if(await adm('slots',{id:sid(d,S.bus),cap:+o.cap||R.CAP,shut:!o.shut,at:Date.now()})){draw();toast(o.shut?L('الموعد مفتوح للحجز.','This time is open.'):n?L('أُغلق الموعد. الحجوزات القديمة عليه ما زالت سارية: ','Closed. Existing bookings still stand: ')+P(n):L('أُغلق الموعد أمام الحجز.','Closed for booking.'))}},
async addbus(){const d=R.od(),s=S.bus;if(worship(d,s))return toast(L('الموعد للمصلين. اختر موعدًا آخر.','This time is for worshippers. Choose another.'));if(slotDoc(d,s)?.shut)return toast(L('الموعد مغلق. افتحه أولًا.','This time is closed. Open it first.'));if(buses(d,s).length>=3)return toast(L('ثلاث حافلات في هذا الموعد. وزّع على موعد تالٍ.','Three buses already. Use a later time.'));if(taken(d,s)+45>cap(d,s))return toast(L('لا يوجد مكان كافٍ في هذا الموعد.','Not enough space at this time.'));if(await adm('buses',{id:'BUS-'+uid(),date:d,slot:s,n:45,at:Date.now()})){draw();toast(L('أُضيفت الحافلة على ','Bus added at ')+R.t12(s))}},
async delbus(v){const b=all('buses').find(x=>x.id===v);if(b&&await adm('buses',{id:v,del:true,at:Date.now()})){draw();toast(L('حُذفت الحافلة.','Bus removed.'))}},
async check(){let c=S.gate.toUpperCase().trim();if(c.includes('|'))c=c.split('|')[1]||'';if(!c)return toast(L('اكتب رقم التذكرة.','Type the ticket number.'));
 const t=R.items().find(x=>x.id===c||x.id==='MA-'+c)||all('buses').find(x=>x.id===c||x.id==='BUS-'+c);
 if(!t)return toast(L('الرقم غير موجود. راجعه مع الزائر.','Number not found. Check it with the visitor.'));
 if(t.status==='cancelled')return toast(L('هذا الحجز ملغى.','This booking was cancelled.'));
 if(inAt(t.id))return toast(L('التذكرة استُخدمت من قبل.','This ticket was already used.'));
 if(t.date!==R.today())return toast(L('التذكرة ليوم ','This ticket is for ')+R.dname(t.date));
 const n=t.n!==undefined?+t.n||0:(+t.eg||0)+(+t.fr||0);
 if(await adm('checkins',{id:t.id,date:t.date,n,at:Date.now()})){S.gate='';draw();toast(L('تم الدخول: ','Checked in: ')+n+L(' زائر، موعد ',' visitors, time ')+R.t12(String(t.slot)))}}});
addEventListener('keydown',e=>{const g=e.target.closest?.('g[data-a]');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();A.pin(g.dataset.v);document.querySelector(`g[data-v="${g.dataset.v}"]`)?.focus({preventScroll:true})}if(e.key==='Enter'&&e.target.id==='gate')A.check()});
A.tour=v=>{if(ARV.on())ARV.leave();S.arv=v;S.full=false;go('ar')};
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.disabled){const a=b.dataset.a,v=b.dataset.v;A[a]?.(v);if(!/tab|tap|tour/.test(a)){const n=[...document.querySelectorAll(`[data-a="${a}"]`)].find(x=>x.dataset.v===v);n?.focus?.({preventScroll:true})}}});
addEventListener('input',e=>{const i=e.target.id,v=e.target.value;
 if(i==='arop'){const o=$('.stage .ov');if(o)o.style.opacity=v/100}if(i==='np-name')S.np.name=v;if(i==='np-url')S.np.url=v;if(i==='spc')S.spc=v;if(i==='rnote')S.rep.note=v;if(i==='rst')S.rep.st=+v;if(i==='gate')S.gate=v;if(i==='cp')S.cp=+v;if(i==='cw'){S.cw=+v||.5;live()}if(i==='co'){S.co=+v||0;live()}
 if(i.startsWith('s-')){const k=i.slice(2);S.sim[k]=+v;$('#o-'+k).textContent=v;const d=document.createElement('div');d.innerHTML=V.sim();$('#simout').innerHTML=$('#simout',d).innerHTML}});
async function logo(f){const u=URL.createObjectURL(f);try{const m=new Image();m.src=u;await m.decode();const w=m.naturalWidth||320,h=m.naturalHeight||160;let k=Math.min(1,360/w,180/h),d;for(let i=0;i<5;i++){const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));c.getContext('2d').drawImage(m,0,0,c.width,c.height);d=c.toDataURL('image/webp',.85);if(d.length<60000)break;k*=.75}S.np.logo=d;draw()}catch{toast('تعذر فتح الصورة. جرّب PNG أو JPG.')}URL.revokeObjectURL(u)}
addEventListener('change',e=>{if(e.target.id==='spf'&&e.target.files[0])logo(e.target.files[0]);if(e.target.id==='qrf'&&e.target.files[0]){photo(e.target.files[0]);e.target.value=''}});

addEventListener('keydown',e=>{if(e.key==='Escape'&&S.full&&!$('#dlg').open){S.full=false;draw()}});
const hot={get:()=>({fb:S.fb,rep:S.rep,np:{...S.np,logo:''},cw:S.cw,co:S.co,a:S.a,b:S.b,el:S.el,sim:S.sim,hour:S.hour,budget:S.budget,calm:S.calm,sel:S.sel,bus:S.bus,gate:S.gate}),set:d=>{for(const k in d||{})if(k in S)S[k]=d[k]}};
return{cap,bused,inAt,capText,soft,slotShut:(d,s)=>!!slotDoc(d,s)?.shut,view,after,busy,station,openStation,inMap,inServices,inTicket,ticketSponsor,inOps,tour,worship,MINE,PARENT,hot}})();
