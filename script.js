/* Bluesky Nail Academy demo. Edit the data lists below. */
const KEY='bluesky_demo_records',$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const F='french-nails.png',N='nude-nails.png',A1='academy-logo-wall.png',A2='academy-training.png',A3='academy-room.png';
// [name, image, position, description, booking option]
const SV=[['Classic Manicure',N,'50% 50%','Shaping, cuticle care and polish.','Manicure'],['Spa Manicure',N,'50% 20%','A relaxed, extended hand-care session.','Manicure'],['Gel Nail Polish',N,'50% 70%','Glossy colour with a lasting finish.','Gel Polish'],['Nail Extensions',F,'50% 40%','Added length with a natural shape.','Nail Extensions'],['Acrylic Nail Extensions',F,'30% 60%','Acrylic length and strength.','Acrylic Extensions'],['Gel Extensions',N,'70% 40%','Lightweight gel length.','Nail Extensions'],['Nail Art',F,'70% 30%','Hand-finished designs.','Nail Art'],['French Nail Art',F,'50% 50%','The classic white tip, neatly done.','Nail Art'],['Custom Nail Designs',N,'30% 30%','Bring an idea and we will plan it.','Custom Nail Design'],['Nail Refills and Maintenance',F,'40% 20%','Upkeep for grown-out nails.','Nail Extensions']];
const CR=[['Beginner Nail Art Training',A3,'Start from the basics of nail art.',['Tools and prep','Basic designs']],['Professional Nail Art',A1,'Build skill for creative, polished work.',['Design planning','Practical practice']],['Nail Extensions Training',A2,'Learn extension techniques hands-on.',['Application','Shaping']],['Advanced Nail Art Techniques',F,'Take your designs further.',['Detailed art','Finishing']],['Nail Design and Application',N,'Combine design with careful application.',['Colour choice','Application']]];
const G=[[F,'French Nails','French manicure','50% 50%','3/5'],[A1,'Academy and Training','Students at work','50% 40%','4/5'],[N,'Gel Nails','Soft nude finish','50% 40%','4/5'],[A2,'Academy and Training','Practical training','50% 40%','1/1'],[N,'Nail Art','Close detail','60% 80%','1/1'],[A3,'Salon','The studio space','50% 50%','1/1'],[F,'Nail Extensions','Extension shape','40% 80%','1/1'],[A1,'Salon','Studio interior','50% 15%','3/2']];
const RV=['Elated with the service of the staff.','She is extremely knowledgeable, patient, and hands-on with every student.','It was a very good experience and I love the place.'];
const FQ=[['What nail services are available?','Manicure, gel polish, extensions, nail art and custom designs are listed. Please enquire for details.'],['How can I book an appointment?','Use the booking form here (demo only), call 088286 59770 or send a WhatsApp message.'],['Do you offer nail extension services?','Nail extensions are listed among our services. Please enquire for specifics.'],['Do you provide professional nail art training?','Yes, the academy offers nail art training. Please enquire about course details.'],['How long is the nail art course?','The 21-day course shown here is illustrative. Please confirm the schedule with the academy.'],['Can beginners join the academy?','A beginner course is listed. Please confirm entry requirements with the academy.'],['How can I enquire about course fees?','Fees are on enquiry. Call, WhatsApp or use the course enquiry form.'],['How can I contact Bluesky Nail Academy?','Call 088286 59770, use WhatsApp, or visit us at Dr Gurusamy Road, Chetpet, Chennai.']];
const SOPT=['Manicure','Gel Polish','Nail Extensions','Nail Art','Acrylic Extensions','Custom Nail Design','Other'],TS=['10:00 AM','11:30 AM','1:00 PM','2:30 PM','4:00 PM','5:30 PM'];

