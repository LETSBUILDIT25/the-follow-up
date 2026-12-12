const SB_URL='https://jajfytdszdbnjlvvturv.supabase.co',SB_KEY='sb_publishable_U_Ulz4Zcpxgr9_0K4oRwFA_17yInKNH';
/* v4.1: every PostgREST call that fails with "JWT expired" (PGRST303 / 401) refreshes the session once and is retried once */
const cf=async(input,init)=>{const res=await fetch(input,init);
if(res.status!=401||!String(input&&input.url||input).includes('/rest/v1/'))return res;
let t='';try{t=await res.clone().text()}catch(e){}
if(!/PGRST303|jwt expired/i.test(t))return res;
const r=await refresh(),k=r&&r.data&&r.data.session&&r.data.session.access_token;
if(!k){if(dead(r&&r.error))setTimeout(deadSession,0);return res}
const h=new Headers(init&&init.headers);h.set('Authorization','Bearer '+k);return fetch(input,{...init,headers:h})};
const sb=supabase.createClient(SB_URL,SB_KEY,{global:{fetch:cf}});
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const cl=(s,n=120)=>String(s??'').replace(/[<>\u0000-\u001f]/g,' ').replace(/\s+/g,' ').trim().slice(0,n);
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const TD=()=>iso(new Date()),add=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return iso(d)};
const dd=(a,b)=>Math.round((new Date(a+'T12:00')-new Date(b+'T12:00'))/864e5);
const fd=s=>s?new Date(s+'T12:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—';
const ph=s=>{let d=String(s??'').replace(/\D/g,'');if(d.length==12&&d.startsWith('91'))d=d.slice(2);else if(d.length==11&&d[0]=='0')d=d.slice(1);return/^[6-9]\d{9}$/.test(d)?d:''};
const fp=p=>'+91 '+p.slice(0,5)+' '+p.slice(5);
const nd=v=>{let r='',m,s;if(v instanceof Date&&!isNaN(v))r=iso(new Date(+v+432e5));else if(typeof v=='number'&&v>20000&&v<80000)r=new Date(Math.round((v-25569)*864e5)).toISOString().slice(0,10);else{s=String(v??'').trim();if(m=s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))r=m[1]+'-'+pad(m[2])+'-'+pad(m[3]);else if(m=s.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4}|\d{2})\b/))r=(m[3].length==2?'20'+m[3]:m[3])+'-'+pad(m[2])+'-'+pad(m[1])}return r&&!isNaN(Date.parse(r))?r:''};
let me=null,rec=/type=recovery/.test(location.hash),dp=null,pt,tmo;
const S={team:[],cust:[],hist:[],reqs:[],key:''},ui={v:'cc',tab:'today',f:'',q:'',sc:'my',hs:'',a:'login',r:'a',up:null,fu:'20',cd:'',m:null};
const PCOLS='id,role,admin_id,full_name,phone,is_active,done_count,leads_count';
const LG=`<span class="lg"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/><circle cx="18" cy="5" r="3" fill="#FDE047" stroke="none"/></svg></span>`;
function party(n){const e=$('#cb'),c=['#D97706','#FBBF24','#15803D','#DC2626','#1B263B','#FDE047'];let h='';for(let i=0;i<28;i++){const a=Math.PI*2*i/28+Math.random()*.4,r=90+Math.random()*90;h+=`<i style="--x:${Math.cos(a)*r|0}px;--y:${Math.sin(a)*r|0}px;--r:${Math.random()*720-360|0}deg;--c:${c[i%6]};--d:${(Math.random()*.12).toFixed(2)}s"></i>`}
e.innerHTML=`<div class="cx"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><b>Lead / Order Generated 🎉</b><span>${esc(n)} added to your wins</span></div><div class="cf">${h}</div>`;e.className='on';clearTimeout(pt);pt=setTimeout(()=>e.className='',2300)}
function tt(m,go){const e=$('#ts');e.textContent=m;if(go){const b=document.createElement('button');b.className='btn s p';b.style.marginLeft='10px';b.textContent='View in '+go[1];b.dataset.a='tab';b.dataset.v=go[0];e.appendChild(b)}e.style.display='block';clearTimeout(tmo);tmo=setTimeout(()=>e.style.display='none',go?6500:3800)}
const bz=o=>$('#ld').classList.toggle('on',!!o);
const em=e=>{const m=String(e&&e.message||e);return/banned/i.test(m)?'This account is deactivated. Contact your Administrator.':/Invalid login/i.test(m)?'Invalid mobile number or password':/Failed to fetch|NetworkError|Load failed/i.test(m)?'You appear to be offline. Try again.':m};
async function run(f){bz(1);try{return await f()}catch(e){tt(em(e))}finally{bz(0)}}
const pw6=p=>String(p).length>=6||tt('Password must be at least 6 characters')&&0;
const fld=(l,n,t,x)=>`<label>${l}</label><input name="${n}" type="${t||'text'}" ${x||''} autocomplete="off">`;
const PH=n=>fld('Mobile (+91)',n||'phone','tel','maxlength=14 placeholder="10-digit mobile"');
const tbl=(hd,rows)=>`<div class="tw"><table><thead><tr>${hd.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')||`<tr><td colspan="${hd.length}" class="mu">Nothing here yet 🎉</td></tr>`}</tbody></table></div>`;
const nm=i=>(S.team.find(u=>u.id==i)||{}).full_name;
/* ---------- data ---------- */
async function load(){const q=[sb.from('profiles').select(pcols),sb.from('customers').select('*'),sb.from('follow_up_history').select('*')];
if(me.role=='admin')q.push(sb.from('password_reset_requests').select('*').eq('used',false).gt('expires_at',new Date().toISOString()));
const r=await Promise.all(q),e=r.find(x=>x.error);if(e)throw e.error;
S.team=r[0].data;S.cust=r[1].data;S.hist=r[2].data;S.reqs=r[3]?r[3].data:[];me=S.team.find(u=>u.id==me.id)||me}
async function enter(uid){bz(1);try{await probeBiz();const p=await sb.from('profiles').select(pcols).eq('id',uid).maybeSingle();if(p.error)throw p.error;
if(!p.data||!p.data.is_active){try{await sb.auth.signOut({scope:'local'})}catch(e){}wipeTokens();me=null;tt('This account is deactivated. Contact your Administrator.');return}
me=p.data;if(me.role=='admin'){const k=await sb.rpc('get_my_invite_key');S.key=k.data||''}
await sb.rpc('purge_old_history');await load()}catch(e){tt(em(e))}finally{bz(0);R();if(me)startLive()}}
/* ---------- live sync: Supabase Realtime + visibility + 15 s fallback; repaints in place, never closes a modal ---------- */
let ch=null,li=null,lt=null,lv=0,sy=0,sq=0,lvs='wait';
function setLive(s){if(s)lvs=s;const e=$('#lvp');if(!e)return;const st=navigator.onLine?lvs:'off';e.className='lv '+st;e.querySelector('span').textContent=st=='ok'?'Live Sync • Connected':st=='off'?'Offline':'Reconnecting…'}
addEventListener('online',()=>setLive());addEventListener('offline',()=>setLive());
const mxv=(a,k)=>a.reduce((m,x)=>x[k]>m?x[k]:m,'');
const lstamp=()=>S.cust.length+'|'+mxv(S.cust,'updated_at')+'#'+S.hist.length+'|'+mxv(S.hist,'created_at');
async function rstamp(){const q=await Promise.all([sb.from('customers').select('updated_at',{count:'exact'}).order('updated_at',{ascending:false}).limit(1),sb.from('follow_up_history').select('created_at',{count:'exact'}).order('created_at',{ascending:false}).limit(1)]),e=q.find(x=>x.error);if(e)throw e.error;
return q[0].count+'|'+((q[0].data[0]||{}).updated_at||'')+'#'+q[1].count+'|'+((q[1].data[0]||{}).created_at||'')}
async function loadSmall(){const q=[sb.from('profiles').select(pcols)];if(me.role=='admin')q.push(sb.from('password_reset_requests').select('*').eq('used',false).gt('expires_at',new Date().toISOString()));
const r=await Promise.all(q),e=r.find(x=>x.error);if(e)throw e.error;S.team=r[0].data;S.reqs=r[1]?r[1].data:[];me=S.team.find(u=>u.id==me.id)||me}
function paint(anim){const m=$('main');if(!me||!m)return;whoR();
const kc=$('#kc');if(kc)kc.textContent=kct();const nb=$('#nb');if(nb){nb.textContent=S.reqs.length;nb.hidden=!S.reqs.length}
if(ui.v=='add')return;
if(ui.v=='team'){const t=document.createElement('template');t.innerHTML=teamV();m.classList.add('nofx');if(t.innerHTML!==m.innerHTML)m.innerHTML=t.innerHTML;return}
const qb=$('#qb');if(!qb)return;const Q=qset();kpis(!!anim);counts(Q);place();
const t=document.createElement('template');t.innerHTML=qhtml(Q);qb.classList.add('nofx');
const n=t.content.querySelector('.tw'),o=qb.querySelector('.tw');
if(n&&o){if(n.outerHTML!==o.outerHTML){const l=o.scrollLeft;o.replaceWith(n);n.scrollLeft=l}}else qb.innerHTML=t.innerHTML;
const sel=m.querySelector('select[data-a="flt"]');if(sel){const x=document.createElement('template');x.innerHTML='<select>'+fopts()+'</select>';const ns=x.content.firstChild;if(sel.innerHTML!==ns.innerHTML){sel.innerHTML=ns.innerHTML;sel.value=ui.f}}}
async function forceOut(){await stopLive();try{await sb.auth.signOut({scope:'local'})}catch(e){}finally{wipeTokens()}me=null;ui.a='login';tt('This account is deactivated. Contact your Administrator.');R()}
async function syncNow(force){if(!me)return;if(sy){sq=1;return}sy=1;
try{let big=!!force;if(!big){try{big=(await rstamp())!==lstamp()}catch(e){big=false}}
if(big)await load();else await loadSmall();
if(!me)return;if(me.is_active===false){await forceOut();return}paint()}catch(e){}finally{sy=0}
if(sq){sq=0;schedSync()}}
function schedSync(){clearTimeout(lt);lt=setTimeout(()=>syncNow(true),300)}
async function startLive(){const k=++lv;await stopLive();if(k!=lv||!me)return;
try{const f='admin_id=eq.'+me.admin_id,c=sb.channel('tfu-live-sync');
['customers','follow_up_history','profiles','password_reset_requests'].forEach(t=>c.on('postgres_changes',{event:'*',schema:'public',table:t,filter:f},()=>schedSync()));
c.subscribe(s=>{setLive(s=='SUBSCRIBED'?'ok':'wait');if(s=='SUBSCRIBED')syncNow()});ch=c;
tick=Date.now();li=setInterval(()=>{if(document.visibilityState!='visible')return;const n=Date.now(),g=n-tick;tick=n;if(g>40000||lvs!='ok')wake(g>40000);else syncNow()},15000)}catch(e){}}
async function stopLive(){clearInterval(li);clearTimeout(lt);li=lt=null;lvs='wait';const c=ch;ch=null;if(c){try{await sb.removeChannel(c)}catch(e){}}}
/* ---------- v4.1 session safeguards: wake refresh, token forwarding, local cleanup ---------- */
let rfp=null,wk=0,lw=0,dying=0,tick=Date.now();
const dead=e=>!!e&&(e.name=='AuthSessionMissingError'||/refresh_token|refresh token|session_not_found|session_expired/i.test((e.code||'')+' '+(e.message||''))||(e.name=='AuthApiError'&&[400,401,403].includes(e.status)));
function wipeTokens(){try{Object.keys(localStorage).filter(k=>/^sb-.*-auth-token/.test(k)).forEach(k=>localStorage.removeItem(k))}catch(e){}}
function staleTokens(){try{Object.keys(localStorage).filter(k=>/^sb-.*-auth-token/.test(k)).forEach(k=>{let v=null;try{v=JSON.parse(localStorage.getItem(k))}catch(e){}if(!v||!v.expires_at||v.expires_at*1000<Date.now()+10000)localStorage.removeItem(k)})}catch(e){}}
const refresh=()=>rfp||(rfp=sb.auth.refreshSession().then(r=>{if(r&&r.data&&r.data.session)sb.realtime.setAuth(r.data.session.access_token);return r},e=>({data:{},error:e})).then(r=>{rfp=null;return r}));
async function deadSession(){if(dying)return;dying=1;try{stopLive();try{await sb.auth.signOut({scope:'local'})}catch(e){}wipeTokens();if(me){me=null;ui.a='login';R();tt('Your session expired. Please log in again.')}}finally{dying=0}}
async function wake(force){if(!me||wk)return;if(!navigator.onLine){setLive();return}if(!force&&Date.now()-lw<10000)return;wk=1;lw=Date.now();
try{const r=await refresh(),s=r&&r.data&&r.data.session;
if(!s){if(dead(r&&r.error))await deadSession();return}
sb.realtime.setAuth(s.access_token);if(!me)return;
if(!ch||ch.state!='joined'||lvs!='ok')await startLive();else syncNow()}finally{wk=0}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible')wake()});
addEventListener('online',()=>wake(true));addEventListener('focus',()=>wake());
/* ---------- install buttons: hidden once the app is installed ---------- */
function updateInstallVisibility(){let ins=false;try{ins=localStorage.getItem('tfu_pwa_installed')==='true'}catch(e){}
const hide=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true||ins;
document.querySelectorAll('[data-a="inst"],[data-a="help"]').forEach(b=>{b.style.display=hide?'none':''})}
/* ---------- views ---------- */
/* ---------- L6 auth: Clean Trust-Ribbon & Focus Card (view state stays in ui.a / ui.r) ---------- */
let l6i=[],avb=0,kq=0;
const l6x=()=>{l6i.forEach(clearInterval);l6i=[]};
const PM=l=>fld(l,'phone','tel','maxlength=14 placeholder="10-digit mobile"');
const L6T=[['in','Sign In'],['ra','Register (Admin)'],['re','Register (Executive)']];
const QI=[['od','⚠','Anjali Iyer · Overdue'],['','📞','Suresh Patel · Due today'],['ok','✅','Meena Joshi · Lead / Order Generated'],['','🔁','Deepa Menon · Call back later'],['od','⚠','Mohammed Irfan · Overdue'],['','📵','Karthik Rao · No answer, retry queued'],['ok','💬','Lakshmi Narayanan · WhatsApp sent'],['','📞','Kavita Deshmukh · Due today']];
const avKey=()=>ui.a=='login'?'in':ui.a=='reg'?(ui.r=='a'?'ra':'re'):ui.a=='forgot'?'fp':ui.a=='reset'?'rs':'np';
function authSet(v){if(v=='in')ui.a='login';else if(v=='ra'){ui.a='reg';ui.r='a'}else if(v=='re'){ui.a='reg';ui.r='e'}else if(v=='fp'){ui.a='forgot';ui.r='e'}else if(v=='rs')ui.a='reset';else ui.a='newpw'}
const avTabs=()=>{const k=avKey(),on=L6T.some(x=>x[0]==k)?k:'in';return L6T.map(x=>`<button type="button" data-a="auth" data-v="${x[0]}" class="${x[0]==on?'on':''}">${x[1]}</button>`).join('')};
function avForm(){const k=avKey(),bt=t=>`<button class="btn p wd">${t}</button>`,lk=(v,t)=>`<button type="button" class="lk" data-a="auth" data-v="${v}">${t}</button>`;
if(k=='in')return`<h2>Welcome back</h2><p class="sub">Sign in with your mobile number to open your team’s live queue.</p><form data-f="login">${PM('Mobile number (+91)')}${fld('Password','pw','password','placeholder="Your password"')}${bt('Sign In')}</form><p class="lk2">${lk('fp','Forgot password?')}</p>`;
if(k=='ra')return`<h2>Start your team workspace</h2><p class="sub">Create the Administrator account. Your 6-digit Team Invite Key is generated once you register.</p><form data-f="reg">${fld('Business Name','biz','text','placeholder="Your shop or company"')}${fld('Admin Name','name','text','placeholder="Full name"')}${PM('Mobile Number (+91)')}${fld('Recovery Email','email','email','placeholder="name@business.com"')}${fld('Password (min 6)','pw','password','placeholder="At least 6 characters"')}${bt('Create Admin Workspace')}</form><p class="lk2">Already registered? ${lk('in','Sign in')}</p>`;
if(k=='re')return`<h2>Join your team’s queue</h2><p class="sub">Enter the 6-digit Team Invite Key from your Administrator.</p><form data-f="reg">${fld('Team Invite Key','key','text','maxlength=6 inputmode=numeric placeholder="6-digit key" id="ik"')}<div class="ks" id="ks"></div>${fld('Executive Name','name','text','placeholder="Full name"')}${PM('Mobile Number (+91)')}${fld('Password (min 6)','pw','password','placeholder="At least 6 characters"')}${bt('Join Shared Team Queue')}</form><p class="lk2">Already registered? ${lk('in','Sign in')}</p>`;
if(k=='fp'){const ad=ui.r=='a';return`<h2>Reset your password</h2><p class="sub">${ad?'We’ll email a secure recovery link to your Administrator account.':'Your Administrator receives a 6-digit OTP for you. Ask them for it, then set a new password.'}</p><div class="sg"><button type="button" class="${ad?'':'on'}" data-a="role" data-v="e">Executive (OTP)</button><button type="button" class="${ad?'on':''}" data-a="role" data-v="a">Administrator (email)</button></div><form data-f="forgot">${ad?fld('Registered email','email','email','placeholder="name@business.com"'):PM('Registered mobile (+91)')}${bt(ad?'Send Recovery Email':'Send Reset OTP to Administrator')}</form><p class="lk2">${ad?'':lk('rs','I already have an OTP')+' · '}${lk('in','Back to sign in')}</p>`}
if(k=='rs')return`<h2>Enter your reset OTP</h2><p class="sub">Ask your Administrator for the 6-digit OTP shown on their dashboard.</p><form data-f="reset">${PM('Registered mobile (+91)')}${fld('6-digit OTP','otp','text','maxlength=6 inputmode=numeric placeholder="OTP from your Administrator"')}${fld('New password (min 6)','pw','password','placeholder="At least 6 characters"')}${bt('Reset password')}</form><p class="lk2">${lk('in','Back to sign in')}</p>`;
return`<h2>Set a new password</h2><p class="sub">Choose a new password for your Administrator account.</p><form data-f="newpw">${fld('New password (min 6)','pw','password','placeholder="At least 6 characters"')}${bt('Save password')}</form>`}
function authV(){return`<div class="l6"><header class="rb"><div class="bn">${LG.replace('class="lg"','class="bl"')}<div><b>The Follow Up</b><small>Shared team follow-up workspace</small></div></div><div class="rc"><span class="lvp"><i class="dot"></i>LIVE REAL-TIME WORKSPACE SYNC</span><button type="button" class="btn p sm" data-a="inst">⬇ Install App</button><button type="button" class="btn gh sm" data-a="help">How to install</button></div></header>
<section class="hero"><h1>Never Lose Another Repeat Order to a <em>Forgotten Call.</em></h1><p>Turn daily customer lists and invoices into a prioritized calling queue—with custom auto follow-ups and instant team accountability.</p>
<div class="tkw" aria-hidden="true"><span class="tl"><i class="dot"></i><span>LIVE CALL QUEUE</span></span><div class="tkr"><div class="tkm">${[...QI,...QI].map(x=>`<span class="it ${x[0]}"><i class="d"></i>${x[1]} ${x[2]}</span>`).join('')}</div></div></div>
<div class="pf"><div class="pb"><div><b>Custom Interval</b><span>Flexible follow-up cycles</span></div><div class="trk"><i></i></div></div><div class="pb"><div><b>Auto Queued</b><span>Instant daily call list</span></div><div class="num"><em data-roll="86">0</em><small>calls ready</small></div></div><div class="pb"><div><b>Zero Missed Calls</b><span>Real-time overdue radar</span></div><div class="num ok"><em data-down="9">9</em><small>missed</small></div></div></div></section>
<section class="stage"><div class="grd"></div><div class="aur a1"></div><div class="aur a2"></div>
<div class="chips l" aria-hidden="true"><div class="chip" style="--d:0s">✅<span>Due Today<small>Priority calls ready</small></span></div><div class="chip" style="--d:-2s">🔔<span>Live Sync<small>Connected</small></span></div></div>
<div class="c3" id="c3"><div class="fc"><div class="at" id="at">${avTabs()}</div><div class="fl" id="fl">${avForm()}</div><div class="gl"></div></div></div>
<div class="chips r" aria-hidden="true"><div class="chip" style="--d:-1s">⚠<span>Overdue Radar<small>Always watching</small></span></div><div class="chip" style="--d:-3s">🎉<span>Lead Won<small>Order generated</small></span></div></div></section>
<section class="tst"><div class="tc" style="--i:0"><div class="ic">🗓</div><b>Custom Auto Follow-Up</b><p>Set flexible follow-up intervals tailored to each buyer or billing cycle—every due call surfaces automatically on time.</p></div><div class="tc" style="--i:1"><div class="ic">🧩</div><b>Smart Duplicate Merging</b><p>Upload Excel, CSV, or PDF customer sheets in seconds; repeat numbers merge automatically while preserving past call remarks.</p></div><div class="tc" style="--i:2"><div class="ic">🔑</div><b>Instant 6-Digit Team Key</b><p>Bring your sales and billing staff onto one shared live queue with role-based controls and zero training required.</p></div><div class="tc" style="--i:3"><div class="ic">📡</div><b>Live Overdue &amp; Lead Radar</b><p>Track pending calls, overdue follow-ups, and confirmed orders across every team member in real time.</p></div></section></div>`}
async function keyChk(raw){const el=$('#ik'),s=$('#ks');if(!el||!s)return;const v=String(raw).replace(/\D/g,'').slice(0,6);if(el.value!=v)el.value=v;const my=++kq;
if(v.length<6){s.className='ks';s.innerHTML=`<span>Enter the 6-digit key from your Administrator (${v.length}/6)</span>`;return}
s.className='ks';s.innerHTML='<span>Checking key…</span>';
try{const r=await sb.rpc('validate_invite_key',{p_key:v});if(my!=kq)return;if(r.error)throw r.error;
if(r.data){s.className='ks ok';s.innerHTML=`<svg class="ck" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><span><b>Key verified</b> · joining ${esc(r.data)}’s shared team queue</span>`}
else{s.className='ks bad';s.innerHTML='<span><b>Invalid key.</b> Check it with your Administrator.</span>'}}
catch(e){if(my!=kq)return;s.className='ks';s.innerHTML='<span>Could not check the key right now. Try again.</span>'}}
function authGo(v,force){const cur=avKey();if((v==cur&&!force)||avb)return;if(v!=cur)authSet(v);const f=$('#fl');if(!f){R();return}
const t=$('#at');if(t)t.innerHTML=avTabs();const paint=()=>{f.innerHTML=avForm();if(avKey()=='re')keyChk('')};
if(matchMedia('(prefers-reduced-motion:reduce)').matches){paint();return}
avb=1;f.classList.add('o');setTimeout(()=>{paint();f.classList.add('n');f.classList.remove('o');void f.offsetWidth;f.classList.remove('n');avb=0},230)}
function authInit(){const st=$('.stage'),c3=$('#c3');if(!st||!c3)return;const rmo=matchMedia('(prefers-reduced-motion:reduce)').matches,up=$('[data-roll]'),dn=$('[data-down]');
if(avKey()=='re')keyChk('');
if(rmo){if(up)up.textContent=up.dataset.roll;if(dn)dn.textContent='0';return}
st.addEventListener('pointermove',e=>{const r=c3.getBoundingClientRect(),cl2=n=>Math.max(-.6,Math.min(1.6,n)),x=cl2((e.clientX-r.left)/r.width),y=cl2((e.clientY-r.top)/r.height);
c3.style.setProperty('--ry',((x-.5)*12).toFixed(1)+'deg');c3.style.setProperty('--rx',((.5-y)*10).toFixed(1)+'deg');c3.style.setProperty('--gx',(x*100).toFixed(0)+'%');c3.style.setProperty('--gy',(y*100).toFixed(0)+'%');c3.classList.add('t')});
st.addEventListener('pointerleave',()=>{c3.style.setProperty('--rx','0deg');c3.style.setProperty('--ry','0deg');c3.classList.remove('t')});
if(up){roll(up,+up.dataset.roll,true);l6i.push(setInterval(()=>{up.textContent=+up.textContent+1;up.classList.remove('bump');void up.offsetWidth;up.classList.add('bump')},2600))}
if(dn){roll(dn,0,true);l6i.push(setInterval(()=>{dn.textContent='9';roll(dn,0,true)},10000))}}
const $$=s=>[...document.querySelectorAll(s)];
const tm=()=>{const T=TD(),c=S.cust,p=c.filter(x=>x.status=='pending');return{tot:c.length,due:p.filter(x=>x.follow_up_date==T).length,over:p.filter(x=>x.follow_up_date<T).length,done:S.hist.length,leads:S.team.reduce((a,u)=>a+(u.leads_count||0),0)}};
const KP=[['Total Customers','Active workspace records'],['Due Today','Priority calls for today'],['Overdue Pending','Needs immediate call'],['Completed (30d)','Auto-cleaned after 30d'],['Leads / Orders Generated','Confirmed conversions']];
function roll(e,to,anim){const f=+e.textContent||0,s=performance.now();if(f==to||!anim||matchMedia('(prefers-reduced-motion:reduce)').matches){e.textContent=to;return}const st=n=>{const k=Math.min(1,(n-s)/800);e.textContent=Math.round(f+(to-f)*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)}
function kpis(anim){const m=tm(),v=[m.tot,m.due,m.over,m.done,m.leads];$$('.m b').forEach((e,i)=>roll(e,v[i],anim));const r=$('#rd');if(r)r.hidden=!v[2];const o=$$('.m')[2];if(o)o.classList.toggle('ov',v[2]>0)}
const hdr=(t,s,x)=>`<div class="hd"><div><h1>${t}</h1><div class="mu">${s}</div></div>${x||''}</div>`;
const dstr=()=>new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const kct=()=>'1 Admin + '+S.team.filter(u=>u.role=='exec'&&u.is_active).length+' Active Executives';
const cs=i=>i<10?`style="--i:${i}"`:'class="nx"';
const fopts=()=>`<option value="">All Executives</option>${S.team.map(u=>`<option value="${u.id}" ${ui.f==u.id?'selected':''}>${esc(u.full_name)}${u.role=='admin'?' (Admin)':''}</option>`).join('')}`;
let pcols=PCOLS+',business_name',bizOk=null;
async function probeBiz(){if(bizOk!==null)return;try{const r=await sb.from('profiles').select('business_name').limit(1);bizOk=!r.error;if(!bizOk)pcols=PCOLS}catch(e){}}
const phs=c=>[c.phone,c.phone_2,c.phone_3].filter(Boolean);
const fn=i=>String(nm(i)||'').split(' ')[0];
const ens=()=>S.team.filter(u=>u.is_active).map(u=>u.full_name);
const exId=n=>{const s=String(n||'').trim().toLowerCase(),u=S.team.find(x=>x.is_active&&String(x.full_name).toLowerCase()==s);return u?u.id:''};
const aopts=sel=>S.team.filter(u=>u.is_active).map(u=>`<option value="${u.id}" ${u.id==sel?'selected':''}>${esc(u.full_name)}${u.role=='admin'?' (Admin)':''}</option>`).join('');
const noFn=e=>!!e&&(e.code=='PGRST202'||/could not find the function|schema cache/i.test(e.message||''));
const NEED='This feature needs the latest database update. Run supabase_workflow_addons.sql in Supabase.';
async function saveRows(rows){let r=await sb.rpc('save_customers_v2',{p_rows:rows});
if(noFn(r.error)){r=await sb.rpc('save_customers',{p_rows:rows.map(x=>({name:x.name,phone:x.phone,last:x.last,due:x.due,note:x.note}))});r.fb=1}
else if(r.error&&/bad_exec/.test(r.error.message||''))r.error={message:'One of the assigned Executives is no longer active. Please re-assign and try again.'};
return r}
const bizN=()=>{const a=S.team.find(u=>u.id==me.admin_id);return(a&&a.business_name)||(a?a.full_name+'’s Workspace':'Your Workspace')};
function whoR(){const w=$('#who');if(!w)return;if(!me){w.dataset.k='';w.innerHTML='';return}
const ad=me.role=='admin',ini=String(me.full_name).split(' ').map(x=>x[0]).join('').slice(0,2).toUpperCase(),a=S.team.find(u=>u.id==me.admin_id),nob=ad&&!(a&&a.business_name);
const h=`<span class="bz"><small>BUSINESS WORKSPACE</small><b>${esc(bizN())}</b>${nob?' <button class="btn s" data-a="bnm">+ Add Business Name</button>':''}</span><span class="us"><span class="av">${esc(ini)}</span><span><b>${esc(me.full_name)}${ad?` <em class="kc">· 🔑 ${esc(S.key)}</em>`:''}</b><span class="rbg ${ad?'a':'e'}">${ad?'Administrator':'Executive'}</span></span></span>`;
if(w.dataset.k!==h){w.dataset.k=h;w.innerHTML=h}}
const att=l=>l.assigned_to&&l.assigned_to!=l.completed_by?`Followed up by <b>${esc(fn(l.completed_by))}</b> <span class="mu">(Assigned: ${esc(fn(l.assigned_to))})</span>`:esc(nm(l.completed_by)||'—');
const numsH=c=>{const ns=phs(c),msg=encodeURIComponent(`Hello ${c.name}, this is ${me.full_name} from our team. Thank you for your recent purchase! We’d love to know how everything is going and whether we can help with anything.`);
return`<div class="nums">${ns.map(p=>`<div class="nm"><span>${fp(p)}</span><a class="btn s" href="tel:+91${p}">📞 Call</a><a class="btn s" target="_blank" rel="noopener" href="https://wa.me/91${p}?text=${msg}">💬 WhatsApp</a></div>`).join('')}<span class="cnt ${ns.length>2?'full':''}">${ns.length}/3 numbers${ns.length>2?' ✓':''}</span></div>`};
const OUT={lead:['Lead / Order Generated','Lead Generated','✅','k'],cb:['Call Back Later','Call Back','🔁','t'],ni:['Not Interested','Not Interested','🚫',''],na:['No Answer / Switched Off','No Answer','📵','x']};
const OBY={};Object.keys(OUT).forEach(k=>OBY[OUT[k][0]]=k);
const fmtDT=t=>{const d=new Date(t);return isNaN(d)?'—':d.toLocaleString('en-IN',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:true}).replace(/am|pm/,m=>m.toUpperCase())};
const hAt=l=>l.created_at||l.completed_on||'';
const hDT=l=>l.created_at?fmtDT(l.created_at):fd(l.completed_on);
const hNums=l=>{const c=S.cust.find(x=>phs(x).includes(l.customer_phone));return c?phs(c):[l.customer_phone]};
const hopts=()=>'<option value="">All Statuses</option>'+Object.keys(OUT).map(k=>`<option value="${k}" ${ui.hs==k?'selected':''}>${OUT[k][1]}</option>`).join('');
function histRows(Q){return S.hist.filter(l=>Q.hist(l)).sort((a,b)=>String(hAt(b))>String(hAt(a))?1:-1)}
function histUi(Q){const hf=$('#hf');if(hf)hf.hidden=ui.tab!='hist';const hc=$('#hc');if(hc&&ui.tab=='hist')hc.textContent='Showing '+histRows(Q).length+' of '+S.hist.length+' completed follow-ups'}
function nxUp(){const h=$('#nxh');if(!h)return;const v=h.value,d=v=='c'?$('#nd').value:add(TD(),+v);$('#nd').style.display=v=='c'?'block':'none';$$('#nxs button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));const L=$('#nxl');if(L)L.textContent=d?'Next follow-up: '+fd(d)+' · the customer stays in your recurring queue':'Pick a date for the next follow-up'}
function nxDef(o){const m={lead:'20',cb:'c',ni:'30',na:'c'};$('#nxh').value=m[o];if(m[o]=='c')$('#nd').value=add(TD(),o=='na'?1:2);nxUp()}
function exportXl(){const rows=histRows(qset());if(!rows.length)return tt('No rows to export for the current filters');
try{const aoa=[['Date & Time','Customer Name','Mobile Number(s)','Status','Notes / Remarks','Followed Up By','Assigned Executive']].concat(rows.map(l=>[hDT(l),l.customer_name,hNums(l).map(fp).join(', '),l.outcome,l.remarks||'',nm(l.completed_by)||'',nm(l.assigned_to)||'']));
const ws=XLSX.utils.aoa_to_sheet(aoa);ws['!cols']=[{wch:22},{wch:24},{wch:38},{wch:26},{wch:38},{wch:18},{wch:20}];const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Completed History');
const f='Completed_History_'+(ui.hs?OUT[ui.hs][1].replace(/ /g,'_'):'All_Statuses')+'_'+TD()+'.xlsx';XLSX.writeFile(wb,f);tt('Downloaded '+rows.length+' row'+(rows.length>1?'s':'')+': '+f)}catch(e){tt('Download unavailable here')}}
function qset(){const T=TD(),ad=me.role=='admin',s=(ui.q||'').trim().toLowerCase(),qd=s.replace(/\D/g,''),
hit=(n,ps)=>!s||String(n).toLowerCase().includes(s)||(qd&&ps.some(p=>String(p||'').includes(qd))),
mine=e=>ad?(!ui.f||e==ui.f):(ui.sc=='all'||e==me.id);
const p=S.cust.filter(c=>c.status=='pending'&&mine(c.exec_id)&&hit(c.name,phs(c))),by=(a,b)=>a.follow_up_date>b.follow_up_date?1:-1;
return{hist:l=>hit(l.customer_name,hNums(l))&&(!ad||!ui.f||l.completed_by==ui.f||l.assigned_to==ui.f)&&(!ui.hs||l.outcome==OUT[ui.hs][0]),over:p.filter(c=>c.follow_up_date<T).sort(by),today:p.filter(c=>c.follow_up_date==T),up:p.filter(c=>c.follow_up_date>T).sort(by)}}
function qhtml(Q){const T=TD(),ad=me.role=='admin';
if(ui.tab=='hist')return tbl(['Customer','Mobile','Status','Completed By','Remarks','Completed On'],histRows(Q).map((l,i)=>{const k=OBY[l.outcome];return`<tr ${cs(i)}><td data-l="Customer"><b>${esc(l.customer_name)}</b></td><td data-l="Mobile">${hNums(l).map(fp).join('<br>')}</td><td data-l="Status"><span class="bd ${k?OUT[k][3]:''}">${k?OUT[k][2]+' ':''}${esc(l.outcome)}</span></td><td data-l="By" class="at">${att(l)}</td><td data-l="Remarks">${esc(l.remarks)||'—'}</td><td data-l="Date">${hDT(l)}</td></tr>`}));
return tbl(['Customer','Mobile','Last Purchase','Due Date','Status','Notes','Remarks','Actions'],Q[ui.tab].map((c,i)=>{const o=dd(T,c.follow_up_date);
return`<tr ${cs(i)}><td data-l="Customer"><b>${esc(c.name)}</b><br><span class="mu">Assigned: ${esc(nm(c.exec_id)||'Unassigned')}</span></td><td data-l="Mobile">${numsH(c)}</td><td data-l="Purchased">${fd(c.last_purchase_date)}</td><td data-l="Due">${fd(c.follow_up_date)}</td><td data-l="Status">${o>0?`<span class="bd o">${o} day${o>1?'s':''} overdue</span>`:`<span class="bd ${o==0?'t':''}">${o==0?'Due today':'Upcoming'}</span>`}</td><td data-l="Notes">${esc(c.note)||'—'}</td><td data-l="Remarks">${esc(c.remarks)||'—'}</td><td class="ac"><button class="btn s p" data-a="st" data-v="${c.id}">Update Status</button>${ad?`<button class="btn s" data-a="ra" data-v="${c.id}">Reassign</button><button class="btn s ad" data-a="en" data-v="${c.id}">✏ Edit Name</button>`:''}${phs(c).length<3?`<button class="btn s" data-a="an" data-v="${c.id}">+ Add Number</button>`:''}</td></tr>`}))}
function place(init){const p=$('.pill'),b=$('.tab.on');if(!p||!b)return;if(init)p.style.transition='none';p.style.left=b.offsetLeft+'px';p.style.width=b.offsetWidth+'px';if(init)requestAnimationFrame(()=>requestAnimationFrame(()=>p.style.transition=''))}
function counts(Q){['over','today','up'].forEach(k=>{const e=$('#c-'+k);if(!e)return;e.textContent=Q[k].length;e.classList.toggle('o',k=='over'&&Q[k].length>0)});$$('.tab').forEach(b=>b.classList.toggle('on',b.dataset.v==ui.tab));const sg=$('#sg');if(sg)sg.classList.toggle('dim',ui.tab=='hist');histUi(Q)}
function drawQ(init){const Q=qset(),qb=$('#qb');if(!qb)return;counts(Q);place(init);qb.classList.remove('nofx');qb.innerHTML=qhtml(Q)}
function cc(){const ad=me.role=='admin';return hdr('Daily Follow-Up Dashboard',dstr(),`<span class="lv wait" id="lvp"><i class="dot"></i><span>Reconnecting…</span></span><button class="btn p" data-a="nav" data-v="add">+ Add Customers</button>`)+
`<div class="g">${KP.map((k,i)=>`<div class="m${i==4?' ld':''}">${i==2?'<i class="rd" id="rd" hidden></i>':''}<span>${k[0]}</span><b>0</b><small>${k[1]}</small></div>`).join('')}</div>
<div class="qt"><i class="pill"></i>${[['over','⚠ Overdue / Missed'],['today','Today’s Follow-Ups'],['up','Upcoming'],['hist','30-Day History']].map(x=>`<button class="tab" data-a="tab" data-v="${x[0]}">${x[1]}${x[0]=='hist'?'':` <span class="bd" id="c-${x[0]}">0</span>`}</button>`).join('')}</div>
<div class="tb"><input id="sq" type="search" placeholder="Search name or +91..." value="${esc(ui.q)}" autocomplete="off">${ad?`<select data-a="flt">${fopts()}</select>`:`<div class="seg" id="sg" title="Applies to Overdue, Today’s and Upcoming"><button data-a="scope" data-v="my" class="${ui.sc=='my'?'on':''}">My Follow-Ups</button><button data-a="scope" data-v="all" class="${ui.sc=='all'?'on':''}">All Follow-Ups</button></div>`}</div><div class="hf" id="hf" hidden><label class="hl">Status</label><select data-a="hst">${hopts()}</select><button class="btn p" data-a="xl">⬇ Download Excel (.xlsx)</button><span class="mu" id="hc"></span></div><div id="qb"></div>`}
function teamV(){return hdr('Team &amp; Password OTPs','Live reset requests and executive controls')+`<div class="card"><h3>Live Password Reset Requests</h3>${S.reqs.length?S.reqs.map(r=>{const e=S.team.find(u=>u.id==r.user_id)||{};return`<div class="opt otp"><div><b>${esc(e.full_name)}</b> ${e.phone?fp(e.phone):''}<br><span class="mu">valid till ${new Date(r.expires_at).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})}</span></div><div class="ob">${[...String(r.otp)].map(d=>`<i>${esc(d)}</i>`).join('')}</div></div>`}).join(''):'<p class="mu">No active requests.</p>'}</div>
<div class="card"><h3>Executive Performance &amp; Controls</h3>${tbl(['Executive','Mobile','Follow-Ups Done','Leads','Status','Actions'],S.team.filter(u=>u.role=='exec').map((e,i)=>`<tr ${cs(i)}><td data-l="Executive"><b>${esc(e.full_name)}</b></td><td data-l="Mobile">${fp(e.phone)}</td><td data-l="Done">${e.done_count||0}</td><td data-l="Leads">${e.leads_count||0}</td><td data-l="Status"><span class="bd ${e.is_active?'k':'x'}">${e.is_active?'Active':'Deactivated'}</span></td><td class="ac"><button class="btn s" data-a="rp" data-v="${e.id}">Reset password</button><button class="btn s d" data-a="tg" data-v="${e.id}">${e.is_active?'Deactivate':'Activate'}</button></td></tr>`))}</div>`}
const prev=u=>`<h3>Preview &amp; Confirm (${u.length} rows)</h3>${tbl(['Customer Name','Mobile','Purchase Date','Notes','Assign Executive',''],u.map((r,i)=>`<tr><td data-l="Name"><input data-i="${i}" data-k="n" value="${esc(r.n)}" class="${r.n?'':'bad'}"></td><td data-l="Mobile"><input data-i="${i}" data-k="p" value="${esc(r.p)}" class="${ph(r.p)?'':'bad'}"></td><td data-l="Date"><input type="date" data-i="${i}" data-k="d" value="${esc(r.d)}" class="${r.d?'':'bad'}"></td><td data-l="Notes"><input data-i="${i}" data-k="t" value="${esc(r.t)}" maxlength="500" placeholder="Optional note"></td><td data-l="Assign"><select data-i="${i}" data-k="e">${aopts(r.e||me.id)}</select></td><td class="ac"><button class="btn s d" data-a="rm" data-v="${i}">Delete</button></td></tr>`))}<p class="ac"><button class="btn p" data-a="saveall">Save All (${u.length})</button><button class="btn" data-a="cancelup">Cancel</button></p>`;
const addV=()=>`<div class="card"><h3>Add a customer</h3><form data-f="man">${fld('Customer Name','name')}${PH()}<label>Last Purchase Date</label><input type="date" name="last" value="${TD()}" max="${TD()}"><label>Follow-up</label><select name="fu" data-a="fu"><option value="20">+20 Days</option><option value="30">+30 Days</option><option value="c">Custom Follow-Up Date…</option></select><input type="date" name="cd" id="cd" min="${TD()}" style="display:none;margin-top:6px"><label>Assign Executive</label><select name="as">${aopts(me.id)}</select><label>Notes (optional)</label><textarea name="note" rows="2" maxlength="500" placeholder="Anything worth remembering about this customer"></textarea><p><button class="btn p">Save customer</button></p></form></div><div class="card"><h3>Upload PDF / Excel / CSV</h3><p class="mu">Files are read inside your browser and never uploaded; only the rows you confirm are saved to your team’s list. Optional “Notes” and “Assign Executive” columns are imported too, and every row can be reassigned below before you save.</p><div class="ac"><button class="btn s" data-a="sample">Download Sample Excel</button></div><label>Follow-up for this batch</label><select data-a="bf"><option value="20" ${ui.fu=='20'?'selected':''}>+20 Days</option><option value="30" ${ui.fu=='30'?'selected':''}>+30 Days</option><option value="c" ${ui.fu=='c'?'selected':''}>Custom Follow-Up Date…</option></select><input type="date" id="bc" data-a="bc" min="${TD()}" value="${esc(ui.cd)}" style="display:${ui.fu=='c'?'block':'none'};margin-top:6px"><p><input type="file" id="fl" accept=".pdf,.xlsx,.xls,.csv"></p>${ui.up?prev(ui.up):''}</div>`;
function R(){const a=$('#app');l6x();document.body.classList.toggle('out',!me);updateInstallVisibility();
whoR();$('#lo').hidden=!me;
if(!me){a.innerHTML=authV();authInit();updateInstallVisibility();M();return}
const ad=me.role=='admin';if(!ad&&ui.v=='team')ui.v='cc';
const nv=[['cc','📋 Follow-Up Command Center'],['add','➕ Add / Bulk Upload Customers']];if(ad)nv.push(['team','🔑 Team &amp; Password OTPs']);
a.innerHTML=`<div id="sh"><aside><div class="sbr">${LG}<div><b>The Follow Up</b><small>${ad?'Administrator':'Executive'}</small></div></div>${ad?`<div class="ik"><small>TEAM INVITE KEY</small><div class="k">${esc(S.key)}</div><p id="kc">${kct()}</p><button class="btn s p" data-a="copy">Copy Key</button></div>`:''}<nav>${nv.map(x=>`<button class="${ui.v==x[0]?'on':''}" data-a="nav" data-v="${x[0]}">${x[1]}${x[0]=='team'?`<span class="nb" id="nb" ${S.reqs.length?'':'hidden'}>${S.reqs.length}</span>`:''}</button>`).join('')}</nav></aside><main>${ui.v=='cc'?cc():ui.v=='team'?teamV():hdr('Add / Bulk Upload Customers','Manual entry or a PDF / Excel / CSV file')+addV()}</main></div>`;
if(ui.v=='cc'){drawQ(1);kpis(1);setLive()}M()}
function M(){const m=ui.m,el=$('#md'),c=m&&S.cust.find(x=>x.id==m.id),e=m&&S.team.find(x=>x.id==m.id),cb=`<button type="button" class="btn" data-a="x">Cancel</button>`;if(!m){el.className='';return}let h;
if(m.t=='st'&&c)h=`<h3>Update status: ${esc(c.name)}</h3><form data-f="st"><label>Remarks</label><textarea name="rem" rows="3" maxlength="300">${esc(c.remarks)}</textarea>${[['lead','✅ Lead / Order Generated'],['cb','🔁 Call Back Later'],['ni','🚫 Not Interested'],['na','📵 No Answer / Switched Off']].map(x=>`<label class="opt"><input type="radio" name="o" value="${x[0]}" data-a="oc"> ${x[1]}</label>`).join('')}<label>Next follow-up</label><div class="seg nxs" id="nxs">${[['15','+15 Days'],['20','+20 Days'],['30','+30 Days'],['c','Custom date']].map(x=>`<button type="button" data-a="nx" data-v="${x[0]}" class="${x[0]=='20'?'on':''}">${x[1]}</button>`).join('')}</div><input type="hidden" name="nx" id="nxh" value="20"><input type="date" name="nd" id="nd" min="${TD()}" value="${add(TD(),2)}" style="display:none;margin-top:6px"><p class="mu" id="nxl" style="margin:6px 0 0"></p><p class="ac"><button class="btn p">Save</button>${cb}</p></form>`;
else if(m.t=='ra'&&c)h=`<h3>Reassign ${esc(c.name)}</h3><form data-f="ra"><label>Assign to</label><select name="to">${S.team.filter(u=>u.is_active).map(u=>`<option value="${u.id}" ${u.id==c.exec_id?'selected':''}>${esc(u.full_name)}</option>`).join('')}</select><p class="ac"><button class="btn p">Reassign</button>${cb}</p></form>`;
else if(m.t=='rp'&&e)h=`<h3>Reset password: ${esc(e.full_name)}</h3><form data-f="rp">${fld('New password (min 6)','pw','password')}<p class="ac"><button class="btn p">Set password</button>${cb}</p></form>`;
else if(m.t=='en'&&c&&me.role=='admin')h=`<h3>Edit customer name</h3><p class="mu" style="margin:0 0 4px">Administrator only. Use this to replace a personal contact name with the official business or shop name.</p><form data-f="en">${fld('Customer name','name','text','maxlength=120 value="'+esc(c.name)+'"')}<p class="ac"><button class="btn p">Save name</button>${cb}</p></form>`;
else if(m.t=='an'&&c)h=`<h3>Add number: ${esc(c.name)}</h3><label>Saved numbers (${phs(c).length}/3, locked)</label><div class="lk3">${phs(c).map(p=>`<div>🔒 ${fp(p)}</div>`).join('')}</div><form data-f="an">${fld('New mobile number (+91)','num','tel','maxlength=14 placeholder="10-digit mobile"')}<p class="mu">Saved numbers can’t be edited. You can add up to 3 numbers per customer.</p><p class="ac"><button class="btn p">Save number</button>${cb}</p></form>`;
else if(m.t=='bn'&&me.role=='admin')h=`<h3>Add your Business Name</h3><p class="mu" style="margin:0 0 4px">Shown in the header for you and every Executive on your team.</p><form data-f="bn">${fld('Business Name','biz','text','maxlength=120 placeholder="Your shop or company"')}<p class="ac"><button class="btn p">Save</button>${cb}</p></form>`;
else if(m.t=='help')h=`<h3>How to install The Follow Up</h3><p><b>Windows / Mac (Chrome, Edge):</b> click Install App, or use the install icon in the address bar.</p><p><b>Android (Chrome):</b> menu ⋮ → Install app / Add to Home screen.</p><p><b>iPhone (Safari):</b> Share → Add to Home Screen.</p><p><b>Mac Safari:</b> File → Add to Dock.</p><p class="mu">One-click install works once the app is hosted on HTTPS with a manifest and service worker.</p><button class="btn p" data-a="x">Got it</button>`;
else{el.className='';return}
el.innerHTML='<div>'+h+'</div>';el.className='on';if(m.t=='st')nxUp()}
/* ---------- form handlers (all writes go through Supabase RPCs) ---------- */
const FH={
async login(d){staleTokens();const p=ph(d.phone);if(!p||!d.pw)return tt('Invalid mobile number or password');
const r=await sb.rpc('get_login_email_by_phone',{p_phone:p});if(r.error)throw r.error;if(!r.data)return tt('Invalid mobile number or password');
const s=await sb.auth.signInWithPassword({email:r.data,password:d.pw});if(s.error)throw s.error;ui.v='cc';await enter(s.data.user.id)},
async reg(d){staleTokens();const p=ph(d.phone),n=cl(d.name),ad=ui.r=='a';if(n.length<2||!p)return tt('Enter your name and a valid 10-digit Indian mobile number');if(!pw6(d.pw))return;
const x=await sb.rpc('is_phone_registered',{p_phone:p});if(x.error)throw x.error;if(x.data)return tt('This mobile number is already registered');
let email,meta={full_name:n,phone:p},jn='';
if(ad){email=cl(d.email).toLowerCase();if(!/^\S+@\S+\.\S+$/.test(email))return tt('Enter a valid email address');if(cl(d.biz).length<2)return tt('Enter your business name');meta.role='admin';meta.business_name=cl(d.biz)}
else{const k=String(d.key||'').trim(),v=await sb.rpc('validate_invite_key',{p_key:k});if(v.error)throw v.error;if(!v.data)return tt('Invalid Invite Key. Ask your Administrator.');jn=v.data;email='91'+p+'@thefollowup.local';meta.role='exec';meta.invite_key=k}
const s=await sb.auth.signUp({email,password:d.pw,options:{data:meta}});if(s.error)throw s.error;
if(!s.data.session)return tt('Check your email to confirm your account, then log in.');
ui.v='cc';await enter(s.data.user.id);if(me)tt(ad?'Welcome! Your Invite Key is '+S.key:'Joined '+jn+'’s team')},
async forgot(d){staleTokens();if(ui.r=='a'){const e=cl(d.email).toLowerCase();if(!/^\S+@\S+\.\S+$/.test(e))return tt('Enter a valid email address');
const r=await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+location.pathname});if(r.error)throw r.error;return tt('If that email is registered, a reset link is on its way.')}
const r=await sb.rpc('request_executive_reset_otp',{p_phone:ph(d.phone)});if(r.error)throw r.error;
if(!r.data)return tt('No active Executive found with that mobile number');tt('OTP sent. Ask your Administrator for it (valid 15 minutes).');authGo('rs')},
async reset(d){staleTokens();if(!pw6(d.pw))return;const r=await sb.rpc('verify_and_reset_executive_password',{p_phone:ph(d.phone),p_otp:String(d.otp).trim(),p_new_password:d.pw});if(r.error)throw r.error;const j=r.data;
if(j.ok){tt('Password reset. Please log in.');return authGo('in')}
tt({no_valid_otp:'No valid OTP. Request a new one.',short_password:'Password must be at least 6 characters',locked:'Too many attempts. Request a new OTP.',wrong_otp:'Wrong OTP ('+j.attempts_left+' attempts left)'}[j.error]||'Could not reset the password')},
async newpw(d){if(!pw6(d.pw))return;const r=await sb.auth.updateUser({password:d.pw});if(r.error)throw r.error;rec=false;history.replaceState(null,'',location.pathname);tt('Password updated.');ui.a='login';ui.v='cc';await enter(r.data.user.id)},
async man(d){const p=ph(d.phone),n=cl(d.name);if(!n||!p||!d.last)return tt('Enter the name, a valid +91 mobile and the purchase date');
const due=d.fu=='c'?d.cd:add(d.last,+d.fu);if(!due)return tt('Pick a follow-up date');
const q=await saveRows([{name:n,phone:p,last:d.last,due,note:cl(d.note,500),exec:d.as||me.id}]);if(q.error)throw q.error;await load();
tt(q.data.added?'Customer added'+(!q.fb&&d.as&&d.as!=me.id?' and assigned to '+fn(d.as):''):'Existing customer updated and reset to Pending');ui.v='cc';ui.tab=due<TD()?'over':due==TD()?'today':'up';R()},
async st(d){const c=S.cust.find(x=>x.id==ui.m.id),o=d.o,t=TD();if(!c||c.status!='pending'){ui.m=null;tt('A teammate already updated this follow-up.');paint();M();return}
if(!o)return tt('Choose an outcome');const due=d.nx=='c'?d.nd:add(t,+d.nx);if(!due||due<t)return tt('Pick a next follow-up date (today or later)');
const q=await sb.rpc('update_follow_up',{p_customer_id:c.id,p_action:o,p_remarks:cl(d.rem),p_new_date:due});if(q.error)throw q.error;
await load();const c2=S.cust.find(x=>x.id==c.id),kept=!!c2&&c2.status=='pending'&&c2.follow_up_date==due,land=due<t?['over','Overdue']:due==t?['today','Today’s Follow-Ups']:['up','Upcoming'],cov=c.exec_id&&c.exec_id!=me.id?' (followed up by '+fn(me.id)+', assigned '+fn(c.exec_id)+')':'';
const msg=kept?'Logged '+OUT[o][1]+cov+' · '+c.name+' next follow-up '+fd(due):'Saved. Run supabase_v8_addons.sql so customers stay in the queue after every status.';
const fin=()=>{ui.m=null;M();paint(1);tt(msg,kept?land:null)};
if(o=='lead'){party(c.name);paint(1);setTimeout(()=>{if(ui.m&&ui.m.id==c.id)fin()},900)}else fin()},
async ra(d){const q=await sb.rpc('reassign_customer',{p_customer_id:ui.m.id,p_exec_id:d.to});if(q.error)throw q.error;ui.m=null;M();await load();paint(1);tt('Customer reassigned')},
async rp(d){if(!pw6(d.pw))return;const e=S.team.find(x=>x.id==ui.m.id),q=await sb.rpc('admin_reset_executive_password',{p_exec_id:ui.m.id,p_new_password:d.pw});if(q.error)throw q.error;ui.m=null;M();tt('Password reset for '+e.full_name)},
async en(d){if(me.role!='admin')return tt('Only Administrators can edit customer names');const n=cl(d.name,120);if(n.length<2)return tt('Enter at least 2 characters');
const q=await sb.rpc('rename_customer',{p_customer_id:ui.m.id,p_name:n});if(q.error){if(noFn(q.error))return tt(NEED);throw q.error}ui.m=null;M();await load();paint(1);tt('Customer name updated')},
async an(d){const c=S.cust.find(x=>x.id==ui.m.id);if(!c)return;const p=ph(d.num);if(!p)return tt('Enter a valid 10-digit +91 mobile number');
const o=S.cust.find(x=>phs(x).includes(p));if(o)return tt(o.id==c.id?'That number is already saved on this customer':'That number is already saved on '+o.name);if(phs(c).length>=3)return tt('Maximum of 3 numbers reached');
const q=await sb.rpc('add_customer_phone',{p_customer_id:c.id,p_phone:p});if(q.error){if(noFn(q.error))return tt(NEED);throw q.error}const j=q.data||{};
if(!j.ok)return tt(j.error=='duplicate'?(j.same?'That number is already saved on this customer':'That number is already saved on '+j.customer):'Maximum of 3 numbers reached');
const n=phs(c).length+1;ui.m=null;M();await load();paint(1);tt('Number added ('+n+'/3)')},
async bn(d){if(me.role!='admin')return;const n=cl(d.biz,120);if(n.length<2)return tt('Enter your business name');
const q=await sb.rpc('set_business_name',{p_name:n});if(q.error){if(noFn(q.error))return tt(NEED);throw q.error}ui.m=null;M();await load();paint();tt('Business Name saved for your whole team')}};
const A={
async out(){stopLive();try{await sb.auth.signOut({scope:'local'})}catch(e){}finally{wipeTokens();me=null;ui.a='login';R()}},role(v){ui.r=v;authGo(avKey(),1)},auth(v){authGo(v)},nav(v){ui.v=v;ui.up=null;R()},tab(v){ui.tab=v;drawQ()},nx(v){$('#nxh').value=v;nxUp()},xl(){exportXl()},scope(v){ui.sc=v;$$('#sg button').forEach(b=>b.classList.toggle('on',b.dataset.v==v));drawQ()},en(v){ui.m={t:'en',id:v};M()},an(v){ui.m={t:'an',id:v};M()},bnm(){ui.m={t:'bn'};M()},
copy(){const k=S.key,f=()=>tt('Copy blocked here. Your key is '+k);try{navigator.clipboard.writeText(k).then(()=>tt('Key '+k+' copied'),f)}catch(e){f()}},
st(v){ui.m={t:'st',id:v};M()},ra(v){ui.m={t:'ra',id:v};M()},rp(v){ui.m={t:'rp',id:v};M()},help(){ui.m={t:'help'};M()},x(){ui.m=null;M()},
inst(){dp?(dp.prompt(),dp.userChoice.then(()=>{dp=null})):A.help()},
rm(v){ui.up.splice(+v,1);R()},cancelup(){ui.up=null;R()},
saveall(){const u=ui.up;if(u.some(r=>!r.n||!ph(r.p)||!r.d)){R();return tt('Fix the highlighted rows (name, valid +91 mobile, date) or delete them')}
if(ui.fu=='c'&&(!ui.cd||ui.cd<TD()))return tt('Pick a custom follow-up date (today or later)');
return run(async()=>{const rows=u.map(r=>({name:r.n,phone:ph(r.p),last:r.d,due:ui.fu=='c'?ui.cd:add(r.d,+ui.fu),note:r.t||'',exec:r.e||me.id})),q=await saveRows(rows);if(q.error)throw q.error;
await load();ui.up=null;ui.v='cc';tt(q.data.added+' added, '+q.data.updated+' updated');R()})},
sample(){try{const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([['Customer Name','Phone Number','Purchase Date','Notes','Assign Executive'],['Ravi Kumar','9876543210',TD(),'Prefers WhatsApp',ens()[0]||''],['Sita Devi','9123456789',add(TD(),-5),'Asked about a discount',ens()[1]||ens()[0]||'']]),'Customers');XLSX.writeFile(wb,'Follow-Up-Sample.xlsx')}catch(e){tt('Download unavailable here')}},
tg(v){return run(async()=>{const e=S.team.find(u=>u.id==v),q=await sb.rpc('set_executive_active',{p_exec_id:v,p_active:!e.is_active});if(q.error)throw q.error;await load();tt(e.full_name+(e.is_active?' deactivated':' activated'));paint(1)})}};
/* ---------- upload parser: PDF / Excel / CSV, 100% in the browser ---------- */
async function pf(f){if(!f)return;const x=f.name.split('.').pop().toLowerCase(),rows=[];
try{const b=await f.arrayBuffer();
if(x=='pdf'){try{pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}catch(e){}
const pdf=await pdfjsLib.getDocument({data:b}).promise;
for(let i=1;i<=pdf.numPages;i++){const tc=await(await pdf.getPage(i)).getTextContent(),g={};tc.items.forEach(t=>{const y=Math.round(t.transform[5]/3);(g[y]=g[y]||[]).push(t)});
Object.keys(g).sort((a,b)=>b-a).forEach(y=>{const l=g[y].sort((a,b)=>a.transform[4]-b.transform[4]).map(t=>t.str).join(' '),pm=l.match(/(?:\+?91[\s-]*)?[6-9]\d{4}[\s-]*\d{5}/);
if(pm){const dm=l.match(/\d{4}-\d{1,2}-\d{1,2}|\d{1,2}[\/.-]\d{1,2}[\/.-]\d{2,4}/);rows.push({n:cl(l.replace(pm[0],' ').replace(dm?dm[0]:'',' ').replace(/^\s*\d{1,3}[.)]?\s+/,'').replace(/[|,;]+/g,' ')),p:ph(pm[0]),d:dm?nd(dm[0]):'',t:''})}})}}
else{const wb=XLSX.read(b,{cellDates:true}),a=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,raw:true,defval:''}),h=a[0].map(v=>String(v).toLowerCase()),fi=re=>h.findIndex(v=>re.test(v));
let ni=fi(/name/),pi=fi(/phone|mobile/),di=fi(/date|purchase/),ti=fi(/note|remark|comment/),ei=fi(/assign|executive/);const hdr=ni>=0||pi>=0||di>=0;if(ni<0)ni=0;if(pi<0)pi=1;if(di<0)di=2;
a.slice(hdr?1:0).forEach(r=>{if(r.some(v=>String(v).trim()))rows.push({n:cl(r[ni]),p:ph(r[pi])||cl(r[pi]),d:nd(r[di]),t:ti>=0?cl(r[ti],500):'',e:ei>=0?exId(r[ei]):''})})}
}catch(e){return tt('Could not read that file. Try the sample template.')}
if(!rows.length)return tt('No customers found in that file');ui.up=rows.slice(0,500).map(r=>({...r,e:r.e||me.id}));R()}
/* ---------- events ---------- */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||/^(SELECT|INPUT|OPTION)$/.test(el.tagName))return;e.preventDefault();const f=A[el.dataset.a];if(f)f(el.dataset.v)});
document.addEventListener('change',e=>{const el=e.target,a=el.dataset.a;if(a=='flt'){ui.f=el.value;drawQ()}else if(a=='hst'){ui.hs=el.value;drawQ()}else if(a=='fu')$('#cd').style.display=el.value=='c'?'block':'none';else if(a=='oc')nxDef(el.value);else if(el.id=='nd')nxUp();else if(a=='bf'){ui.fu=el.value;$('#bc').style.display=el.value=='c'?'block':'none'}else if(a=='bc')ui.cd=el.value;else if(el.id=='fl'){const f=el.files[0];el.value='';run(()=>pf(f))}else if(el.dataset.k=='e'&&ui.up)ui.up[+el.dataset.i].e=el.value});
document.addEventListener('input',e=>{const el=e.target,k=el.dataset.k;if(el.id=='ik')keyChk(el.value);else if(el.id=='sq'){ui.q=el.value;drawQ()}else if(k&&ui.up){ui.up[+el.dataset.i][k]=k=='d'?el.value:cl(el.value,k=='t'?500:120)}});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn.p,a.btn');if(!b)return;const r=b.getBoundingClientRect(),z=Math.max(r.width,r.height)*2,i=document.createElement('i');i.className='rip';i.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-r.left-z/2}px;top:${e.clientY-r.top-z/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),650)});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,h=FH[f.dataset.f];if(h)run(()=>h(Object.fromEntries(new FormData(f))))});
/* ---------- PWA: install prompt, offline banner, service worker ---------- */
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;try{localStorage.removeItem('tfu_pwa_installed')}catch(x){}updateInstallVisibility()});
addEventListener('appinstalled',()=>{dp=null;try{localStorage.setItem('tfu_pwa_installed','true')}catch(x){}updateInstallVisibility()});
{const mq=window.matchMedia('(display-mode: standalone)');if(mq.addEventListener)mq.addEventListener('change',updateInstallVisibility);else if(mq.addListener)mq.addListener(updateInstallVisibility)}
updateInstallVisibility();
const net=()=>{$('#of').hidden=navigator.onLine};addEventListener('online',net);addEventListener('offline',net);net();
let upd=0;const applyUpdate=()=>{const t=((document.activeElement||{}).tagName||'');if(upd&&!ui.m&&!ui.up&&ui.v!='add'&&!/^(INPUT|TEXTAREA|SELECT)$/.test(t))location.reload()};
if('serviceWorker' in navigator){const had=!!navigator.serviceWorker.controller;
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){upd=1;applyUpdate()}});setInterval(applyUpdate,20000);
addEventListener('load',()=>navigator.serviceWorker.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>{if(document.visibilityState=='visible'){r.update().catch(()=>{});applyUpdate()}})).catch(()=>{}))}
/* ---------- boot ---------- */
sb.auth.onAuthStateChange((ev,s)=>{if(ev=='PASSWORD_RECOVERY'){rec=true;me=null;stopLive();ui.a='newpw';R()}else if(ev=='TOKEN_REFRESHED'){if(s&&s.access_token)sb.realtime.setAuth(s.access_token)}else if(ev=='SIGNED_OUT'){stopLive();if(me){me=null;R()}}});
(async()=>{$('#hl').innerHTML=LG;if(rec){ui.a='newpw';R();return}
const s=await sb.auth.getSession();if(s.data.session)await enter(s.data.session.user.id);else R()})();
