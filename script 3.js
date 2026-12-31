const S=[...document.querySelectorAll('section')],$=id=>document.getElementById(id),nav=document.querySelector('nav');
let n=0,q=0,busy=0;
function go(i){n=(i+S.length)%S.length;S.forEach((s,k)=>{s.classList.toggle('on',k===n);s.classList.toggle('past',k<n)});nav.style.display=n?'flex':'none';$('next').textContent=n===S.length-1?'Басынан':'Әрі қарай';if(!n){$('gift').classList.remove('open');busy=0}}
$('box').onclick=()=>{if(busy)return;busy=1;$('gift').classList.add('open');setTimeout(()=>go(1),1100)};
$('next').onclick=()=>go(n+1);$('back').onclick=()=>go(n-1);
$('turn').onclick=()=>$('why').style.transform='rotateY('+(q-=90)+'deg)';
const P=$('poster');
P.onpointermove=e=>{const r=P.getBoundingClientRect();P.style.transform=`rotateY(${((e.clientX-r.left)/r.width-.5)*30}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*20}deg)`};
P.onpointerleave=()=>P.style.transform='';
const c=$('c'),x=c.getContext('2d'),R=Math.random;
const stars=Array.from({length:70},()=>({x:R(),y:R(),z:R()+.2}));
const heart=Array.from({length:420},()=>{const t=R()*6.283,k=.55+R()*.45;return[16*Math.sin(t)**3*k,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*k,(R()-.5)*9*(1.1-k*.6)]});
function draw(ms){const w=c.width=innerWidth,h=c.height=innerHeight,a=ms/1400;
x.fillStyle='#fff0ec';stars.forEach(s=>{x.globalAlpha=s.z*.6;x.beginPath();x.arc(s.x*w,(s.y*h+ms*s.z/60)%h,s.z*2,0,7);x.fill()});
x.globalAlpha=1;
if(n===S.length-1){const u=Math.min(w,h)/45;heart.forEach(([px,py,pz])=>{const X=px*Math.cos(a)+pz*Math.sin(a),Z=pz*Math.cos(a)-px*Math.sin(a),f=60/(60-Z);x.fillStyle=Z>0?'#ff8fb1':'#e02f5b';x.font=8*f+'px serif';x.fillText('♥',w/2+X*u*f,h*.3+py*u*f)})}
requestAnimationFrame(draw)}
requestAnimationFrame(draw);
