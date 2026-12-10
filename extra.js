const SHAPES=['گوشه‌گرد','کپسول','مستطیل','بیضی','شش‌ضلعی','لوزی','ابر','برگه','پرچم','متوازی‌الاضلاع'];
function shape(s,w,h,a){const x=w/2,y=h/2,P=p=>`<polygon points="${p}" ${a}/>`,R=r=>`<rect x="${-x}" y="${-y}" width="${w}" height="${h}" rx="${r}" ${a}/>`;
 if(s===3)return `<ellipse rx="${x*1.15}" ry="${y*1.2}" ${a}/>`;
 if(s===4)return P(`${-x-12},0 ${-x+6},${-y} ${x-6},${-y} ${x+12},0 ${x-6},${y} ${-x+6},${y}`);
 if(s===5)return P(`${-x*1.35},0 0,${-y*1.5} ${x*1.35},0 0,${y*1.5}`);
 if(s===6)return `<path d="M${-x} ${y}C${-x-30} ${y} ${-x-25} ${-y} ${-x+8} ${-y}C${-x/2} ${-y-20} 0 ${-y-18} ${x/4} ${-y}C${x/2} ${-y-18} ${x} ${-y-14} ${x} ${-y}C${x+28} ${-y} ${x+28} ${y} ${x} ${y}C${x/2} ${y+16} ${-x/2} ${y+16} ${-x} ${y}Z" ${a}/>`;
 if(s===7)return P(`${-x},${-y} ${x-14},${-y} ${x},${-y+14} ${x},${y} ${-x},${y}`);
 if(s===8)return P(`${-x},${-y} ${x},${-y} ${x-12},0 ${x},${y} ${-x},${y}`);
 if(s===9)return P(`${-x+10},${-y} ${x+10},${-y} ${x-10},${y} ${-x-10},${y}`);
 return R([12,y,0][s]??12)}
const height=n=>(n.p?40:58)+(n.img?IH(n):0);
const IH=n=>n.chart?200:90;
const shade=(c,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.substr(i,2),16)*(1-f)+(f>0?0:0)).toString(16).padStart(2,'0')).join('');
draw=function(){
 document.body.className=D.dark?'dark':'';document.body.style.setProperty('--f',D.font+',Tahoma');
 const ink=D.dark?'#e8f3f1':'#17333a',fill=D.dark?'#18363d':'#fff',grads=new Set();let l='',b='';
 for(const n of D.nodes){if(hidden(n))continue;const p=N(n.p),w=width(n),h=height(n),solid=!n.p||p&&!p.p;
  if(p){const dx=n.x-p.x,dy=n.y-p.y,vert=D.layout==='tree',c1=vert?[p.x,p.y+dy/2]:[p.x+dx/2,p.y],c2=vert?[n.x,p.y+dy/2]:[p.x+dx/2,n.y];
   if(D.line==='organic'){const t=p.p?4:11,o=(a,q)=>vert?`${a[0]+q} ${a[1]}`:`${a[0]} ${a[1]+q}`;
    l+=`<path d="M${o([p.x,p.y],-t)}C${o(c1,-t)} ${o(c2,-2)} ${o([n.x,n.y],-2)}L${o([n.x,n.y],2)}C${o(c2,2)} ${o(c1,t)} ${o([p.x,p.y],t)}Z" fill="${n.c}"/>`}
   else l+=`<path d="M${p.x} ${p.y}${D.line==='elbow'?(vert?`V${c1[1]}H${n.x}V${n.y}`:`H${c1[0]}V${n.y}H${n.x}`):D.line==='straight'?`L${n.x} ${n.y}`:`C${c1} ${c2} ${n.x} ${n.y}`}" fill="none" stroke="${n.c}" stroke-width="3"/>`}
  let f=solid?n.c:fill;if(D.grad&&solid){grads.add(n.c);f=`url(#g${n.c.slice(1)})`}
  b+=`<g data-id="${n.id}" transform="translate(${n.x} ${n.y})">`+
  (n.id===sel?`<rect x="${-w/2-16}" y="${-h/2-12}" width="${w+32}" height="${h+24}" rx="14" fill="none" stroke="${ink}" stroke-dasharray="5 4"/>`:'')+
  shape(n.s,w,h,`fill="${f}" stroke="${n.c}" stroke-width="2"`)+
  (n.img?`<image href="${n.img}" x="${-w/2+8}" y="${-h/2+6}" width="${w-16}" height="${IH(n)-4}"/>`:'')+
  `<text y="${n.img?IH(n)/2:0}" direction="rtl" text-anchor="middle" dominant-baseline="central" font-family="${D.font},Tahoma" font-size="${n.p?16:21}" font-weight="${n.p?500:800}" fill="${solid?'#fff':ink}">${esc(label(n))}</text></g>`}
 for(const [a,c] of D.links){const x=N(a),y=N(c);if(x&&y&&!hidden(x)&&!hidden(y))l+=`<path d="M${x.x} ${x.y}Q${(x.x+y.x)/2} ${Math.min(x.y,y.y)-90} ${y.x} ${y.y}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="7 6"/>`}
 const defs=[...grads].map(c=>`<linearGradient id="g${c.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${shade(c,.45)}"/></linearGradient>`).join('');
 $('#view').innerHTML=`<defs>${defs}</defs>`+l+b+(D.strokes||[]).map(strokeSVG).join('');$('#view').setAttribute('transform',`translate(${V.x} ${V.y}) scale(${V.k})`)};
