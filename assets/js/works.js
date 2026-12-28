/* Seção de trabalhos: cenas biológicas em canvas e troca para a figura de cada trabalho. */
(() => {
// Cenas biológicas da seção de trabalhos. Sistema de 160 x 100, recortado para preencher o quadro.
const BIO=(()=>{
const TAU=6.2832,sin=Math.sin,cos=Math.cos;let g,T,S,fs;
const rnd=i=>{const x=sin(i*127.1+11.7)*43758.5;return x-Math.floor(x);};
const dot=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();};
const ell=(x,y,a,b,rot,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,rot,0,TAU);g.fill();};
const line=(P,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();};
const path=(x,y,r,s,amp=.05,sq=1)=>{g.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,q=r*(1+amp*(sin(3*a+s+T*.7)+.6*sin(5*a-T*.5+s*2)));g.lineTo(x+cos(a)*q,y+sin(a)*q*sq);}g.closePath();};
// célula: base, sombra, borda, núcleo, sombra do núcleo
const cell=(x,y,r,c,s=1,o={})=>{
g.save();path(x,y,r,s,o.amp,o.sq);g.fillStyle=c[1];g.fill();g.save();g.clip();dot(x-r*.16,y-r*.18,r*1.02,c[0]);
for(let i=0;i<(o.gran??9);i++){const a=rnd(s*9+i)*TAU,q=r*(.5+rnd(s*5+i)*.42);dot(x+cos(a+T*.05)*q,y+sin(a+T*.05)*q,r*(.025+rnd(i+s)*.035),c[2]);}
g.restore();path(x,y,r,s,o.amp,o.sq);g.strokeStyle=c[2];g.lineWidth=Math.max(.35,r*.045);g.stroke();
const n=o.nuc||'round',R=r*(o.nr||.55);
if(n==='round'){g.save();path(x+r*.04,y+r*.05,R,s+3,.03);g.fillStyle=c[4];g.fill();g.clip();dot(x-R*.18,y-R*.2,R*.98,c[3]);g.restore();if(!o.open){dot(x+R*.2,y+R*.1,R*.2,c[4]);dot(x-R*.35,y+R*.25,R*.1,c[4]);dot(x-R*.1,y-R*.4,R*.12,c[4]);}}
if(n==='lobes'){const a0=s+sin(T*.4+s)*.2,L=[0,1,2].map(i=>[x+cos(a0+i*1.75)*r*.42,y+sin(a0+i*1.75)*r*.42]);line(L,c[4],r*.16);L.forEach(p=>{dot(p[0],p[1],r*.3,c[4]);dot(p[0]-r*.05,p[1]-r*.06,r*.24,c[3]);});}
if(n==='kidney'){g.strokeStyle=c[4];g.lineCap='round';g.lineWidth=r*.46;g.beginPath();g.arc(x+r*.1,y+r*.02,r*.33,.9,4.6);g.stroke();g.strokeStyle=c[3];g.lineWidth=r*.34;g.beginPath();g.arc(x+r*.08,y,r*.33,.9,4.6);g.stroke();}
g.restore();};
const C={treg:['#79c3bd','#4c9f9c','#2b6f70','#39618f','#274569'],th17:['#86b3e6','#5c8ccb','#2f5c9c','#34508f','#22376b'],mac:['#d2a9d6','#b181bb','#7d4d8d','#7d4a94','#5a3070'],neu:['#f6c5cf','#e79fb0','#b5607a','#7a4aa0','#553079']};
const label=(t,x,y,to,al='left')=>{g.font='600 '+fs+'px "Schibsted Grotesk",Helvetica,Arial,sans-serif';const w=g.measureText(t).width,h=fs*1.55,p=fs*.55,L=al==='left'?x:al==='right'?x-w-2*p:x-w/2-p;
if(to){line([[L+w/2+p,y],to],'#14203a',fs*.09);dot(to[0],to[1],fs*.2,'#14203a');}
g.fillStyle='#fffffff2';g.beginPath();g.roundRect(L,y-h/2,w+2*p,h,h/2);g.fill();g.fillStyle='#14203a';g.textBaseline='middle';g.textAlign='left';g.fillText(t,L+p,y+fs*.05);};
const helix=(x0,x1,y,A,k,ph,c1,c2,w,rungs)=>{const n=Math.round((x1-x0)*k/TAU*rungs),B=['#e8754a','#8cc670','#f2c14e','#5c8ccb'];
for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,a=(x-x0)*k+ph,y1=y+sin(a)*A,y2=y-sin(a)*A;line([[x,y1],[x,y]],B[i%4],w*.55);line([[x,y],[x,y2]],B[(i+1)%4],w*.55);}
[[0,c2],[Math.PI,c1]].forEach(([o,c])=>{g.lineCap='round';g.lineJoin='round';const P=[];for(let x=x0;x<=x1;x+=.6)P.push([x,y+sin((x-x0)*k+ph+o)*A]);line(P,c,w);});};
const Y=(x,y,s,rot,c,c2)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);g.lineCap='round';[[0,0,0,5],[0,0,-3.2,-4.4],[0,0,3.2,-4.4]].forEach(q=>line([[q[0],q[1]],[q[2],q[3]]],c,1.9));line([[-3.9,-2.2],[-5.2,-4.1]],c2,1.3);line([[3.9,-2.2],[5.2,-4.1]],c2,1.3);g.restore();};

