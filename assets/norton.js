(function(){
const panel=document.createElement('section'); panel.id='ntLesson'; panel.hidden=true;
panel.innerHTML=`
<style>
#ntLesson{line-height:1.55}#ntLesson h3{margin:28px 0 10px;font-size:1.2rem}#ntLesson h4{margin:10px 0}#ntLesson .ntCard{border:1px solid #344963;border-radius:12px;padding:16px;margin:12px 0;background:#0b1525}#ntLesson .ntFormula{font-family:ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;padding:12px;background:#1b2b40;color:#e5edf8;border-radius:8px;line-height:1.7}#ntLesson .ntRow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}#ntLesson .ntControl{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:12px}#ntLesson .ntControl label{min-width:0}#ntLesson output{color:#62e8dd;font-weight:700}#ntLesson .ntMetrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px}#ntLesson .ntMetrics div{background:#192b40;border-radius:8px;padding:12px}#ntLesson .ntMetrics b{display:block;color:#62e8dd;font-size:1.25rem}#ntLesson svg{display:block;max-height:none;min-height:180px}#ntLesson svg text{font:15px system-ui}#ntLesson .ntStep{animation:ntAppear .3s ease-out}@keyframes ntAppear{from{opacity:.3;transform:translateY(4px)}to{opacity:1;transform:none}}#ntLesson table{width:100%;border-collapse:collapse;font-size:.95rem}#ntLesson td,#ntLesson th{border-bottom:1px solid #344963;text-align:left;padding:9px;vertical-align:top}#ntLesson .ntQuiz label{display:flex;align-items:center;gap:8px;margin:8px 0}#ntLesson .ntQuiz input{accent-color:#39e3d1}#ntLesson button:disabled{opacity:.4;cursor:default}#ntLesson .ntNote{border-left:3px solid #f7b955;padding:8px 12px;background:#192b40}#ntJump{margin:10px 0;color:#62e8dd}
#ntLesson .ntFlow{stroke-dasharray:3 14;stroke-linecap:round;animation:ntMove .75s linear infinite}@keyframes ntMove{to{stroke-dashoffset:-17}}@media(prefers-reduced-motion:reduce){#ntLesson .ntFlow{animation:none}}</style>
<h2>Norton teoremi — detaylı ders</h2>
<p>Lineer iki uçlu bir devre, dışarıdan bakıldığında ideal bir akım kaynağı I_N ve ona paralel bir direnç R_N ile eşdeğer gösterilebilir. İç akımlar aynı olmak zorunda değildir; uç gerilimi ve yük akımı korunur.</p>
<div class="ntFormula">I_N = I_SC (a → b yönündeki kısa devre akımı)
R_N = Rₜₕ
V_OC = I_N × R_N
I_L = I_N × R_N / (R_N + R_L)
V_L = I_L × R_L</div>
<p class="ntNote">I_N pozitifse kısa devrede akım a'dan b'ye akar; eşdeğer devrede kaynak oku b'den a'ya bakar. Bunlar zıt yönlü görünür, fakat aynı akım çevrimini ifade eder.</p>
<h3>1. Norton eşdeğeri nasıl bulunur?</h3>
<ol><li>Yükü çıkar, a–b uçlarını belirle.</li><li>I_N için a–b uçlarını ideal bir iletkenle kısa devre et. Bütün kaynakları aktif bırak ve iletkenden geçen akımı hesapla.</li><li>R_N için kısa devreyi kaldır; bağımsız gerilim kaynaklarını kısa devre, bağımsız akım kaynaklarını açık devre yap. a–b uçlarından bakarak eşdeğer direnci bul.</li><li>I_N kaynağı ile R_N direncini paralel bağla.</li><li>Yükü geri bağla ve akım bölücü kuralını uygula.</li></ol>
<div class="ntCard"><svg id="ntSources" viewBox="0 0 640 210" role="img" aria-label="Bağımsız kaynakları sıfırlama"></svg><p class="ntNote">Sadece R_N hesabında bağımsız kaynaklar sıfırlanır. I_N ve V_OC hesaplarında bütün kaynaklar aktiftir. Bağımlı kaynaklar R_N hesabında da aktif kalır.</p></div>
<h3>2. Parametrik örnek: gerilim bölücü</h3>
<p>12 V kaynak, R₁ = 4 Ω ve R₂ = 8 Ω, R_L = 6 Ω. Sürgülerle değerleri değiştir; her adım otomatik yeniden hesaplanır.</p>
<div id="ntSliders" class="ntControl"></div><div id="ntSim"></div><div id="ntMeasures" class="ntMetrics"></div>
<h3>3. Son çözülen soru — iki akım kaynağı</h3>
<p><strong>Soru:</strong> Şekilde a–b uçlarına göre Norton eşdeğerini elde ediniz.</p>
<div id="ntLatest"></div>
<p class="ntNote">Sonuç I_N = 5,4375 A (kaynak oku b → a), R_N = 16 Ω. Aşağıdaki alternatif çözüm aynı sonucu doğrular.</p>
<h4>Alternatif çözüm: önce açık devre gerilimi</h4><div id="ntAlt"></div>
<h3>4. 2024 bütünleme — 2. soru (Norton)</h3>
<p>60 V gerilim kaynağı, 4 A akım kaynağı ve 10 Ω, 40 Ω, 8 Ω dirençleri içeren devrenin a–b uçlarına göre Norton eşdeğerini bulunuz.</p>
<div id="ntExam"></div>
<h4>Akım bölücü ve yük deneyi</h4>
<label>Yük R_L <output id="ntLoadOut">12 Ω</output><input id="ntLoad" type="range" min="0" max="60" step="1" value="12"></label>
<svg id="ntLoadSvg" viewBox="0 0 640 300" role="img" aria-label="Norton yük devresi"></svg>
<div id="ntLoadMetrics" class="ntMetrics"></div>
<h3>5. Thevenin ↔ Norton dönüşümü</h3>
<p>İki modelin uç davranışı aynıdır. Thevenin'de gerilim kaynağı ve direnç seri; Norton'da akım kaynağı ve direnç paraleldir.</p>
<div class="ntFormula">R_N = Rₜₕ
I_N = Vₜₕ / Rₜₕ    (Rₜₕ ≠ 0)
Vₜₕ = I_N × R_N</div>
<div class="ntControl"><label>Vₜₕ <output id="ntTvOut">24 V</output><input id="ntTv" type="range" min="0" max="60" value="24"></label><label>Rₜₕ = R_N <output id="ntTrOut">6 Ω</output><input id="ntTr" type="range" min="1" max="30" value="6"></label></div>
<svg id="ntTransform" viewBox="0 0 640 245" role="img" aria-label="Thevenin ve Norton eşdeğer devreleri"></svg>
<p id="ntConvert"></p><button id="ntToTh">Ayrıntılı Thevenin dersine git →</button>
<h3>6. Bağımlı kaynaklı devreler</h3>
<p>Bağımsız kaynakları sıfırla, bağımlı kaynağı aktif bırak. a–b arasına 1 V test gerilimi uygula; a'dan ağa giren akımı hesapla. R_N = V_test / I_test. Alternatif olarak bütün kaynaklar aktifken V_OC / I_SC kullanılabilir (I_SC ≠ 0).</p>
<p>Thevenin bölümündeki 2024 örneğinde Vₜₕ = 12 V ve Rₜₕ = 13,6 Ω elde edilmişti. Aynı devrenin Norton eşdeğeri:</p>
<div class="ntFormula">R_N = 13,6 Ω
I_N = 12 / 13,6 = 15/17 ≈ 0,88235 A</div>
<h3>7. Maksimum güç transferi</h3>
<p>R_N pozitif bir direnç ise yük gücü R_L = R_N noktasında maksimumdur. 7 A ve 16 Ω örneğinde:</p>
<div class="ntFormula">P_L = I_N² R_N² R_L / (R_N + R_L)²
P_max = I_N² R_N / 4 = 196 W</div>
<label>Yük direnci <output id="ntPowerR">16 Ω</output><input id="ntPower" type="range" min="0" max="64" step="1" value="16"></label>
<svg id="ntPowerGraph" viewBox="0 0 640 290" role="img" aria-label="Yüke aktarılan güç grafiği"></svg>
<div id="ntPowerMetrics" class="ntMetrics"></div><button id="ntPowerMax">Maksimum güç noktasına getir</button>
<h3>8. Sınavda dikkat edilecekler</h3>
<table><thead><tr><th>Hata</th><th>Doğru yaklaşım</th></tr></thead><tbody>
<tr><td>I_N hesabında kaynakları kapatmak</td><td>Akım hesabında tüm kaynaklar aktif.</td></tr>
<tr><td>R_N hesabında kısa devre teli bırakmak</td><td>Teli kaldır, yükü çıkar ve uçlardan bak.</td></tr>
<tr><td>Akım kaynağını kısa devre yapmak</td><td>0 A ideal akım kaynağı açık devredir.</td></tr>
<tr><td>Bağımlı kaynakları devre dışı bırakmak</td><td>Aktif bırak; test kaynağı kullan.</td></tr>
<tr><td>R_N ile yükü seri çizmek</td><td>Norton modelinde kaynak, R_N ve R_L paraleldir.</td></tr>
<tr><td>Akım bölücüde paya R_L yazmak</td><td>Yük akımı için paya diğer kolun direnci R_N yazılır.</td></tr>
</tbody></table>
<h3>9. Mini test</h3><div id="ntQuiz" class="ntQuiz"></div><p id="ntScore" aria-live="polite"></p><button id="ntQuizReset">Testi yeniden başlat</button>
<h3>10. Formül özeti</h3><div class="ntFormula">I_N = I_SC
R_N = Rₜₕ = V_test / I_test
R_N = V_OC / I_SC (I_SC ≠ 0)
I_L = I_N R_N / (R_N + R_L)
V_L = I_L R_L
Vₜₕ = I_N R_N
R_L = R_N → P_max = I_N² R_N / 4</div>
`;
pdfPanel.before(panel);
const get=id=>document.getElementById(id);
const jump=document.createElement('button');jump.id='ntJump';jump.hidden=true;jump.textContent='↓ Ayrıntılı Norton dersi ve animasyonlar';get('theory').after(jump);jump.onclick=()=>panel.scrollIntoView({behavior:'smooth'});
const originalSelect=select;select=function(i){originalSelect(i);panel.hidden=i!==9;jump.hidden=i!==9;stopAll()};eb.addEventListener('click',()=>{panel.hidden=true;stopAll()});
get('ntToTh').onclick=()=>{select(8);get('thLesson').scrollIntoView({behavior:'smooth'})};
const back=document.createElement('button');back.textContent='Norton dersine ve çözülmüş sorulara git →';get('thNorton').after(back);back.onclick=()=>{select(9);panel.scrollIntoView({behavior:'smooth'})};
const format=n=>Number(n.toFixed(3)).toLocaleString('tr-TR',{maximumFractionDigits:3});
const line=(x,y,X,Y,color='#93a8bf',w=3)=>`<path d="M${x} ${y} L${X} ${Y}" stroke="${color}" stroke-width="${w}" fill="none"/>`;
const text=(x,y,t,c='#e5edf8',sz=15)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" style="fill:${c};font-size:${sz}px">${t}</text>`;
const node=(x,y,l='')=>`<circle cx="${x}" cy="${y}" r="4" fill="#e5edf8"/>`+(l?text(x,y-12,l):'');
const branch=(x,y,X,Y,label,type='r',state='on',pol=1)=>{let L=Math.hypot(X-x,Y-y),m=L/2,angle=Math.atan2(Y-y,X-x)*180/Math.PI;let d='';const w=(a,b,c,e,col)=>line(a,b,c,e,col);if(state==='short')d=w(0,0,L,0,'#f7b955');else if(state==='open'){d=w(0,0,m-19,0)+w(m+19,0,L,0)+`<circle cx="${m-19}" r="4" fill="#f7b955"/><circle cx="${m+19}" r="4" fill="#f7b955"/>`;}else{d=w(0,0,m-24,0)+w(m+24,0,L,0);if(type==='r'){let path='M'+(m-24)+' 0';for(let j=1;j<=8;j++)path+=' L'+(m-24+j*48/9)+' '+(j%2?-8:8);d+=`<path d="${path} L${m+24} 0" fill="none" stroke="#e5edf8" stroke-width="2.5"/>`;}else{d+=type==='d'?`<path d="M${m-24} 0 L${m} -23 L${m+24} 0 L${m} 23 Z" fill="#152538" stroke="#e5edf8" stroke-width="2"/>`:`<circle cx="${m}" r="24" fill="#152538" stroke="#e5edf8" stroke-width="2"/>`;if(type==='i'){d+=`<path d="M${m-12*pol} 0 H${m+12*pol} l${-7*pol} -6 m${7*pol} 6 l${-7*pol} 6" fill="none" stroke="#39e3d1" stroke-width="2"/>`;}else{d+=`<g transform="translate(${m-10*pol} 0) rotate(${-angle})">${text(0,5,'+')}</g><g transform="translate(${m+10*pol} 0) rotate(${-angle})">${text(0,5,'−')}</g>`;}}}return `<g transform="translate(${x} ${y}) rotate(${angle})">${d}</g>`+text((x+X)/2+(x===X?53:0),(y+Y)/2+(x===X?5:-20),label+(state==='open'?' (açık)':state==='short'?' (kısa)':''),state==='on'?'#e5edf8':'#f7b955',13)};
const R=(x,y,X,Y,l,state)=>branch(x,y,X,Y,l,'r',state);
const V=(x,y,X,Y,l,state,pol)=>branch(x,y,X,Y,l,'v',state,pol);
const I=(x,y,X,Y,l,state,pol)=>branch(x,y,X,Y,l,'i',state,pol);
const D=(x,y,X,Y,l,pol)=>branch(x,y,X,Y,l,'d','on',pol);
const timers=[];function stopAll(){timers.forEach(f=>f())}
function player(id,frames){let i=0,timer=null;const host=get(id);host.innerHTML='<div class="ntCard"><h4></h4><svg viewBox="0 0 640 300" role="img"></svg><div class="ntFormula"></div><div class="ntRow"><button data-prev>← Önceki</button><button data-next>Sonraki →</button><button data-play>▶ Oynat</button><button data-stop>⏸ Durdur</button><button data-reset>↻ Baştan</button><small data-count></small></div></div>';const $=s=>host.querySelector(s);function stop(){clearInterval(timer);timer=null}timers.push(stop);function draw(){const f=frames()[i];$('h4').textContent=f.title;$('svg').innerHTML=f.svg;$('svg').setAttribute('aria-label',f.title);$('.ntFormula').textContent=f.detail;$('[data-count]').textContent=(i+1)+' / '+frames().length;$('[data-prev]').disabled=i===0;$('[data-next]').disabled=i===frames().length-1;if(i===frames().length-1)stop()}function move(j){stop();i=Math.max(0,Math.min(frames().length-1,j));draw()}$('[data-prev]').onclick=()=>move(i-1);$('[data-next]').onclick=()=>move(i+1);$('[data-reset]').onclick=()=>move(0);$('[data-stop]').onclick=stop;$('[data-play]').onclick=()=>{stop();if(i===frames().length-1)i=0;draw();timer=setInterval(()=>{if(i<frames().length-1){i++;draw()}else stop()},4000)};draw();return {draw,reset:()=>move(0)}}
const f=n=>Number(n.toFixed(5)).toLocaleString('tr-TR',{maximumFractionDigits:5});
const cyan='#39e3d1', amber='#f7b955';
const label=(x,y,t)=>text(x,y,t,cyan,14);
const arrow=(x,y,X,Y,t,tx=(x+X)/2,ty=(y+Y)/2-12)=>{
 const a=Math.atan2(Y-y,X-x),dx=9*Math.cos(a),dy=9*Math.sin(a),px=4*Math.sin(a),py=-4*Math.cos(a);
 return line(x,y,X,Y,cyan,1.5)+`<path class="ntFlow" d="M${x} ${y} L${X} ${Y}" stroke="#c7fff9" stroke-width="4" fill="none"/>`+`<path d="M${X-dx+px} ${Y-dy+py} L${X} ${Y} L${X-dx-px} ${Y-dy-py}" stroke="${cyan}" stroke-width="2.4" fill="none"/>`+(t?label(tx,ty,t):'');
};
const port=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="5" fill="#0b1525" stroke="#e5edf8" stroke-width="2"/>`+text(x+20,y+5,t);
const eq=(i,r,l=null)=>I(95,65,95,250,i,'on',-1)+line(95,65,525,65)+line(95,250,525,250)+R(310,65,310,250,r)+node(310,65)+node(310,250)+port(525,65,'a')+port(525,250,'b')+(l!==null?(l===0?line(525,65,525,250,cyan):R(525,65,525,250,l+' Ω')):'');
const metrics=(id,rows)=>get(id).innerHTML=rows.map(([n,v,u])=>`<div>${n}<b>${f(v)} ${u}</b></div>`).join('');
get('ntSources').innerHTML=V(85,30,85,180,'V')+text(85,12,'Gerilim')+text(175,110,'→',cyan,24)+V(235,30,235,180,'0 V','short')+I(395,30,395,180,'I','on',-1)+text(395,12,'Akım')+text(475,110,'→',cyan,24)+I(540,30,540,180,'0 A','open');
let params=[12,4,8,6];const sliderNames=['Kaynak gerilimi (V)','R₁ (Ω)','R₂ (Ω)','Yük R_L (Ω)'];
get('ntSliders').innerHTML=params.map((n,i)=>`<label>${sliderNames[i]} <output>${n}</output><input type="range" min="1" max="${i===0?48:30}" value="${n}" step="1" data-i="${i}"></label>`).join('')+'<button id="ntParamReset">Başlangıç değerlerine dön</button>';
function vals(){const [v,a,b,l]=params;let rn=a*b/(a+b),i=v/a,il=i*rn/(rn+l);return {v,a,b,l,rn,i,il,vl:il*l}}
function simFrames(){let {v,a,b,l,rn,i,il,vl}=vals();
const original=(off=false,load='none')=>V(75,65,75,250,off?'0 V':v+' V',off?'short':'on')+R(75,65,310,65,a+' Ω')+line(310,65,525,65)+R(310,65,310,250,b+' Ω')+line(75,250,525,250)+node(310,65)+node(310,250)+port(525,65,'a')+port(525,250,'b')+(load==='short'?line(525,65,525,250,cyan):load==='load'?R(525,65,525,250,l+' Ω'):'');
return [
{title:'1. Orijinal devre',svg:original(false,'load'),detail:'Yükteki akım ve gerilim için a–b portunu belirle.'},
{title:'2. Yükü çıkar',svg:original(),detail:'R_L devreye ait değildir; eşdeğer yalnızca kalan ağ için bulunur.'},
{title:'3. Kısa devre akımı',svg:original(false,'short')+arrow(525,105,525,205,f(i)+' A',565,150)+label(310,275,'R₂ üzerinde 0 V'),detail:`a = b = 0 V. R₂ kısa devreye paralel olduğundan I₂ = 0 A.\nI_N = I_SC = ${v}/${a} = ${f(i)} A`},
{title:'4. Eşdeğer direnç',svg:original(true),detail:`Kısa devre telini kaldır. Gerilim kaynağını sıfırla.\nR_N = R₁ ∥ R₂ = ${a}×${b}/(${a}+${b}) = ${f(rn)} Ω`},
{title:'5. Norton eşdeğeri',svg:eq(f(i)+' A',f(rn)+' Ω'),detail:`${f(i)} A akım kaynağı ile ${f(rn)} Ω paralel bağlanır.`},
{title:'6. Yükü geri bağla',svg:eq(f(i)+' A',f(rn)+' Ω',l)+arrow(500,92,500,130,'',0,0)+label(510,280,'I_L = '+f(il)+' A'),detail:`I_L = ${f(i)}×${f(rn)}/(${f(rn)}+${l}) = ${f(il)} A\nV_L = ${f(il)}×${l} = ${f(vl)} V`}
]}
const sim=player('ntSim',simFrames);
function paramMetrics(){const {i,rn,il,vl}=vals();metrics('ntMeasures',[['I_N',i,'A'],['R_N',rn,'Ω'],['I_L',il,'A'],['V_L',vl,'V']])}
get('ntSliders').querySelectorAll('input').forEach(e=>e.oninput=()=>{params[+e.dataset.i]=+e.value;e.previousElementSibling.textContent=e.value;sim.draw();paramMetrics()});get('ntParamReset').onclick=()=>{params=[12,4,8,6];get('ntSliders').querySelectorAll('input').forEach((el,i)=>{el.value=params[i];el.previousElementSibling.textContent=params[i]});sim.reset();paramMetrics()};paramMetrics();
// Latest problem: two independent upward current sources.
const latest=(off=false,short=false)=>I(65,65,65,250,off?'0 A':'4 A',off?'open':'on',-1)+line(65,65,215,65)+R(215,65,215,250,'8 Ω')+R(215,65,365,65,'3 Ω')+I(365,65,365,250,off?'0 A':'5 A',off?'open':'on',-1)+R(365,65,545,65,'5 Ω')+line(65,250,545,250)+node(215,65,'V₁')+node(365,65,'V₂')+node(215,250)+node(365,250)+port(545,65,'a')+port(545,250,'b')+(short?line(545,65,545,250,cyan):'');
const latestShort=()=>latest(false,true)+arrow(545,100,545,215,'I_SC',590,156);
player('ntLatest',()=>[
{title:'1. Orijinal soru',svg:latest(),detail:'4 A ve 5 A kaynakları yukarı doğru. 8 Ω, 3 Ω ve 5 Ω dirençleri var. b düğümünü 0 V seç.'},
{title:'2. R_N için akım kaynaklarını aç',svg:latest(true),detail:'İki bağımsız akım kaynağını 0 A yap: her ikisi açık devredir. a–b arasında tek yol kalır.'},
{title:'3. Seri dirençleri topla',svg:R(105,65,260,65,'8 Ω')+R(260,65,415,65,'3 Ω')+R(415,65,545,65,'5 Ω')+line(105,65,105,250)+line(105,250,545,250)+port(545,65,'a')+port(545,250,'b'),detail:'R_N = 8 + 3 + 5 = 16 Ω'},
{title:'4. Kaynakları geri getir; a–b uçlarını kısa devre et',svg:latestShort(),detail:'a = b = 0 V. Düğüm gerilimleri V₁ ve V₂ bilinmiyor. 5 Ω kolundan geçen akım kısa devre akımıdır.'},
{title:'5. V₁ düğümünde KCL',svg:latestShort()+arrow(215,170,215,228,'V₁/8',175,220)+arrow(245,95,335,95,'(V₁−V₂)/3',290,122),detail:'Düğüme giren 4 A = çıkan akımlar\n4 = V₁/8 + (V₁ − V₂)/3\n24 ile çarp: 11V₁ − 8V₂ = 96'},
{title:'6. V₂ düğümünde KCL',svg:latestShort()+arrow(395,95,520,95,'V₂/5',458,123),detail:'5 + (V₁ − V₂)/3 = V₂/5\n15 ile çarp: −5V₁ + 8V₂ = 75'},
{title:'7. Denklemleri çöz',svg:latestShort()+label(215,105,'28,5 V')+label(365,105,'27,1875 V'),detail:'11V₁ − 8V₂ = 96\n−5V₁ + 8V₂ = 75\nTopla: 6V₁ = 171 → V₁ = 28,5 V\n−5×28,5 + 8V₂ = 75 → V₂ = 27,1875 V'},
{title:'8. Kısa devre akımını bul',svg:latest(false,true)+arrow(545,100,545,215,'5,4375 A',585,155)+arrow(395,95,520,95,'5,4375 A',455,120),detail:'I_N = I_SC = V₂/5 = 27,1875/5 = 5,4375 A (a → b)'},
{title:'9. Norton eşdeğerini çiz',svg:eq('5,4375 A','16 Ω'),detail:'Norton kaynağı: 5,4375 A, b → a.\nParalel direnç: 16 Ω.'}
]);
player('ntAlt',()=>[
{title:'1. Çıkış açık devre',svg:latest()+label(455,100,'I₅Ω = 0'),detail:'a–b açık olduğundan 5 Ω direncinden akım geçmez. Gerilim düşümü sıfır: V_a = V₂.'},
{title:'2. 5 A akımı sola akar',svg:latest()+arrow(335,100,245,100,'5 A',290,125),detail:'5 A kaynağının verdiği akımın tek çıkış yolu 3 Ω üzerinden sola doğrudur. V₂ − V₁ = 5×3 = 15 V.'},
{title:'3. 8 Ω üzerinden toplam 9 A',svg:latest()+arrow(215,170,215,228,'9 A',180,220)+label(215,100,'72 V'),detail:'I₈Ω = 4 + 5 = 9 A.\nV₁ = 9×8 = 72 V.'},
{title:'4. Açık devre gerilimini hesapla',svg:latest()+label(215,100,'72 V')+label(365,100,'87 V')+label(545,100,'87 V'),detail:'V₂ = 72 + 15 = 87 V.\nV_OC = V_a − V_b = 87 V.'},
{title:'5. Norton’a dönüştür',svg:eq('5,4375 A','16 Ω'),detail:'I_N = V_OC/R_N = 87/16 = 5,4375 A.\nİki yöntem de aynı sonucu verir.'}
]);
const exam=(off=false,short=false)=>V(75,135,75,250,off?'0 V':'60 V',off?'short':'on')+line(75,135,75,45)+I(75,45,545,45,off?'0 A':'4 A',off?'open':'on',1)+line(545,45,545,135)+R(75,135,300,135,'10 Ω')+R(300,135,545,135,'8 Ω')+R(300,135,300,250,'40 Ω')+line(75,250,545,250)+node(75,135)+node(300,135,'Vₓ')+node(300,250)+port(545,135,'a')+port(545,250,'b')+(short?line(545,135,545,250,cyan):'');
player('ntExam',()=>[
{title:'1. Orijinal devre',svg:exam(),detail:'Norton eşdeğeri a–b uçlarına göre hesaplanacak.'},
{title:'2. Kaynakları sıfırla',svg:exam(true),detail:'60 V gerilim kaynağı kısa devre; 4 A akım kaynağı açık devre olur. 10 Ω ve 40 Ω aynı iki düğüme bağlıdır.'},
{title:'3. Eşdeğer direnç',svg:line(110,65,315,65)+line(110,250,545,250)+R(110,65,110,250,'10 Ω')+R(315,65,315,250,'40 Ω')+R(315,65,545,65,'8 Ω')+node(315,65)+node(315,250)+port(545,65,'a')+port(545,250,'b'),detail:'10∥40 = (10×40)/(10+40) = 8 Ω\nR_N = 8+8 = 16 Ω'},
{title:'4. Kısa devre, kaynaklar aktif',svg:exam(false,true),detail:'a = b = 0 V; KCL: (60−Vₓ)/10 = Vₓ/40 + Vₓ/8\n40 ile çarp: 240−4Vₓ = 6Vₓ → Vₓ = 24 V'},
{title:'5. Akımların toplamı',svg:exam(false,true)+arrow(340,160,515,160,'3 A',430,185)+arrow(545,170,545,222,'7 A',585,208)+label(300,108,'24 V'),detail:'I₈Ω = 24/8 = 3 A. 4 A kaynağı da doğrudan a düğümüne akım verir.\nI_N = 4 + 3 = 7 A'},
{title:'6. Norton eşdeğeri',svg:eq('7 A','16 Ω'),detail:'I_N = 7 A, R_N = 16 Ω.\nThevenin’e dönüşüm: Vₜₕ = 7×16 = 112 V.'},
{title:'7. Örnek: 12 Ω yükü bağla',svg:eq('7 A','16 Ω',12)+label(310,280,'3 A ↓')+label(525,280,'4 A ↓'),detail:'I_L = 7×16/(16+12) = 4 A\nR_N kolunda I_R = 7−4 = 3 A\nV_L = 4×12 = 48 V'}
]);
function loadDraw(){let l=+get('ntLoad').value,il=112/(16+l),ir=7-il,v=il*l;get('ntLoadOut').textContent=l+' Ω';get('ntLoadSvg').innerHTML=eq('7 A','16 Ω',l)+label(310,280,f(ir)+' A ↓')+label(525,280,f(il)+' A ↓');metrics('ntLoadMetrics',[['Yük akımı',il,'A'],['R_N kol akımı',ir,'A'],['Yük gerilimi',v,'V'],['Yük gücü',v*il,'W']])}
get('ntLoad').oninput=loadDraw;loadDraw();
function convert(){let v=+get('ntTv').value,r=+get('ntTr').value,i=v/r;get('ntTvOut').textContent=v+' V';get('ntTrOut').textContent=r+' Ω';get('ntTransform').innerHTML=V(35,55,35,195,v+' V')+R(35,55,260,55,r+' Ω')+line(35,195,260,195)+port(260,55,'a')+port(260,195,'b')+text(315,125,'⇄',cyan,26)+I(365,55,365,195,f(i)+' A','on',-1)+line(365,55,595,55)+line(365,195,595,195)+R(505,55,505,195,r+' Ω')+node(505,55)+node(505,195)+port(595,55,'a')+port(595,195,'b');get('ntConvert').textContent='I_N = '+v+' / '+r+' = '+f(i)+' A. Her iki devrede R = '+r+' Ω.'}
get('ntTv').oninput=convert;get('ntTr').oninput=convert;convert();
const power=r=>7**2*16**2*r/(16+r)**2;
function powerDraw(){let r=+get('ntPower').value,p=power(r),X=x=>55+x*8.4375,Y=y=>240-y;get('ntPowerR').textContent=r+' Ω';let svg='';for(let g=0;g<=200;g+=50)svg+=line(55,Y(g),595,Y(g),'#2d4258',1)+text(32,Y(g)+5,g,'#aabbd0',12);svg+=line(55,30,55,240)+line(55,240,595,240);for(let n=0;n<=64;n+=16)svg+=text(X(n),258,n,'#aabbd0',12);svg+=text(325,281,'Yük direnci (Ω)')+text(100,20,'Güç (W)');svg+=`<path d="${Array.from({length:257},(_,i)=>(i?'L':'M')+X(i/4)+' '+Y(power(i/4))).join(' ')}" fill="none" stroke="${cyan}" stroke-width="3"/>`+line(X(16),240,X(16),Y(196),cyan,1)+label(X(16)+85,Y(196)-10,'Tepe: 196 W')+line(X(r),240,X(r),Y(p),amber,2)+`<circle cx="${X(r)}" cy="${Y(p)}" r="6" fill="${amber}"/>`;get('ntPowerGraph').innerHTML=svg;metrics('ntPowerMetrics',[['Yük gücü',p,'W'],['Maksimuma oran',p/196*100,'%']])}
get('ntPower').oninput=powerDraw;get('ntPowerMax').onclick=()=>{get('ntPower').value=16;powerDraw()};powerDraw();
const qs=[['Norton akımı hangi akımdır?',['Açık devre akımı','Kısa devre akımı','Test kaynağı akımı'],1,'I_N = I_SC.'],['Norton direnci kaynağa nasıl bağlanır?',['Seri','Paralel','Bağlanmaz'],1,'R_N akım kaynağına paraleldir.'],['I_N hesabında kaynaklar nasıl olmalıdır?',['Tümü aktif','Tümü kapalı','Sadece gerilim kaynakları aktif'],0,'Kısa devre akımı bütün kaynaklar aktifken ölçülür.'],['Vₜₕ = 30 V, Rₜₕ = 5 Ω ise I_N?',['5 A','6 A','30 A'],1,'30/5 = 6 A.'],['I_N = 6 A, R_N = 4 Ω, R_L = 8 Ω ise I_L?',['2 A','4 A','6 A'],0,'6×4/(4+8) = 2 A.'],['R_N = 8 Ω ise maksimum güç için R_L?',['4 Ω','8 Ω','16 Ω'],1,'R_L = R_N = 8 Ω.']];
function quiz(){get('ntQuiz').innerHTML=qs.map(([question,opts],i)=>`<div class="ntCard"><strong>${i+1}. ${question}</strong>${opts.map((o,j)=>`<label><input type="radio" name="ntq${i}" value="${j}">${o}</label>`).join('')}<p data-feedback="${i}" aria-live="polite"></p></div>`).join('');get('ntScore').textContent='0 / 6 cevaplandı';get('ntQuiz').onchange=()=>{let score=0,done=0;qs.forEach((q,i)=>{const checked=panel.querySelector('input[name=ntq'+i+']:checked');if(checked){done++;const correct=+checked.value===q[2];if(correct)score++;panel.querySelector('[data-feedback="'+i+'"]').textContent=(correct?'✓ Doğru. ':'✗ Yanlış. ')+q[3]}});get('ntScore').textContent=done+' / 6 cevaplandı • '+score+' doğru'}}get('ntQuizReset').onclick=quiz;quiz();
})();