const LAYOUTS=[['ذهنی دوطرفه','both'],['منطقی یک‌طرفه','side'],['درختی / سازمانی','tree'],['شعاعی','radial'],['خط زمان','time'],['استخوان‌ماهی','fish'],['چرخه','cycle'],['جدول ستونی','table']];
function arrange(){const R=N(1),T=D.layout||'both',K=id=>N(id).fold?[]:kids(id),size=n=>K(n.id).reduce((s,k)=>s+size(k),0)||1,m=K(1);
 const tidy=(par,list,dir,vert)=>{const gap=k=>vert?170:height(k)+22;let at=(vert?par.x:par.y)-list.reduce((s,k)=>s+size(k)*gap(k),0)/2;
  for(const k of list){const z=size(k)*gap(k);if(vert){k.x=at+z/2;k.y=par.y+(height(par)+height(k))/2+60}else{k.y=at+z/2;k.x=par.x+dir*(width(par)/2+width(k)/2+70)}at+=z;tidy(k,K(k.id),dir,vert)}};
 const column=(par,dx)=>{let y=par.y;const go=(n,d)=>K(n.id).forEach(k=>{y+=height(k)+16;k.x=par.x+dx+d*24;k.y=y;go(k,d+1)});go(par,0)};
 if(T==='both'){tidy(R,m.filter((_,i)=>!(i%2)),-1);tidy(R,m.filter((_,i)=>i%2),1)}
 else if(T==='side')tidy(R,m,-1);else if(T==='tree')tidy(R,m,1,true);
 else if(T==='radial'||T==='cycle'){const r=Math.max(240,m.length*45);const go=(par,list,from,span,rad)=>{const tot=list.reduce((s,k)=>s+size(k),0);for(const k of list){const a=span*size(k)/tot,t=from+a/2;k.x=R.x+Math.cos(t)*rad*1.4;k.y=R.y+Math.sin(t)*rad;go(k,K(k.id),from,a,rad+180);from+=a}};go(R,m,-Math.PI/2,Math.PI*2,r)}
 else m.forEach((k,i)=>{if(T==='fish'){k.x=R.x-(Math.floor(i/2)+1)*240;k.y=R.y+(i%2?130:-130)}else{k.x=R.x-(i+(T==='time'?1:-(m.length-1)/2))*230;k.y=R.y+(T==='table'?110:0)}
  if(T==='fish'&&!(i%2)){let y=k.y;K(k.id).forEach(c=>{y-=56;c.x=k.x-40;c.y=y})}else column(k,0)});}