const gut=()=>{
g.fillStyle='#fbe6d3';g.fillRect(-40,-20,240,140);
for(let i=0;i<9;i++){const x=(rnd(i)*150+T*1.6*(i%2?1:-1)+300)%190-15,y=4+rnd(i+20)*20;g.save();g.translate(x,y);g.rotate(rnd(i+5)*3+sin(T*.6+i)*.3);line([[-1.9,0],[1.9,0]],i%3?'#9db35a':'#d99a3d',1.9);g.restore();}
const villus=(x,top,w,s)=>{const sw=sin(T*.5+s)*1.6,X=(o,y)=>x+o+sw*Math.max(0,(80-y)/60);
const shape=(q,t)=>{g.beginPath();g.moveTo(X(-q,130),130);g.lineTo(X(-q,top+q),top+t+q);g.bezierCurveTo(X(-q,top),top+t-q*.33,X(q,top),top+t-q*.33,X(q,top+q),top+t+q);g.lineTo(X(q,130),130);g.closePath();};
shape(w+.9,-.9);g.fillStyle='#f3a69b';g.fill();shape(w,0);g.fillStyle='#e27f7c';g.fill();
for(let y=top+w;y<120;y+=4.6)for(const d of[-1,1]){line([[X(d*w,y),y],[X(d*(w-5.6),y),y]],'#c25a66',.35);if((Math.round(y)+s)%5===0)ell(X(d*(w-2.2),y+2.3),y+2.3,1.9,1.4,0,'#fbe6d3');else ell(X(d*(w-3.8),y+2.3),y+2.3,1.5,1.1,0,'#8f3352');}
for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI,cx=X(0,top+w),cy=top+w;line([[cx+cos(a)*w,cy+sin(a)*w],[cx+cos(a)*(w-5.6),cy+sin(a)*(w-5.6)]],'#c25a66',.35);if(i<8)dot(cx+cos(a+.2)*(w-3.8),cy+sin(a+.2)*(w-3.8),1.2,'#8f3352');}
shape(w-5.6,5.6);g.fillStyle='#f7c6b4';g.fill();
line([[X(1,126),126],[X(1,top+w+4),top+w+4]],'#cf4b58',1.5);line([[X(-1.6,126),126],[X(-1.6,top+w+4),top+w+4]],'#5a7fc0',1);};
villus(4,30,13,1);villus(148,24,14,3);villus(33,20,14,2);villus(63,34,13,5);
// lâmina própria em primeiro plano
g.fillStyle='#f2b3a4';g.beginPath();g.moveTo(-40,130);g.lineTo(-40,92);g.bezierCurveTo(30,86,58,92,74,72);g.bezierCurveTo(88,48,108,22,134,26);g.bezierCurveTo(160,30,170,44,210,40);g.lineTo(210,130);g.closePath();g.fill();
cell(66,91,6.5,C.treg,4);cell(150,84,8,C.th17,6);cell(40,99,6,C.mac,8,{nuc:'kidney'});
const x=108,y=61,r=27;for(let i=0;i<14;i++){const a=i/14*TAU+.1,q=r*1.02;line([[x+cos(a)*q,y+sin(a)*q],[x+cos(a)*(q+3),y+sin(a)*(q+3)]],'#2b6f70',1);dot(x+cos(a)*(q+3.4),y+sin(a)*(q+3.4),1.2,'#f2c14e');}
cell(x,y,r,C.treg,2,{amp:.02,open:1,nr:.6,gran:16});
[[-19,9],[17,-13],[-4,21]].forEach(([a,b],i)=>{g.save();g.translate(x+a,y+b);g.rotate(i*1.2+.4);ell(0,0,4.6,2.3,0,'#b5472f');ell(0,0,3.9,1.7,0,'#ef8c62');line([[-3,0],[-2,-1.1],[-1,1.1],[0,-1.1],[1,1.1],[2,-1.1],[3,0]],'#b5472f',.5);g.restore();});
g.save();g.beginPath();g.arc(x+1,y+1,r*.58,0,TAU);g.clip();helix(x-17,x+19,y+2,4.6,.36,T*.8,'#dfe9f7','#a9c3e6',1.3,9);g.restore();
for(let i=0;i<9;i++){const p=((T*.13+i/9)%1),a=i*2.4,q=r*(.95-.62*p),X=x+cos(a+p*.7)*q,Yy=y+sin(a+p*.7)*q;dot(X,Yy,2,'#8f1f36');dot(X-.4,Yy-.4,1.4,'#e23f54');}
label('Gut epithelium',49,10,[36,24],'center');label('RORγt⁺ Treg',112,16,[108,34],'center');dot(x+7,y+11,2,'#8f1f36');dot(x+6.6,y+10.6,1.4,'#e23f54');label('HIF-1α',124,92,[x+7.6,y+11.8],'center');};