$('#svcList').innerHTML=SV.map((s,i)=>`<div class="sr rv"><img src="${s[1]}" alt="${s[0]}" style="object-position:${s[2]}"><div><h3>${s[0]}</h3><p>${s[3]}</p><small>Price on enquiry</small></div><div><button class="btn ghost-d" data-d="${i}">View Details</button><button class="btn solid" data-b="${i}">Book This Service</button></div></div>`).join('');
$('#crsList').innerHTML=CR.map((c,i)=>`<article class="cr rv"><img src="${c[1]}" alt="${c[0]}"><div><h3>${c[0]}</h3><small>Duration: to be confirmed</small><p>${c[2]}</p><p>${c[3].join(' · ')}</p><button data-c="${c[0]}">Enquire About Course</button></div></article>`).join('');
$('#cs').innerHTML+=['21-Day Nail Art Course (illustrative)',...CR.map(c=>c[0])].map(c=>`<option>${c}</option>`).join('');
const cats=['All','Nail Extensions','Nail Art','Gel Nails','French Nails','Salon','Academy and Training'];
$('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('');
$('#masonry').innerHTML=G.map(g=>`<div class="mi rv" data-c="${g[1]}"><img src="${g[0]}" alt="${g[2]}" style="aspect-ratio:${g[4]};object-position:${g[3]}"><span>${g[2]}</span></div>`).join('');
$('#faqList').innerHTML=FQ.map(f=>`<div class="fq"><button aria-expanded="false">${f[0]}</button><div><p>${f[1]}</p></div></div>`).join('');
$('#sChips').innerHTML=SOPT.map(s=>`<button type="button" class="chip">${s}</button>`).join('');
$('#tChips').innerHTML=TS.map(s=>`<button type="button" class="chip">${s}</button>`).join('');

// Nav, scroll, reveal
const bg=$('#burger');bg.onclick=()=>{const o=$('#menu').classList.toggle('o');bg.classList.toggle('o',o);bg.setAttribute('aria-expanded',o)};
$$('#menu a').forEach(a=>a.onclick=()=>{$('#menu').classList.remove('o');bg.classList.remove('o')});
addEventListener('scroll',()=>{$('#nav').classList.toggle('s',scrollY>10);$('#top').classList.toggle('v',scrollY>600)});$('#top').onclick=()=>scrollTo({top:0,behavior:'smooth'});
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),io.unobserve(x.target))),{threshold:.1});$$('.rv').forEach(el=>io.observe(el));

// Modals
const modal=$('#modal'),lb=$('#lb'),show=h=>{$('#mc').innerHTML=h;modal.classList.add('open')};
$$('[data-x]').forEach(b=>b.onclick=()=>b.closest('.modal').classList.remove('open'));$$('.modal').forEach(m=>m.onclick=e=>{if(e.target===m)m.classList.remove('open')});
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.modal').forEach(m=>m.classList.remove('open'));if(lb.classList.contains('open')){if(e.key==='ArrowRight')lbGo(1);if(e.key==='ArrowLeft')lbGo(-1)}});

