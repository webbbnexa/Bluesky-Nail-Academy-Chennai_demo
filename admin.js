/* Demo admin: same localStorage key as the website. Not secure. */
const KEY='bluesky_demo_records',$=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const day=n=>new Date(Date.now()+n*864e5).toISOString().slice(0,10),today=day(0);
let data;try{data=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!Array.isArray(data)){data=[
{id:'SAMPLE-1',type:'service',name:'Sample Customer A',phone:'9000000001',email:'',item:'Nail Extensions',date:day(6),time:'11:30 AM',notes:'',status:'Confirmed',sample:true},
{id:'SAMPLE-2',type:'service',name:'Sample Customer B',phone:'9000000002',email:'',item:'Gel Polish',date:day(2),time:'4:00 PM',notes:'',status:'Pending',sample:true},
{id:'SAMPLE-3',type:'course',name:'Sample Student C',phone:'9000000003',email:'c@example.com',item:'Beginner Nail Art Training',date:'',time:'Weekend',batch:'Weekend',exp:'Beginner',notes:'',status:'Pending',sample:true}];save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}}
function render(){const q=$('#q').value.toLowerCase(),t=$('#ft').value,s=$('#fs').value,n=f=>data.filter(f).length;
$('#stats').innerHTML=`<div><b>${n(b=>b.type==='service')}</b>Service bookings</div><div><b>${n(b=>b.type==='course')}</b>Course enquiries</div><div><b>${n(b=>b.status==='Pending')}</b>Pending requests</div><div><b>${n(b=>b.type==='service'&&b.date>=today&&b.status!=='Cancelled')}</b>Upcoming appointments</div>`;
const rows=data.filter(b=>(!t||b.type===t)&&(!s||b.status===s)&&[b.name,b.phone,b.item].join(' ').toLowerCase().includes(q));
$('#tb').innerHTML=rows.map(b=>`<tr><td>${esc(b.name)}${b.sample?'<span class="tag">Sample</span>':''}</td><td>${esc(b.phone)}</td><td>${b.type==='course'?'Course':'Service'}</td><td>${esc(b.item)}</td><td>${esc(b.date)||'-'}</td><td>${esc(b.time)||'-'}</td><td><select data-s="${b.id}">${['Pending','Confirmed','Cancelled'].map(x=>`<option${x===b.status?' selected':''}>${x}</option>`).join('')}</select></td><td><button data-v="${b.id}">View</button><button data-d="${b.id}">Delete</button></td></tr>`).join('')||'<tr><td colspan="8">No records match.</td></tr>'}
$('#tb').onchange=e=>{const b=data.find(x=>x.id===e.target.dataset.s);if(b){b.status=e.target.value;save();render()}};
$('#tb').onclick=e=>{const d=e.target.dataset;if(d.d&&confirm('Delete this demo record?')){data=data.filter(x=>x.id!==d.d);save();render()}
if(d.v){const b=data.find(x=>x.id===d.v);$('#mc').innerHTML='<h2>'+esc(b.id)+'</h2><dl>'+Object.keys(b).filter(k=>!['sample','demo','id'].includes(k)).map(k=>`<dt>${k}</dt><dd>${esc(b[k])||'-'}</dd>`).join('')+'</dl>';$('#m').classList.add('open')}};
$('#mx').onclick=()=>$('#m').classList.remove('open');$('#q').oninput=render;$('#ft').onchange=render;$('#fs').onchange=render;render();