const lung=()=>{
g.fillStyle='#e9a5a8';g.fillRect(-40,-20,240,140);
const alv=(x,y,a,b,s)=>{const n=Math.round((a+b)/7),P=(q,o)=>[x+cos(q)*(a+o)*(1+.02*sin(T*.9)),y+sin(q)*(b+o)*(1+.02*sin(T*.9))];
g.fillStyle='#c96f7c';g.beginPath();for(let i=0;i<=60;i++){const p=P(i/60*TAU,2.6);g.lineTo(p[0],p[1]);}g.fill();
g.fillStyle='#f6c9c6';g.beginPath();for(let i=0;i<=60;i++){const p=P(i/60*TAU,1.8);g.lineTo(p[0],p[1]);}g.fill();
for(let i=0;i<n;i++){const p=P(i/n*TAU+s,.9);ell(p[0],p[1],2.6,1.1,Math.atan2(sin(i/n*TAU+s)*a,cos(i/n*TAU+s)*b)+Math.PI/2,'#a3485f');}
g.fillStyle='#eaf3f8';g.beginPath();for(let i=0;i<=60;i++){const p=P(i/60*TAU,-.6);g.lineTo(p[0],p[1]);}g.fill();};
[[-2,-14,30,24],[52,-28,30,24],[112,-26,32,24],[170,-6,28,30],[-12,64,20,30],[178,72,20,34],[20,124,34,24],[88,130,36,22],[150,124,30,22]].forEach((q,i)=>alv(...q,i));
for(let i=0;i<8;i++){const p=(T*.03+i/8)%1;ell(-10+p*30,28+sin(p*9)*2+p*7-9,2.4,1.5,p*6,'#d6424c');}
alv(80,50,65,45,.3);
const yeast=(x,y,r,n,s)=>{const rot=T*.12+s;for(let i=0;i<n;i++){const a=rot+i/n*TAU,q=r*1.28+sin(T+i)*.2,b=r*(.27+.1*rnd(i+s*7));line([[x+cos(a)*r*.9,y+sin(a)*r*.9],[x+cos(a)*q,y+sin(a)*q]],'#8a6420',b*.8);dot(x+cos(a)*q,y+sin(a)*q,b,'#8a6420');dot(x+cos(a)*q-b*.12,y+sin(a)*q-b*.12,b*.74,'#f0cf6d');}
dot(x,y,r,'#8a6420');dot(x,y,r*.86,'#fbeab0');dot(x,y,r*.76,'#c9983a');dot(x-r*.08,y-r*.1,r*.68,'#ecc35a');for(let i=0;i<6;i++)dot(x+cos(i*1.05+s)*r*.36,y+sin(i*1.05+s)*r*.36,r*.13,i%2?'#fbeab0':'#a5762a');};
yeast(92,50,11.5,11,.4);yeast(118,68,6,7,2);yeast(112,30,4.6,3,1);
cell(52,67,15,C.mac,2,{nuc:'kidney',amp:.09,gran:18});
const N=[[100,80],[74,36],[116,49]];N.forEach(([a,b],i)=>{const q=sin(T*.5+i*2)*2;cell(a+q,b+cos(T*.4+i)*1.5,6.6,C.neu,i+2,{nuc:'lobes',gran:14});});
cell(46,30,9.5,C.th17,5,{nr:.68});
for(let i=0;i<18;i++){const p=(T*.16+i/18)%1,to=N[i%3],x=46+(to[0]-46)*p,y=30+(to[1]-30)*p+sin(p*7+i)*2.4;if(p>.12&&p<.92){dot(x,y,1.15,'#1f7a55');dot(x-.25,y-.25,.75,'#57c28d');}}
label('Th17 cell',42,14,[44,24],'center');label('IL-17',72,22,[62,32],'center');label('Paracoccidioides',106,15,[94,44],'center');label('Neutrophil',118,88,[102,81],'center');label('Macrophage',54,90,[52,72],'center');};