// Records
const ref=()=>'BNA-'+Date.now().toString(36).toUpperCase().slice(-6);
function save(r){try{const a=JSON.parse(localStorage.getItem(KEY)||'[]');a.push(r);localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
const done=(r,html)=>show(`<h3>Demo ${r.type==='course'?'enquiry':'booking'} received</h3><p><b>Reference: ${r.id}</b></p><p>This is a frontend demo. No real appointment or course seat is confirmed.</p><dl>${html}</dl><a class="btn solid" href="admin.html">View in demo admin</a>`);
const row=(k,v)=>`<dt>${k}</dt><dd>${esc(v)||'-'}</dd>`;
function check(form,rules){let ok=true;for(const k in rules){const el=form[k],m=rules[k](el.value.trim());el.classList.toggle('bad',m!==true);const e=el.parentElement.querySelector('em');if(e)e.textContent=m===true?'':m;if(m!==true)ok=false}return ok}
const phone=v=>/^(\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g,''))||'Enter a valid mobile number.',req=m=>v=>!!v||m,mail=v=>!v||/^\S+@\S+\.\S+$/.test(v)||'Enter a valid email.';

// Service booking wizard
const B={step:1,svc:'',time:''},sf=$('#sf');sf.date.min=new Date().toISOString().slice(0,10);
$('#st').innerHTML=['Service','Date and time','Details','Review'].map(s=>`<li>${s}</li>`).join('');
const sel=(id,k,t)=>{$$(id+' .chip').forEach(c=>c.classList.toggle('sel',c.textContent===t));B[k]=t};
$('#sChips').onclick=e=>e.target.classList.contains('chip')&&sel('#sChips','svc',e.target.textContent);
$('#tChips').onclick=e=>e.target.classList.contains('chip')&&sel('#tChips','time',e.target.textContent);
const rows=()=>row('Service',B.svc)+row('Date',sf.date.value)+row('Time (demo slot)',B.time)+row('Name',sf.name.value.trim())+row('Mobile',sf.phone.value.trim())+row('Email',sf.email.value.trim())+row('Requirements',sf.notes.value.trim());
function go(n){B.step=n;$$('.step').forEach(s=>s.classList.toggle('show',+s.dataset.s===n));$$('#st li').forEach((l,i)=>l.classList.toggle('on',i<n));$('#bk').style.visibility=n===1?'hidden':'visible';$('#nx').textContent=n===4?'Submit booking':'Continue';if(n===4)$('#rev').innerHTML=rows()}
$('#bk').onclick=()=>go(B.step-1);
$('#nx').onclick=()=>{const n=B.step;if(n===1&&!B.svc)return alert('Please select a service.');
if(n===2){const d=check(sf,{date:v=>v>=sf.date.min||'Choose today or a later date.'});$('#te').textContent=B.time?'':'Choose a demo time slot.';if(!d||!B.time)return}
if(n===3&&!check(sf,{name:v=>v.length>1||'Enter your name.',phone,email:mail}))return;
if(n===4){const r={id:ref(),type:'service',name:sf.name.value.trim(),phone:sf.phone.value.trim(),email:sf.email.value.trim(),item:B.svc,date:sf.date.value,time:B.time,notes:sf.notes.value.trim(),status:'Pending',demo:true};save(r);done(r,rows());sf.reset();B.svc=B.time='';$$('.chip').forEach(c=>c.classList.remove('sel'));go(1);return}go(n+1)};
go(1);
// Course enquiry
const cf=$('#cfm');cf.onsubmit=e=>{e.preventDefault();if(!check(cf,{name:v=>v.length>1||'Enter a name.',phone,email:v=>/^\S+@\S+\.\S+$/.test(v)||'Enter a valid email.',course:req('Choose a course.'),batch:req('Choose a batch.'),exp:req('Choose one.')}))return;
const r={id:ref(),type:'course',name:cf.name.value.trim(),phone:cf.phone.value.trim(),email:cf.email.value.trim(),item:cf.course.value,batch:cf.batch.value,exp:cf.exp.value,notes:cf.notes.value.trim(),date:'',time:cf.batch.value,status:'Pending',demo:true};save(r);
done(r,row('Course',r.item)+row('Name',r.name)+row('Phone',r.phone)+row('Email',r.email)+row('Batch',r.batch)+row('Experience',r.exp)+row('Questions',r.notes));cf.reset()};
$$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button').forEach(x=>x.classList.toggle('on',x===b));sf.hidden=b.dataset.t!=='s';cf.hidden=b.dataset.t!=='c'});
function tab(t){$(`.tabs [data-t=${t}]`).click();$('#book').scrollIntoView({behavior:'smooth'})}
$('#svcList').onclick=e=>{const d=e.target.dataset;if(d.d!==undefined){const s=SV[d.d];show(`<h3>${s[0]}</h3><p>${s[3]}</p><p><b>Price on enquiry.</b></p><button class="btn solid" id="mb">Book This Service</button>`);$('#mb').onclick=()=>{modal.classList.remove('open');pickSvc(s[4])}}if(d.b!==undefined)pickSvc(SV[d.b][4])};
function pickSvc(s){tab('s');sel('#sChips','svc',s);go(2)}
function enq(c){tab('c');cf.course.value=c.includes('21-Day')?'21-Day Nail Art Course (illustrative)':c}
$('#courses').onclick=e=>{if(e.target.dataset.c)enq(e.target.dataset.c)};

// Gallery
let cur=[],ci=0;
$('#filters').onclick=e=>{if(e.target.tagName!=='BUTTON')return;$$('#filters button').forEach(b=>b.classList.toggle('on',b===e.target));$$('.mi').forEach(m=>m.classList.toggle('hide',e.target.textContent!=='All'&&m.dataset.c!==e.target.textContent))};
$('#masonry').onclick=e=>{const m=e.target.closest('.mi');if(!m)return;cur=$$('.mi:not(.hide)');ci=cur.indexOf(m);lbGo(0);lb.classList.add('open')};
function lbGo(d){ci=(ci+d+cur.length)%cur.length;const i=cur[ci].querySelector('img');$('#li').src=i.src;$('#li').alt=i.alt;$('#lc').textContent=i.alt}
$('#lp').onclick=()=>lbGo(-1);$('#ln').onclick=()=>lbGo(1);

// Reviews, FAQ, contact form
let ri=0;const q=$('#q'),rq=()=>q.innerHTML=`<span class="stars">★★★★★</span><p>“${RV[ri]}”</p>`;rq();
const rn=d=>{q.style.opacity=0;setTimeout(()=>{ri=(ri+d+RV.length)%RV.length;rq();q.style.opacity=1},300)};$('#qp').onclick=()=>rn(-1);$('#qn').onclick=()=>rn(1);setInterval(()=>rn(1),7000);
$('#faqList').onclick=e=>{const b=e.target.closest('button');if(b){const o=b.parentElement.classList.toggle('o');b.setAttribute('aria-expanded',o)}};
$('#cf').onsubmit=e=>{e.preventDefault();const c=e.target,m=$('#cm');if(c.n.value.trim().length<2||!/^\d{10,12}$/.test(c.p.value.replace(/\D/g,''))||c.m.value.trim().length<3){m.textContent='Please enter your name, a valid phone number and a message.';return}m.textContent='Thank you. This is a frontend demo, so your message was not sent.';c.reset()};