const PAL=[COL,['#0077b6','#0096c7','#00a6a6','#3a86ff','#4361ee','#023e8a'],['#2d6a4f','#40916c','#6a994e','#588157','#386641','#7f8f1d'],['#d00000','#e85d04','#f48c06','#dc2f02','#9d0208','#b5651d'],['#7209b7','#b5179e','#f72585','#560bad','#480ca8','#9d4edd'],['#ff6b6b','#f79d65','#2a9d8f','#e76f51','#8ab17d','#577590'],['#14424a','#1f5f6b','#2a7c89','#33658a','#2f4858','#486581'],['#8d5524','#a47148','#6f4518','#bc8a5f','#583101','#99582a'],['#e63946','#1d3557','#457b9d','#2a9d8f','#e9a100','#6d597a'],['#ef476f','#d49a00','#06a77d','#118ab2','#073b4c','#8338ec']];
const LINES=['organic','curve','elbow','straight'];
const TPL=`📐 ریاضی|عدد و عملیات,هندسه,جبر,کسر و اعشار,آمار و احتمال
🔬 علوم تجربی|ماده,انرژی,موجودات زنده,زمین,روش علمی
⚛️ فیزیک|حرکت,نیرو,انرژی,نور و صوت,الکتریسیته
⚗️ شیمی|اتم,جدول تناوبی,پیوند,واکنش,محلول
🧬 زیست‌شناسی|یاخته,ژنتیک,دستگاه‌های بدن,گیاهان,بوم‌شناسی
📖 ادبیات فارسی|واژگان,آرایه‌ها,دستور,معنی و مفهوم,تاریخ ادبیات
✍️ انشا|موضوع,مقدمه,بدنه,توصیف,نتیجه
🕌 عربی|اسم,فعل,حرف,ترجمه,واژگان
🔤 زبان انگلیسی|Vocabulary,Grammar,Reading,Listening,Speaking
🏛 تاریخ|زمان,مکان,شخصیت‌ها,علت‌ها,پیامدها
🌍 جغرافیا|ناهمواری,آب‌وهوا,جمعیت,منابع,اقتصاد
🤝 مطالعات اجتماعی|خانواده,قانون,حقوق و وظایف,فرهنگ,اقتصاد
📿 دینی و قرآن|پیام آیات,احکام,اخلاق,اعتقادات,واژگان
💻 کار و فناوری|رایانه,برنامه‌نویسی,ایمنی,پروژه,مشاغل
🎨 هنر|طراحی,رنگ,خوشنویسی,کاردستی,موسیقی
⚽ تربیت بدنی|گرم کردن,مهارت‌ها,قوانین,تغذیه,ایمنی
🧠 روش مطالعه|پیش‌خوانی,پرسش,خواندن,مرور,آزمون
📅 برنامه هفتگی|شنبه,یکشنبه,دوشنبه,سه‌شنبه,چهارشنبه
📝 طرح درس|هدف‌ها,آمادگی,تدریس,فعالیت,ارزشیابی
🎯 آمادگی امتحان|سرفصل‌ها,نقاط ضعف,نمونه سؤال,زمان‌بندی,مرور نهایی`.split('\n').map(s=>{const [t,b]=s.split('|');return [t,b.split(',')]});
function build(t,pal,lay){const [i,...name]=TPL[t][0].split(' ');change(()=>{const d=fresh();Object.assign(d,{font:D.font,dark:D.dark,layout:LAYOUTS[lay][1],line:LINES[(t+pal)%4],grad:pal%2===0});
 Object.assign(d.nodes[0],{t:name.join(' '),i,s:[3,6,4,1][pal%4],c:PAL[pal][5]});
 TPL[t][1].forEach((x,k)=>d.nodes.push({id:k+2,p:1,t:x,x:0,y:0,s:(pal+(pal>4?k:0))%SHAPES.length,i:'',c:PAL[pal][k]}));D=d;sel=1;arrange()});
 V={x:innerWidth/2,y:innerHeight/2,k:Math.min(1,innerWidth/1100)};draw()}
const box=document.createElement('div');box.style.cssText='position:fixed;inset:70px 8px;background:var(--panel);border-radius:14px;box-shadow:0 8px 30px #0006;padding:12px;overflow:auto;display:none;z-index:5';document.body.append(box);
function gallery(){box.innerHTML='<button>بستن</button> <select aria-label="رنگ‌بندی"></select> <select aria-label="نوع چارت"></select><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-top:12px"></div>';
 const [close,ps,ls,grid]=box.children;close.onclick=()=>box.style.display='none';PAL.forEach((_,i)=>ps.add(new Option('رنگ‌بندی '+(i+1).toLocaleString('fa'),i)));LAYOUTS.forEach((l,i)=>ls.add(new Option(l[0],i)));
 TPL.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t[0];b.style.minHeight='70px';b.onclick=()=>{if(confirm('نقشه فعلی جایگزین شود؟ (با «برگشت» بازمی‌گردد)')){build(i,+ps.value,+ls.value);box.style.display='none'}};grid.append(b)});box.style.display='block'}
btn('#top','🎓 طرح‌های درسی',gallery);$('#top').prepend($('#top').lastChild);
pick('#top','نوع چارت',LAYOUTS,v=>change(()=>{D.layout=v;arrange()}));
pick('#top','نوع خط',[['ارگانیک','organic'],['خمیده','curve'],['شکسته','elbow'],['مستقیم','straight']],v=>change(()=>D.line=v));
btn('#top','🌈 گرادیان',()=>change(()=>D.grad=!D.grad));
pick('#bottom','شکل‌های بیشتر',SHAPES.map((s,i)=>[s,i]),on((n,v)=>n.s=+v));
pick('#bottom','نشان‌های درسی','📚 📖 📝 ✏️ 🖊 📐 📏 🧮 ➗ 🔢 🔬 🔭 ⚗️ 🧪 🧬 🧲 ⚡ 💡 🌍 🗺 🏛 🕌 📿 🔤 💬 🎨 🎭 🎵 ⚽ 🏃 💻 ⌨️ 🤖 🚀 🪐 ☀️ 🌙 💧 🔥 🌱 🌳 🐝 🐠 🦋 🫀 🧠 👁 🦷 🏫 🎓 👩‍🏫 👨‍🎓 🏆 🥇 🎯 ⏰ 📅 📌 📎 ✅ ❌ ❓ ❗ ⭐ ❤️ 👍 🔑 🔍 📊 📈'.split(' ').map(x=>[x,x]),on((n,v)=>n.i=v));
const pic=document.createElement('input');pic.type='file';pic.accept='image/*';
pic.onchange=()=>{const f=pic.files[0];pic.value='';if(!f||!N(sel))return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{const k=Math.min(1,360/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);change(()=>{delete N(sel).chart;N(sel).img=c.toDataURL('image/jpeg',.8)})};im.src=u};
btn('#bottom','🖼 افزودن عکس',()=>pic.click());btn('#bottom','حذف عکس',on(n=>{delete n.img;delete n.chart}));
draw();