const wells=()=>{
g.fillStyle='#cfeaea';g.fillRect(-40,-20,240,140);for(let i=0;i<5;i++)ell(20+i*34,4+i%2*9,26,5,0,'#dcf1f0');
g.fillStyle='#4f7f88';g.fillRect(-40,60,240,80);g.fillStyle='#7fb0b6';g.fillRect(-40,60,240,3);
const K=[['#f2a07d','#de7a53','#a84a28','#8f3b2a','#6b2719'],C.th17,['#f08d8b','#d9605f','#9b2f35','#84283a','#5f1828'],C.treg,C.mac,['#b9dc9f','#92c072','#5b8a3c','#3f6d3a','#2a4d28'],C.neu,C.th17,C.treg];
for(let i=0;i<9;i++){const x=i*21-4,cy=9.5;g.fillStyle='#e6f6f5';g.beginPath();g.moveTo(x-8,60);g.lineTo(x-7,88);g.quadraticCurveTo(x-7,91,x-4,91);g.lineTo(x+4,91);g.quadraticCurveTo(x+7,91,x+7,88);g.lineTo(x+8,60);g.fill();
const by=85.2;for(let j=0;j<14;j++){const a=j/14*TAU+T*.15,w=sin(T*1.4+j)*.25;line([[x+cos(a)*4.6,by+sin(a)*4.6],[x+cos(a+w)*7,by+sin(a+w)*7]],['#e8754a','#3868b0','#8cc670'][(i+j)%3],.7);}
dot(x,by,5,'#8b97a8');dot(x-.8,by-.9,4,'#c3ccd8');dot(x-1.7,by-1.9,1.3,'#ffffff');
const p=(T*.1+[.1,.5,.02,.62,.3,.16,.45,.7,.25][i])%1,e=Math.min(1,p/.72),y=-12+(73+12)*(e*e*(3-2*e));cell(x+sin(p*20)*(1-e)*3,y,5.9,K[i],i+1,{nr:i===6?.5:.58,nuc:i===6?'lobes':i===4?'kidney':'round',gran:6});}
label('One cell per microwell',80,24,null,'center');label('Barcoded bead',80,95,[80,88],'center');};