const latin=s=>s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.');
function chartImage(type,rows){const c=document.createElement('canvas'),g=c.getContext('2d'),W=560,H=400;c.width=W;c.height=H;
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.direction='rtl';g.textAlign='center';g.textBaseline='middle';g.font='500 20px '+D.font+',Tahoma';
 const max=Math.max(...rows.map(r=>r[1]))||1,sum=rows.reduce((s,r)=>s+r[1],0)||1,fa=v=>v.toLocaleString('fa'),text=(t,x,y,w,col)=>{g.fillStyle=col||'#17333a';g.fillText(t,x,y,w)};
 if(type==='pie'||type==='donut'){let a=-Math.PI/2;rows.forEach(([n,v],i)=>{const b=a+v/sum*Math.PI*2;g.fillStyle=COL[i%6];g.beginPath();g.moveTo(180,200);g.arc(180,200,165,a,b);g.fill();a=b;
   const y=200+(i-(rows.length-1)/2)*38;g.fillRect(522,y-9,18,18);text(n+' ('+fa(Math.round(v/sum*100))+'٪)',440,y,150)});
  if(type==='donut'){g.fillStyle='#fff';g.beginPath();g.arc(180,200,80,0,7);g.fill()}}
 else if(type==='hbar')rows.forEach(([n,v],i)=>{const h=370/rows.length,y=15+i*h,w=v/max*330;g.fillStyle=COL[i%6];g.fillRect(420-w,y+h*.15,w,h*.7);text(n,490,y+h/2,125);text(fa(v),420-w-30,y+h/2,55)});
 else{const step=520/rows.length,pt=rows.map(([n,v],i)=>[540-step*(i+.5),350-v/max*300]);
  if(type==='line'){g.strokeStyle=COL[1];g.lineWidth=4;g.beginPath();pt.forEach(p=>g.lineTo(...p));g.stroke()}
  rows.forEach(([n,v],i)=>{const [x,y]=pt[i];g.fillStyle=COL[i%6];if(type==='bar')g.fillRect(x-step*.32,y,step*.64,350-y);else{g.beginPath();g.arc(x,y,8,0,7);g.fill()}text(fa(v),x,y-20,step);text(n,x,375,step-6)})}
 return c.toDataURL('image/jpeg',.92)}
const dlg=document.createElement('div');dlg.style.cssText=box.style.cssText;
dlg.innerHTML='<p>هر خط: عنوان، عدد (حداکثر ۸ خط)</p><select aria-label="نوع نمودار"><option value="bar">ستونی</option><option value="hbar">میله‌ای افقی</option><option value="line">خطی</option><option value="pie">دایره‌ای</option><option value="donut">حلقوی</option></select><textarea rows="8" aria-label="داده‌ها" style="display:block;width:100%;box-sizing:border-box;font:18px var(--f);margin:10px 0"></textarea><button>ساخت نمودار</button> <button>بستن</button>';
document.body.append(dlg);
const [,kind,area,ok,no]=dlg.children;let target=0;
no.onclick=()=>dlg.style.display='none';
ok.onclick=()=>{const rows=area.value.split('\n').filter(l=>l.trim()).map(l=>{const m=latin(l).match(/^(.*?)[،,:=]\s*(\d+(?:\.\d+)?)\s*$/);return m&&[m[1].trim(),+m[2]]});
 if(!rows.length||rows.length>8||rows.includes(null)){alert('هر خط را مثل «ریاضی، ۱۸» بنویسید (۱ تا ۸ خط)');return}
 const n=N(target);if(n)change(()=>{n.chart={type:kind.value,text:area.value};n.img=chartImage(kind.value,rows)});dlg.style.display='none'};
btn('#bottom','📊 نمودار',()=>{const n=N(sel);if(!n)return;target=sel;kind.value=n.chart?n.chart.type:'bar';area.value=n.chart?n.chart.text:'ریاضی، ۱۸\nعلوم، ۱۶\nفارسی، ۱۹';dlg.style.display='block'});