const talk=()=>{
g.fillStyle='#e8e0f3';g.fillRect(-40,-20,240,140);for(let i=0;i<24;i++)ell(rnd(i)*170-5,rnd(i+40)*100,5+rnd(i+9)*8,2+rnd(i)*2,rnd(i+2)*3,'#ded3ee');
const mx=36,my=52,tx=127,ty=50,R=26;cell(mx,my,28,C.mac,2,{nuc:'kidney',amp:.07,gran:26});cell(tx,ty,R,C.th17,4,{amp:.015,nr:.66});
const A=[2.45,2.8,3.14,3.48,3.83].map(a=>[tx+cos(a)*(R+1),ty+sin(a)*(R+1),a]);
A.forEach(([x,y,a],i)=>{const hit=Math.pow(Math.max(0,sin((T*.22+i*.2)%1*TAU-4.4)),6);if(hit>.05)dot(x+cos(a)*4,y+sin(a)*4,6*hit,'#f2c14e88');g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';line([[-3,0],[3.4,0]],'#22376b',2);g.strokeStyle='#22376b';g.lineWidth=2;g.beginPath();g.arc(7,0,3.5,1.75,4.53);g.stroke();g.restore();});
for(let i=0;i<25;i++){const p=(T*.11+rnd(i+3))%1,q=A[i%5],sx=mx+cos((i%5-2)*.42)*27,sy=my+sin((i%5-2)*.42)*27,ex=q[0]+cos(q[2])*8.6,ey=q[1]+sin(q[2])*8.6,x=sx+(ex-sx)*p,y=sy+(ey-sy)*p+sin(p*6.28+i)*3*(1-p);dot(x,y,1.9,'#a8441b');dot(x-.45,y-.45,1.35,'#f0976f');}
label('Macrophage',38,13,[36,28],'center');label('Ligand',78,26,[74,44],'center');label('Receptor',86,82,[A[1][0]-3,A[1][1]+4],'center');label('T cell',126,13,[126,28],'center');};

const genes=()=>{
g.fillStyle='#d6eadc';g.fillRect(-40,-20,240,140);dot(80,50,88,'#c5e0ce');for(let i=0;i<7;i++)ell(15+i*24,18+rnd(i)*70,12,6,rnd(i)*3,'#b7d6c2');
helix(-20,180,68,12,.16,T*.35,'#22523f','#3f8f63',2.6,11);
const px=Math.min(118,T*2.4+42),py=62,n=26,P=[];cell(px,py,16,['#f5c48a','#e5a055','#a8642a','#e5a055','#a8642a'],3,{nr:.01,gran:12,amp:.05});
for(let i=0;i<=n;i++){const q=i/n;P.push([px-4-q*30,py-10-q*32+sin(q*9+T*1.4)*4*q]);}g.lineCap='round';g.lineJoin='round';line(P,'#a02c4a',1.9);P.forEach((p,i)=>i%2&&line([[p[0],p[1]],[p[0]+.6,p[1]-3]],['#e8754a','#f2c14e','#5c8ccb','#8cc670'][i%4],.9));
for(let k=0;k<4;k++){const x=[26,112,136,62][k]+sin(T*.3+k)*4,y=[30,24,40,16][k]+cos(T*.35+k)*3,Q=[];for(let i=0;i<=14;i++)Q.push([x+i*1.3-9,y+sin(i*.8+T+k)*1.8]);line(Q,'#c4506b',1.5);Q.forEach((p,i)=>i%2&&line([[p[0],p[1]],[p[0],p[1]-2.3]],['#e8754a','#f2c14e','#5c8ccb','#8cc670'][(i+k)%4],.7));}
label('DNA',30,90,[30,72],'center');label('RNA polymerase',98,90,[px,py+8],'center');label('mRNA',88,10,[P[18][0],P[18][1]],'center');};

const blood=()=>{
g.fillStyle='#f8e2ae';g.fillRect(-40,-20,240,140);g.fillStyle='#e59a8c';g.fillRect(-40,-20,240,26);g.fillRect(-40,95,240,40);for(let i=0;i<12;i++){ell(i*17-8,3,6,1.8,0,'#b85563');ell(i*17,97.5,6,1.8,0,'#b85563');}
const rbc=(x,y,r,rot)=>{g.save();g.translate(x,y);g.rotate(rot);ell(0,0,r,r*.8,0,'#a82834');ell(-r*.05,-r*.06,r*.93,r*.72,0,'#dc4a50');ell(r*.03,r*.02,r*.5,r*.35,0,'#b9333d');ell(r*.05,r*.06,r*.4,r*.26,0,'#c93e47');g.restore();};
for(let i=0;i<9;i++){const x=((rnd(i)*200+T*(3+rnd(i+4)*2))%210)-25;rbc(x,[20,82,30,74,16,86,50,64,24][i],8+rnd(i)*2,rnd(i)*3+T*.1);}
const pl=(x,y,r,n,s)=>{g.fillStyle='#8c5a9c';g.beginPath();for(let i=0;i<=120;i++){const a=i/120*TAU,q=r*(1+.42*Math.pow(Math.max(0,cos(a*n/2+s)),14)+.03*sin(T+a*3));g.lineTo(x+cos(a)*q,y+sin(a)*q*.86);}g.fill();ell(x-r*.05,y-r*.06,r*.88,r*.74,0,'#c79bd1');for(let i=0;i<13;i++){const a=rnd(i+s)*TAU,q=r*rnd(i+s+30)*.68;dot(x+cos(a)*q,y+sin(a)*q*.84,r*.07,i%3?'#8c5a9c':'#f2d1ea');}};
pl(28,56,6,5,1);pl(134,40,7,6,2);pl(82,56,20,8,.5);
for(let i=0;i<9;i++){const a=i/9*TAU+.35,near=(sin(T*.5+i*1.9)+1)*2.2*(i%3===0?1.6:.25),x=82+cos(a)*(27+near),y=56+sin(a)*(23.5+near);Y(x,y,.95,a-Math.PI/2+sin(T+i)*.06,'#2a5296','#7fa8e0');}
[[44,34],[118,76],[126,62],[52,80]].forEach(([a,b],i)=>Y(a+sin(T*.4+i)*4,b+cos(T*.5+i)*3,.85,T*.2+i*2,'#2a5296','#7fa8e0'));
label('Autoantibody',50,17,[72,32],'center');label('Platelet',86,91,[84,64],'center');};

const L=[gut,lung,wells,talk,genes,blood];
return{draw(ctx,w,h,t,k){g=ctx;T=t;S=Math.max(w/160,h/100);const cx=w<480&&k===0?8:0;fs=Math.max(13,Math.min(16,S*2.9))/S;g.save();g.translate(w/2-(80+cx)*S,h/2-50*S);g.scale(S,S);L[k]();g.restore();},
focus:[[68,61],[57,50],[50,85],[79,50],[45,62],[51,56]]};
})();

const show = document.getElementById('show');
if (!show) return;
const $ = (s, one) => one ? show.querySelector(s) : [...show.querySelectorAll(s)];
const section = document.getElementById('work'), slides = $('.slides', 1), canvas = $('.scene', 1), ctx = canvas.getContext('2d');
const figs = $('figure'), tabs = $('.show-list button'), views = $('.show-views button');
const bar = $('.show-bar i', 1), count = $('.show-count', 1), playBtn = $('.show-play', 1);
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const SCENE = 5, FIGURE = 6, PAN = 12; // segundos
let at = 0, data = 0, play = true, over = false, focus = false, visible = false;
let time = 6, elapsed = 0, since = 0, last = 0, raf = 0, x0 = null;

figs.forEach((f, i) => { f.style.setProperty('--x', BIO.focus[i][0] + '%'); f.style.setProperty('--y', BIO.focus[i][1] + '%'); });

function go(i, d) {
  i = (i + figs.length) % figs.length;
  if (i !== at) time = 6;
  at = i; data = d; elapsed = since = 0;
  figs.forEach((f, k) => { f.classList.toggle('on', k === at); f.classList.toggle('data', k === at && !!d); });
  tabs.forEach((b, k) => k === at ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  views.forEach((b, k) => b.setAttribute('aria-pressed', String(k === d)));
  section.style.backgroundColor = figs[at].dataset.bg;
  canvas.setAttribute('aria-label', figs[at].dataset.scene);
  count.textContent = (at + 1) + ' / ' + figs.length;
  kick();
}
function kick() { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick); else if (!visible || document.hidden) last = 0; }
function tick(t) {
  raf = 0;
  const still = reduce.matches, dt = last ? Math.min(.1, (t - last) / 1000) : 0;
  last = t;
  const pan = 'pan' in figs[at].dataset, fig = pan ? PAN : FIGURE, dur = data ? fig : SCENE;
  if (!still) { time += dt; since += dt; if (play && !over && !focus) elapsed += dt; }
  if (!data || since < 1.6 || still) {
    const w = canvas.offsetWidth, h = canvas.offsetHeight, r = Math.min(2, window.devicePixelRatio || 1), W = Math.round(w * r), H = Math.round(h * r);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    ctx.setTransform(r, 0, 0, r, 0, 0);
    BIO.draw(ctx, w, h, time, at);
  }
  if (still) return;
  if (pan && data) figs[at].querySelector('img').style.objectPosition = Math.min(100, Math.max(0, (elapsed / dur - .12) / .76 * 100)) + '% 50%';
  bar.style.transform = 'scaleX(' + Math.min(1, (elapsed + (data ? SCENE : 0)) / (SCENE + fig)) + ')';
  if (elapsed >= dur) data ? go(at + 1, 0) : go(at, 1);
  kick();
}
function setPlay(on) {
  play = on;
  playBtn.setAttribute('aria-label', on ? 'Pause slideshow' : 'Play slideshow');
  playBtn.querySelector('path').setAttribute('d', on ? 'M3 2h4v12H3zM9 2h4v12H9z' : 'M4 2l10 6-10 6z');
}

tabs.forEach((b, i) => b.addEventListener('click', () => go(i, 0)));
views.forEach((b, i) => b.addEventListener('click', () => go(at, i)));
$('[data-step]').forEach(b => b.addEventListener('click', () => go(at + Number(b.dataset.step), 0)));
playBtn.addEventListener('click', () => setPlay(!play));
slides.addEventListener('pointerenter', e => { over = e.pointerType === 'mouse'; });
slides.addEventListener('pointerleave', () => { over = false; });
slides.addEventListener('focusin', e => { focus = e.target.matches(':focus-visible'); });
slides.addEventListener('focusout', () => { focus = false; });
slides.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
slides.addEventListener('touchend', e => {
  if (x0 === null) return;
  const d = e.changedTouches[0].clientX - x0;
  x0 = null;
  if (Math.abs(d) > 45) go(at + (d < 0 ? 1 : -1), 0);
}, { passive: true });
document.addEventListener('visibilitychange', kick);
reduce.addEventListener('change', kick);
new ResizeObserver(kick).observe(canvas);
new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; kick(); }, { threshold: .15 }).observe(section);
/* carrega as figuras antes de a seção aparecer, para a transição não abrir em branco */
const near = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { $('.frame img').forEach(i => { i.loading = 'eager'; }); near.disconnect(); } }, { rootMargin: '800px' });
near.observe(section);
go(0, 0);
})();
